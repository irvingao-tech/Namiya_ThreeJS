(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const il="188",hs={ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vu=0,Xl=1,Wu=2,Vs=1,Xu=2,Bs=3,Pi=0,dn=1,Ht=2,Ci=0,gi=1,fs=2,Yl=3,ql=4,Yu=5,ss=100,qu=101,Zu=102,$u=103,Ku=104,Ju=200,Qu=201,ju=202,ed=203,Nh=204,Uh=205,td=206,nd=207,id=208,sd=209,ad=210,rd=211,od=212,ld=213,cd=214,ho=0,uo=1,fo=2,$s=3,po=4,mo=5,go=6,Mo=7,sl=0,hd=1,ud=2,si=0,Fh=1,Oh=2,zh=3,al=4,Bh=5,kh=6,Gh=7,Hh=300,Mi=301,Di=302,qa=303,Za=304,Li=1e3,Ln=1001,_o=1002,kt=1003,br=1004,Zl=1005,hn=1006,dd=1007,Ii=1008,vn=1009,Vh=1010,Wh=1011,Ks=1012,rl=1013,Yn=1014,xn=1015,On=1016,ol=1017,ll=1018,ps=1020,Xh=35902,Yh=35899,qh=1021,Zh=1022,Wn=1023,ri=1026,ti=1027,cl=1028,hl=1029,Ni=1030,ul=1031,dl=1033,$a=33776,Ka=33777,Ja=33778,Qa=33779,vo=35840,xo=35841,yo=35842,So=35843,bo=36196,wo=37492,Eo=37496,To=37488,Ao=37489,nr=37490,Ro=37491,Co=37808,Po=37809,Do=37810,Lo=37811,Io=37812,No=37813,Uo=37814,Fo=37815,Oo=37816,zo=37817,Bo=37818,ko=37819,Go=37820,Ho=37821,Vo=36492,Wo=36494,Xo=36495,Yo=36283,qo=36284,ir=36285,Zo=36286,fd=3200,sr=0,pd=1,Vn="",pn="srgb",ar="srgb-linear",rr="linear",wt="srgb",wr=7680,md=519,gd=512,Md=513,_d=514,$h=515,vd=516,xd=517,Kh=518,Jh=519,Qh=35044,$l="300 es",In=2e3,Js=2001;function yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){const i=or("canvas");return i.style.display="block",i}const Kl={};function lr(...i){const e="THREE."+i.shift();console.log(e,...i)}function jh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=jh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Mt(...i){i=jh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ii(...i){const e=i.join(" ");e in Kl||(Kl[e]=!0,Qe(...i))}function bd(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const wd={[ho]:ho,[fo]:go,[po]:po,[$s]:mo,[uo]:uo,[go]:fo,[Mo]:Mo,[mo]:$s};class _i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jl=1234567;const Ws=Math.PI/180,ms=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function fl(i,e){return(i%e+e)%e}function Ed(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Td(i,e,t){return i!==e?(t-i)/(e-i):0}function Xs(i,e,t){return(1-t)*i+t*e}function Ad(i,e,t,n){return Xs(i,e,1-Math.exp(-t*n))}function Rd(i,e=1){return e-Math.abs(fl(i,e*2)-e)}function Cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ld(i,e){return i+Math.random()*(e-i)}function Id(i){return i*(.5-Math.random())}function Nd(i){i!==void 0&&(Jl=i);let e=Jl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ud(i){return i*Ws}function Fd(i){return i*ms}function Od(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function zd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function cr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bd(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),u=a((e-n)/2),d=r((e-n)/2),f=a((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=pr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ml(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=pr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const as={DEG2RAD:Ws,RAD2DEG:ms,generateUUID:oi,clamp:st,euclideanModulo:fl,mapLinear:Ed,inverseLerp:Td,lerp:Xs,damp:Ad,pingpong:Rd,smoothstep:Cd,smootherstep:Pd,randInt:Dd,randFloat:Ld,randFloatSpread:Id,seededRandom:Nd,degToRad:Ud,radToDeg:Fd,isPowerOfTwo:Od,ceilPowerOfTwo:zd,floorPowerOfTwo:cr,setQuaternionFromProperEuler:Bd,normalize:ml,denormalize:pl};class te{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=a[r+0],f=a[r+1],g=a[r+2],v=a[r+3];if(u!==v||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*v;m<0&&(d=-d,f=-f,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),x=Math.sin(y);p=Math.sin(p*y)/x,o=Math.sin(o*y)/x,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+v*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+v*o;const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(a/2),d=l(n/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),h=2*(o*t-a*s),u=2*(a*n-r*t);return this.x=t+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Er.copy(this).projectOnVector(e),this.sub(Er)}reflect(e){return this.sub(Er.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Er=new A,Ql=new Gt;class et{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],x=s[4],_=s[7],b=s[2],S=s[5],M=s[8];return a[0]=r*v+o*y+l*b,a[3]=r*m+o*x+l*S,a[6]=r*p+o*_+l*M,a[1]=c*v+h*y+u*b,a[4]=c*m+h*x+u*S,a[7]=c*p+h*_+u*M,a[2]=d*v+f*y+g*b,a[5]=d*m+f*x+g*S,a[8]=d*p+f*_+g*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*r)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*a-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tr.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tr.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Tr=new et,jl=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){const i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===wt&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===wt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:e,whitePoint:n,transfer:rr,toXYZ:jl,fromXYZ:ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:jl,fromXYZ:ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}const mt=kd();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class Gd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=or("canvas")),Bi.width=e.width,Bi.height=e.height;const s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ai(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hd=0;class gl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Ar(s[r].image)):a.push(Ar(s[r]))}else a=Ar(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function Ar(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let Vd=0;const Rr=new A;class rn extends _i{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=Ln,s=Ln,a=hn,r=Ii,o=Wn,l=vn,c=rn.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=oi(),this.name="",this.source=new gl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rr).x}get height(){return this.source.getSize(Rr).y}get depth(){return this.source.getSize(Rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Hh;rn.DEFAULT_ANISOTROPY=1;class Ft{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=st(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,_=(f+1)/2,b=(p+1)/2,S=(h+d)/4,M=(u+v)/4,w=(g+m)/4;return x>_&&x>b?x<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(x),s=S/n,a=M/n):_>b?_<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),n=S/s,a=w/s):b<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(b),n=M/a,s=w/a),this.set(n,s,a,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wd extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new rn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new gl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Wd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class eu extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xd extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class je{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,a,r,o,l,c,h,u,d,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,h,u,d,f,g,v,m)}set(e,t,n,s,a,r,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ki.setFromMatrixColumn(e,0).length(),a=1/ki.setFromMatrixColumn(e,1).length(),r=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const d=r*h,f=r*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-r*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*h,t[9]=v-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=r*l,f=r*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=r*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yd,e,qd)}lookAt(e,t,n){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),ci.crossVectors(n,mn),ci.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),ci.crossVectors(n,mn)),ci.normalize(),ca.crossVectors(mn,ci),s[0]=ci.x,s[4]=ca.x,s[8]=mn.x,s[1]=ci.y,s[5]=ca.y,s[9]=mn.y,s[2]=ci.z,s[6]=ca.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],_=n[11],b=n[15],S=s[0],M=s[4],w=s[8],D=s[12],T=s[1],C=s[5],L=s[9],P=s[13],U=s[2],z=s[6],V=s[10],H=s[14],K=s[3],Y=s[7],Q=s[11],he=s[15];return a[0]=r*S+o*T+l*U+c*K,a[4]=r*M+o*C+l*z+c*Y,a[8]=r*w+o*L+l*V+c*Q,a[12]=r*D+o*P+l*H+c*he,a[1]=h*S+u*T+d*U+f*K,a[5]=h*M+u*C+d*z+f*Y,a[9]=h*w+u*L+d*V+f*Q,a[13]=h*D+u*P+d*H+f*he,a[2]=g*S+v*T+m*U+p*K,a[6]=g*M+v*C+m*z+p*Y,a[10]=g*w+v*L+m*V+p*Q,a[14]=g*D+v*P+m*H+p*he,a[3]=y*S+x*T+_*U+b*K,a[7]=y*M+x*C+_*z+b*Y,a[11]=y*w+x*L+_*V+b*Q,a[15]=y*D+x*P+_*H+b*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],y=l*f-c*d,x=o*f-c*u,_=o*d-l*u,b=r*f-c*h,S=r*d-l*h,M=r*u-o*h;return t*(v*y-m*x+p*_)-n*(g*y-m*b+p*S)+s*(g*x-v*b+p*M)-a*(g*_-v*S+m*M)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-n*(a*h-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=t*o-n*r,x=t*l-s*r,_=t*c-a*r,b=n*l-s*o,S=n*c-a*o,M=s*c-a*l,w=h*v-u*g,D=h*m-d*g,T=h*p-f*g,C=u*m-d*v,L=u*p-f*v,P=d*p-f*m,U=y*P-x*L+_*C+b*T-S*D+M*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/U;return e[0]=(o*P-l*L+c*C)*z,e[1]=(s*L-n*P-a*C)*z,e[2]=(v*M-m*S+p*b)*z,e[3]=(d*S-u*M-f*b)*z,e[4]=(l*T-r*P-c*D)*z,e[5]=(t*P-s*T+a*D)*z,e[6]=(m*_-g*M-p*x)*z,e[7]=(h*M-d*_+f*x)*z,e[8]=(r*L-o*T+c*w)*z,e[9]=(n*T-t*L-a*w)*z,e[10]=(g*S-v*_+p*y)*z,e[11]=(u*_-h*S-f*y)*z,e[12]=(o*D-r*C-l*w)*z,e[13]=(t*C-n*D+s*w)*z,e[14]=(v*x-g*b-m*y)*z,e[15]=(h*b-u*x+d*y)*z,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,g=a*u,v=r*h,m=r*u,p=o*u,y=l*c,x=l*h,_=l*u,b=n.x,S=n.y,M=n.z;return s[0]=(1-(v+p))*b,s[1]=(f+_)*b,s[2]=(g-x)*b,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+x)*M,s[9]=(m-y)*M,s[10]=(1-(d+v))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),l=ki.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Rn.copy(this);const c=1/r,h=1/o,u=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=In,l=!1){const c=this.elements,h=2*a/(t-e),u=2*a/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,v;if(l)g=a/(r-a),v=r*a/(r-a);else if(o===In)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Js)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=In,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,v;if(l)g=1/(r-a),v=r/(r-a);else if(o===In)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===Js)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ki=new A,Rn=new je,Yd=new A(0,0,0),qd=new A(1,1,1),ci=new A,ca=new A,mn=new A,tc=new je,nc=new Gt;class Sn{constructor(e=0,t=0,n=0,s=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nc.setFromEuler(this),this.setFromQuaternion(nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class tu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zd=0;const ic=new A,Gi=new Gt,Zn=new je,ha=new A,Es=new A,$d=new A,Kd=new Gt,sc=new A(1,0,0),ac=new A(0,1,0),rc=new A(0,0,1),oc={type:"added"},Jd={type:"removed"},Hi={type:"childadded",child:null},Cr={type:"childremoved",child:null};let Pr=!0,Dr=!0;class jt extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new A,t=new Sn,n=new Gt,s=new A(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new et}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Pr,this.matrixWorldAutoUpdate=Dr,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(ac,e)}rotateZ(e){return this.rotateOnAxis(rc,e)}translateOnAxis(e,t){return ic.copy(e).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(ac,e)}translateZ(e){return this.translateOnAxis(rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Es,ha,this.up):Zn.lookAt(ha,Es,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Zn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jd),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,$d),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pr}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pr=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dr=e}}jt.DEFAULT_UP=new A(0,1,0);class Ve extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qd={type:"move"};class Lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},bi={h:0,s:0,l:0};function Ir(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=fl(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Ir(r,a,e+1/3),this.g=Ir(r,a,e),this.b=Ir(r,a,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(a){a!==void 0&&parseFloat(a)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){const n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return mt.workingToColorSpace(an.copy(this),e),Math.round(st(an.r*255,0,255))*65536+Math.round(st(an.g*255,0,255))*256+Math.round(st(an.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(an.copy(this),t);const n=an.r,s=an.g,a=an.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=pn){mt.workingToColorSpace(an.copy(this),e);const t=an.r,n=an.g,s=an.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(bi),Cn.s===0&&(Cn.h=bi.h),bi.s===0&&(bi.h=Cn.h);const n=Xs(Cn.h,bi.h,t),s=Xs(Cn.s,bi.s,t),a=Xs(Cn.l,bi.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Ue;Ue.NAMES=nu;class iu extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Pn=new A,$n=new A,Nr=new A,Kn=new A,Vi=new A,Wi=new A,lc=new A,Ur=new A,Fr=new A,Or=new A,zr=new Ft,Br=new Ft,kr=new Ft;class ni{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Pn.subVectors(s,t),$n.subVectors(n,t),Nr.subVectors(e,t);const r=Pn.dot(Pn),o=Pn.dot($n),l=Pn.dot(Nr),c=$n.dot($n),h=$n.dot(Nr),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Kn.x),l.addScaledVector(r,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return zr.setScalar(0),Br.setScalar(0),kr.setScalar(0),zr.fromBufferAttribute(e,t),Br.fromBufferAttribute(e,n),kr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(zr,a.x),r.addScaledVector(Br,a.y),r.addScaledVector(kr,a.z),r}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),$n.subVectors(e,t),Pn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Pn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return ni.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Vi.subVectors(s,n),Wi.subVectors(a,n),Ur.subVectors(e,n);const l=Vi.dot(Ur),c=Wi.dot(Ur);if(l<=0&&c<=0)return t.copy(n);Fr.subVectors(e,s);const h=Vi.dot(Fr),u=Wi.dot(Fr);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(Vi,r);Or.subVectors(e,a);const f=Vi.dot(Or),g=Wi.dot(Or);if(g>=0&&f<=g)return t.copy(a);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Wi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return lc.subVectors(a,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(lc,o);const p=1/(m+v+d);return r=v*p,o=d*p,t.copy(n).addScaledVector(Vi,r).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Oi{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Dn):Dn.fromBufferAttribute(a,r),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ts),da.subVectors(this.max,Ts),Xi.subVectors(e.a,Ts),Yi.subVectors(e.b,Ts),qi.subVectors(e.c,Ts),!Gr(jd,Xi,Yi,qi,da)))return!1;hi.subVectors(Yi,Xi),ui.subVectors(qi,Yi),wi.subVectors(Xi,qi);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-wi.z,wi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,wi.z,0,-wi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-wi.y,wi.x,0];return Gr(t,Xi,Yi,qi,da)?(fa.crossVectors(hi,ui),t=[fa.x,fa.y,fa.z],Gr(t,Xi,Yi,qi,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Jn=[new A,new A,new A,new A,new A,new A,new A,new A],Dn=new A,ua=new Oi,Xi=new A,Yi=new A,qi=new A,hi=new A,ui=new A,wi=new A,Ts=new A,da=new A,fa=new A,Ei=new A,jd=[1,0,0,0,1,0,0,0,1];function Gr(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ei.fromArray(i,a);const o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=e.dot(Ei),c=t.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Wt=new A,pa=new te;let ef=0;class yn extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ef++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?pr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ml(e,this.array)}}class su extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class au extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nt extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const tf=new Oi,As=new A,Hr=new A;class ys{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):tf.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);const t=As.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(Hr)),this.expandByPoint(As.copy(e.center).sub(Hr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let nf=0;const bn=new je,Vr=new jt,Zi=new A,gn=new Oi,Rs=new Oi,Bn=new A,ma=new A,ga=new A;class It extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yd(e)?au:su)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new et().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return Vr.lookAt(e),Vr.updateMatrix(),this.applyMatrix4(Vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new nt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];gn.setFromBufferAttribute(a),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,gn.min),ga.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(ma.addVectors(gn.min,Rs.min),ga.addVectors(gn.max,Rs.max),gn.expandByPoint(ma),gn.expandByPoint(ga)):(gn.expandByPoint(Rs.min),gn.expandByPoint(Rs.max))}gn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Bn.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bn.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(e,c),Bn.add(Zi)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new A,l[D]=new A;const h=new A,u=new A,d=new A,f=new te,g=new te,v=new te,m=new A,p=new A;function y(D,T,C){c[D]=c[T]=c[C]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,C),f.fromBufferAttribute(a,D),g.fromBufferAttribute(a,T),v.fromBufferAttribute(a,C),u.sub(h),d.sub(h),g.sub(f),v.sub(f);const L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(L),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(L),o[D].add(m),o[T].add(m),o[C].add(m),l[D].add(p),l[T].add(p),l[C].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let D=0,T=x.length;D<T;++D){const C=x[D],L=C.start,P=C.count;for(let U=L,z=Math.min(e.count,L+P);U<z;U+=3)y(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new A,b=new A,S=new A,M=new A;function w(D){S.fromBufferAttribute(s,D),M.copy(S);const T=o[D];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(M.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(M,_).normalize()),b.crossVectors(M,T);const L=b.dot(l[D])<0?-1:1;r.setXYZW(D,_.x,_.y,_.z,L)}for(let D=0,T=n.count;D<T;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new A,a=new A,r=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new yn(d,h,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=cc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=cc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function cc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const ln=new A;class hr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?pr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ml(e,this.data.array)}}const Wr=new A,af=new A,rf=new et;class ei{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Wr.subVectors(n,t).cross(af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Wr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||rf.getNormalMatrix(e),s=this.coplanarPoint(Wr).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let of=0;class vi extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=gi,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ml extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $i;const Cs=new A,Ki=new A,Ji=new A,Qi=new te,Ps=new te,ru=new je,Ma=new A,Ds=new A,_a=new A,hc=new te,Xr=new te,uc=new te;class ou extends jt{constructor(e=new Ml){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sf(t,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new hr(n,3,0,!1)),$i.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=$i,this.material=e,this.center=new te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),ru.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-Ji.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;va(Ma.set(-.5,-.5,0),Ji,r,Ki,s,a),va(Ds.set(.5,-.5,0),Ji,r,Ki,s,a),va(_a.set(.5,.5,0),Ji,r,Ki,s,a),hc.set(0,0),Xr.set(1,0),uc.set(1,1);let o=e.ray.intersectTriangle(Ma,Ds,_a,!1,Cs);if(o===null&&(va(Ds.set(-.5,.5,0),Ji,r,Ki,s,a),Xr.set(0,1),o=e.ray.intersectTriangle(Ma,_a,Ds,!1,Cs),o===null))return;const l=e.ray.origin.distanceTo(Cs);l<e.near||l>e.far||t.push({distance:l,point:Cs.clone(),uv:ni.getInterpolation(Cs,Ma,Ds,_a,hc,Xr,uc,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function va(i,e,t,n,s,a){Qi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ps.x=a*Qi.x-s*Qi.y,Ps.y=s*Qi.x+a*Qi.y):Ps.copy(Qi),i.copy(e),i.x+=Ps.x,i.y+=Ps.y,i.applyMatrix4(ru)}const Qn=new A,Yr=new A,xa=new A,ya=new A;class _l{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yr.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(Yr);const a=e.distanceTo(t)*.5,r=-this.direction.dot(xa),o=ya.dot(this.direction),l=-ya.dot(xa),c=ya.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=a*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yr).addScaledVector(xa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Qn.subVectors(e.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,g=t.x-r.x,v=t.y-r.y,m=t.z-r.z,p=n.x-r.x,y=n.y-r.y,x=n.z-r.z,_=Math.abs(l),b=Math.abs(c),S=Math.abs(h);let M,w,D,T,C,L,P,U,z,V,H,K;if(_>=b&&_>=S?(D=l,L=u,z=g,K=p,l>=0?(M=c,w=h,T=d,C=f,P=v,U=m,V=y,H=x):(M=h,w=c,T=f,C=d,P=m,U=v,V=x,H=y)):b>=S?(D=c,L=d,z=v,K=y,c>=0?(M=h,w=l,T=f,C=u,P=m,U=g,V=x,H=p):(M=l,w=h,T=u,C=f,P=g,U=m,V=p,H=x)):(D=h,L=f,z=m,K=x,h>=0?(M=l,w=c,T=u,C=d,P=g,U=v,V=p,H=y):(M=c,w=l,T=d,C=u,P=v,U=g,V=y,H=p)),D===0)return null;const Y=M/D,Q=w/D,he=1/D,ge=T-Y*L,Fe=C-Q*L,W=P-Y*z,ae=U-Q*z,pe=V-Y*K,Te=H-Q*K,fe=pe*ae-Te*W,Le=ge*Te-Fe*pe,We=W*Fe-ae*ge;if(s){if(fe<0||Le<0||We<0)return null}else if((fe<0||Le<0||We<0)&&(fe>0||Le>0||We>0))return null;const Me=fe+Le+We;if(Me===0)return null;const Ie=he*(fe*L+Le*z+We*K);return(Me>0?Ie<0:Ie>0)?null:this.at(Ie/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sa extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dc=new je,Ti=new _l,Sa=new ys,fc=new A,ba=new A,wa=new A,Ea=new A,pc=new A,mc=new A,gc=new A,Ta=new te,Aa=new te,Ra=new te,qr=new Ft,Ca=new Ft,Mc=new A,Pa=new A;class ie extends jt{constructor(e=new It,t=new sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){Ca.setScalar(0);for(let c=0,h=r.length;c<h;c++){const u=l[c];u!==0&&(qr.fromBufferAttribute(r[c],t),o?Ca.addScaledVector(qr,u):Ca.addScaledVector(qr.sub(n),u))}n.add(Ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(a),Ti.copy(e.ray).recast(e.near),!(Sa.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Sa,fc)===null||Ti.origin.distanceToSquared(fc)>(e.far-e.near)**2))&&(dc.copy(a).invert(),Ti.copy(e.ray).applyMatrix4(dc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,b=x;_<b;_+=3){const S=o.getX(_),M=o.getX(_+1),w=o.getX(_+2);s=Da(this,p,e,n,c,h,u,S,M,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);s=Da(this,r,e,n,c,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,b=x;_<b;_+=3){const S=_,M=_+1,w=_+2;s=Da(this,p,e,n,c,h,u,S,M,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,_=m+2;s=Da(this,r,e,n,c,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function lf(i,e,t,n,s,a,r,o){let l;if(e.side===dn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===Pi,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:i}}function Da(i,e,t,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,ba),i.getVertexAttribute("position",l,wa),i.getVertexAttribute("position",c,Ea);const h=lf(i,e,t,n,ba,wa,Ea,Mc);if(h){const u=new A;ni.getBarycoord(Mc,ba,wa,Ea,u),s&&(i.getVertexAttribute("uv",o,Ta),i.getVertexAttribute("uv",l,Aa),i.getVertexAttribute("uv",c,Ra),h.uv=new te().addScaledVector(Ta,u.x).addScaledVector(Aa,u.y).addScaledVector(Ra,u.z)),a&&(i.getVertexAttribute("uv1",o,Ta),i.getVertexAttribute("uv1",l,Aa),i.getVertexAttribute("uv1",c,Ra),h.uv1=new te().addScaledVector(Ta,u.x).addScaledVector(Aa,u.y).addScaledVector(Ra,u.z)),r&&(i.getVertexAttribute("normal",o,pc),i.getVertexAttribute("normal",l,mc),i.getVertexAttribute("normal",c,gc),h.normal=new A().addScaledVector(pc,u.x).addScaledVector(mc,u.y).addScaledVector(gc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new A,materialIndex:0};ni.getNormal(ba,wa,Ea,d.normal),h.face=d,h.barycoord=u}return h}class lu extends rn{constructor(e=null,t=1,n=1,s,a,r,o,l,c=kt,h=kt,u,d){super(null,r,o,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _c extends yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ji=new je,vc=new je,La=[],xc=new Oi,cf=new je,Ls=new ie,Is=new ys;class Qt extends ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),xc.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(xc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Is.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,ji),vc.multiplyMatrices(n,ji),Ls.matrixWorld=vc,Ls.raycast(e,La);for(let r=0,o=La.length;r<o;r++){const l=La[r];l.instanceId=a,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lu(new Float32Array(s*this.count),s,this.count,cl,xn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ai=new ys,hf=new te(.5,.5),Ia=new A;class Qs{constructor(e=new ei,t=new ei,n=new ei,s=new ei,a=new ei,r=new ei){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],g=a[8],v=a[9],m=a[10],p=a[11],y=a[12],x=a[13],_=a[14],b=a[15];if(s[0].setComponents(c-r,f-h,p-g,b-y).normalize(),s[1].setComponents(c+r,f+h,p+g,b+y).normalize(),s[2].setComponents(c+o,f+u,p+v,b+x).normalize(),s[3].setComponents(c-o,f-u,p-v,b-x).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,p-m,b-_).normalize();else if(s[4].setComponents(c-l,f-d,p-m,b-_).normalize(),t===In)s[5].setComponents(c+l,f+d,p+m,b+_).normalize();else if(t===Js)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);const t=hf.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ia.x=s.normal.x>0?e.max.x:e.min.x,Ia.y=s.normal.y>0?e.max.y:e.min.y,Ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const yc=new je;class vl{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];yc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(yc,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new vl().copy(this)}}class uf extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sc=new je,$o=new _l,Na=new ys,Ua=new A;class Zr extends jt{constructor(e=new It,t=new uf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=a,e.ray.intersectsSphere(Na)===!1)return;Sc.copy(s).invert(),$o.copy(e.ray).applyMatrix4(Sc);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);Ua.fromBufferAttribute(u,m),bc(Ua,m,l,s,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,v=f;g<v;g++)Ua.fromBufferAttribute(u,g),bc(Ua,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function bc(i,e,t,n,s,a,r){const o=$o.distanceSqToPoint(i);if(o<t){const l=new A;$o.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class cu extends rn{constructor(e=[],t=Mi,n,s,a,r,o,l,c,h){super(e,t,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class df extends rn{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ui extends rn{constructor(e,t,n=Yn,s,a,r,o=kt,l=kt,c,h=ri,u=1){if(h!==ri&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class hu extends Ui{constructor(e,t=Yn,n=Mi,s,a,r=kt,o=kt,l,c=ri){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class uu extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class yt extends It{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function g(v,m,p,y,x,_,b,S,M,w,D){const T=_/M,C=b/w,L=_/2,P=b/2,U=S/2,z=M+1,V=w+1;let H=0,K=0;const Y=new A;for(let Q=0;Q<V;Q++){const he=Q*C-P;for(let ge=0;ge<z;ge++){const Fe=ge*T-L;Y[v]=Fe*y,Y[m]=he*x,Y[p]=U,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[p]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ge/M),u.push(1-Q/w),H+=1}}for(let Q=0;Q<w;Q++)for(let he=0;he<M;he++){const ge=d+he+z*Q,Fe=d+he+z*(Q+1),W=d+(he+1)+z*(Q+1),ae=d+(he+1)+z*Q;l.push(ge,Fe,ae),l.push(Fe,W,ae),K+=6}o.addGroup(f,K,D),f+=K,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xl extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new A,h=new te;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class tt extends It{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function y(){const _=new A,b=new A;let S=0;const M=(t-e)/n;for(let w=0;w<=a;w++){const D=[],T=w/a,C=T*(t-e)+e;for(let L=0;L<=s;L++){const P=L/s,U=P*l+o,z=Math.sin(U),V=Math.cos(U);b.x=C*z,b.y=-T*n+m,b.z=C*V,u.push(b.x,b.y,b.z),_.set(z,M,V).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-T),D.push(g++)}v.push(D)}for(let w=0;w<s;w++)for(let D=0;D<a;D++){const T=v[D][w],C=v[D+1][w],L=v[D+1][w+1],P=v[D][w+1];(e>0||D!==0)&&(h.push(T,C,P),S+=3),(t>0||D!==a-1)&&(h.push(C,L,P),S+=3)}c.addGroup(p,S,0),p+=S}function x(_){const b=g,S=new te,M=new A;let w=0;const D=_===!0?e:t,T=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),g++;const C=g;for(let L=0;L<=s;L++){const U=L/s*l+o,z=Math.cos(U),V=Math.sin(U);M.x=D*V,M.y=m*T,M.z=D*z,u.push(M.x,M.y,M.z),d.push(0,T,0),S.x=z*.5+.5,S.y=V*.5*T+.5,f.push(S.x,S.y),g++}for(let L=0;L<s;L++){const P=b+L,U=C+L;_===!0?h.push(U,U+1,P):h.push(U+1,U,P),w+=3}c.addGroup(p,w,_===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mr extends tt{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new mr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yl extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),c(n),h(),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(a.slice(),3)),this.setAttribute("uv",new nt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new A,_=new A,b=new A;for(let S=0;S<t.length;S+=3)f(t[S+0],x),f(t[S+1],_),f(t[S+2],b),l(x,_,b,y)}function l(y,x,_,b){const S=b+1,M=[];for(let w=0;w<=S;w++){M[w]=[];const D=y.clone().lerp(_,w/S),T=x.clone().lerp(_,w/S),C=S-w;for(let L=0;L<=C;L++)L===0&&w===S?M[w][L]=D:M[w][L]=D.clone().lerp(T,L/C)}for(let w=0;w<S;w++)for(let D=0;D<2*(S-w)-1;D++){const T=Math.floor(D/2);D%2===0?(d(M[w][T+1]),d(M[w+1][T]),d(M[w][T])):(d(M[w][T+1]),d(M[w+1][T+1]),d(M[w+1][T]))}}function c(y){const x=new A;for(let _=0;_<a.length;_+=3)x.x=a[_+0],x.y=a[_+1],x.z=a[_+2],x.normalize().multiplyScalar(y),a[_+0]=x.x,a[_+1]=x.y,a[_+2]=x.z}function h(){const y=new A;for(let x=0;x<a.length;x+=3){y.x=a[x+0],y.y=a[x+1],y.z=a[x+2];const _=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;r.push(_,1-b)}g(),u()}function u(){for(let y=0;y<r.length;y+=6){const x=r[y+0],_=r[y+2],b=r[y+4],S=Math.max(x,_,b),M=Math.min(x,_,b);S>.9&&M<.1&&(x<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),b<.2&&(r[y+4]+=1))}}function d(y){a.push(y.x,y.y,y.z)}function f(y,x){const _=y*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const y=new A,x=new A,_=new A,b=new A,S=new te,M=new te,w=new te;for(let D=0,T=0;D<a.length;D+=9,T+=6){y.set(a[D+0],a[D+1],a[D+2]),x.set(a[D+3],a[D+4],a[D+5]),_.set(a[D+6],a[D+7],a[D+8]),S.set(r[T+0],r[T+1]),M.set(r[T+2],r[T+3]),w.set(r[T+4],r[T+5]),b.copy(y).add(x).add(_).divideScalar(3);const C=m(b);v(S,T+0,y,C),v(M,T+2,x,C),v(w,T+4,_,C)}}function v(y,x,_,b){b<0&&y.x===1&&(r[x]=y.x-1),_.x===0&&_.z===0&&(r[x]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yl(e.vertices,e.indices,e.radius,e.detail)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new te:new A);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new A,s=[],a=[],r=[],o=new A,l=new je;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new A)}a[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(st(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(st(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Sl extends qn{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){const n=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ff extends Sl{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function bl(){let i=0,e=0,t=0,n=0;function s(a,r,o,l){i=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,s(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const wc=new A,Ec=new A,$r=new bl,Kr=new bl,Jr=new bl;class ur extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(Ec.subVectors(s[0],s[1]).add(s[0]),c=Ec);const u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(wc.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=wc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),$r.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Kr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Jr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&($r.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Kr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Jr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set($r.calc(l),Kr.calc(l),Jr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tc(i,e,t,n,s){const a=(n-e)*.5,r=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*i+t}function pf(i,e){const t=1-i;return t*t*e}function mf(i,e){return 2*(1-i)*i*e}function gf(i,e){return i*i*e}function Ys(i,e,t,n){return pf(i,e)+mf(i,t)+gf(i,n)}function Mf(i,e){const t=1-i;return t*t*t*e}function _f(i,e){const t=1-i;return 3*t*t*i*e}function vf(i,e){return 3*(1-i)*i*i*e}function xf(i,e){return i*i*i*e}function qs(i,e,t,n,s){return Mf(i,e)+_f(i,t)+vf(i,n)+xf(i,s)}class du extends qn{constructor(e=new te,t=new te,n=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new te){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(qs(e,s.x,a.x,r.x,o.x),qs(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yf extends qn{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(qs(e,s.x,a.x,r.x,o.x),qs(e,s.y,a.y,r.y,o.y),qs(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fu extends qn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sf extends qn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pu extends qn{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Ys(e,s.x,a.x,r.x),Ys(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mu extends qn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Ys(e,s.x,a.x,r.x),Ys(e,s.y,a.y,r.y),Ys(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gu extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){const n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Tc(o,l.x,c.x,h.x,u.x),Tc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new te().fromArray(s))}return this}}var dr=Object.freeze({__proto__:null,ArcCurve:ff,CatmullRomCurve3:ur,CubicBezierCurve:du,CubicBezierCurve3:yf,EllipseCurve:Sl,LineCurve:fu,LineCurve3:Sf,QuadraticBezierCurve:pu,QuadraticBezierCurve3:mu,SplineCurve:gu});class bf extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=n){const r=s[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new dr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Ac extends bf{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new fu(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const a=new pu(this.currentPoint.clone(),new te(e,t),new te(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,r){const o=new du(this.currentPoint.clone(),new te(e,t),new te(n,s),new te(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new gu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,a,r),this}absarc(e,t,n,s,a,r){return this.absellipse(e,t,n,n,s,a,r),this}ellipse(e,t,n,s,a,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,a,r,o,l),this}absellipse(e,t,n,s,a,r,o,l){const c=new Sl(e,t,n,s,a,r,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gr extends Ac{constructor(e){super(e),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ac().fromJSON(s))}return this}}function wf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let a=Mu(i,0,s,t,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(n&&(a=Cf(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){const f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return js(a,r,t,o,l,c,0),r}function Mu(i,e,t,n,s){let a;if(s===kf(i,e,t,n)>0)for(let r=e;r<t;r+=n)a=Rc(r/n|0,i[r],i[r+1],a);else for(let r=t-n;r>=e;r-=n)a=Rc(r/n|0,i[r],i[r+1],a);return a&&gs(a,a.next)&&(ta(a),a=a.next),a}function Fi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gs(t,t.next)||Ot(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function js(i,e,t,n,s,a,r){if(!i)return;!r&&a&&Nf(i,n,s,a);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(a?Tf(i,n,s,a):Ef(i)){e.push(l.i,i.i,c.i),ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=Af(Fi(i),e),js(i,e,t,n,s,a,2)):r===2&&Rf(i,e,t,n,s,a):js(Fi(i),e,t,n,s,a,1);break}}}function Ef(i){const e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;const s=e.x,a=t.x,r=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,a,r),u=Math.min(o,l,c),d=Math.max(s,a,r),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ks(s,o,a,l,r,c,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tf(i,e,t,n){const s=i.prev,a=i,r=i.next;if(Ot(s,a,r)>=0)return!1;const o=s.x,l=a.x,c=r.x,h=s.y,u=a.y,d=r.y,f=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),p=Ko(f,g,e,t,n),y=Ko(v,m,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&ks(o,h,l,u,c,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&ks(o,h,l,u,c,d,_.x,_.y)&&Ot(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&ks(o,h,l,u,c,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&ks(o,h,l,u,c,d,_.x,_.y)&&Ot(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Af(i,e){let t=i;do{const n=t.prev,s=t.next.next;!gs(n,s)&&vu(n,t,t.next,s)&&ea(n,s)&&ea(s,n)&&(e.push(n.i,t.i,s.i),ta(t),ta(t.next),t=i=s),t=t.next}while(t!==i);return Fi(t)}function Rf(i,e,t,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Of(r,o)){let l=xu(r,o);r=Fi(r,r.next),l=Fi(l,l.next),js(r,e,t,n,s,a,0),js(l,e,t,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function Cf(i,e,t,n){const s=[];for(let a=0,r=e.length;a<r;a++){const o=e[a]*n,l=a<r-1?e[a+1]*n:i.length,c=Mu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ff(c))}s.sort(Pf);for(let a=0;a<s.length;a++)t=Df(s[a],t);return t}function Pf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Df(i,e){const t=Lf(i,e);if(!t)return e;const n=xu(t,i);return Fi(n,n.next),Fi(t,t.next)}function Lf(i,e){let t=e;const n=i.x,s=i.y;let a=-1/0,r;if(gs(i,t))return t;do{if(gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&_u(s<c?n:a,s,l,c,s<c?a:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);ea(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&If(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function If(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function Nf(i,e,t,n){let s=i;do s.z===0&&(s.z=Ko(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Uf(s)}function Uf(i){let e,t=1;do{let n=i,s;i=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=r}a.nextZ=null,t*=2}while(e>1);return i}function Ko(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ff(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _u(i,e,t,n,s,a,r,o){return(s-r)*(e-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(n-o)}function ks(i,e,t,n,s,a,r,o){return!(i===r&&e===o)&&_u(i,e,t,n,s,a,r,o)}function Of(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zf(i,e)&&(ea(i,e)&&ea(e,i)&&Bf(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||gs(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gs(i,e){return i.x===e.x&&i.y===e.y}function vu(i,e,t,n){const s=Oa(Ot(i,e,t)),a=Oa(Ot(i,e,n)),r=Oa(Ot(t,n,i)),o=Oa(Ot(t,n,e));return!!(s!==a&&r!==o||s===0&&Fa(i,t,e)||a===0&&Fa(i,n,e)||r===0&&Fa(t,i,n)||o===0&&Fa(t,e,n))}function Fa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oa(i){return i>0?1:i<0?-1:0}function zf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ea(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function Bf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xu(i,e){const t=Jo(i.i,i.x,i.y),n=Jo(e.i,e.x,e.y),s=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Rc(i,e,t,n){const s=Jo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kf(i,e,t,n){let s=0;for(let a=e,r=t-n;a<t;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}class Gf{static triangulate(e,t,n=2){return wf(e,t,n)}}class os{static area(e){const t=e.length;let n=0;for(let s=t-1,a=0;a<t;s=a++)n+=e[s].x*e[a].y-e[a].x*e[s].y;return n*.5}static isClockWise(e){return os.area(e)<0}static triangulateShape(e,t){const n=[],s=[],a=[];Cc(e),Pc(n,e);let r=e.length;t.forEach(Cc);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Pc(n,t[l]);const o=Gf.triangulate(n,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Cc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class aa extends It{constructor(e=new gr([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r(c)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(a,2)),this.computeVertexNormals();function r(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Hf;let x,_=!1,b,S,M,w;if(p){x=p.getSpacedPoints(h),_=!0,d=!1;const ee=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,ee),S=new A,M=new A,w=new A}d||(m=0,f=0,g=0,v=0);const D=o.extractPoints(c);let T=D.shape;const C=D.holes;!os.isClockWise(T)&&(T=T.reverse());for(let ee=0,de=C.length;ee<de;ee++){const oe=C[ee];os.isClockWise(oe)&&(C[ee]=oe.reverse())}function P(ee){const oe=10000000000000001e-36;let Re=ee[0];for(let _e=1;_e<=ee.length;_e++){const Ze=_e%ee.length,ke=ee[Ze],it=ke.x-Re.x,at=ke.y-Re.y,pt=it*it+at*at,k=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Re.x),Math.abs(Re.y)),Ut=oe*k*k;if(pt<=Ut){ee.splice(Ze,1),_e--;continue}Re=ke}}P(T),C.forEach(P);const U=C.length,z=T;for(let ee=0;ee<U;ee++){const de=C[ee];T=T.concat(de)}function V(ee,de,oe){return de||Mt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,oe)}const H=T.length;function K(ee,de,oe){let Re,_e,Ze;const ke=ee.x-de.x,it=ee.y-de.y,at=oe.x-ee.x,pt=oe.y-ee.y,k=ke*ke+it*it,Ut=ke*pt-it*at;if(Math.abs(Ut)>Number.EPSILON){const ot=Math.sqrt(k),bt=Math.sqrt(at*at+pt*pt),xe=de.x-it/ot,Rt=de.y+ke/ot,Ye=oe.x-pt/bt,$e=oe.y+at/bt,I=((Ye-xe)*pt-($e-Rt)*at)/(ke*pt-it*at);Re=xe+ke*I-ee.x,_e=Rt+it*I-ee.y;const E=Re*Re+_e*_e;if(E<=2)return new te(Re,_e);Ze=Math.sqrt(E/2)}else{let ot=!1;ke>Number.EPSILON?at>Number.EPSILON&&(ot=!0):ke<-Number.EPSILON?at<-Number.EPSILON&&(ot=!0):Math.sign(it)===Math.sign(pt)&&(ot=!0),ot?(Re=-it,_e=ke,Ze=Math.sqrt(k)):(Re=ke,_e=it,Ze=Math.sqrt(k/2))}return new te(Re/Ze,_e/Ze)}const Y=[];for(let ee=0,de=z.length,oe=de-1,Re=ee+1;ee<de;ee++,oe++,Re++)oe===de&&(oe=0),Re===de&&(Re=0),Y[ee]=K(z[ee],z[oe],z[Re]);const Q=[];let he,ge=Y.concat();for(let ee=0,de=U;ee<de;ee++){const oe=C[ee];he=[];for(let Re=0,_e=oe.length,Ze=_e-1,ke=Re+1;Re<_e;Re++,Ze++,ke++)Ze===_e&&(Ze=0),ke===_e&&(ke=0),he[Re]=K(oe[Re],oe[Ze],oe[ke]);Q.push(he),ge=ge.concat(he)}let Fe;if(m===0)Fe=os.triangulateShape(z,C);else{const ee=[],de=[];for(let oe=0;oe<m;oe++){const Re=oe/m,_e=f*Math.cos(Re*Math.PI/2),Ze=g*Math.sin(Re*Math.PI/2)+v;for(let ke=0,it=z.length;ke<it;ke++){const at=V(z[ke],Y[ke],Ze);Le(at.x,at.y,-_e),Re===0&&ee.push(at)}for(let ke=0,it=U;ke<it;ke++){const at=C[ke];he=Q[ke];const pt=[];for(let k=0,Ut=at.length;k<Ut;k++){const ot=V(at[k],he[k],Ze);Le(ot.x,ot.y,-_e),Re===0&&pt.push(ot)}Re===0&&de.push(pt)}}Fe=os.triangulateShape(ee,de)}const W=Fe.length,ae=g+v;for(let ee=0;ee<H;ee++){const de=d?V(T[ee],ge[ee],ae):T[ee];_?(M.copy(b.normals[0]).multiplyScalar(de.x),S.copy(b.binormals[0]).multiplyScalar(de.y),w.copy(x[0]).add(M).add(S),Le(w.x,w.y,w.z)):Le(de.x,de.y,0)}for(let ee=1;ee<=h;ee++)for(let de=0;de<H;de++){const oe=d?V(T[de],ge[de],ae):T[de];_?(M.copy(b.normals[ee]).multiplyScalar(oe.x),S.copy(b.binormals[ee]).multiplyScalar(oe.y),w.copy(x[ee]).add(M).add(S),Le(w.x,w.y,w.z)):Le(oe.x,oe.y,u/h*ee)}for(let ee=m-1;ee>=0;ee--){const de=ee/m,oe=f*Math.cos(de*Math.PI/2),Re=g*Math.sin(de*Math.PI/2)+v;for(let _e=0,Ze=z.length;_e<Ze;_e++){const ke=V(z[_e],Y[_e],Re);Le(ke.x,ke.y,u+oe)}for(let _e=0,Ze=C.length;_e<Ze;_e++){const ke=C[_e];he=Q[_e];for(let it=0,at=ke.length;it<at;it++){const pt=V(ke[it],he[it],Re);_?Le(pt.x,pt.y+x[h-1].y,x[h-1].x+oe):Le(pt.x,pt.y,u+oe)}}}pe(),Te();function pe(){const ee=s.length/3;if(d){let de=0,oe=H*de;for(let Re=0;Re<W;Re++){const _e=Fe[Re];We(_e[2]+oe,_e[1]+oe,_e[0]+oe)}de=h+m*2,oe=H*de;for(let Re=0;Re<W;Re++){const _e=Fe[Re];We(_e[0]+oe,_e[1]+oe,_e[2]+oe)}}else{for(let de=0;de<W;de++){const oe=Fe[de];We(oe[2],oe[1],oe[0])}for(let de=0;de<W;de++){const oe=Fe[de];We(oe[0]+H*h,oe[1]+H*h,oe[2]+H*h)}}n.addGroup(ee,s.length/3-ee,0)}function Te(){const ee=s.length/3;let de=0;fe(z,de),de+=z.length;for(let oe=0,Re=C.length;oe<Re;oe++){const _e=C[oe];fe(_e,de),de+=_e.length}n.addGroup(ee,s.length/3-ee,1)}function fe(ee,de){let oe=ee.length;for(;--oe>=0;){const Re=oe;let _e=oe-1;_e<0&&(_e=ee.length-1);for(let Ze=0,ke=h+m*2;Ze<ke;Ze++){const it=H*Ze,at=H*(Ze+1),pt=de+Re+it,k=de+_e+it,Ut=de+_e+at,ot=de+Re+at;Me(pt,k,Ut,ot)}}}function Le(ee,de,oe){l.push(ee),l.push(de),l.push(oe)}function We(ee,de,oe){Ie(ee),Ie(de),Ie(oe);const Re=s.length/3,_e=y.generateTopUV(n,s,Re-3,Re-2,Re-1);Be(_e[0]),Be(_e[1]),Be(_e[2])}function Me(ee,de,oe,Re){Ie(ee),Ie(de),Ie(Re),Ie(de),Ie(oe),Ie(Re);const _e=s.length/3,Ze=y.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);Be(Ze[0]),Be(Ze[1]),Be(Ze[3]),Be(Ze[1]),Be(Ze[2]),Be(Ze[3])}function Ie(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function Be(ee){a.push(ee.x),a.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vf(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,r=e.shapes.length;a<r;a++){const o=t[e.shapes[a]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dr[s.type]().fromJSON(s)),new aa(n,e.options)}}const Hf={generateTopUV:function(i,e,t,n,s){const a=e[t*3],r=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new te(a,r),new te(o,l),new te(c,h)]},generateSideWallUV:function(i,e,t,n,s,a){const r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[a*3],m=e[a*3+1],p=e[a*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new te(r,1-l),new te(c,1-u),new te(d,1-g),new te(v,1-p)]:[new te(o,1-l),new te(h,1-u),new te(f,1-g),new te(m,1-p)]}};function Vf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class wl extends yl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wl(e.radius,e.detail)}}class ra extends It{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/t,u=new A,d=new te,f=new A,g=new A,v=new A;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=t;y++){const x=n+y*h*s,_=Math.sin(x),b=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*b,r.push(u.x,u.y,u.z),d.x=y/t,d.y=S/(e.length-1),o.push(d.x,d.y);const M=l[3*S+0]*_,w=l[3*S+1],D=l[3*S+0]*b;c.push(M,w,D)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const _=x+y*e.length,b=_,S=_+e.length,M=_+e.length+1,w=_+1;a.push(b,S,w),a.push(M,w,S)}this.setIndex(a),this.setAttribute("position",new nt(r,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ra(e.points,e.segments,e.phiStart,e.phiLength)}}class Pt extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*d-r;for(let x=0;x<c;x++){const _=x*u-a;g.push(_,-y,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const x=y+c*p,_=y+c*(p+1),b=y+1+c*(p+1),S=y+1+c*p;f.push(x,_,S),f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.width,e.height,e.widthSegments,e.heightSegments)}}class El extends It{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,f=new A,g=new te;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=a+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const y=p+m,x=y,_=y+n+1,b=y+n+2,S=y+1;o.push(x,_,S),o.push(_,b,S)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new El(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class un extends It{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new A,d=new A,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n,_=r+x*o,b=e*Math.cos(_),S=Math.sqrt(e*e-b*b);let M=0;p===0&&r===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){const D=w/t,T=s+D*a;u.x=-S*Math.cos(T),u.y=b,u.z=S*Math.sin(T),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(D+M,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const x=h[p][y+1],_=h[p][y],b=h[p+1][y],S=h[p+1][y+1];(p!==0||r>0)&&f.push(x,_,S),(p!==n-1||l<Math.PI)&&f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ms extends It{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],d=new A,f=new A,g=new A;for(let v=0;v<=n;v++){const m=r+v/n*o;for(let p=0;p<=s;p++){const y=p/s*a;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const p=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,x=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(p,y,_),l.push(y,x,_)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class na extends It{constructor(e=new mu(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new A,l=new A,c=new te;let h=new A;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function v(){for(let x=0;x<t;x++)m(x);m(a===!1?t:0),y(),p()}function m(x){h=e.getPointAt(x/t,h);const _=r.normals[x],b=r.binormals[x];for(let S=0;S<=s;S++){const M=S/s*Math.PI*2,w=Math.sin(M),D=-Math.cos(M);l.x=D*_.x+w*b.x,l.y=D*_.y+w*b.y,l.z=D*_.z+w*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let _=1;_<=s;_++){const b=(s+1)*(x-1)+(_-1),S=(s+1)*x+(_-1),M=(s+1)*x+_,w=(s+1)*(x-1)+_;g.push(b,S,w),g.push(S,M,w)}}function y(){for(let x=0;x<=t;x++)for(let _=0;_<=s;_++)c.x=x/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new na(new dr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function _s(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Dc(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Dc(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=_s(i[t]);for(const s in n)e[s]=n[s]}return e}function Dc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Xf={clone:_s,merge:cn};var Yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=Wf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new A().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Zf extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ve extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $f extends vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kf extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jf extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mr extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Qf extends Mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Qr=new je,Lc=new A,Ic=new A;class Tl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Lc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lc),Ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ic),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qr,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Js||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Qr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const za=new A,Ba=new Gt,kn=new A;class Su extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Ba,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(za,Ba,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const di=new A,Nc=new te,Uc=new te;class _n extends Su{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,Nc,Uc),t.subVectors(Uc,Nc)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class jf extends Tl{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class ep extends Mr{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new jf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class tp extends Tl{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}}class ja extends Mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Al extends Su{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class np extends Tl{constructor(){super(new Al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ip extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new np}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const es=-90,ts=1;class Rl extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(es,ts,e,t);s.layers=this.layers,this.add(s);const a=new _n(es,ts,e,t);a.layers=this.layers,this.add(a);const r=new _n(es,ts,e,t);r.layers=this.layers,this.add(r);const o=new _n(es,ts,e,t);o.layers=this.layers,this.add(o);const l=new _n(es,ts,e,t);l.layers=this.layers,this.add(l);const c=new _n(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class sp extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Fc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ap extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Oc(i,e,t,n){const s=rp(n);switch(t){case qh:return i*e;case cl:return i*e/s.components*s.byteLength;case hl:return i*e/s.components*s.byteLength;case Ni:return i*e*2/s.components*s.byteLength;case ul:return i*e*2/s.components*s.byteLength;case Zh:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case dl:return i*e*4/s.components*s.byteLength;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:case So:return Math.max(i,16)*Math.max(e,8)/4;case vo:case yo:return Math.max(i,8)*Math.max(e,8)/2;case bo:case wo:case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case nr:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vo:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ir:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rp(i){switch(i){case vn:case Vh:return{byteLength:1,components:1};case Ks:case Wh:case On:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case Yn:case rl:case xn:return{byteLength:4,components:1};case Xh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);function bu(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function op(i){const e=new WeakMap;function t(l,c){const h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){const u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){const v=d[f],m=d[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,v=d.length;g<v;g++){const m=d[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Sp=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dp=`#define PI 3.141592653589793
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
} // validated`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,jp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,a0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,r0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,wm=`#define LAMBERT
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define NORMAL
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
}`,Cm=`#define PHONG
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
}`,Pm=`#define PHONG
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
}`,Dm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Im=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Um=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,zm=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:dp,alphatest_pars_fragment:fp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:Mp,begin_vertex:_p,beginnormal_vertex:vp,bsdfs:xp,iridescence_fragment:yp,bumpmap_pars_fragment:Sp,clipping_planes_fragment:bp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:Tp,color_fragment:Ap,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Pp,common:Dp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Np,emissivemap_fragment:Up,emissivemap_pars_fragment:Fp,colorspace_fragment:Op,colorspace_pars_fragment:zp,envmap_fragment:Bp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Gp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:jp,envmap_vertex:Vp,fog_vertex:Wp,fog_pars_vertex:Xp,fog_fragment:Yp,fog_pars_fragment:qp,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:$p,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:Jp,lights_pars_begin:Qp,lights_toon_fragment:e0,lights_toon_pars_fragment:t0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:a0,lights_fragment_begin:r0,lights_fragment_maps:o0,lights_fragment_end:l0,lightprobes_pars_fragment:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:f0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:M0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:v0,morphinstance_vertex:x0,morphcolor_vertex:y0,morphnormal_vertex:S0,morphtarget_pars_vertex:b0,morphtarget_vertex:w0,normal_fragment_begin:E0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:R0,normal_vertex:C0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:N0,opaque_fragment:U0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:z0,dithering_fragment:B0,dithering_pars_fragment:k0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:Y0,skinbase_vertex:q0,skinning_pars_vertex:Z0,skinning_vertex:$0,skinnormal_vertex:K0,specularmap_fragment:J0,specularmap_pars_fragment:Q0,tonemapping_fragment:j0,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:am,worldpos_vertex:rm,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:dm,depth_vert:fm,depth_frag:pm,distance_vert:mm,distance_frag:gm,equirect_vert:Mm,equirect_frag:_m,linedashed_vert:vm,linedashed_frag:xm,meshbasic_vert:ym,meshbasic_frag:Sm,meshlambert_vert:bm,meshlambert_frag:wm,meshmatcap_vert:Em,meshmatcap_frag:Tm,meshnormal_vert:Am,meshnormal_frag:Rm,meshphong_vert:Cm,meshphong_frag:Pm,meshphysical_vert:Dm,meshphysical_frag:Lm,meshtoon_vert:Im,meshtoon_frag:Nm,points_vert:Um,points_frag:Fm,shadow_vert:Om,shadow_frag:zm,sprite_vert:Bm,sprite_frag:km};class Cl extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yt(5,5,5),a=new Fn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Ci});a.uniforms.tEquirect.value=t;const r=new ie(s,a),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=hn),new Rl(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}class wu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rl(1,10,null),this._boxMesh=new ie(new yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function fr(i,e,t){return new Cl(i,{minFilter:Ii,generateMipmaps:e,type:On,colorSpace:ar,depthBuffer:t})}function Ss(i,e,t){return new Fn({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:dn,blending:Ci,depthTest:!1,depthWrite:!1})}function zc(i){return Ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bc(i){return Ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Gm=256,kc=256,Hm=512;class Vm{constructor(e){this._cubeMapGenerator=new wu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(cr(6/a),16),Gm),o=Math.min(2*r,kc),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=fr(r,!1,!1),n.texture.minFilter=hn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Wm());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Mi||e.mapping===Di?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(cr(s),kc),Hm);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fr(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Wm(){return Ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const De={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Hn={basic:{uniforms:cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:cn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:cn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:cn([De.points,De.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:cn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:cn([De.common,De.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:cn([De.sprite,De.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:cn([De.common,De.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:cn([De.lights,De.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Hn.physical={uniforms:cn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const ka={r:0,b:0,g:0},Xm=new je,Eu=new et;Eu.set(-1,0,0,0,1,0,0,0,1);function Ym(i,e,t,n,s,a){const r=new Ue(0);let o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){const M=S.mapping;(M===Mi||M===Di||M===qa||M===Za)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=e.get(S)}return S}function m(b){const S=b.background;let M=f.get(b);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},f.set(b,M));const w=b.backgroundBlurriness;if(M.texture!==S||M.version!==S.pmremVersion||M.blurriness!==w){const D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Vm(i)),M.renderTarget=g.fromTexture(S,w,M.renderTarget),M.texture!==S&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),S.addEventListener("dispose",M.onTextureDispose),M.texture=S),M.version=S.pmremVersion,M.blurriness=w}return M.renderTarget.texture}function p(b){let S=!1;const M=v(b);M===null?x(r,o):M&&M.isColor&&(x(M,1),S=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,S){const M=v(S);M&&M.isCubeTexture?(c===void 0&&(c=new ie(new yt(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:_s(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Eu),c.material.toneMapped=mt.getTransfer(M.colorSpace)!==wt,(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ie(new Pt(2,2),new Fn({name:"BackgroundMaterial",uniforms:_s(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=mt.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,S){b.getRGB(ka,yu(i)),t.buffers.color.setClear(ka.r,ka.g,ka.b,S,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return r},setClearColor:function(b,S=1){r.set(b),o=S,x(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,x(r,o)},render:p,addToRenderList:y,dispose:_}}function qm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(C,L,P,U,z){let V=!1;const H=u(C,U,P,L);a!==H&&(a=H,c(a.object)),V=f(C,U,P,z),V&&g(C,U,P,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,_(C,L,P,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,L,P,U){const z=U.wireframe===!0;let V=n[L.id];V===void 0&&(V={},n[L.id]=V);const H=C.isInstancedMesh===!0?C.id:0;let K=V[H];K===void 0&&(K={},V[H]=K);let Y=K[P.id];Y===void 0&&(Y={},K[P.id]=Y);let Q=Y[z];return Q===void 0&&(Q=d(l()),Y[z]=Q),Q}function d(C){const L=[],P=[],U=[];for(let z=0;z<t;z++)L[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:U,object:C,attributes:{},index:null}}function f(C,L,P,U){const z=a.attributes,V=L.attributes;let H=0;const K=P.getAttributes();for(const Y in K)if(K[Y].location>=0){const he=z[Y];let ge=V[Y];if(ge===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor)),he===void 0||he.attribute!==ge||ge&&he.data!==ge.data)return!0;H++}return a.attributesNum!==H||a.index!==U}function g(C,L,P,U){const z={},V=L.attributes;let H=0;const K=P.getAttributes();for(const Y in K)if(K[Y].location>=0){let he=V[Y];he===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(he=C.instanceColor));const ge={};ge.attribute=he,he&&he.data&&(ge.data=he.data),z[Y]=ge,H++}a.attributes=z,a.attributesNum=H,a.index=U}function v(){const C=a.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function m(C){p(C,0)}function p(C,L){const P=a.newAttributes,U=a.enabledAttributes,z=a.attributeDivisors;P[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),z[C]!==L&&(i.vertexAttribDivisor(C,L),z[C]=L)}function y(){const C=a.newAttributes,L=a.enabledAttributes;for(let P=0,U=L.length;P<U;P++)L[P]!==C[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function x(C,L,P,U,z,V,H){H===!0?i.vertexAttribIPointer(C,L,P,z,V):i.vertexAttribPointer(C,L,P,U,z,V)}function _(C,L,P,U){v();const z=U.attributes,V=P.getAttributes(),H=L.defaultAttributeValues;for(const K in V){const Y=V[K];if(Y.location>=0){let Q=z[K];if(Q===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){const he=Q.normalized,ge=Q.itemSize,Fe=e.get(Q);if(Fe===void 0)continue;const W=Fe.buffer,ae=Fe.type,pe=Fe.bytesPerElement,Te=ae===i.INT||ae===i.UNSIGNED_INT||Q.gpuType===rl;if(Q.isInterleavedBufferAttribute){const fe=Q.data,Le=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,We=Q.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Me=0;Me<Y.locationSize;Me++)p(Y.location+Me,fe.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Me=0;Me<Y.locationSize;Me++)m(Y.location+Me);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Me=0;Me<Y.locationSize;Me++)x(Y.location+Me,ge/Y.locationSize,ae,he,Le*pe,(We+ge/Y.locationSize*Me)*pe,Te)}else{if(Q.isInstancedBufferAttribute){for(let fe=0;fe<Y.locationSize;fe++)p(Y.location+fe,Q.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<Y.locationSize;fe++)m(Y.location+fe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let fe=0;fe<Y.locationSize;fe++)x(Y.location+fe,ge/Y.locationSize,ae,he,ge*pe,ge/Y.locationSize*fe*pe,Te)}}else if(H!==void 0){const he=H[K];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(Y.location,he);break;case 3:i.vertexAttrib3fv(Y.location,he);break;case 4:i.vertexAttrib4fv(Y.location,he);break;default:i.vertexAttrib1fv(Y.location,he)}}}}y()}function b(){D();for(const C in n){const L=n[C];for(const P in L){const U=L[P];for(const z in U){const V=U[z];for(const H in V)h(V[H].object),delete V[H];delete U[z]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;const L=n[C.id];for(const P in L){const U=L[P];for(const z in U){const V=U[z];for(const H in V)h(V[H].object),delete V[H];delete U[z]}}delete n[C.id]}function M(C){for(const L in n){const P=n[L];for(const U in P){const z=P[U];if(z[C.id]===void 0)continue;const V=z[C.id];for(const H in V)h(V[H].object),delete V[H];delete z[C.id]}}}function w(C){for(const L in n){const P=n[L],U=C.isInstancedMesh===!0?C.id:0,z=P[U];if(z!==void 0){for(const V in z){const H=z[V];for(const K in H)h(H[K].object),delete H[K];delete z[V]}delete P[U],Object.keys(P).length===0&&delete n[L]}}}function D(){T(),r=!0,a!==s&&(a=s,c(a.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Zm(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function $m(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==Wn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const w=M===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==vn&&M!==xn&&!w&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,maxSamples:b,samples:S}}function Km(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new ei,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{const y=a?0:n,x=y*4;let _=p.clippingState||null;l.value=_,_=h(g,d,x,f);for(let b=0;b!==x;++b)_[b]=t[b];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)r.copy(u[x]).applyMatrix4(y,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const Gc=256,Jm=3,Qm=20,Tu=256,Au=16,jm=3,eg=new A,tg=new Ue;class ia{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=eg}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(tg));const m=new Rl(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gc,cr(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Di?this._setSize(e.image.length===0?Gc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=fr(e,!1,!1),n=Math.log2(e)-Jm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=ig());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Au);for(let r=0;r<=n;r++){const o=ia.lodToRoughness(r,n);if(r>n-jm)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Tu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sg());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}}function ng(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tu}u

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
	`)}function ig(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Au}},`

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
	`)}function sg(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qm}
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
	`)}function ag(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===qa||f===Za)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new Cl(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===qa||f===Za,v=f===Mi||f===Di;if(g||v){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new ia(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new ia(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===qa?d.mapping=Mi:f===Za&&(d.mapping=Di),d}function l(d){let f=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,e,t,n){const s={},a=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],r.unregister(g);const v=a.get(g);v&&(e.remove(v),a.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function h(g){const v=g.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(g){const v=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const y=v!==null?v.count:m.count-1,x=m.count>=65535?au:su,_=new x(Math.ceil(y/3)*6,1),b=_.array;if(v!==null){const M=v.array;p=v.version;for(let w=0,D=0;w<y;w+=3){const T=M[w+0],C=M[w+1],L=M[w+2];b[D++]=T,b[D++]=C,b[D++]=C,b[D++]=L,b[D++]=L,b[D++]=T}}else{p=m.version;for(let M=0,w=0;M<y;M+=3){const D=M+0,T=M+1,C=M+2;b[w++]=D,b[w++]=T,b[w++]=T,b[w++]=C,b[w++]=C,b[w++]=D}}_.version=p;const S=a.get(g);S&&e.remove(S),a.set(g,_)}function d(g){const v=a.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return a.get(g)}function f(){for(const g in s){const v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function lg(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){i.drawElements(n,d,a,u*r),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,a,u*r,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:Mt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hg(i,e,t){const n=new WeakMap,s=new Ft;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let D=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const S=new Float32Array(_*b*4*u),M=new eu(S,_,b,u);M.type=xn,M.needsUpdate=!0;const w=x*4;for(let T=0;T<u;T++){const C=m[T],L=p[T],P=y[T],U=_*b*4*T;for(let z=0;z<C.count;z++){const V=z*w;f===!0&&(s.fromBufferAttribute(C,z),S[U+V+0]=s.x,S[U+V+1]=s.y,S[U+V+2]=s.z,S[U+V+3]=0),g===!0&&(s.fromBufferAttribute(L,z),S[U+V+4]=s.x,S[U+V+5]=s.y,S[U+V+6]=s.z,S[U+V+7]=0),v===!0&&(s.fromBufferAttribute(P,z),S[U+V+8]=s.x,S[U+V+9]=s.y,S[U+V+10]=s.z,S[U+V+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new te(_,b)},n.set(o,d),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function ug(i,e,t,n,s){let a=new WeakMap;function r(c){const h=s.render.frame,u=c.geometry,d=e.get(c,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const dg={[Fh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[al]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[Bh]:"CUSTOM_TONE_MAPPING"};function fg(i,e,t,n,s,a){const r=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new It;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));const u=new Zf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ie(h,u),f=new Al(-1,1,1,-1,0,1);let g=null,v=null,m=!1,p,y=null,x=[],_=!1,b=performance.now();this.setSize=function(S,M){r.setSize(S,M),o!==null&&o.setSize(S,M),l!==null&&l.setSize(S,M);for(let w=0;w<x.length;w++){const D=x[w];D.setSize&&D.setSize(S,M)}},this.setEffects=function(S){x=S,_=x.length>0&&x[0].isRenderPass===!0;const M=r.width,w=r.height;x.length>0&&o===null&&(o=new Un(M,w,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new Un(M,w,{type:On,depthBuffer:!1,stencilBuffer:!1}));const D=s===!0&&x.some(T=>T.needsDepthTexture===!0);D!==(r.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ui(M,w),a===!0&&(c.format=ti,c.type=ps)),r.dispose(),r.depthTexture=D?c:null,r.resolveDepthBuffer=D,r.storeMultisampledDepthBuffer=D);for(let T=0;T<x.length;T++){const C=x[T];C.setSize&&C.setSize(M,w),D&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,M){if(m||S.toneMapping===si&&x.length===0)return!1;if(y=M,M!==null){const w=M.width,D=M.height;(r.width!==w||r.height!==D)&&this.setSize(w,D)}return _===!1&&S.setRenderTarget(r),p=S.toneMapping,S.toneMapping=si,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=p,m=!0;const M=performance.now(),w=(M-b)/1e3;b=M;let D=r,T=o;for(let C=0;C<x.length;C++){const L=x[C];L.enabled!==!1&&(L.render(S,T,D,w),L.needsSwap!==!1&&(D=T,T=T===o?l:o))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,u.defines={},mt.getTransfer(g)===wt&&(u.defines.SRGB_TRANSFER="");const C=dg[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(y),S.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Ru=new rn,Cu=new Ui(1,1),Pu=new hu(1),Du=new eu,Lu=new Xd,Iu=new cu,Hc=[],Vc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),Yc=new Float32Array(4);function bs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Hc[s];if(a===void 0&&(a=new Float32Array(s),Hc[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _r(i,e){let t=Vc[e];t===void 0&&(t=new Int32Array(e),Vc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function _g(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Yc.set(n),i.uniformMatrix2fv(this.addr,!1,Yc),Kt(t,n)}}function vg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Xc.set(n),i.uniformMatrix3fv(this.addr,!1,Xc),Kt(t,n)}}function xg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),Kt(t,n)}}function yg(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function vr(i){return i.version===0&&(i.compareFunction=Jh,i.needsUpdate=!0),i}function Cg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=vr(Cu):a=Ru,t.setTexture2D(e||a,s)}function Pg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lu,s)}function Dg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vr(Pu):a=Iu,t.setTextureCube(e||a,s)}function Lg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Du,s)}function Ig(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return Mg;case 35674:return _g;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(i,e){i.uniform1fv(this.addr,e)}function Ug(i,e){const t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Fg(i,e){const t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){const t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function zg(i,e){const t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bg(i,e){const t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kg(i,e){const t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gg(i,e){i.uniform1iv(this.addr,e)}function Hg(i,e){i.uniform2iv(this.addr,e)}function Vg(i,e){i.uniform3iv(this.addr,e)}function Wg(i,e){i.uniform4iv(this.addr,e)}function Xg(i,e){i.uniform1uiv(this.addr,e)}function Yg(i,e){i.uniform2uiv(this.addr,e)}function qg(i,e){i.uniform3uiv(this.addr,e)}function Zg(i,e){i.uniform4uiv(this.addr,e)}function $g(i,e,t){const n=this.cache,s=e.length,a=_r(t,s);$t(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=vr(Cu):r=Ru;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function Kg(i,e,t){const n=this.cache,s=e.length,a=_r(t,s);$t(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Lu,a[r])}function Jg(i,e,t){const n=this.cache,s=e.length,a=_r(t,s);$t(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vr(Pu):r=Iu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function Qg(i,e,t){const n=this.cache,s=e.length,a=_r(t,s);$t(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Du,a[r])}function jg(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return zg;case 35675:return Bg;case 35676:return kg;case 5124:case 35670:return Gg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return Yg;case 36295:return qg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}class eM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ig(t.type)}}class tM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}}class nM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const jr=/(\w+)(\])?(\[|\.)?/g;function qc(i,e){i.seq.push(e),i.map[e.id]=e}function iM(i,e,t){const n=i.name,s=n.length;for(jr.lastIndex=0;;){const a=jr.exec(n),r=jr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){qc(t,c===void 0?new eM(o,i,e):new tM(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new nM(o),qc(t,u)),t=u}}}class er{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);iM(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Zc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const sM=37297;let aM=0;function rM(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const $c=new et;function oM(i){mt._getMatrix($c,mt.workingColorSpace,i);const e=`mat3( ${$c.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case rr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+rM(i.getShaderSource(e),o)}else return a}function lM(i,e){const t=oM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cM={[Fh]:"Linear",[Oh]:"Reinhard",[zh]:"Cineon",[al]:"ACESFilmic",[kh]:"AgX",[Gh]:"Neutral",[Bh]:"Custom"};function hM(i,e){const t=cM[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ga=new A;function uM(){mt.getLuminanceCoefficients(Ga);const i=Ga.x.toFixed(4),e=Ga.y.toFixed(4),t=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function fM(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pM(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Gs(i){return i!==""}function Jc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(mM,gM)}function gM(i,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qo(t)}const MM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(i){return i.replace(MM,_M)}function _M(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function eh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const vM={[Vs]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function xM(i){return vM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yM={[Di]:"ENVMAP_MODE_REFRACTION"};function SM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bM={[sl]:"ENVMAP_BLENDING_MULTIPLY",[hd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function wM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bM[i.combine]||"ENVMAP_BLENDING_NONE"}function EM(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=xM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=SM(t),u=wM(t),d=dM(t),f=fM(a),g=s.createProgram();let v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gs).join(`
`),m.length>0&&(m+=`
`)):(v=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),m=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?ct.tonemapping_pars_fragment:"",t.toneMapping!==si?hM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,lM("linearToOutputTexel",t.outputColorSpace),uM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),r=Qo(r),r=Jc(r,t),r=Qc(r,t),o=Qo(o),o=Jc(o,t),o=Qc(o,t),r=jc(r),o=jc(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=p+v+r,x=p+m+o,_=Zc(s,s.VERTEX_SHADER,y),b=Zc(s,s.FRAGMENT_SHADER,x);s.attachShader(g,_),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(b)||"",U=C.trim(),z=L.trim(),V=P.trim();let H=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,b);else{const Y=Kc(s,_,"vertex"),Q=Kc(s,b,"fragment");Mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+Y+`
`+Q)}else U!==""?Qe("WebGLProgram: Program Info Log:",U):(z===""||V==="")&&(K=!1);K&&(T.diagnostics={runnable:H,programLog:U,vertexShader:{log:z,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(_),s.deleteShader(b),M=new er(s,g),w=pM(s,g)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,sM)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}let TM=0;class AM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new RM(e),t.set(e,n)),n}}class RM{constructor(e){this.id=TM++,this.code=e,this.usedTimes=0}}function CM(i){return i===Ni||i===nr||i===ir}function PM(i,e,t,n,s,a){const r=new tu,o=new AM,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,D,T,C,L){const P=T.fog,U=C.geometry,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,H=e.get(M.envMap||z,V),K=d[M.type];let Y=n.precision;M.precision!==null&&(Y=n.getMaxPrecision(M.precision),Y!==M.precision&&Qe("WebGLProgram.getParameters:",M.precision,"not supported, using",Y,"instead."));const Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,he=Q!==void 0?Q.length:0;let ge=0;U.morphAttributes.position!==void 0&&(ge=1),U.morphAttributes.normal!==void 0&&(ge=2),U.morphAttributes.color!==void 0&&(ge=3);let Fe,W,ae,pe;if(K){const Pe=Hn[K];Fe=Pe.vertexShader,W=Pe.fragmentShader}else{Fe=M.vertexShader,W=M.fragmentShader;const Pe=o.getVertexShaderStage(M),lt=o.getFragmentShaderStage(M);o.update(M,Pe,lt),ae=Pe.id,pe=lt.id}const Te=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Le=C.isInstancedMesh===!0,We=C.isBatchedMesh===!0,Me=!!M.map,Ie=!!M.matcap,Be=!!H,ee=Be&&H.isPMREMTexture===!0,de=!!M.aoMap,oe=!!M.lightMap,Re=!!M.bumpMap&&M.wireframe===!1,_e=!!M.normalMap,Ze=!!M.displacementMap,ke=!!M.emissiveMap,it=!!M.metalnessMap,at=!!M.roughnessMap,pt=M.anisotropy>0,k=M.clearcoat>0,Ut=M.diffuseRoughness>0,ot=M.dispersion>0,bt=M.retroreflectivity>0,xe=M.iridescence>0,Rt=M.sheen>0,Ye=M.transmission>0,$e=pt&&!!M.anisotropyMap,I=k&&!!M.clearcoatMap,E=k&&!!M.clearcoatNormalMap,X=k&&!!M.clearcoatRoughnessMap,le=Ut&&!!M.diffuseRoughnessMap,se=xe&&!!M.iridescenceMap,ye=xe&&!!M.iridescenceThicknessMap,Se=Rt&&!!M.sheenColorMap,ne=Rt&&!!M.sheenRoughnessMap,O=!!M.specularMap,J=!!M.specularColorMap,ue=!!M.specularIntensityMap,N=Ye&&!!M.transmissionMap,$=Ye&&!!M.thicknessMap,re=!!M.gradientMap,me=!!M.alphaMap,Ae=M.alphaTest>0,Ce=!!M.alphaHash,Ke=!!M.extensions;let ce=si;M.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ce=i.toneMapping);const rt=ee?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,He={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:W,defines:M.defines,customVertexShaderID:ae,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Y,batching:We,batchingColor:We&&C._colorsTexture!==null,instancing:Le,instancingColor:Le&&C.instanceColor!==null,instancingMorph:Le&&C.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:Ie,envMap:Be,envMapMode:Be&&H.mapping,envMapPMREM:ee,envMapMaxLod:ee?rt.length-1:null,envMapSize:ee?rt[0].width:null,aoMap:de,lightMap:oe,bumpMap:Re,normalMap:_e,displacementMap:Ze,emissiveMap:ke,normalMapObjectSpace:_e&&M.normalMapType===pd,normalMapTangentSpace:_e&&M.normalMapType===sr,packedNormalMap:_e&&M.normalMapType===sr&&CM(M.normalMap.format),metalnessMap:it,roughnessMap:at,anisotropy:pt,anisotropyMap:$e,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:Ut,diffuseRoughnessMap:le,dispersion:ot,retroreflection:bt,iridescence:xe,iridescenceMap:se,iridescenceThicknessMap:ye,sheen:Rt,sheenColorMap:Se,sheenRoughnessMap:ne,specularMap:O,specularColorMap:J,specularIntensityMap:ue,transmission:Ye,transmissionMap:N,thicknessMap:$,gradientMap:re,opaque:M.transparent===!1&&M.blending===gi&&M.alphaToCoverage===!1,alphaMap:me,alphaTest:Ae,alphaHash:Ce,combine:M.combine,mapUv:Me&&f(M.map.channel),aoMapUv:de&&f(M.aoMap.channel),lightMapUv:oe&&f(M.lightMap.channel),bumpMapUv:Re&&f(M.bumpMap.channel),normalMapUv:_e&&f(M.normalMap.channel),displacementMapUv:Ze&&f(M.displacementMap.channel),emissiveMapUv:ke&&f(M.emissiveMap.channel),metalnessMapUv:it&&f(M.metalnessMap.channel),roughnessMapUv:at&&f(M.roughnessMap.channel),anisotropyMapUv:$e&&f(M.anisotropyMap.channel),clearcoatMapUv:I&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(M.sheenRoughnessMap.channel),specularMapUv:O&&f(M.specularMap.channel),specularColorMapUv:J&&f(M.specularColorMap.channel),specularIntensityMapUv:ue&&f(M.specularIntensityMap.channel),transmissionMapUv:N&&f(M.transmissionMap.channel),thicknessMapUv:$&&f(M.thicknessMap.channel),alphaMapUv:me&&f(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||pt),vertexNormals:!!U.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Me||me),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||U.attributes.normal===void 0&&_e===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ge,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===wt,decodeVideoTextureEmissive:ke&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ht,flipSided:M.side===dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ke&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&M.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function v(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)w.push(D),w.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(m(w,M),p(w,M)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function p(M,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function y(M){const w=d[M.type];let D;if(w){const T=Hn[w];D=Xf.clone(T.uniforms)}else D=M.uniforms;return D}function x(M,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new EM(i,w,M,s),c.push(D),h.set(w,D)),D}function _(M){if(--M.usedTimes===0){const w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){o.remove(M)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:x,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:S}}function DM(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function LM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nh(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,m,p){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=r(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=p),e++,y}function l(d,f,g,v,m,p,y){y.reversedDepth===!0&&(m=-m);const x=o(d,f,g,v,m,p);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):t.push(x)}function c(d,f,g,v,m,p){const y=o(d,f,g,v,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||LM),n.length>1&&n.sort(f||th),s.length>1&&s.sort(f||th)}function u(){for(let d=e,f=i.length;d<f;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function IM(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new nh,i.set(n,[r])):s>=a.length?(r=new nh,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function NM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new Ue};break;case"SpotLight":t={position:new A,direction:new A,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function UM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let FM=0;function OM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zM(i){const e=new NM,t=UM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new A,a=new je,r=new je;function o(c){let h=0,u=0,d=0,f=0,g=0,v=0,m=0,p=0,y=0,x=0,_=0,b=0,S=0,M=0,w=0,D=0;c.sort(OM);for(let C=0,L=c.length;C<L;C++){const P=c[C],U=P.color,z=P.intensity,V=P.distance;let H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ni?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*z,u+=U.g*z,d+=U.b*z;else if(P.isSunLight){const K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,Q=t.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=H;const he=Y.getViewportCount();for(let ge=0;ge<he;ge++)n.sunShadowMatrix[v+ge]=Y.getMatrix(ge),n.sunShadowCascade[v+ge]=Y._cascadeData[ge];v+=he,g++}n.sun[f]=K,f++}else if(P.isDirectionalLight){const K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,Q=t.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=K,m++}else if(P.isSpotLight){const K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(U).multiplyScalar(z),K.distance=V,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[y]=K;const Y=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,Y.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[y]=Y.matrix,P.castShadow){const Q=t.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=H,M++}y++}else if(P.isRectAreaLight){const K=e.get(P);K.color.copy(U).multiplyScalar(z),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=K,x++}else if(P.isPointLight){const K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){const Y=P.shadow,Q=t.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=K,p++}else if(P.isHemisphereLight){const K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(z),K.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[_]=K,_++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==p||T.spotLength!==y||T.rectAreaLength!==x||T.hemiLength!==_||T.numSunShadows!==g||T.numDirectionalShadows!==b||T.numPointShadows!==S||T.numSpotShadows!==M||T.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=x,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,T.sunLength=f,T.directionalLength=m,T.pointLength=p,T.spotLength=y,T.rectAreaLength=x,T.hemiLength=_,T.numSunShadows=g,T.numDirectionalShadows=b,T.numPointShadows=S,T.numSpotShadows=M,T.numSpotMaps=w,n.version=FM++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=0;const p=h.matrixWorldInverse;for(let y=0,x=c.length;y<x;y++){const _=c[y];if(_.isSunLight){const b=n.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),u++}else if(_.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(_.isSpotLight){const b=n.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(_.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),r.identity(),a.copy(_.matrixWorld),a.premultiply(p),r.extractRotation(a),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function ih(i){const e=new zM(i),t=[],n=[],s=[];function a(u){h.camera=u,t.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function BM(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new ih(i),e.set(s,[o])):a>=r.length?(o=new ih(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const kM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,HM=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],VM=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],sh=new je,Ns=new A,eo=new A;function WM(i,e,t){let n=new Qs;const s=new te,a=new te,r=new Ft,o=new Kf,l=new Jf,c={},h=t.maxTextureSize,u={[Pi]:dn,[dn]:Pi,[Ht]:Ht},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:kM,fragmentShader:GM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new It;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ie(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let p=this.type;this.render=function(S,M,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Xu&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);const D=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ci),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const P=p!==this.type;P&&M.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=S.length;U<z;U++){const V=S[U],H=V.shadow;if(H===void 0){Qe("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const K=H.getFrameExtents();s.multiply(K),a.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/K.x),s.x=a.x*K.x,H.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/K.y),s.y=a.y*K.y,H.mapSize.y=a.y));const Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Bs){if(V.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Un(s.x,s.y,{format:Ni,type:On,minFilter:hn,magFilter:hn,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new Ui(s.x,s.y,xn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=ri,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt}else V.isPointLight?(H.map=new Cl(s.x),H.map.depthTexture=new hu(s.x,Yn)):(H.map=new Un(s.x,s.y),H.map.depthTexture=new Ui(s.x,s.y,Yn)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=ri,this.type===Vs?(H.map.depthTexture.compareFunction=Y?Kh:$h,H.map.depthTexture.minFilter=hn,H.map.depthTexture.magFilter=hn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,w);const he=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let ge=0;ge<Q;ge++){const Fe=H.getCamera(ge);if(V.isPointLight){const W=H.camera,ae=H.matrix,pe=V.distance||W.far;pe!==W.far&&(W.far=pe,W.updateProjectionMatrix()),Ns.setFromMatrixPosition(V.matrixWorld),W.position.copy(Ns),eo.copy(W.position),eo.add(HM[ge]),W.up.copy(VM[ge]),W.lookAt(eo),W.updateMatrixWorld(),ae.makeTranslation(-Ns.x,-Ns.y,-Ns.z),sh.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),H._frustum.setFromProjectionMatrix(sh,W.coordinateSystem,W.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(H.map),i.clear());const W=H.getViewport(ge);r.set(a.x*W.x,a.y*W.y,a.x*W.z,a.y*W.w),L.viewport(r)}n=H.getFrustum(ge),_(M,w,Fe,V,he,this.type)}H.isPointLightShadow!==!0&&this.type===Bs&&y(H,w),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,T,C)};function y(S,M){const w=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Un(s.x,s.y,{format:Ni,type:On}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(M,null,w,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(M,null,w,f,v,null)}function x(S,M,w,D){let T=null;const C=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)T=C;else if(T=w.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const L=T.uuid,P=M.uuid;let U=c[L];U===void 0&&(U={},c[L]=U);let z=U[P];z===void 0&&(z=T.clone(),U[P]=z,M.addEventListener("dispose",b)),T=z}if(T.visible=M.visible,T.wireframe=M.wireframe,D===Bs?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:u[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=i.properties.get(T);L.light=w}return T}function _(S,M,w,D,T,C){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Bs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const U=e.update(S),z=S.material;if(Array.isArray(z)){const V=U.groups;for(let H=0,K=V.length;H<K;H++){const Y=V[H],Q=z[Y.materialIndex];if(Q&&Q.visible){const he=x(S,Q,D,C);S.onBeforeShadow(i,S,M,w,U,he,Y),i.renderBufferDirect(w,null,U,he,S,Y),S.onAfterShadow(i,S,M,w,U,he,Y)}}}else if(z.visible){const V=x(S,z,D,C);S.onBeforeShadow(i,S,M,w,U,V,null),i.renderBufferDirect(w,null,U,V,S,null),S.onAfterShadow(i,S,M,w,U,V,null)}}const P=S.children;for(let U=0,z=P.length;U<z;U++)_(P[U],M,w,D,T,C)}function b(S){S.target.removeEventListener("dispose",b);for(const w in c){const D=c[w],T=S.target.uuid;T in D&&(D[T].dispose(),delete D[T])}}}function XM(i,e){function t(){let N=!1;const $=new Ft;let re=null;const me=new Ft(0,0,0,0);return{setMask:function(Ae){re!==Ae&&!N&&(i.colorMask(Ae,Ae,Ae,Ae),re=Ae)},setLocked:function(Ae){N=Ae},setClear:function(Ae,Ce,Ke,ce,rt){rt===!0&&(Ae*=ce,Ce*=ce,Ke*=ce),$.set(Ae,Ce,Ke,ce),me.equals($)===!1&&(i.clearColor(Ae,Ce,Ke,ce),me.copy($))},reset:function(){N=!1,re=null,me.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,re=null,me=null,Ae=null;return{setReversed:function(Ce){if($!==Ce){const Ke=e.get("EXT_clip_control");Ce?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),$=Ce;const ce=Ae;Ae=null,this.setClear(ce)}},getReversed:function(){return $},setTest:function(Ce){Ce?fe(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(Ce){re!==Ce&&!N&&(i.depthMask(Ce),re=Ce)},setFunc:function(Ce){if($&&(Ce=wd[Ce]),me!==Ce){switch(Ce){case ho:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Ce}},setLocked:function(Ce){N=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,$&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){N=!1,re=null,me=null,Ae=null,$=!1}}}function s(){let N=!1,$=null,re=null,me=null,Ae=null,Ce=null,Ke=null,ce=null,rt=null;return{setTest:function(He){N||(He?fe(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(He){$!==He&&!N&&(i.stencilMask(He),$=He)},setFunc:function(He,Pe,lt){(re!==He||me!==Pe||Ae!==lt)&&(i.stencilFunc(He,Pe,lt),re=He,me=Pe,Ae=lt)},setOp:function(He,Pe,lt){(Ce!==He||Ke!==Pe||ce!==lt)&&(i.stencilOp(He,Pe,lt),Ce=He,Ke=Pe,ce=lt)},setLocked:function(He){N=He},setClear:function(He){rt!==He&&(i.clearStencil(He),rt=He)},reset:function(){N=!1,$=null,re=null,me=null,Ae=null,Ce=null,Ke=null,ce=null,rt=null}}}const a=new t,r=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],v=null,m=!1,p=null,y=null,x=null,_=null,b=null,S=null,M=null,w=new Ue(0,0,0),D=0,T=!1,C=null,L=null,P=null,U=null,z=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,K=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=K>=1):Y.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=K>=2);let Q=null,he={};const ge=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),W=new Ft().fromArray(ge),ae=new Ft().fromArray(Fe);function pe(N,$,re,me){const Ae=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(N,Ce),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<re;Ke++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D($+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Ce}const Te={};Te[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),r.setFunc($s),_e(!1),Ze(Xl),fe(i.CULL_FACE),oe(Ci);function fe(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Le(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function We(N,$){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[N]===$?!1:(i.bindFramebuffer(N,$),d[N]=$,!0)}function Me(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Ie(N,$){let re=g,me=!1;if(N){re=f.get($),re===void 0&&(re=[],f.set($,re));const Ae=N.textures;if(re.length!==Ae.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Ke=Ae.length;Ce<Ke;Ce++)re[Ce]=i.COLOR_ATTACHMENT0+Ce;re.length=Ae.length,me=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,me=!0);me&&i.drawBuffers(re)}function Be(N){return v!==N?(i.useProgram(N),v=N,!0):!1}const ee={[ss]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};ee[$u]=i.MIN,ee[Ku]=i.MAX;const de={[Ju]:i.ZERO,[Qu]:i.ONE,[ju]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[id]:i.DST_COLOR,[td]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[Uh]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[nd]:i.ONE_MINUS_DST_ALPHA,[rd]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(N,$,re,me,Ae,Ce,Ke,ce,rt,He){if(N===Ci){m===!0&&(Le(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),N!==Yu){if(N!==p||He!==T){if((y!==ss||b!==ss)&&(i.blendEquation(i.FUNC_ADD),y=ss,b=ss),He)switch(N){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Mt("WebGLState: Invalid blending: ",N);break}else switch(N){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yl:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",N);break}x=null,_=null,S=null,M=null,w.set(0,0,0),D=0,p=N,T=He}return}Ae=Ae||$,Ce=Ce||re,Ke=Ke||me,($!==y||Ae!==b)&&(i.blendEquationSeparate(ee[$],ee[Ae]),y=$,b=Ae),(re!==x||me!==_||Ce!==S||Ke!==M)&&(i.blendFuncSeparate(de[re],de[me],de[Ce],de[Ke]),x=re,_=me,S=Ce,M=Ke),(ce.equals(w)===!1||rt!==D)&&(i.blendColor(ce.r,ce.g,ce.b,rt),w.copy(ce),D=rt),p=N,T=!1}function Re(N,$){N.side===Ht?Le(i.CULL_FACE):fe(i.CULL_FACE);let re=N.side===dn;$&&(re=!re),_e(re),N.blending===gi&&N.transparent===!1?oe(Ci):oe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const me=N.stencilWrite;o.setTest(me),me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),it(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function Ze(N){N!==Vu?(fe(i.CULL_FACE),N!==L&&(N===Xl?i.cullFace(i.BACK):N===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),L=N}function ke(N){N!==P&&(H&&i.lineWidth(N),P=N)}function it(N,$,re){N?(fe(i.POLYGON_OFFSET_FILL),(U!==$||z!==re)&&(U=$,z=re,r.getReversed()&&($=-$,re=-re),i.polygonOffset($,re))):Le(i.POLYGON_OFFSET_FILL)}function at(N){N?fe(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function pt(N){N===void 0&&(N=i.TEXTURE0+V-1),Q!==N&&(i.activeTexture(N),Q=N)}function k(N,$,re){re===void 0&&(Q===null?re=i.TEXTURE0+V-1:re=Q);let me=he[re];me===void 0&&(me={type:void 0,texture:void 0},he[re]=me),(me.type!==N||me.texture!==$)&&(Q!==re&&(i.activeTexture(re),Q=re),i.bindTexture(N,$||Te[N]),me.type=N,me.texture=$)}function Ut(){const N=he[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(N){Mt("WebGLState:",N)}}function bt(){try{i.compressedTexImage3D(...arguments)}catch(N){Mt("WebGLState:",N)}}function xe(){try{i.texSubImage2D(...arguments)}catch(N){Mt("WebGLState:",N)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(N){Mt("WebGLState:",N)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Mt("WebGLState:",N)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Mt("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){Mt("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){Mt("WebGLState:",N)}}function X(){try{i.texImage2D(...arguments)}catch(N){Mt("WebGLState:",N)}}function le(){try{i.texImage3D(...arguments)}catch(N){Mt("WebGLState:",N)}}function se(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function ye(N,$){u[N]!==$&&(i.pixelStorei(N,$),u[N]=$)}function Se(N){W.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function ne(N){ae.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function O(N,$){let re=c.get($);re===void 0&&(re=new WeakMap,c.set($,re));let me=re.get(N);me===void 0&&(me=i.getUniformBlockIndex($,N.name),i.uniformBlockBinding($,me,me),re.set(N,me))}function J(N,$,re){const Ae=c.get($).get(N);l[Ae]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,re),l[Ae]=re)}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,he={},d={},l={},f=new WeakMap,g=[],v=null,m=!1,p=null,y=null,x=null,_=null,b=null,S=null,M=null,w=new Ue(0,0,0),D=0,T=!1,C=null,L=null,P=null,U=null,z=null,W.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:fe,disable:Le,bindFramebuffer:We,getBoundFramebuffer:Me,drawBuffers:Ie,useProgram:Be,setBlending:oe,setMaterial:Re,setFlipSided:_e,setCullFace:Ze,setLineWidth:ke,setPolygonOffset:it,setScissorTest:at,activeTexture:pt,bindTexture:k,unbindTexture:Ut,compressedTexImage2D:ot,compressedTexImage3D:bt,texImage2D:X,texImage3D:le,pixelStorei:ye,getParameter:se,updateUBOMapping:O,uniformBlockBinding:J,texStorage2D:I,texStorage3D:E,texSubImage2D:xe,texSubImage3D:Rt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:$e,scissor:Se,viewport:ne,reset:ue}}function YM(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,u=new Set;let d;const f=new WeakMap,g=new Set,v=new FinalizationRegistry(I=>g.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return m?new OffscreenCanvas(I,E):or("canvas")}function y(I,E,X){let le=1;const se=$e(I);if((se.width>X||se.height>X)&&(le=X/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ye=Math.floor(le*se.width),Se=Math.floor(le*se.height);d===void 0&&(d=p(ye,Se));const ne=E?p(ye,Se):d;return ne.width=ye,ne.height=Se,ne.getContext("2d").drawImage(I,0,0,ye,Se),Qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ye+"x"+Se+")."),ne}else return"data"in I&&Qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function x(I){return I.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,E,X,le,se,ye=!1){if(I!==null){if(i[I]!==void 0)return i[I];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Se;le&&(Se=e.get("EXT_texture_norm16"),Se||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=E;if(E===i.RED&&(X===i.FLOAT&&(ne=i.R32F),X===i.HALF_FLOAT&&(ne=i.R16F),X===i.UNSIGNED_BYTE&&(ne=i.R8),X===i.UNSIGNED_SHORT&&Se&&(ne=Se.R16_EXT),X===i.SHORT&&Se&&(ne=Se.R16_SNORM_EXT)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.R8UI),X===i.UNSIGNED_SHORT&&(ne=i.R16UI),X===i.UNSIGNED_INT&&(ne=i.R32UI),X===i.BYTE&&(ne=i.R8I),X===i.SHORT&&(ne=i.R16I),X===i.INT&&(ne=i.R32I)),E===i.RG&&(X===i.FLOAT&&(ne=i.RG32F),X===i.HALF_FLOAT&&(ne=i.RG16F),X===i.UNSIGNED_BYTE&&(ne=i.RG8),X===i.UNSIGNED_SHORT&&Se&&(ne=Se.RG16_EXT),X===i.SHORT&&Se&&(ne=Se.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RG8UI),X===i.UNSIGNED_SHORT&&(ne=i.RG16UI),X===i.UNSIGNED_INT&&(ne=i.RG32UI),X===i.BYTE&&(ne=i.RG8I),X===i.SHORT&&(ne=i.RG16I),X===i.INT&&(ne=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),X===i.UNSIGNED_INT&&(ne=i.RGB32UI),X===i.BYTE&&(ne=i.RGB8I),X===i.SHORT&&(ne=i.RGB16I),X===i.INT&&(ne=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),X===i.UNSIGNED_INT&&(ne=i.RGBA32UI),X===i.BYTE&&(ne=i.RGBA8I),X===i.SHORT&&(ne=i.RGBA16I),X===i.INT&&(ne=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_SHORT&&Se&&(ne=Se.RGB16_EXT),X===i.SHORT&&Se&&(ne=Se.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),E===i.RGBA){const O=ye?rr:mt.getTransfer(se);X===i.FLOAT&&(ne=i.RGBA32F),X===i.HALF_FLOAT&&(ne=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ne=O===wt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Se&&(ne=Se.RGBA16_EXT),X===i.SHORT&&Se&&(ne=Se.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function M(I,E){let X;return I?E===null||E===Yn||E===ps?X=i.DEPTH24_STENCIL8:E===xn?X=i.DEPTH32F_STENCIL8:E===Ks&&(X=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Yn||E===ps?X=i.DEPTH_COMPONENT24:E===xn?X=i.DEPTH_COMPONENT32F:E===Ks&&(X=i.DEPTH_COMPONENT16),X}function w(I,E){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==kt&&I.minFilter!==hn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function D(I){const E=new WeakRef(I);n.get(I).__ref=E,g.add(E),v.register(I,E,E)}function T(I){const E=n.get(I).__ref;E!==void 0&&(g.delete(E),v.unregister(E))}function C(I){P(I.target)}function L(I){U(I.target)}function P(I){I.removeEventListener("dispose",C),T(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function U(I){I.removeEventListener("dispose",L),T(I),K(I)}function z(){for(const I of g){const E=I.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):P(E))}g.clear(),u.clear()}function V(I){const E=n.get(I);if(E.__webglInit===void 0)return;const X=I.source,le=f.get(X);if(le){const se=le[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&H(I),Object.keys(le).length===0&&f.delete(X)}n.remove(I)}function H(I){const E=n.get(I);i.deleteTexture(E.__webglTexture);const X=I.source,le=f.get(X);delete le[E.__cacheKey],r.memory.textures--}function K(I){const E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();const X=I.depthTexture;if(X&&X.renderTarget===I&&P(X),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(E.__webglFramebuffer[se]))for(let ye=0;ye<E.__webglFramebuffer[se].length;ye++)i.deleteFramebuffer(E.__webglFramebuffer[se][ye]);else i.deleteFramebuffer(E.__webglFramebuffer[se]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[se])}else{if(Array.isArray(E.__webglFramebuffer))for(let se=0;se<E.__webglFramebuffer.length;se++)i.deleteFramebuffer(E.__webglFramebuffer[se]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let se=0;se<E.__webglColorRenderbuffer.length;se++)E.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[se]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const le=I.textures;for(let se=0,ye=le.length;se<ye;se++){const Se=n.get(le[se]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),r.memory.textures--),n.remove(le[se])}n.remove(I)}let Y=0;function Q(){Y=0}function he(){return Y}function ge(I){Y=I}function Fe(){const I=Y;return I>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,I}function W(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ae(I,E){const X=n.get(I);if(I.isVideoTexture&&Rt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){const le=I.image;if(le===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(X,I,E);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function pe(I,E){const X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){oe(X,I,E);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function Te(I,E){const X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){oe(X,I,E);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function fe(I,E){const X=n.get(I);if(I.version>0&&X.__version!==I.version){Re(X,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}const Le={[Li]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},We={[kt]:i.NEAREST,[br]:i.NEAREST_MIPMAP_NEAREST,[Zl]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[dd]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Me={[gd]:i.NEVER,[Jh]:i.ALWAYS,[Md]:i.LESS,[$h]:i.LEQUAL,[_d]:i.EQUAL,[Kh]:i.GEQUAL,[vd]:i.GREATER,[xd]:i.NOTEQUAL};function Ie(I,E){let X=E.magFilter,le=E.minFilter;if(E.type===xn&&E.format!==ri&&E.format!==ti&&e.has("OES_texture_float_linear")===!1&&((X!==kt||le!==kt&&le!==br)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=kt,le=le!==kt&&le!==hn&&E.mipmaps.length>0?br:kt),i.texParameteri(I,i.TEXTURE_WRAP_S,Le[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Le[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Le[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,We[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,We[le]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kt||E.minFilter!==Zl&&E.minFilter!==Ii||E.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Be(I,E){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C),D(E));const le=E.source;let se=f.get(le);se===void 0&&(se={},f.set(le,se));const ye=W(E);if(ye!==I.__cacheKey){se[ye]===void 0&&(se[ye]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,X=!0),se[ye].usedTimes++;const Se=se[I.__cacheKey];Se!==void 0&&(se[I.__cacheKey].usedTimes--,Se.usedTimes===0&&H(E)),I.__cacheKey=ye,I.__webglTexture=se[ye].texture}return X}function ee(I,E,X){return Math.floor(Math.floor(I/X)/E)}function de(I,E,X,le){const ye=I.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,le,E.data);else{ye.sort((ue,N)=>ue.start-N.start);let Se=0;for(let ue=1;ue<ye.length;ue++){const N=ye[Se],$=ye[ue],re=N.start+N.count,me=ee($.start,E.width,4),Ae=ee(N.start,E.width,4);$.start<=re+1&&me===Ae&&ee($.start+$.count-1,E.width,4)===me?N.count=Math.max(N.count,$.start+$.count-N.start):(++Se,ye[Se]=$)}ye.length=Se+1;const ne=t.getParameter(i.UNPACK_ROW_LENGTH),O=t.getParameter(i.UNPACK_SKIP_PIXELS),J=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ue=0,N=ye.length;ue<N;ue++){const $=ye[ue],re=Math.floor($.start/4),me=Math.ceil($.count/4),Ae=re%E.width,Ce=Math.floor(re/E.width),Ke=me,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Ce,Ke,ce,X,le,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,O),t.pixelStorei(i.UNPACK_SKIP_ROWS,J)}}function oe(I,E,X){let le=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=i.TEXTURE_3D);const se=Be(I,E),ye=E.source;t.bindTexture(le,I.__webglTexture,i.TEXTURE0+X);const Se=n.get(ye);if(ye.version!==Se.__version||se===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ce=mt.getPrimaries(mt.workingColorSpace),rt=E.colorSpace===Vn?null:mt.getPrimaries(E.colorSpace),He=E.colorSpace===Vn||ce===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let O=y(E.image,!1,s.maxTextureSize);O=Ye(E,O);const J=a.convert(E.format,E.colorSpace),ue=a.convert(E.type);let N=S(E.internalFormat,J,ue,E.normalized,E.colorSpace,E.isVideoTexture);Ie(le,E);let $;const re=E.mipmaps,me=E.isVideoTexture!==!0,Ae=Se.__version===void 0||se===!0,Ce=ye.dataReady,Ke=w(E,O);if(E.isDepthTexture)N=M(E.format===ti,E.type),Ae&&(me?t.texStorage2D(i.TEXTURE_2D,1,N,O.width,O.height):t.texImage2D(i.TEXTURE_2D,0,N,O.width,O.height,0,J,ue,null));else if(E.isDataTexture)if(re.length>0){me&&Ae&&t.texStorage2D(i.TEXTURE_2D,Ke,N,re[0].width,re[0].height);for(let ce=0,rt=re.length;ce<rt;ce++)$=re[ce],me?Ce&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,$.width,$.height,J,ue,$.data):t.texImage2D(i.TEXTURE_2D,ce,N,$.width,$.height,0,J,ue,$.data);E.generateMipmaps=!1}else me?(Ae&&t.texStorage2D(i.TEXTURE_2D,Ke,N,O.width,O.height),Ce&&de(E,O,J,ue)):t.texImage2D(i.TEXTURE_2D,0,N,O.width,O.height,0,J,ue,O.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){me&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,N,re[0].width,re[0].height,O.depth);for(let ce=0,rt=re.length;ce<rt;ce++)if($=re[ce],E.format!==Wn)if(J!==null)if(me){if(Ce)if(E.layerUpdates.size>0){const He=Oc($.width,$.height,E.format,E.type);for(const Pe of E.layerUpdates){const lt=$.data.subarray(Pe*He/$.data.BYTES_PER_ELEMENT,(Pe+1)*He/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Pe,$.width,$.height,1,J,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,$.width,$.height,O.depth,J,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,N,$.width,$.height,O.depth,0,$.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,$.width,$.height,O.depth,J,ue,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,N,$.width,$.height,O.depth,0,J,ue,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{me&&Ae&&t.texStorage2D(i.TEXTURE_2D,Ke,N,re[0].width,re[0].height);for(let ce=0,rt=re.length;ce<rt;ce++)$=re[ce],E.format!==Wn?J!==null?me?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,$.width,$.height,J,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,N,$.width,$.height,0,$.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ce&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,$.width,$.height,J,ue,$.data):t.texImage2D(i.TEXTURE_2D,ce,N,$.width,$.height,0,J,ue,$.data)}else if(E.isDataArrayTexture)if(me){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,N,O.width,O.height,O.depth),Ce)if(E.layerUpdates.size>0){const ce=Oc(O.width,O.height,E.format,E.type);for(const rt of E.layerUpdates){const He=O.data.subarray(rt*ce/O.data.BYTES_PER_ELEMENT,(rt+1)*ce/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,O.width,O.height,1,J,ue,He)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,J,ue,O.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,O.width,O.height,O.depth,0,J,ue,O.data);else if(E.isData3DTexture)me?(Ae&&t.texStorage3D(i.TEXTURE_3D,Ke,N,O.width,O.height,O.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,J,ue,O.data)):t.texImage3D(i.TEXTURE_3D,0,N,O.width,O.height,O.depth,0,J,ue,O.data);else if(E.isFramebufferTexture){if(Ae)if(me)t.texStorage2D(i.TEXTURE_2D,Ke,N,O.width,O.height);else{let ce=O.width,rt=O.height;for(let He=0;He<Ke;He++)t.texImage2D(i.TEXTURE_2D,He,N,ce,rt,0,J,ue,null),ce>>=1,rt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),O.hasAttribute("drawable")||O.setAttribute("drawable",""),O.parentNode!==ce){ce.appendChild(O),u.add(E),ce.onpaint=lt=>{const Vt=lt.changedElements;for(const Tn of u)Vt.includes(Tn.image)&&(Tn.needsUpdate=!0)},ce.requestPaint();return}let rt;try{rt=ce.getElementImageDefaultSize(O)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ce.requestPaint();return}const He=Math.ceil(rt.width),Pe=Math.ceil(rt.height);if(He===0||Pe===0)return;(Ae||I.__width!==He||I.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=He,I.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,O,{width:He,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(me&&Ae){const ce=$e(re[0]);t.texStorage2D(i.TEXTURE_2D,Ke,N,ce.width,ce.height)}for(let ce=0,rt=re.length;ce<rt;ce++)$=re[ce],me?Ce&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J,ue,$):t.texImage2D(i.TEXTURE_2D,ce,N,J,ue,$);E.generateMipmaps=!1}else if(me){if(Ae){const ce=$e(O);t.texStorage2D(i.TEXTURE_2D,Ke,N,ce.width,ce.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J,ue,O)}else t.texImage2D(i.TEXTURE_2D,0,N,J,ue,O);x(E)&&E.mipmapsAutoUpdate===!0&&_(le),Se.__version=ye.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Re(I,E,X){if(E.image.length!==6)return;const le=Be(I,E),se=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);const ye=n.get(se);if(se.version!==ye.__version||le===!0){t.activeTexture(i.TEXTURE0+X);const Se=mt.getPrimaries(mt.workingColorSpace),ne=E.colorSpace===Vn?null:mt.getPrimaries(E.colorSpace),O=E.colorSpace===Vn||Se===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);const J=E.isCompressedTexture||E.image[0].isCompressedTexture,ue=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Pe=0;Pe<6;Pe++)!J&&!ue?N[Pe]=y(E.image[Pe],!0,s.maxCubemapSize):N[Pe]=ue?E.image[Pe].image:E.image[Pe],N[Pe]=Ye(E,N[Pe]);const $=N[0],re=a.convert(E.format,E.colorSpace),me=a.convert(E.type);let Ae=S(E.internalFormat,re,me,E.normalized,E.colorSpace);const Ce=E.isVideoTexture!==!0,Ke=ye.__version===void 0||le===!0,ce=se.dataReady;let rt=w(E,$);Ie(i.TEXTURE_CUBE_MAP,E);let He;if(E.isDepthTexture){if(Ae=M(E.format===ti,E.type),Ke)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,$.width,$.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,$.width,$.height,0,re,me,null)}else if(J){Ce&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ae,$.width,$.height);for(let Pe=0;Pe<6;Pe++){He=N[Pe].mipmaps;for(let lt=0;lt<He.length;lt++){const Vt=He[lt];E.format!==Wn?re!==null?Ce?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,0,0,Vt.width,Vt.height,re,Vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,Ae,Vt.width,Vt.height,0,Vt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,0,0,Vt.width,Vt.height,re,me,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,Ae,Vt.width,Vt.height,0,re,me,Vt.data)}}}else{if(He=E.mipmaps,Ce&&Ke){He.length>0&&rt++;const Pe=$e(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ae,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(ue){Ce?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,N[Pe].width,N[Pe].height,re,me,N[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,N[Pe].width,N[Pe].height,0,re,me,N[Pe].data);for(let lt=0;lt<He.length;lt++){const Tn=He[lt].image[Pe].image;Ce?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,0,0,Tn.width,Tn.height,re,me,Tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,Ae,Tn.width,Tn.height,0,re,me,Tn.data)}}else{Ce?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,re,me,N[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,re,me,N[Pe]);for(let lt=0;lt<He.length;lt++){const Vt=He[lt];Ce?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,0,0,re,me,Vt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,Ae,re,me,Vt.image[Pe])}}}x(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ye.__version=se.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function _e(I,E,X,le,se,ye){const Se=a.convert(X.format,X.colorSpace),ne=a.convert(X.type),O=S(X.internalFormat,Se,ne,X.normalized,X.colorSpace),J=n.get(E),ue=n.get(X);if(ue.__renderTarget=E,!J.__hasExternalTextures){const N=Math.max(1,E.width>>ye),$=Math.max(1,E.height>>ye);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ye,O,N,$,E.depth,0,Se,ne,null):t.texImage2D(se,ye,O,N,$,0,Se,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,se,ue.__webglTexture,0,bt(E)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,se,ue.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(I,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){const le=E.depthTexture,se=le&&le.isDepthTexture?le.type:null,ye=M(E.stencilBuffer,se),Se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(E),ye,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(E),ye,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ye,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,I)}else{const le=E.textures;for(let se=0;se<le.length;se++){const ye=le[se],Se=a.convert(ye.format,ye.colorSpace),ne=a.convert(ye.type),O=S(ye.internalFormat,Se,ne,ye.normalized,ye.colorSpace);xe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(E),O,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(E),O,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,O,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(I,E,X){const le=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=n.get(E.depthTexture);se.__renderTarget=E;const ye=le?E.depthTexture.image[0]:E.depthTexture.image;(!se.__webglTexture||ye.width!==E.width||ye.height!==E.height)&&(ye.width=E.width,ye.height=E.height,E.depthTexture.needsUpdate=!0),le?fe(E.depthTexture,0):ae(E.depthTexture,0);const Se=se.__webglTexture,ne=bt(E),O=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,J=E.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ri)xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,O,Se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,J,O,Se,0);else if(E.depthTexture.format===ti)xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,O,Se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,J,O,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(I){const E=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const le=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){const se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=le}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let le=0;le<6;le++)ke(E.__webglFramebuffer[le],I,le);else I.texture.mipmaps.length>0?ke(E.__webglFramebuffer[0],I,0):ke(E.__webglFramebuffer,I,0);else if(X){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=i.createRenderbuffer(),Ze(E.__webglDepthbuffer[le],I,!1);else{const se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ye)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ze(E.__webglDepthbuffer,I,!1);else{const se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(I,E,X){const le=n.get(I);E!==void 0&&_e(le.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&it(I)}function pt(I){const E=I.texture,X=n.get(I),le=n.get(E);I.addEventListener("dispose",L),D(I);const se=I.textures,ye=I.isWebGLCubeRenderTarget===!0,Se=se.length>1;if(Se||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=E.version,r.memory.textures++),ye){X.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(E.mipmaps.length>0){X.__webglFramebuffer[ne]=[];for(let O=0;O<E.mipmaps.length;O++)X.__webglFramebuffer[ne][O]=i.createFramebuffer()}else X.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let ne=0;ne<E.mipmaps.length;ne++)X.__webglFramebuffer[ne]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ne=0,O=se.length;ne<O;ne++){const J=n.get(se[ne]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&xe(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ne=0;ne<se.length;ne++){const O=se[ne];X.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ne]);const J=a.convert(O.format,O.colorSpace),ue=a.convert(O.type),N=S(O.internalFormat,J,ue,O.normalized,O.colorSpace,I.isXRRenderTarget===!0),$=bt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,X.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,E);for(let ne=0;ne<6;ne++)if(E.mipmaps.length>0)for(let O=0;O<E.mipmaps.length;O++)_e(X.__webglFramebuffer[ne][O],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,O);else _e(X.__webglFramebuffer[ne],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);x(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ne=0,O=se.length;ne<O;ne++){const J=se[ne],ue=n.get(J);let N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,ue.__webglTexture),Ie(N,J),_e(X.__webglFramebuffer,I,J,i.COLOR_ATTACHMENT0+ne,N,0),x(J)&&_(N)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,le.__webglTexture),Ie(ne,E),E.mipmaps.length>0)for(let O=0;O<E.mipmaps.length;O++)_e(X.__webglFramebuffer[O],I,E,i.COLOR_ATTACHMENT0,ne,O);else _e(X.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,ne,0);x(E)?_(ne):E.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&it(I)}function k(I){const E=I.textures;for(let X=0,le=E.length;X<le;X++){const se=E[X];if(x(se)&&se.mipmapsAutoUpdate===!0){const ye=b(I),Se=n.get(se).__webglTexture;t.bindTexture(ye,Se),_(ye),t.unbindTexture()}}}const Ut=[];function ot(I){if(I.samples>0){if(xe(I)===!1){const E=I.textures,X=I.width,le=I.height;let se=i.COLOR_BUFFER_BIT;const ye=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(I),ne=E.length>1;if(ne)for(let J=0;J<E.length;J++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let J=0;J<E.length;J++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[J]);const ue=n.get(E[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,X,le,0,0,X,le,se,i.NEAREST),l===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+J),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ut.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let J=0;J<E.length;J++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,Se.__webglColorRenderbuffer[J]);const ue=n.get(E[J]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function bt(I){return Math.min(s.maxSamples,I.samples)}function xe(I){const E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Rt(I){const E=r.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Ye(I,E){const X=I.colorSpace,le=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==ar&&X!==Vn&&(mt.getTransfer(X)===wt?(le!==Wn||se!==vn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",X)),E}function $e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=Q,this.getTextureUnits=he,this.setTextureUnits=ge,this.setTexture2D=ae,this.setTexture2DArray=pe,this.setTexture3D=Te,this.setTextureCube=fe,this.rebindTextures=at,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=xe,this.dispose=z}function qM(i,e){function t(n,s=Vn){let a;const r=mt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===qh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===Wn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===$a||n===Ka||n===Ja||n===Qa)if(r===wt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===$a)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===$a)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===xo||n===yo||n===So)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===vo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===wo||n===Eo||n===To||n===Ao||n===nr||n===Ro)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===bo||n===wo)return r===wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Eo)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return a.COMPRESSED_R11_EAC;if(n===Ao)return a.COMPRESSED_SIGNED_R11_EAC;if(n===nr)return a.COMPRESSED_RG11_EAC;if(n===Ro)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Co||n===Po||n===Do||n===Lo||n===Io||n===No||n===Uo||n===Fo||n===Oo||n===zo||n===Bo||n===ko||n===Go||n===Ho)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Co)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return r===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Wo||n===Xo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Vo)return r===wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===qo||n===ir||n===Zo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Yo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ir)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const ZM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$M=`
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

}`;class KM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fn({vertexShader:ZM,fragmentShader:$M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ie(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class JM extends _i{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new KM,p={},y=t.getContextAttributes();let x=null,_=null;const b=[],S=[],M=new te;let w=null,D=null;const T=new _n;T.viewport=new Ft;const C=new _n;C.viewport=new Ft;const L=[T,C],P=new sp;let U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ae=b[W];return ae===void 0&&(ae=new Lr,b[W]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(W){let ae=b[W];return ae===void 0&&(ae=new Lr,b[W]=ae),ae.getGripSpace()},this.getHand=function(W){let ae=b[W];return ae===void 0&&(ae=new Lr,b[W]=ae),ae.getHandSpace()};function V(W){const ae=S.indexOf(W.inputSource);if(ae===-1)return;const pe=b[ae];pe!==void 0&&(pe.update(W.inputSource,W.frame,c||r),pe.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let W=0;W<b.length;W++){const ae=S[W];ae!==null&&(S[W]=null,b[W].disconnect(ae))}U=null,z=null,m.reset();for(const W in p)delete p[W];if(e.setRenderTarget(x),f=null,d=null,u=null,s=null,_=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),D!==null){const W=D.camera;W.fov=D.fov,W.zoom=D.zoom,W.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Te=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=y.stencil?ti:ri,Te=y.stencil?ps:Yn);const Le={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Un(d.textureWidth,d.textureHeight,{format:Wn,type:vn,depthTexture:new Ui(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Un(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(W){for(let ae=0;ae<W.removed.length;ae++){const pe=W.removed[ae],Te=S.indexOf(pe);Te>=0&&(S[Te]=null,b[Te].disconnect(pe))}for(let ae=0;ae<W.added.length;ae++){const pe=W.added[ae];let Te=S.indexOf(pe);if(Te===-1){for(let Le=0;Le<b.length;Le++)if(Le>=S.length){S.push(pe),Te=Le;break}else if(S[Le]===null){S[Le]=pe,Te=Le;break}if(Te===-1)break}const fe=b[Te];fe&&fe.connect(pe)}}function Y(W,ae){ae===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ae.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ae=W.near,pe=W.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),P.near=C.near=T.near=ae,P.far=C.far=T.far=pe,(U!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,z=P.far),P.layers.mask=W.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;const Te=W.parent,fe=P.cameras;Y(P,Te);for(let Le=0;Le<fe.length;Le++)Y(fe[Le],Te);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),D===null&&W.isPerspectiveCamera&&(D={camera:W,fov:W.fov,zoom:W.zoom}),Q(W,P,Te)};function Q(W,ae,pe){pe===null?W.matrix.copy(ae.matrixWorld):(W.matrix.copy(pe.matrixWorld),W.matrix.invert(),W.matrix.multiply(ae.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ms*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(W){return p[W]};let he=null;function ge(W,ae){if(h=ae.getViewerPose(c||r),g=ae,h!==null){const pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Te=!1;pe.length!==P.cameras.length&&(P.cameras.length=0,Te=!0);for(let Me=0;Me<pe.length;Me++){const Ie=pe[Me];let Be=null;if(f!==null)Be=f.getViewport(Ie);else{const de=u.getViewSubImage(d,Ie);Be=de.viewport,Me===0&&(e.setRenderTargetTextures(_,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(_))}let ee=L[Me];ee===void 0&&(ee=new _n,ee.layers.enable(Me),ee.viewport=new Ft,L[Me]=ee),ee.matrix.fromArray(Ie.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ie.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Be.x,Be.y,Be.width,Be.height),Me===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Te===!0&&P.cameras.push(ee)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Me=u.getDepthInformation(pe[0]);Me&&Me.isValid&&Me.texture&&m.init(Me,s.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Me=0;Me<pe.length;Me++){const Ie=pe[Me].camera;if(Ie){let Be=p[Ie];Be||(Be=new uu,p[Ie]=Be);const ee=u.getCameraImage(Ie);Be.sourceTexture=ee}}}}for(let pe=0;pe<b.length;pe++){const Te=S[pe],fe=b[pe];Te!==null&&fe!==void 0&&fe.update(Te,ae,c||r)}he&&he(W,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}const Fe=new bu;Fe.setAnimationLoop(ge),this.setAnimationLoop=function(W){he=W},this.dispose=function(){}}}const QM=new je,Nu=new et;Nu.set(-1,0,0,0,1,0,0,0,1);function jM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(_)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e_(i,e,t,n){let s={},a={};function r(y,x){const _=x.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,x){let _=s[y.id];_===void 0&&(g(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));const b=x.program;n.updateUBOMapping(y,b);const S=e.render.frame;a[y.id]!==S&&(c(y),a[y.id]=S)}function l(y){const x=i.createBuffer(),_=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(y){const x=s[y.id],_=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,M=_.length;S<M;S++){const w=_[S];if(Array.isArray(w))for(let D=0,T=w.length;D<T;D++)h(w[D],S,D,b);else h(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,x,_,b){if(d(y,x,_,b)===!0){const S=y.__offset,M=y.value;if(Array.isArray(M)){let w=0;for(let D=0;D<M.length;D++){const T=M[D],C=v(T,!0);u(T,y.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,x,_){typeof y=="number"||typeof y=="boolean"?x[_]=y:y.isMatrix3?(x[_]=y.elements[0],x[_+1]=y.elements[1],x[_+2]=y.elements[2],x[_+3]=0,x[_+4]=y.elements[3],x[_+5]=y.elements[4],x[_+6]=y.elements[5],x[_+7]=0,x[_+8]=y.elements[6],x[_+9]=y.elements[7],x[_+10]=y.elements[8],x[_+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-_),_):y.toArray(x,_)}function d(y,x,_,b){const S=y.value,M=x+"_"+_;if(Array.isArray(S)){b[M]===void 0&&(b[M]=[]);const w=b[M];let D=!1;for(let T=0;T<S.length;T++)f(S[T],w,T)===!0&&(D=!0);return D}return f(S,b,M)}function f(y,x,_){if(x[_]===void 0)return typeof y=="number"||typeof y=="boolean"?x[_]=y:ArrayBuffer.isView(y)?x[_]=y.slice():x[_]=y.clone(),!0;{const b=x[_];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return x[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function g(y){const x=y.uniforms;let _=0;const b=16;for(let M=0,w=x.length;M<w;M++){const D=Array.isArray(x[M])?x[M]:[x[M]];for(let T=0,C=D.length;T<C;T++){const L=D[T],P=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(x[M])||Array.isArray(L.value);let z=_;for(let H=0,K=P.length;H<K;H++){const Y=P[H],Q=v(Y,U),he=_%b,ge=he%Q.boundary,Fe=he+ge;_+=ge,Fe!==0&&b-Fe<Q.storage&&(_+=b-Fe),H===0&&(z=_),_+=Q.storage}const V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((_-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}const S=_%b;return S>0&&(_+=b-S),y.__size=_,y.__cache={},this}function v(y,x){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){const x=y.target;x.removeEventListener("dispose",m),i.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);s={},a={}}return{bind:r,update:o,dispose:p}}const t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gn=null;function n_(){return Gn===null&&(Gn=new lu(t_,16,16,Ni,On),Gn.name="DFG_LUT",Gn.minFilter=hn,Gn.magFilter=hn,Gn.wrapS=Ln,Gn.wrapT=Ln,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}class i_{constructor(e={}){const{canvas:t=Sd(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const v=f,m=new Set([dl,ul,hl]),p=new Set([vn,Yn,Ks,ps,ol,ll]),y=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,S=null;const M=[],w=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,L=null,P=null,U=null,z=null;this._outputColorSpace=pn;let V=0,H=0,K=null,Y=-1,Q=null;const he=new Ft,ge=new Ft;let Fe=null;const W=new Ue(0);let ae=0,pe=t.width,Te=t.height,fe=1,Le=null,We=null;const Me=new Ft(0,0,pe,Te),Ie=new Ft(0,0,pe,Te);let Be=!1;const ee=new Qs,de=new vl;let oe=!1,Re=!1;const _e=new je,Ze=new A,ke=new Ft,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function pt(){return K===null?fe:1}let k=n;function Ut(R,G){return t.getContext(R,G)}let ot,bt,xe,Rt,Ye,$e,I,E,X,le,se,ye,Se,ne,O,J,ue,N,$,re,me,Ae,Ce;try{const R={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${il}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),k===null){const G="webgl2";if(k=Ut(G,R),k===null)throw Ut(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(R){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Mt("WebGLRenderer: "+R.message),R}function Ke(){ot=new rg(k),ot.init(),me=new qM(k,ot),bt=new $m(k,ot,e,me),xe=new XM(k,ot),bt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),P=k.createFramebuffer(),U=k.createFramebuffer(),z=k.createFramebuffer(),Rt=new cg(k),Ye=new DM,$e=new YM(k,ot,xe,Ye,bt,me,Rt),I=new ag(T),E=new op(k),Ae=new qm(k,E),X=new og(k,E,Rt,Ae),le=new ug(k,X,E,Ae,Rt),N=new hg(k,bt,$e),O=new Km(Ye),se=new PM(T,I,ot,bt,Ae,O),ye=new jM(T,Ye),Se=new IM,ne=new BM(ot),ue=new Ym(T,I,xe,le,g,l),J=new WM(T,le,bt),Ce=new e_(k,Rt,bt,xe),$=new Zm(k,ot,Rt),re=new lg(k,ot,Rt),Rt.programs=se.programs,T.capabilities=bt,T.extensions=ot,T.properties=Ye,T.renderLists=Se,T.shadowMap=J,T.state=xe,T.info=Rt}v!==vn&&(D=new fg(v,t.width,t.height,o,s,a));const ce=new JM(T,k);this.xr=ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(R){R===void 0||R===fe||(fe=R,this.setSize(pe,Te,!1))},this.getSize=function(R){return R.set(pe,Te)},this.setSize=function(R,G,j=!0){if(ce.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=R,Te=G,t.width=Math.floor(R*fe),t.height=Math.floor(G*fe),j===!0&&(t.style.width=R+"px",t.style.height=G+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(pe*fe,Te*fe).floor()},this.setDrawingBufferSize=function(R,G,j){pe=R,Te=G,fe=j,t.width=Math.floor(R*j),t.height=Math.floor(G*j),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(v===vn){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(he)},this.getViewport=function(R){return R.copy(Me)},this.setViewport=function(R,G,j,q){R.isVector4?Me.set(R.x,R.y,R.z,R.w):Me.set(R,G,j,q),xe.viewport(he.copy(Me).multiplyScalar(pt()).round())},this.getScissor=function(R){return R.copy(Ie)},this.setScissor=function(R,G,j,q){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,G,j,q),xe.scissor(ge.copy(Ie).multiplyScalar(pt()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(R){xe.setScissorTest(Be=R)},this.setOpaqueSort=function(R){Le=R},this.setTransparentSort=function(R){We=R},this.getClearColor=function(R){return R.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,j=!0){let q=0;if(R){let Z=!1;if(K!==null){const we=K.texture.format;Z=m.has(we)}if(Z){const we=K.texture.type,Oe=p.has(we),Ee=ue.getClearColor(),Ne=ue.getClearAlpha(),qe=Ee.r,Je=Ee.g,ft=Ee.b;Oe?(y[0]=qe,y[1]=Je,y[2]=ft,y[3]=Ne,k.clearBufferuiv(k.COLOR,0,y)):(x[0]=qe,x[1]=Je,x[2]=ft,x[3]=Ne,k.clearBufferiv(k.COLOR,0,x))}else q|=k.COLOR_BUFFER_BIT}G&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),D!==null&&D.dispose(),ue.dispose(),Se.dispose(),ne.dispose(),$e.dispose(),Ye.dispose(),I.dispose(),le.dispose(),X.dispose(),Ae.dispose(),Ce.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ul),ce.removeEventListener("sessionend",Fl),xi.stop()};function rt(R){R.preventDefault(),lr("WebGLRenderer: Context Lost."),C=!0}function He(){lr("WebGLRenderer: Context Restored."),C=!1;const R=Rt.autoReset,G=J.enabled,j=J.autoUpdate,q=J.needsUpdate,Z=J.type;Ke(),Rt.autoReset=R,J.enabled=G,J.autoUpdate=j,J.needsUpdate=q,J.type=Z}function Pe(R){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){const G=R.target;G.removeEventListener("dispose",lt),Vt(G)}function Vt(R){Tn(R),Ye.remove(R)}function Tn(R){const G=Ye.get(R).programs;G!==void 0&&(G.forEach(function(j){se.releaseProgram(j)}),(R.isShaderMaterial||R.isNodeMaterial)&&se.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,j,q,Z,we){G===null&&(G=it);const Oe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ee=ku(R,G,j,q,Z);xe.setMaterial(q,Oe);let Ne=j.index,qe=1;if(q.wireframe===!0){if(Ne=X.getWireframeAttribute(j),Ne===void 0)return;qe=2}const Je=j.drawRange,ft=j.attributes.position;let Ge=Je.start*qe,ut=(Je.start+Je.count)*qe;we!==null&&(Ge=Math.max(Ge,we.start*qe),ut=Math.min(ut,(we.start+we.count)*qe)),Ne!==null?(Ge=Math.max(Ge,0),ut=Math.min(ut,Ne.count)):ft!=null&&(Ge=Math.max(Ge,0),ut=Math.min(ut,ft.count));const Bt=ut-Ge;if(Bt<0||Bt===1/0)return;Ae.setup(Z,q,Ee,j,Ne);let Ct,Tt=$;if(Ne!==null&&(Ct=E.get(Ne),Tt=re,Tt.setIndex(Ct)),Z.isMesh)q.wireframe===!0?(xe.setLineWidth(q.wireframeLinewidth*pt()),Tt.setMode(k.LINES)):Tt.setMode(k.TRIANGLES);else if(Z.isLine){let tn=q.linewidth;tn===void 0&&(tn=1),xe.setLineWidth(tn*pt()),Z.isLineSegments?Tt.setMode(k.LINES):Z.isLineLoop?Tt.setMode(k.LINE_LOOP):Tt.setMode(k.LINE_STRIP)}else Z.isPoints?Tt.setMode(k.POINTS):Z.isSprite&&Tt.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const tn=Z._multiDrawStarts,ze=Z._multiDrawCounts,on=Z._multiDrawCount,vt=Ne?E.get(Ne).bytesPerElement:1,yi=Ye.get(q).currentProgram.getUniforms();for(let nn=0;nn<on;nn++)yi.setValue(k,"_gl_DrawID",nn),Tt.render(tn[nn]/vt,ze[nn])}else if(Z.isInstancedMesh)Tt.renderInstances(Ge,Bt,Z.count);else if(j.isInstancedBufferGeometry){const tn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ze=Math.min(j.instanceCount,tn);Tt.renderInstances(Ge,Bt,ze)}else Tt.render(Ge,Bt)};function Nl(R,G,j,q){L!==null&&R.isNodeMaterial&&L.setObject(q,R),oe===!0&&O.setState(R,j,!1),R.transparent===!0&&R.side===Ht&&R.forceSinglePass===!1?(R.side=dn,R.needsUpdate=!0,ws(R,G,q),R.side=Pi,R.needsUpdate=!0,ws(R,G,q),R.side=Ht):ws(R,G,q)}this.compile=function(R,G,j=null){j===null&&(j=R),L!==null&&L.renderStart(R,G,j),S=ne.get(j),S.init(G),w.push(S),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),R!==j&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Re=this.localClippingEnabled,oe=O.init(this.clippingPlanes,Re),oe===!0&&O.setGlobalState(this.clippingPlanes,G),L!==null&&J.render(S.state.shadowsArray,j,G);const q=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const we=Z.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){const Ee=we[Oe];Nl(Ee,j,G,Z),q.add(Ee)}else Nl(we,j,G,Z),q.add(we)}),S=w.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(R,G,j=null){const q=this.compile(R,G,j);return new Promise(Z=>{function we(){if(q.forEach(function(Oe){const Ne=Ye.get(Oe).currentProgram;(Ne===void 0||Ne.isReady())&&q.delete(Oe)}),q.size===0){Z(R);return}setTimeout(we,10)}ot.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let yr=null;function zu(R){yr&&yr(R)}function Ul(){xi.stop()}function Fl(){xi.start()}const xi=new bu;xi.setAnimationLoop(zu),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(R){yr=R,ce.setAnimationLoop(R),R===null?xi.stop():xi.start()},ce.addEventListener("sessionstart",Ul),ce.addEventListener("sessionend",Fl),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,G);const j=ce.enabled===!0&&ce.isPresenting===!0,q=D!==null&&(K===null||j)&&D.begin(T,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(G),G=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,G,K),S=ne.get(R,w.length),S.init(G),S.state.textureUnits=$e.getTextureUnits(),w.push(S),_e.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?de.setFromArrayCamera(G):ee.setFromProjectionMatrix(_e,In,G.reversedDepth),Re=this.localClippingEnabled,oe=O.init(this.clippingPlanes,Re),b=Se.get(R,M.length),b.init(),M.push(b),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Oe=T.xr.getDepthSensingMesh();Oe!==null&&Sr(Oe,G,-1/0,T.sortObjects)}Sr(R,G,0,T.sortObjects),b.finish(),L!==null&&L.updateLights(S.state.lightsArray),T.sortObjects===!0&&b.sort(Le,We),at=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,at&&ue.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),oe===!0&&O.beginShadows();const Z=S.state.shadowsArray;if(J.render(Z,R,G),oe===!0&&O.endShadows(),(q&&D.hasRenderPass())===!1){const Oe=b.opaque,Ee=b.transmissive;if(S.setupLights(),G.isArrayCamera){const Ne=G.cameras;if(Ee.length>0)for(let qe=0,Je=Ne.length;qe<Je;qe++){const ft=Ne[qe];zl(Oe,Ee,R,ft)}at&&ue.render(R);for(let qe=0,Je=Ne.length;qe<Je;qe++){const ft=Ne[qe];Ol(b,R,ft,ft.viewport)}}else Ee.length>0&&zl(Oe,Ee,R,G),at&&ue.render(R),Ol(b,R,G)}K!==null&&H===0&&($e.updateMultisampleRenderTarget(K),$e.updateRenderTargetMipmap(K)),q&&D.end(T),R.isScene===!0&&R.onAfterRender(T,R,G),Ae.resetDefaultState(),Y=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],$e.setTextureUnits(S.state.textureUnits),oe===!0&&O.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,L!==null&&L.renderEnd()};function Sr(R,G,j,q){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){const Oe=G.isArrayCamera?de:ee;if(!R.frustumCulled||R.intersectsFrustum(Oe)){q&&ke.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_e);const Ee=le.update(R),Ne=R.material;Ne.visible&&b.push(R,Ee,Ne,j,ke.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){const Oe=G.isArrayCamera?de:ee;if(!R.frustumCulled||R.intersectsFrustum(Oe)){const Ee=le.update(R),Ne=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ke.copy(R.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ke.copy(Ee.boundingSphere.center)),ke.applyMatrix4(R.matrixWorld).applyMatrix4(_e)),Array.isArray(Ne)){const qe=Ee.groups;for(let Je=0,ft=qe.length;Je<ft;Je++){const Ge=qe[Je],ut=Ne[Ge.materialIndex];ut&&ut.visible&&b.push(R,Ee,ut,j,ke.z,Ge,G)}}else Ne.visible&&b.push(R,Ee,Ne,j,ke.z,null,G)}}}const we=R.children;for(let Oe=0,Ee=we.length;Oe<Ee;Oe++)Sr(we[Oe],G,j,q)}function Ol(R,G,j,q){const{opaque:Z,transmissive:we,transparent:Oe}=R;S.setupLightsView(j),oe===!0&&O.setGlobalState(T.clippingPlanes,j),q&&xe.viewport(he.copy(q)),Z.length>0&&oa(Z,G,j),we.length>0&&oa(we,G,j),Oe.length>0&&oa(Oe,G,j),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function zl(R,G,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){const Ge=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new Un(1,1,{generateMipmaps:!0,type:Ge?On:vn,minFilter:Ii,samples:Math.max(4,bt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const we=S.state.transmissionRenderTarget[q.id],Oe=q.viewport||he;we.setSize(Oe.z*T.transmissionResolutionScale,Oe.w*T.transmissionResolutionScale);const Ee=T.getRenderTarget(),Ne=T.getActiveCubeFace(),qe=T.getActiveMipmapLevel();T.setRenderTarget(we),T.getClearColor(W),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),at&&ue.render(j);const Je=T.toneMapping;T.toneMapping=si;const ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),oe===!0&&O.setGlobalState(T.clippingPlanes,q),oa(R,j,q),$e.updateMultisampleRenderTarget(we),$e.updateRenderTargetMipmap(we),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ut=0,Bt=G.length;ut<Bt;ut++){const Ct=G[ut],{object:Tt,geometry:tn,material:ze,group:on}=Ct;if(ze.side===Ht&&Tt.layers.test(q.layers)){const vt=ze.side;ze.side=dn,ze.needsUpdate=!0,Bl(Tt,j,q,tn,ze,on),ze.side=vt,ze.needsUpdate=!0,Ge=!0}}Ge===!0&&($e.updateMultisampleRenderTarget(we),$e.updateRenderTargetMipmap(we))}T.setRenderTarget(Ee,Ne,qe),T.setClearColor(W,ae),ft!==void 0&&(q.viewport=ft),T.toneMapping=Je}function oa(R,G,j){const q=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,we=R.length;Z<we;Z++){const Oe=R[Z],{object:Ee,geometry:Ne,group:qe}=Oe;let Je=Oe.material;Je.allowOverride===!0&&q!==null&&(Je=q),Ee.layers.test(j.layers)&&Bl(Ee,G,j,Ne,Je,qe)}}function Bl(R,G,j,q,Z,we){L!==null&&Z.isNodeMaterial&&L.setObject(R,Z),R.onBeforeRender(T,G,j,q,Z,we),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(T,G,j,q,R,we),Z.transparent===!0&&Z.side===Ht&&Z.forceSinglePass===!1?(Z.side=dn,Z.needsUpdate=!0,T.renderBufferDirect(j,G,q,Z,R,we),Z.side=Pi,Z.needsUpdate=!0,T.renderBufferDirect(j,G,q,Z,R,we),Z.side=Ht):T.renderBufferDirect(j,G,q,Z,R,we),R.onAfterRender(T,G,j,q,Z,we)}function kl(R){let G=0;for(const j of R)j.texture!==null&&G++;return G}function ws(R,G,j){G.isScene!==!0&&(G=it);const q=Ye.get(R),Z=S.state.lights,we=S.state.shadowsArray,Oe=Z.state.version,Ee=se.getParameters(R,Z.state,we,G,j,S.state.lightProbeGridArray),Ne=se.getProgramCacheKey(Ee);let qe=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;const Je=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=I.get(R.envMap||q.environment,Je),q.envMapRotation=q.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",lt),qe=new Map,q.programs=qe,q.programVariants=new Map);let ft=qe.get(Ne);if(ft!==void 0){if(q.currentProgram===ft&&q.lightsStateVersion===Oe)return Hl(R,Ee),ft}else Ee.uniforms=se.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,j,Ee),R.onBeforeCompile(Ee,T),ft=se.acquireProgram(Ee,Ne),qe.set(Ne,ft),q.uniforms=Ee.uniforms;const Ge=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=O.uniform),Hl(R,Ee),q.needsLights=Hu(R),q.lightsStateVersion=Oe,q.needsLights&&(Ge.ambientLightColor.value=Z.state.ambient,Ge.sunLights.value=Z.state.sun,Ge.sunLightShadows.value=Z.state.sunShadow,Ge.directionalLights.value=Z.state.directional,Ge.directionalLightShadows.value=Z.state.directionalShadow,Ge.spotLights.value=Z.state.spot,Ge.spotLightShadows.value=Z.state.spotShadow,Ge.rectAreaLights.value=Z.state.rectArea,Ge.ltc_1.value=Z.state.rectAreaLTC1,Ge.ltc_2.value=Z.state.rectAreaLTC2,Ge.pointLights.value=Z.state.point,Ge.pointLightShadows.value=Z.state.pointShadow,Ge.hemisphereLights.value=Z.state.hemi,Ge.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ge.sunShadowCascade.value=Z.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Z.state.spotLightMatrix,Ge.spotLightMap.value=Z.state.spotLightMap,Ge.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=kl(S.state.lightProbeGridArray),q.currentProgram=ft,q.uniformsList=null,ft}function Bu(R,G,j,q,Z){const we=Ye.get(R),Oe=we.currentProgram.id+","+q+","+Z;let Ee=we.programVariants.get(Oe);return Ee===void 0?(Ee=ws(R,G,j),we.programVariants.set(Oe,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=q,we.toneMapping=Z),Ee}function Gl(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=er.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Hl(R,G){const j=Ye.get(R);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function ku(R,G,j,q,Z){G.isScene!==!0&&(G=it),$e.resetTextureUnits();const we=G.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,Ee=K===null?T.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:mt.workingColorSpace,Ne=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,qe=I.get(q.envMap||Oe,Ne),Je=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ft=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ge=!!j.morphAttributes.position,ut=!!j.morphAttributes.normal,Bt=!!j.morphAttributes.color;let Ct=si;q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ct=T.toneMapping);const Tt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,tn=Tt!==void 0?Tt.length:0,ze=Ye.get(q),on=S.state.lights;if(oe===!0&&(Re===!0||R!==Q)){const Dt=R===Q&&q.id===Y;O.setState(q,R,Dt)}let vt=!1,yi=!1;q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==on.state.version||Z.isBatchedMesh&&ze.batching===!1||!Z.isBatchedMesh&&ze.batching===!0||Z.isBatchedMesh&&ze.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&ze.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&ze.instancing===!1||!Z.isInstancedMesh&&ze.instancing===!0||Z.isSkinnedMesh&&ze.skinning===!1||!Z.isSkinnedMesh&&ze.skinning===!0||Z.isInstancedMesh&&ze.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ze.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ze.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ze.instancingMorph===!1&&Z.morphTexture!==null||ze.envMap!==qe||q.fog===!0&&ze.fog!==we||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==O.numPlanes||ze.numIntersection!==O.numIntersection)||ze.vertexAlphas!==Je||ze.vertexTangents!==ft||ze.morphTargets!==Ge||ze.morphNormals!==ut||ze.morphColors!==Bt||ze.morphTargetsCount!==tn||ze.numLightProbeGrids!==kl(S.state.lightProbeGridArray)?vt=!0:(ze.outputColorSpace!==Ee||ze.toneMapping!==Ct)&&(yi=!0):(vt=!0,ze.__version=q.version);let nn=ze.currentProgram;(vt===!0||yi===!0)&&(nn=yi===!0?Bu(q,G,Z,Ee,Ct):ws(q,G,Z),L&&q.isNodeMaterial&&L.onUpdateProgram(q,nn,ze));let la=!1,li=!1,Si=!1;const gt=nn.getUniforms(),Jt=ze.uniforms;if(xe.useProgram(nn.program)&&(la=!0,li=!0,Si=!0),q.id!==Y&&(Y=q.id,li=!0),la||Q!==R){xe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),gt.setValue(k,"projectionMatrix",R.projectionMatrix),gt.setValue(k,"viewMatrix",R.matrixWorldInverse);const Yt=gt.map.cameraPosition;Yt!==void 0&&Yt.setValue(k,Ze.setFromMatrixPosition(R.matrixWorld)),bt.logarithmicDepthBuffer&&gt.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&gt.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,li=!0,Si=!0)}if(ze.needsLights&&(on.state.sunShadowMap.length>0&&gt.setValue(k,"sunShadowMap",on.state.sunShadowMap,$e),on.state.directionalShadowMap.length>0&&gt.setValue(k,"directionalShadowMap",on.state.directionalShadowMap,$e),on.state.spotShadowMap.length>0&&gt.setValue(k,"spotShadowMap",on.state.spotShadowMap,$e),on.state.pointShadowMap.length>0&&gt.setValue(k,"pointShadowMap",on.state.pointShadowMap,$e)),Z.isSkinnedMesh){gt.setOptional(k,Z,"bindMatrix"),gt.setOptional(k,Z,"bindMatrixInverse");const Dt=Z.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),gt.setValue(k,"boneTexture",Dt.boneTexture,$e))}Z.isBatchedMesh&&(gt.setOptional(k,Z,"batchingTexture"),gt.setValue(k,"batchingTexture",Z._matricesTexture,$e),gt.setOptional(k,Z,"batchingIdTexture"),gt.setValue(k,"batchingIdTexture",Z._indirectTexture,$e),gt.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&gt.setValue(k,"batchingColorTexture",Z._colorsTexture,$e));const An=j.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&N.update(Z,j,nn),(li||ze.receiveShadow!==Z.receiveShadow)&&(ze.receiveShadow=Z.receiveShadow,gt.setValue(k,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(Jt.envMapIntensity.value=G.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=n_()),li){if(gt.setValue(k,"toneMappingExposure",T.toneMappingExposure),ze.needsLights&&Gu(Jt,Si),we&&q.fog===!0&&ye.refreshFogUniforms(Jt,we),ye.refreshMaterialUniforms(Jt,q,fe,Te,S.state.transmissionRenderTarget[R.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Dt=_;let Yt=0;for(const zn of S.state.lightProbeGridArray)zn.texture!==null&&(Dt.textures[Yt]=zn.texture,Dt.min[Yt]=zn.boundingBox.min,Dt.max[Yt]=zn.boundingBox.max,Dt.resolution[Yt]=zn.resolution,Dt.intensity[Yt]=zn.intensity,Yt++);for(const zn in Dt)Dt[zn].length=Yt;Jt.probesSH.value=Dt.textures,Jt.probesMin.value=Dt.min,Jt.probesMax.value=Dt.max,Jt.probesResolution.value=Dt.resolution,Jt.probesIntensity.value=Dt.intensity}er.upload(k,Gl(ze),Jt,$e)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(er.upload(k,Gl(ze),Jt,$e),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&gt.setValue(k,"center",Z.center),gt.setValue(k,"modelViewMatrix",Z.modelViewMatrix),gt.setValue(k,"normalMatrix",Z.normalMatrix),gt.setValue(k,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){const Dt=q.uniformsGroups;for(let Yt=0,zn=Dt.length;Yt<zn;Yt++){const Wl=Dt[Yt];Ce.update(Wl,nn),Ce.bind(Wl,nn)}}return nn}function Gu(R,G){R.ambientLightColor.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Hu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,G,j){const q=Ye.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ye.get(R.texture).__webglTexture=G,Ye.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const j=Ye.get(R);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,j=0){K=R,V=G,H=j;let q=null,Z=!1,we=!1;if(R){const Ee=Ye.get(R);if(Ee.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(k.FRAMEBUFFER,Ee.__webglFramebuffer),he.copy(R.viewport),ge.copy(R.scissor),Fe=R.scissorTest,xe.viewport(he),xe.scissor(ge),xe.setScissorTest(Fe),Y=-1;return}else if(Ee.__webglFramebuffer===void 0)$e.setupRenderTarget(R);else if(Ee.__hasExternalTextures)$e.rebindTextures(R,Ye.get(R.texture).__webglTexture,Ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Je=R.depthTexture;if(Ee.__boundDepthTexture!==Je){if(Je!==null&&Ye.has(Je)&&(R.width!==Je.image.width||R.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(R)}}const Ne=R.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(we=!0);const qe=Ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?q=qe[G][j]:q=qe[G],Z=!0):R.samples>0&&$e.useMultisampledRTT(R)===!1?q=Ye.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?q=qe[j]:q=qe,he.copy(R.viewport),ge.copy(R.scissor),Fe=R.scissorTest}else he.copy(Me).multiplyScalar(fe).round(),ge.copy(Ie).multiplyScalar(fe).round(),Fe=Be;if(j!==0&&(q=P),xe.bindFramebuffer(k.FRAMEBUFFER,q)&&xe.drawBuffers(R,q),xe.viewport(he),xe.scissor(ge),xe.setScissorTest(Fe),Z){const Ee=Ye.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,j)}else if(we){const Ee=G;for(let Ne=0;Ne<R.textures.length;Ne++){const qe=Ye.get(R.textures[Ne]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ne,qe.__webglTexture,j,Ee)}}else if(R!==null&&j!==0){const Ee=Ye.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,j)}Y=-1};function Vl(R){const G=Ye.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=bt.textureFormatReadable(R.format),G.__typeReadable=bt.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,j,q,Z,we,Oe,Ee=0){if(!(R&&R.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){const qe=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ne);try{const Je=R.textures[Ee],ft=Je.format,Ge=Je.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);const ut=Vl(Je);if(ut.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-q&&j>=0&&j<=R.height-Z&&k.readPixels(G,j,q,Z,me.convert(ft),me.convert(Ge),we)}finally{xe.bindFramebuffer(k.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,G,j,q,Z,we,Oe,Ee=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ne=Ne[Oe]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(G>=0&&G<=R.width-q&&j>=0&&j<=R.height-Z){const qe=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ne);const Je=R.textures[Ee],ft=Je.format,Ge=Je.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);const ut=Vl(Je);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Bt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Bt),k.bufferData(k.PIXEL_PACK_BUFFER,we.byteLength,k.STREAM_READ),k.readPixels(G,j,q,Z,me.convert(ft),me.convert(Ge),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(k.READ_FRAMEBUFFER,qe);const Ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await bd(k,Ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Bt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,we),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Bt),k.deleteSync(Ct),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,j=0){const q=Math.pow(2,-j),Z=Math.floor(R.image.width*q),we=Math.floor(R.image.height*q),Oe=G!==null?G.x:0,Ee=G!==null?G.y:0;$e.setTexture2D(R,0),xe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Oe,Ee,Z,we),xe.unbindTexture()},this.copyTextureToTexture=function(R,G,j=null,q=null,Z=0,we=0){let Oe,Ee,Ne,qe,Je,ft,Ge,ut,Bt;const Ct=R.isCompressedTexture?R.mipmaps[we]:R.image;if(j!==null)Oe=j.max.x-j.min.x,Ee=j.max.y-j.min.y,Ne=j.isBox3?j.max.z-j.min.z:1,qe=j.min.x,Je=j.min.y,ft=j.isBox3?j.min.z:0;else{const gt=Math.pow(2,-Z);Oe=Math.floor(R.width*gt),Ee=Math.floor(R.height*gt),R.isDataArrayTexture?Ne=Ct.depth:R.isData3DTexture?Ne=Math.floor(Ct.depth*gt):Ne=1,qe=0,Je=0,ft=0}q!==null?(Ge=q.x,ut=q.y,Bt=q.z):(Ge=0,ut=0,Bt=0);const Tt=me.convert(G.format),tn=me.convert(G.type);let ze;G.isData3DTexture?($e.setTexture3D(G,0),ze=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?($e.setTexture2DArray(G,0),ze=k.TEXTURE_2D_ARRAY):($e.setTexture2D(G,0),ze=k.TEXTURE_2D),xe.activeTexture(k.TEXTURE0),xe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),xe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),xe.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);const on=xe.getParameter(k.UNPACK_ROW_LENGTH),vt=xe.getParameter(k.UNPACK_IMAGE_HEIGHT),yi=xe.getParameter(k.UNPACK_SKIP_PIXELS),nn=xe.getParameter(k.UNPACK_SKIP_ROWS),la=xe.getParameter(k.UNPACK_SKIP_IMAGES);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Ct.width),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct.height),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,qe),xe.pixelStorei(k.UNPACK_SKIP_ROWS,Je),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,ft);const li=R.isDataArrayTexture||R.isData3DTexture,Si=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const gt=Ye.get(R),Jt=Ye.get(G),An=Ye.get(gt.__renderTarget),Dt=Ye.get(Jt.__renderTarget);xe.bindFramebuffer(k.READ_FRAMEBUFFER,An.__webglFramebuffer),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Yt=0;Yt<Ne;Yt++)li&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ye.get(R).__webglTexture,Z,ft+Yt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ye.get(G).__webglTexture,we,Bt+Yt)),k.blitFramebuffer(qe,Je,qe+Oe,Je+Ee,Ge,ut,Ge+Oe,ut+Ee,k.DEPTH_BUFFER_BIT,k.NEAREST);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Ye.has(R)){const gt=Ye.get(R),Jt=Ye.get(G);xe.bindFramebuffer(k.READ_FRAMEBUFFER,U),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let An=0;An<Ne;An++)li?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gt.__webglTexture,Z,ft+An):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gt.__webglTexture,Z),Si?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.__webglTexture,we,Bt+An):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Jt.__webglTexture,we),Z!==0?k.blitFramebuffer(qe,Je,qe+Oe,Je+Ee,Ge,ut,Ge+Oe,ut+Ee,k.COLOR_BUFFER_BIT,k.NEAREST):Si?k.copyTexSubImage3D(ze,we,Ge,ut,Bt+An,qe,Je,Oe,Ee):k.copyTexSubImage2D(ze,we,Ge,ut,qe,Je,Oe,Ee);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Si?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(ze,we,Ge,ut,Bt,Oe,Ee,Ne,Tt,tn,Ct.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(ze,we,Ge,ut,Bt,Ct.width,Ct.height,Ne,Tt,Ct.data):k.texSubImage3D(ze,we,Ge,ut,Bt,Oe,Ee,Ne,Tt,tn,Ct):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,we,Ge,ut,Oe,Ee,Tt,tn,Ct.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,we,Ge,ut,Ct.width,Ct.height,Tt,Ct.data):k.texSubImage2D(k.TEXTURE_2D,we,Ge,ut,Oe,Ee,Tt,tn,Ct);xe.pixelStorei(k.UNPACK_ROW_LENGTH,on),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vt),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,yi),xe.pixelStorei(k.UNPACK_SKIP_ROWS,nn),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,la),we===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&k.generateMipmap(ze),xe.unbindTexture()},this.initRenderTarget=function(R){Ye.get(R).__webglFramebuffer===void 0&&$e.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$e.setTextureCube(R,0):R.isData3DTexture?$e.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$e.setTexture2DArray(R,0):$e.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){V=0,H=0,K=null,xe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const s_=new Al(-1,1,1,-1,0,1);class a_ extends It{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const r_=new a_;class o_{constructor(e){this._mesh=new ie(r_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,s_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class l_{size=new te;target=new Un(1,1,{type:On,depthTexture:new Ui(1,1),samples:4});material=new Fn({blending:Ci,depthTest:!1,depthWrite:!1,uniforms:{beauty:{value:this.target.texture},depths:{value:this.target.depthTexture},inverseProjection:{value:new je},resolution:{value:this.size}},vertexShader:`
      varying vec2 coord;
      void main(){ coord=uv; gl_Position=vec4(position.xy,0.,1.); }
    `,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D beauty, depths;
      uniform mat4 inverseProjection;
      uniform vec2 resolution;
      vec3 reconstruct(vec2 p,float d){
        vec4 v=inverseProjection*vec4(p*2.-1.,d*2.-1.,1.);
        return v.xyz/v.w;
      }
      vec3 sampleView(vec2 p){ return reconstruct(p,texture2D(depths,p).r); }
      vec3 tangent(vec3 p,vec2 stepUV){
        vec3 a=sampleView(coord+stepUV)-p, b=p-sampleView(coord-stepUV);
        return abs(a.z)<abs(b.z)?a:b;
      }
      float occlusion(float depth){
        vec3 p=reconstruct(coord,depth);
        vec3 dx=tangent(p,vec2(1./resolution.x,0.));
        vec3 dy=tangent(p,vec2(0.,1./resolution.y));
        vec3 normal=cross(dx,dy);
        if(dot(normal,normal)<1.e-15) return 0.;
        normal=normalize(normal);
        float scale=-resolution.y/(2.*p.z*inverseProjection[1][1]);
        float radius=clamp(0.62*scale,5.,110.);
        float sum=0.;
        for(int i=0;i<28;i++){
          float f=(float(i)+0.5)/28.;
          float angle=float(i)*2.399963;
          vec2 delta=round(vec2(cos(angle),sin(angle))*(1.+radius*f*f));
          vec3 v=sampleView(coord+delta/resolution)-p;
          float dist=max(length(v),0.0001);
          sum+=max(0.,(dot(normal,v)-0.0025)/dist-0.055)*(1.-smoothstep(0.09,0.68,dist));
        }
        return min(0.68,3.05*sum/28.);
      }
      void main(){
        vec4 c=texture2D(beauty,coord);
        float depth=texture2D(depths,coord).r;
        if(depth<1.) c.rgb*=1.-occlusion(depth);
        gl_FragColor=vec4(c.rgb/max(c.a,0.001),c.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb*=c.a;
      }
    `});quad=new o_(this.material);render(e,t,n){e.getDrawingBufferSize(this.size),this.target.setSize(this.size.x,this.size.y),this.material.uniforms.inverseProjection.value.copy(n.projectionMatrixInverse),e.setRenderTarget(this.target),e.render(t,n),e.setRenderTarget(null),e.info.autoReset=!1,this.quad.render(e),e.info.autoReset=!0}dispose(){this.target.dispose(),this.material.dispose(),this.quad.dispose()}}const Pl=["spring","summer","autumn","winter"],ah={spring:"春",summer:"夏",autumn:"秋",winter:"冬"},be={centerX:0,centerZ:.2,radius:6.6,layerRadius:6.54,minX:-5.5,maxX:5.5,minZ:-5.8,maxZ:6.2,thickness:.22,sidewalk:{z0:4,topY:.07},alleyTop:.07,backTop:.07,gardenTop:.05},Xe={xMin:-3.6,xMax:3.6,zMin:-4,zMax:4,floorY:.18,eaveY:5.8,ridgeY:7.5,boardHeight:.15,boardStartY:.18,roof:{halfWidth:3.97,zMin:-4.48,zMax:4.64,ridgeY:7.5,eaveY:7.5-(7.5-5.8)*(3.97/3.6),thickness:.065,seamSpacing:.52},balcony:{topY:3.1,zBack:3.95,zFront:4.58,railTop:4.1},sign:{xMin:-2.02,xMax:2.02,yMin:3.26,yMax:4.62,z:4.61,thickness:.075},awning:{xMin:-1.92,xMax:2.68,yTop:2.99,yBottom:2.5,zTop:4.16,zBottom:5.04,valance:.23},shopOpening:{xMin:-1.3,xMax:.8},displayWindow:{xMin:1.48,xMax:2.95,yMin:1.08,yMax:2.48},upperWindows:[{xMin:-2.92,xMax:-1.02,yMin:4.08,yMax:5.28},{xMin:1.02,xMax:2.92,yMin:4.08,yMax:5.28}],sideWindows:{rightUpper:{zMin:-2.35,zMax:-.85,yMin:4.08,yMax:5.13},rightLower:{zMin:.55,zMax:2.05,yMin:1.98,yMax:2.88},leftUpper:{zMin:-.35,zMax:1.15,yMin:4.08,yMax:5.13},backUpper:{xMin:.35,xMax:1.75,yMin:4.08,yMax:5.13}},interior:{xMin:-1.9,xMax:1.3,zMin:.9,zMax:3.92,ceilY:2.92},displayNiche:{zBack:3.56},lampPole:{x:5.85,z:1.95,height:8.7,lampX:5.09,lampY:be.alleyTop+6.075},tree:{x:-5.52,z:1.02},gardenEdgeX:-4.44,fence:{height:1.18,posts:[[-5.49,-1.02],[-6.19,-.49],[-6.24,1.35],[-5.87,2.63],[-5.03,3.97]]},mailbox:{x:-1.62,z:4.54},freezer:{x:1.22,z:4.78,width:1.05,depth:.62,height:.8},bench:{x:2.82,z:4.63,width:.86,depth:.36},crate:{x:.53,z:4.76},bulletin:{x:-2.68,y:1.66,z:4.075,width:1.25,height:.94},gable:{ventY:6.62,ventRadius:.24},antenna:{z:2.75,topY:9.55}},Xt={azimuthDeg:30,elevationDeg:22,fov:36,debugFov:12,near:.5,far:260,margin:.06,minPolarDeg:26,maxPolarDeg:84,minZoom:.7,maxZoom:4.6},Nt={initialSeason:0,initialTimeMinutes:600,initialMode:"both",initialPlaying:!1,initialSpeed:1,initialDayDuration:60,initialSeasonDuration:15,seasonTransitionSeconds:2,combinedTransitionSeconds:5,seasonCycleTransitionSeconds:3,dayDurationRange:[6,300],seasonDurationRange:[3,120],timePresets:[{label:"清晨",minutes:360},{label:"正午",minutes:720},{label:"黄昏",minutes:1110},{label:"夜晚",minutes:1320}]},Uu=[{t:0,keyDir:[-.42,.78,.46],keyColor:"#8aa5e6",keyIntensity:2.45,hemiSky:"#3a4d82",hemiGround:"#141a2a",hemiIntensity:.74,exposure:1.1,envIntensity:.16,night:1,lights:{interior:1,showcase:.94,upstairs:.9,streetLamp:1}},{t:270,keyDir:[-.42,.78,.46],keyColor:"#8aa5e6",keyIntensity:2,hemiSky:"#3a4d82",hemiGround:"#141a2a",hemiIntensity:.74,exposure:1.1,envIntensity:.16,night:1,lights:{interior:.92,showcase:.86,upstairs:.82,streetLamp:.98}},{t:300,keyDir:[.72,.2,.48],keyColor:"#9ba9d9",keyIntensity:.9,hemiSky:"#5b6d96",hemiGround:"#2c2e3c",hemiIntensity:.6,exposure:1.06,envIntensity:.18,night:.9,lights:{interior:.58,showcase:.48,upstairs:.36,streetLamp:.82}},{t:330,keyDir:[.78,.16,.45],keyColor:"#c2bcdd",keyIntensity:1.05,hemiSky:"#7f90b2",hemiGround:"#4f4d57",hemiIntensity:.68,exposure:1,envIntensity:.24,night:.66,lights:{interior:.28,showcase:.2,upstairs:.1,streetLamp:.24}},{t:360,keyDir:[.77,.2,.48],keyColor:"#e6bfb0",keyIntensity:1.55,hemiSky:"#90a3c7",hemiGround:"#5b595e",hemiIntensity:.7,exposure:.98,envIntensity:.26,night:.42,lights:{interior:.1,showcase:.06,upstairs:.02,streetLamp:0}},{t:390,keyDir:[.76,.25,.5],keyColor:"#ffc38d",keyIntensity:2.45,hemiSky:"#a9bfe0",hemiGround:"#75695e",hemiIntensity:.72,exposure:.98,envIntensity:.3,night:.16,lights:{interior:.08,showcase:.04,upstairs:0,streetLamp:0}},{t:480,keyDir:[.58,.42,.72],keyColor:"#ffddb5",keyIntensity:2.95,hemiSky:"#b7d0ee",hemiGround:"#7a746d",hemiIntensity:.85,exposure:1,envIntensity:.35,night:0,lights:{interior:.04,showcase:.02,upstairs:0,streetLamp:0}},{t:600,keyDir:[.44,.64,.63],keyColor:"#ffe7ca",keyIntensity:3.2,hemiSky:"#bcd4f0",hemiGround:"#8a8279",hemiIntensity:.95,exposure:1,envIntensity:.36,night:0,lights:{interior:.02,showcase:.01,upstairs:0,streetLamp:0}},{t:720,keyDir:[.22,.92,.42],keyColor:"#fff3df",keyIntensity:3.45,hemiSky:"#c0d7f0",hemiGround:"#8a8378",hemiIntensity:1,exposure:1,envIntensity:.38,night:0,lights:{interior:.02,showcase:.01,upstairs:0,streetLamp:0}},{t:840,keyDir:[.02,.8,.6],keyColor:"#ffecd2",keyIntensity:3.25,hemiSky:"#bfd5ec",hemiGround:"#887f75",hemiIntensity:.95,exposure:1,envIntensity:.37,night:0,lights:{interior:.02,showcase:.01,upstairs:0,streetLamp:0}},{t:990,keyDir:[-.58,.37,.62],keyColor:"#ffbd7f",keyIntensity:2.9,hemiSky:"#c4c9dc",hemiGround:"#7e6a58",hemiIntensity:.78,exposure:1.04,envIntensity:.34,night:0,lights:{interior:.04,showcase:.03,upstairs:0,streetLamp:0}},{t:1050,keyDir:[-.72,.2,.56],keyColor:"#ff9d60",keyIntensity:1.75,hemiSky:"#9fa5cf",hemiGround:"#6a5550",hemiIntensity:.68,exposure:1.04,envIntensity:.28,night:.14,lights:{interior:.28,showcase:.2,upstairs:.06,streetLamp:0}},{t:1080,keyDir:[-.62,.2,.6],keyColor:"#d48d70",keyIntensity:.85,hemiSky:"#7785b1",hemiGround:"#4d4858",hemiIntensity:.64,exposure:1.05,envIntensity:.22,night:.56,lights:{interior:.8,showcase:.56,upstairs:.36,streetLamp:0}},{t:1100,keyDir:[-.48,.45,.55],keyColor:"#9da7cf",keyIntensity:.65,hemiSky:"#5d6d9d",hemiGround:"#343344",hemiIntensity:.64,exposure:1.06,envIntensity:.2,night:.86,lights:{interior:.98,showcase:.9,upstairs:.82,streetLamp:.62}},{t:1110,keyDir:[-.42,.6,.48],keyColor:"#93a3d4",keyIntensity:.95,hemiSky:"#5d6fa6",hemiGround:"#31344b",hemiIntensity:.68,exposure:1.08,envIntensity:.2,night:.95,lights:{interior:1,showcase:1,upstairs:1,streetLamp:1}},{t:1170,keyDir:[-.42,.78,.46],keyColor:"#8aa5e6",keyIntensity:2.3,hemiSky:"#3a4d82",hemiGround:"#141a2a",hemiIntensity:.72,exposure:1.1,envIntensity:.15,night:1,lights:{interior:1,showcase:1,upstairs:1,streetLamp:1}},{t:1320,keyDir:[-.42,.78,.46],keyColor:"#8aa5e6",keyIntensity:2.45,hemiSky:"#3a4d82",hemiGround:"#141a2a",hemiIntensity:.74,exposure:1.1,envIntensity:.16,night:1,lights:{interior:1,showcase:.94,upstairs:.9,streetLamp:1}},{t:1440,keyDir:[-.42,.78,.46],keyColor:"#8aa5e6",keyIntensity:2.45,hemiSky:"#3a4d82",hemiGround:"#141a2a",hemiIntensity:.74,exposure:1.1,envIntensity:.16,night:1,lights:{interior:1,showcase:.94,upstairs:.9,streetLamp:1}}],Lt={spring:{leafColors:["#9ab854","#afca67","#86aa45","#bcd475"],blossomColors:["#f6c7d5","#f8d9e2","#efb1c5","#fbe6eb","#f2a9bf"],bushLeafColors:["#7ea747","#95b95a","#6d9941","#a8c56a"],leafDensity:.46,blossomDensity:.94,bushDensity:.6,hydrangeaDensity:.02,grassColor:"#86a95a",skyDay:{top:"#a8c2de",mid:"#d5e1ee",bottom:"#9ab1c8"},skyNight:{top:"#070d1e",mid:"#152746",bottom:"#081021"},sunTint:"#fff0e0",sunTintAmount:.25,sunIntensityMul:1,moonTint:"#8aa4e4",moonIntensityMul:1,hemiTint:"#dfe4ff",hemiTintAmount:.22,hemiIntensityMul:1,exposureAdd:0,envMul:1,snow:0},summer:{leafColors:["#4c7d36","#5f9744","#3f6a30","#7eab4d","#4a8a3d"],blossomColors:["#f6c7d5","#f8d9e2"],bushLeafColors:["#3d7a35","#5a9744","#2f6632","#70a547"],leafDensity:1,blossomDensity:0,bushDensity:.98,hydrangeaDensity:1,grassColor:"#4b8b3c",skyDay:{top:"#97bbdf",mid:"#cfe3f2",bottom:"#8fafc8"},skyNight:{top:"#051223",mid:"#0d233f",bottom:"#04101e"},sunTint:"#fff6e8",sunTintAmount:.12,sunIntensityMul:1.06,moonTint:"#7f9fd9",moonIntensityMul:.96,hemiTint:"#e6f2ff",hemiTintAmount:.18,hemiIntensityMul:1.04,exposureAdd:.015,envMul:1.03,snow:0},autumn:{leafColors:["#c84b22","#da6a25","#e08f2f","#9e361f","#c97b26","#b2411d"],blossomColors:["#f6c7d5","#f8d9e2"],bushLeafColors:["#b76a2d","#c78b36","#8d5126","#d7a544"],leafDensity:.86,blossomDensity:0,bushDensity:.84,hydrangeaDensity:0,grassColor:"#a4874e",skyDay:{top:"#b3bdd0",mid:"#e5d6c3",bottom:"#a2a7b5"},skyNight:{top:"#081226",mid:"#1c233e",bottom:"#070f1e"},sunTint:"#ffcd96",sunTintAmount:.3,sunIntensityMul:1,moonTint:"#8da3db",moonIntensityMul:1,hemiTint:"#ffe6cc",hemiTintAmount:.24,hemiIntensityMul:.98,exposureAdd:.02,envMul:.98,snow:0},winter:{leafColors:["#8c9a78"],blossomColors:["#ffffff"],bushLeafColors:["#7f8a6c"],leafDensity:0,blossomDensity:0,bushDensity:.16,hydrangeaDensity:0,grassColor:"#b9bfc2",skyDay:{top:"#b7c7d9",mid:"#dfe7ee",bottom:"#adbac8"},skyNight:{top:"#07122b",mid:"#162b4d",bottom:"#071226"},sunTint:"#f2f5ff",sunTintAmount:.35,sunIntensityMul:.92,moonTint:"#9ab7f2",moonIntensityMul:1.12,hemiTint:"#dbe7ff",hemiTintAmount:.34,hemiIntensityMul:.95,exposureAdd:.035,envMul:1.02,snow:1}},dt={treeLeafPerCluster:{high:170,low:78},treeBlossomPerCluster:{high:130,low:60},bushLeaf:{high:3100,low:1120},hydrangeaPuffs:{high:96,low:44},groundPetals:{high:260,low:110},groundLeaves:{high:240,low:100},petals:{high:80,low:32},leaves:{high:64,low:26},rain:{high:900,low:360},snowNear:{high:380,low:150},snowFar:{high:620,low:240},ripples:{high:18,low:8},fireflies:{high:14,low:6}},jn={interiorPoint:26,spillPoint:15,showcasePoint:4.5,streetSpot:95,glowSpriteOpacity:.36,spillGroundOpacity:.36,windowEmissive:2.1,shopWindowEmissive:1.7,signEmissive:.09},Us={showerCycleSeconds:32,showerWetSeconds:19,rainFadeSeconds:1.8},rh={type:"change"},Dl={type:"start"},Fu={type:"end"},Ha=new _l,oh=new ei,c_=Math.cos(70*as.DEG2RAD),qt=new A,fn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},to=1e-6;class h_ extends ap{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hs.ROTATE,MIDDLE:hs.DOLLY,RIGHT:hs.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Gt,this._lastTargetPosition=new A,this._quat=new Gt().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fc,this._sphericalDelta=new Fc,this._scale=1,this._panOffset=new A,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new A,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d_.bind(this),this._onPointerDown=u_.bind(this),this._onPointerUp=f_.bind(this),this._onContextMenu=x_.bind(this),this._onMouseWheel=g_.bind(this),this._onKeyDown=M_.bind(this),this._onTouchStart=__.bind(this),this._onTouchMove=v_.bind(this),this._onMouseDown=p_.bind(this),this._onMouseMove=m_.bind(this),this._interceptControlDown=y_.bind(this),this._interceptControlUp=S_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(rh),this.update(),this.state=xt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;qt.copy(t).sub(this.target),qt.applyQuaternion(this._quat),this._spherical.setFromVector3(qt),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=fn:n>Math.PI&&(n-=fn),s<-Math.PI?s+=fn:s>Math.PI&&(s-=fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(qt.setFromSpherical(this._spherical),qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=qt.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new A(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ha.origin.copy(this.object.position),Ha.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ha.direction))<c_?this.object.lookAt(this.target):(oh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ha.intersectPlane(oh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>to||8*(1-this._lastQuaternion.dot(this.object.quaternion))>to||this._lastTargetPosition.distanceToSquared(this.target)>to?(this.dispatchEvent(rh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fn/60*this.autoRotateSpeed*e:fn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){qt.setFromMatrixColumn(t,0),qt.multiplyScalar(-e),this._panOffset.add(qt)}_panUp(e,t){this.screenSpacePanning===!0?qt.setFromMatrixColumn(t,1):(qt.setFromMatrixColumn(t,0),qt.crossVectors(this.object.up,qt)),qt.multiplyScalar(e),this._panOffset.add(qt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;qt.copy(s).sub(this.target);let a=qt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,a=t-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function u_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function d_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function f_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fu),this.state=xt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function p_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xt.DOLLY;break;case hs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}break;case hs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Dl)}function m_(i){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function g_(i){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(i.preventDefault(),this.dispatchEvent(Dl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fu))}function M_(i){this.enabled!==!1&&this._handleKeyDown(i)}function __(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1){this.state=xt.NONE;break}this._handleTouchStartRotate(i),this.state=xt.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1){this.state=xt.NONE;break}this._handleTouchStartPan(i),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xt.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Dl)}function v_(i){switch(this._trackPointer(i),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xt.NONE}}function x_(i){this.enabled!==!1&&i.preventDefault()}function y_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function S_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const En=(i,e,t)=>Math.min(t,Math.max(e,i)),b_=(i,e,t)=>e===i?0:(t-i)/(e-i),Xn=(i,e,t)=>{const n=En(b_(i,e,t),0,1);return n*n*(3-2*n)},en=(i,e)=>(i%e+e)%e;function Et(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function B(i,e,t){return e+(t-e)*i()}function Nn(i,e){return e[Math.floor(i()*e.length)%e.length]}function Hs(i){const e=en(Math.floor(i),1440),t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function w_(i){if(!i)return null;const e=i.trim().match(/^(\d{1,2}):(\d{2})$/);if(e){const n=parseInt(e[1],10),s=parseInt(e[2],10);return n>=0&&n<24&&s>=0&&s<60?n*60+s:null}const t=Number(i);return Number.isFinite(t)?en(t,1440):null}class E_{camera;controls;dom;width=1;height=1;safeBottom=0;viewMode="default";fitPoints=[];pivot=new A(0,4.7,be.centerZ);defaultDistance=30;defaultPosition=new A;defaultTarget=new A;userMoved=!1;degreesPerSecond=0;resumeDelay=0;constructor(e,t){this.dom=e,this.camera=new _n(Xt.fov,1,Xt.near,Xt.far),this.camera.name="namiya-perspective-camera",this.camera.position.set(16,14,26),this.camera.lookAt(this.pivot),this.controls=new h_(this.camera,e),this.controls.target.copy(this.pivot),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!0,this.controls.screenSpacePanning=!0,this.controls.rotateSpeed=.68,this.controls.zoomSpeed=.8,this.controls.panSpeed=.65,this.controls.minPolarAngle=as.degToRad(Xt.minPolarDeg),this.controls.maxPolarAngle=as.degToRad(Xt.maxPolarDeg),this.controls.zoomToCursor=!1,this.controls.mouseButtons={LEFT:0,MIDDLE:1,RIGHT:2},this.controls.touches={ONE:0,TWO:2},this.controls.update(),this.controls.addEventListener("start",()=>{this.viewMode==="default"&&(this.userMoved=!0)}),this.controls.addEventListener("end",()=>{this.resumeDelay=1.2}),t?this.fitToObject(t):this.fitDefaultView()}directionFor(e,t){const n=as.degToRad(e),s=as.degToRad(t);return new A(Math.sin(n)*Math.cos(s),Math.sin(s),Math.cos(n)*Math.cos(s)).normalize()}fitToObject(e){e.updateWorldMatrix(!0,!0);const t=[],n=new A,s=new A;if(e.traverse(o=>{let l=o;for(;l;){if(l.userData&&l.userData.noCameraFit)return;l=l.parent}const c=o.userData?.fitRadius;if(typeof c=="number"){o.getWorldPosition(s);for(const d of[-1,1])for(const f of[-1,1])for(const g of[-1,1])t.push(new A(s.x+d*c,s.y+f*c*.92,s.z+g*c))}const h=o;if(!h.isMesh||h.isInstancedMesh||h.isSkinnedMesh)return;const u=h.geometry?.getAttribute("position");if(u)for(let d=0;d<u.count;d++)n.set(u.getX(d),u.getY(d),u.getZ(d)),n.applyMatrix4(o.matrixWorld),Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z)&&t.push(n.clone())}),!t.length)return;this.fitPoints=t;let a=1/0,r=-1/0;for(const o of t)a=Math.min(a,o.y),r=Math.max(r,o.y);this.pivot.set(0,(a+r)/2,be.centerZ),this.viewMode==="default"?this.fitDefaultView():this.fitDebugView(this.viewMode)}solveFit(e,t,n){const s=Math.max(1,this.width),a=Math.max(1,this.height),r=this.camera,o=this.fitPoints,l=o.length;r.fov=n,r.aspect=s/a,r.near=Xt.near,r.far=Xt.far,r.zoom=1,r.clearViewOffset();const c=new A(0,1,0),h=e.clone().multiplyScalar(-1),u=new A().crossVectors(h,c);u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();const d=new A().crossVectors(u,h).normalize(),f=new Float32Array(l*3);for(let U=0;U<l;U++){const z=o[U],V=z.x-t.x,H=z.y-t.y,K=z.z-t.z;f[U*3]=V*u.x+H*u.y+K*u.z,f[U*3+1]=V*d.x+H*d.y+K*d.z,f[U*3+2]=V*e.x+H*e.y+K*e.z}const g=Math.tan(as.degToRad(n*.5)),v=s/a,m=s*Xt.margin,p=a*Xt.margin,y=Math.max(T_(this.safeBottom,a),p),x=Math.max(20,s-m*2),_=Math.max(20,a-p-y),b=s/2,S=p+_/2,M=U=>{let z=1/0,V=-1/0,H=1/0,K=-1/0;for(let Y=0;Y<l;Y++){const Q=U-f[Y*3+2];if(Q<=Xt.near+.05)return{minX:0,maxX:0,minY:0,maxY:0,ok:!1};const he=f[Y*3]/(Q*g*v),ge=f[Y*3+1]/(Q*g),Fe=(he+1)*.5*s,W=(1-ge)*.5*a;Fe<z&&(z=Fe),Fe>V&&(V=Fe),W<H&&(H=W),W>K&&(K=W)}return{minX:z,maxX:V,minY:H,maxY:K,ok:!0}};let w=2,D=220;for(let U=0;U<40;U++){const z=(w+D)*.5,V=M(z);V.ok&&V.maxX-V.minX<=x+.01&&V.maxY-V.minY<=_+.01?D=z:w=z}let T=D,C=M(T);C.ok||(T=219,C=M(T));const L=C.ok?(C.minX+C.maxX)/2-b:0,P=C.ok?(C.minY+C.maxY)/2-S:0;return r.position.copy(t).addScaledVector(e,T),r.up.copy(c),r.lookAt(t),r.updateMatrixWorld(!0),(Math.abs(L)>.01||Math.abs(P)>.01)&&r.setViewOffset(s,a,L,P,s,a),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),{distance:T,offsetX:L,offsetY:P}}flushControlDamping(){const e=this.controls.enableDamping;this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=e}fitDefaultView(){this.flushControlDamping();const e=this.directionFor(Xt.azimuthDeg,Xt.elevationDeg),t=this.solveFit(e,this.pivot,Xt.fov);this.defaultDistance=t.distance,this.defaultPosition.copy(this.camera.position),this.defaultTarget.copy(this.pivot),this.controls.target.copy(this.pivot),this.controls.minDistance=Math.max(2.4,t.distance/Xt.maxZoom),this.controls.maxDistance=t.distance/Xt.minZoom,this.controls.enabled=!0,this.controls.update(),this.userMoved=!1}fitDebugView(e){const t=e==="front"?new A(0,0,1):new A(1,0,0);this.solveFit(t,this.pivot,Xt.debugFov),this.controls.target.copy(this.pivot),this.controls.enabled=!1}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.viewMode==="default"?this.userMoved?(this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix()):this.fitDefaultView():this.fitDebugView(this.viewMode)}setSafeBottom(e){Math.abs(e-this.safeBottom)<.5||(this.safeBottom=Math.max(0,e),this.viewMode==="default"?this.userMoved||this.fitDefaultView():this.fitDebugView(this.viewMode))}setViewMode(e,t=!1){if(e==="default"){this.viewMode="default",this.controls.enabled=!0,this.fitDefaultView();return}this.viewMode=e,this.controls.enabled=!1,this.fitDebugView(e)}getViewMode(){return this.viewMode}resetView(){this.viewMode="default",this.controls.enabled=!0,this.fitDefaultView()}update(e){if(this.viewMode!=="default")return;this.resumeDelay=Math.max(0,this.resumeDelay-e),this.degreesPerSecond&&!this.resumeDelay&&e>0&&(this.userMoved=!0,this.controls.autoRotate=!0,this.controls.autoRotateSpeed=this.degreesPerSecond/6),this.controls.update(e),this.controls.autoRotate=!1;const t=this.controls.target,n=En(t.x,-3.6,3.6),s=En(t.y,.6,7.4),a=En(t.z,-4.2,5.2);if(n!==t.x||s!==t.y||a!==t.z){const r=n-t.x,o=s-t.y,l=a-t.z;t.x=n,t.y=s,t.z=a,this.camera.position.x+=r,this.camera.position.y+=o,this.camera.position.z+=l,this.controls.update()}this.camera.up.set(0,1,0)}setRotationSpeed(e){this.degreesPerSecond=e}getRelativeZoom(){const e=new A().subVectors(this.camera.position,this.controls.target),t=Math.max(1e-4,e.length());return this.viewMode!=="default"?1:En(this.defaultDistance/t,.01,50)}getDebugState(){const e=new A().subVectors(this.camera.position,this.controls.target),t=e.length(),n=Math.atan2(e.x,e.z)*180/Math.PI,s=Math.asin(En(e.y/Math.max(1e-6,t),-1,1))*180/Math.PI,a=Math.acos(En(e.y/Math.max(1e-6,t),-1,1))*180/Math.PI,r=this.camera.view;return{viewMode:this.viewMode,projection:"perspective",azimuthDeg:n,elevationDeg:s,polarDeg:a,zoom:this.getRelativeZoom(),fov:this.camera.fov,aspect:this.camera.aspect,distance:t,target:[this.controls.target.x,this.controls.target.y,this.controls.target.z],position:[this.camera.position.x,this.camera.position.y,this.camera.position.z],controlsEnabled:this.controls.enabled,safeBottom:this.safeBottom,viewOffset:r&&r.enabled?{x:r.offsetX,y:r.offsetY}:{x:0,y:0},defaultDistance:this.defaultDistance}}getDefaultState(){return{azimuthDeg:Xt.azimuthDeg,elevationDeg:Xt.elevationDeg,zoom:1,fov:Xt.fov,distance:this.defaultDistance,target:[this.defaultTarget.x,this.defaultTarget.y,this.defaultTarget.z],position:[this.defaultPosition.x,this.defaultPosition.y,this.defaultPosition.z]}}dispose(){this.controls.dispose()}}function T_(i,e){return i>0?i:e*Xt.margin}class A_ extends iu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new yt;e.deleteAttribute("uv");const t=new ve({side:dn}),n=new ve,s=new ja(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new ie(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new Qt(e,n,6),o=new jt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const l=new ie(e,ns(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new ie(e,ns(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new ie(e,ns(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new ie(e,ns(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new ie(e,ns(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new ie(e,ns(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ns(i){return new $f({color:0,emissive:16777215,emissiveIntensity:i})}const no=new A(0,2.4,.4),R_=26;class C_{sun;hemi;renderer;scene;rig;mats;interior;envRT;bgKey="";decorVisible=!0;cDayTop=new Ue;cDayMid=new Ue;cDayBottom=new Ue;cNightTop=new Ue;cNightMid=new Ue;cNightBottom=new Ue;cTmp=new Ue;cTmp2=new Ue;constructor(e,t,n,s,a){this.renderer=e,this.scene=t,this.rig=n,this.mats=s,this.interior=a;const r=new ia(e);r.compileEquirectangularShader();const o=new A_;this.envRT=r.fromScene(o,.04),t.environment=this.envRT.texture,t.environmentIntensity=.2,r.dispose(),o.traverse(c=>{const h=c;h.geometry?.dispose(),h.material?.dispose()}),this.sun=new ip(16777215,3),this.sun.name="celestial-main-light",this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const l=this.sun.shadow.camera;l.left=-10.5,l.right=10.5,l.top=10.5,l.bottom=-10.5,l.near=1,l.far=55,l.updateProjectionMatrix(),this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.032,this.sun.shadow.radius=2.2,this.sun.target.position.copy(no),t.add(this.sun),t.add(this.sun.target),this.hemi=new Qf(12375280,9077624,.9),this.hemi.name="hemi-fill",t.add(this.hemi)}setQuality(e){const t=e==="high"?2048:1024;this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}setDecorVisible(e){this.decorVisible=e,this.rig.decor.visible=e}apply(e,t,n){const s=e.night,a=new Ue(0,0,0),r=new Ue(0,0,0);let o=0,l=0,c=0,h=0,u=0,d=0,f=0;const g=new Ue(0,0,0);let v=0;this.cDayTop.setRGB(0,0,0),this.cDayMid.setRGB(0,0,0),this.cDayBottom.setRGB(0,0,0),this.cNightTop.setRGB(0,0,0),this.cNightMid.setRGB(0,0,0),this.cNightBottom.setRGB(0,0,0);for(let C=0;C<4;C++){const L=t[C];if(L<=1e-4)continue;const P=Lt[Pl[C]];a.add(this.cTmp.set(P.sunTint).multiplyScalar(L)),r.add(this.cTmp.set(P.moonTint).multiplyScalar(L)),o+=P.sunTintAmount*L,l+=.42*L,c+=P.sunIntensityMul*L,h+=P.moonIntensityMul*L,u+=P.hemiIntensityMul*L,d+=P.exposureAdd*L,f+=P.envMul*L,g.add(this.cTmp.set(P.hemiTint).multiplyScalar(L)),v+=P.hemiTintAmount*L,this.cDayTop.add(this.cTmp.set(P.skyDay.top).multiplyScalar(L)),this.cDayMid.add(this.cTmp.set(P.skyDay.mid).multiplyScalar(L)),this.cDayBottom.add(this.cTmp.set(P.skyDay.bottom).multiplyScalar(L)),this.cNightTop.add(this.cTmp.set(P.skyNight.top).multiplyScalar(L)),this.cNightMid.add(this.cTmp.set(P.skyNight.mid).multiplyScalar(L)),this.cNightBottom.add(this.cTmp.set(P.skyNight.bottom).multiplyScalar(L))}const m=this.cTmp.copy(a).lerp(r,s),p=o*(1-s)+l*s,y=this.cTmp2.copy(e.keyColor).lerp(m,p);this.sun.color.copy(y),this.sun.intensity=e.keyIntensity*(c*(1-s)+h*s),this.sun.position.copy(no).addScaledVector(e.keyDir,R_),this.sun.target.position.copy(no),this.sun.target.updateMatrixWorld(),this.hemi.color.copy(e.hemiSky).lerp(g,Math.min(.55,v*(1-s)+.3*s)),this.hemi.groundColor.copy(e.hemiGround).lerp(g,.08*(1-s)),this.hemi.intensity=e.hemiIntensity*u,this.renderer.toneMappingExposure=Math.max(.6,e.exposure+d),this.scene.environmentIntensity=e.envIntensity*f;const x=this.cDayTop.clone().lerp(this.cNightTop,s),_=this.cDayMid.clone().lerp(this.cNightMid,s),b=this.cDayBottom.clone().lerp(this.cNightBottom,s),S=`${x.getHexString()}|${_.getHexString()}|${b.getHexString()}`;if(S!==this.bgKey){this.bgKey=S;const C=document.documentElement.style;C.setProperty("--bg-top",`#${x.getHexString()}`),C.setProperty("--bg-mid",`#${_.getHexString()}`),C.setProperty("--bg-bottom",`#${b.getHexString()}`)}const M=e.lights;this.rig.interior.intensity=.65+M.interior*jn.interiorPoint,this.rig.spill.intensity=M.interior*jn.spillPoint,this.rig.showcase.intensity=.32+M.showcase*jn.showcasePoint;const w=M.streetLamp<=.002?0:M.streetLamp;this.rig.street.intensity=w*jn.streetSpot,this.mats.shojiMat.emissiveIntensity=.04+M.upstairs*jn.windowEmissive,this.mats.frostedMat.emissiveIntensity=.03+M.upstairs*jn.shopWindowEmissive,this.mats.signMat.emissiveIntensity=.025+M.interior*jn.signEmissive,this.mats.windowPosterMat.emissiveIntensity=.015+M.showcase*.5,this.mats.lampGlassMat.emissiveIntensity=w*3.8,this.interior.pendantBulbMat.emissiveIntensity=.22+M.interior*3.4,this.interior.showcaseStripMat.emissiveIntensity=.1+M.showcase*2.6;const D=jn.glowSpriteOpacity;this.setSpriteOpacity(this.rig.glows.interior,M.interior*D*.92),this.setSpriteOpacity(this.rig.glows.showcase,M.showcase*D*.72),this.setSpriteOpacity(this.rig.glows.upstairs,M.upstairs*D*.48),this.setSpriteOpacity(this.rig.glows.street,w*D*1.25);const T=Math.max(0,Math.min(1.4,n));for(const C of this.rig.spills.interior)C.opacity=M.interior*jn.spillGroundOpacity*(.92+T*.55);for(const C of this.rig.spills.showcase)C.opacity=M.showcase*.19*(.9+T*.5);for(const C of this.rig.spills.street)C.opacity=w*.46*(.9+T*1.05);for(const C of this.rig.spills.wetInterior)C.opacity=T*M.interior*.58;for(const C of this.rig.spills.wetStreet)C.opacity=T*w*.64;for(const C of this.rig.spills.wetShowcase)C.opacity=T*M.showcase*.42;this.decorVisible||(this.setSpriteOpacity(this.rig.glows.interior,0),this.setSpriteOpacity(this.rig.glows.showcase,0),this.setSpriteOpacity(this.rig.glows.upstairs,0),this.setSpriteOpacity(this.rig.glows.street,0))}setSpriteOpacity(e,t){for(const n of e){const s=n.material;s.opacity=Math.max(0,t)}}dispose(){this.scene.remove(this.sun),this.scene.remove(this.sun.target),this.scene.remove(this.hemi),this.sun.shadow.map?.dispose(),this.envRT.dispose(),this.scene.environment=null}}const io=new Ue;function lh(i,e,t){const n=new A(i.keyDir[0],i.keyDir[1],i.keyDir[2]).lerp(new A(e.keyDir[0],e.keyDir[1],e.keyDir[2]),t).normalize(),s=new Ue(i.keyColor).lerp(io.set(e.keyColor),t),a=new Ue(i.hemiSky).lerp(io.set(e.hemiSky),t),r=new Ue(i.hemiGround).lerp(io.set(e.hemiGround),t);return{minutes:i.t+(e.t-i.t)*t,keyDir:n,keyColor:s,keyIntensity:i.keyIntensity+(e.keyIntensity-i.keyIntensity)*t,hemiSky:a,hemiGround:r,hemiIntensity:i.hemiIntensity+(e.hemiIntensity-i.hemiIntensity)*t,exposure:i.exposure+(e.exposure-i.exposure)*t,envIntensity:i.envIntensity+(e.envIntensity-i.envIntensity)*t,night:i.night+(e.night-i.night)*t,lights:{interior:i.lights.interior+(e.lights.interior-i.lights.interior)*t,showcase:i.lights.showcase+(e.lights.showcase-i.lights.showcase)*t,upstairs:i.lights.upstairs+(e.lights.upstairs-i.lights.upstairs)*t,streetLamp:i.lights.streetLamp+(e.lights.streetLamp-i.lights.streetLamp)*t}}}function so(i){const e=en(i,1440),t=Uu;for(let n=0;n<t.length-1;n++){const s=t[n],a=t[n+1];if(e>=s.t&&e<=a.t){const r=a.t===s.t?0:(e-s.t)/(a.t-s.t);return lh(s,a,Xn(0,1,r))}}return lh(t[t.length-1],t[0],0)}function is(i){const e=[0,0,0,0];return e[(i%4+4)%4]=1,e}function ch(i,e,t){return[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t,i[3]+(e[3]-i[3])*t]}class P_{seasonIndex=Nt.initialSeason;seasonPhase=Nt.initialSeason;weights=is(Nt.initialSeason);timeMinutes=Nt.initialTimeMinutes;mode=Nt.initialMode;playing=Nt.initialPlaying;hasPlayed=!1;speed=Nt.initialSpeed;dayDuration=Nt.initialDayDuration;seasonDuration=Nt.initialSeasonDuration;quality="auto";resolvedQuality="high";ambient=!0;uiHidden=!1;collapsed=!1;manualTween=null;qualityDefaultSet=!1;getSnapshot(){return{seasonIndex:this.seasonIndex,seasonName:Pl[this.seasonIndex],seasonPhase:this.seasonPhase,weights:[...this.weights],timeMinutes:this.timeMinutes,mode:this.mode,playing:this.playing,hasPlayed:this.hasPlayed,speed:this.speed,dayDuration:this.dayDuration,seasonDuration:this.seasonDuration,quality:this.quality,resolvedQuality:this.resolvedQuality,ambient:this.ambient,uiHidden:this.uiHidden,collapsed:this.collapsed,seasonAutoActive:this.isSeasonAutoActive(),inManualSeasonTransition:this.manualTween!==null}}isDayAutoActive(){return this.playing&&(this.mode==="day"||this.mode==="both")}isSeasonAutoActive(){return this.playing&&(this.mode==="season"||this.mode==="both")}autoSeasonWeights(e){const t=this.mode==="both"?this.dayDuration:this.seasonDuration,n=this.mode==="both"?Nt.combinedTransitionSeconds:Nt.seasonCycleTransitionSeconds,s=Math.min(.6,n/Math.max(.001,t)),a=en(Math.floor(e),4),r=e-Math.floor(e);if(r<1-s)return is(a);const o=Xn(0,1,(r-(1-s))/s);return ch(is(a),is((a+1)%4),o)}update(e){if(!(e>0))return;const t=this.isSeasonAutoActive();if(this.playing){const n=e*this.speed;(this.mode==="day"||this.mode==="both")&&(this.timeMinutes=en(this.timeMinutes+n*1440/this.dayDuration,1440)),this.mode==="season"?this.seasonPhase=en(this.seasonPhase+n/this.seasonDuration,4):this.mode==="both"&&(this.seasonPhase=en(this.seasonPhase+n/this.dayDuration,4))}if(t&&(this.seasonIndex=en(Math.floor(this.seasonPhase+1e-7),4)),this.manualTween){this.manualTween.elapsed+=e;const n=En(this.manualTween.elapsed/this.manualTween.duration,0,1);this.weights=ch(this.manualTween.from,this.manualTween.to,Xn(0,1,n)),n>=1&&(this.weights=[...this.manualTween.to],this.manualTween=null);return}if(t){const n=this.autoSeasonWeights(this.seasonPhase),s=1-Math.exp(-e*11);let a=0;const r=[0,0,0,0];for(let o=0;o<4;o++)r[o]=this.weights[o]+(n[o]-this.weights[o])*s,a+=Math.abs(n[o]-this.weights[o]);this.weights=a<8e-4?n:r}}setSeason(e,t={}){const n=en(Math.round(e),4),s=is(n);if(this.playing&&(this.mode==="season"?this.playing=!1:this.mode==="both"&&(this.mode="day")),this.seasonIndex=n,this.seasonPhase=n,t.immediate){this.manualTween=null,this.weights=s;return}this.manualTween={from:[...this.weights],to:s,elapsed:0,duration:Nt.seasonTransitionSeconds}}setTimeMinutes(e){this.timeMinutes=En(e,0,1439.999),this.playing&&(this.mode==="both"?this.mode="season":this.mode==="day"&&(this.playing=!1))}setMode(e){this.mode=e,this.playing||(this.playing=!0),this.hasPlayed=!0}togglePlay(){this.playing?this.playing=!1:(this.playing=!0,this.hasPlayed=!0)}play(){this.playing||(this.playing=!0,this.hasPlayed=!0)}pause(){this.playing=!1}setSpeed(e){this.speed=e}setDayDuration(e){this.dayDuration=En(e,Nt.dayDurationRange[0],Nt.dayDurationRange[1])}setSeasonDuration(e){this.seasonDuration=En(e,Nt.seasonDurationRange[0],Nt.seasonDurationRange[1])}setQuality(e){this.quality=e}setResolvedQuality(e){this.resolvedQuality=e,this.qualityDefaultSet=!0}consumeQualityDefaultSet(){const e=this.qualityDefaultSet;return this.qualityDefaultSet=!1,e}setAmbient(e){this.ambient=e}setUiHidden(e){this.uiHidden=e}setCollapsed(e){this.collapsed=e}snapScene(e,t){const n=en(Math.round(e),4);this.playing=!1,this.manualTween=null,this.seasonIndex=n,this.seasonPhase=n,this.weights=is(n),this.timeMinutes=En(t,0,1439.999)}simulate(e){let t=e;for(;t>1e-6;){const n=Math.min(t,.25);this.update(n),t-=n}}}const D_={day:"昼夜循环",season:"四季循环",both:"联合播放"},L_={.5:"0.5×",1:"1×",2:"2×",4:"4×"};class I_{element;root;restoreButton;controller;onResetView;lockUiHidden;moreOpen=!1;last={};playBtn;playIcon;playLabel;modeStatus;seasonStatus;timeStatus;qualityBadge;seasonButtons=[];modeButtons=[];speedButtons=[];presetButtons=[];slider;timeReadout;collapseBtn;moreBtn;morePanel;dayInput;seasonInput;qualitySelect;ambientToggle;domListeners=[];onKeyDown;constructor(e){this.root=e.root,this.restoreButton=e.restoreButton,this.controller=e.controller,this.onResetView=e.onResetView,this.lockUiHidden=e.lockUiHidden??!1;const t=document.createElement("section");t.className="control-bar",t.id="control-bar",t.setAttribute("aria-label","杂货铺场景控制"),t.setAttribute("data-playing","false"),t.innerHTML=`
      <div class="bar-head">
        <button class="play-btn" type="button" data-action="toggle-play" aria-label="开始播放">
          <span class="play-icon" aria-hidden="true">▶</span>
          <span class="play-label">播放</span>
        </button>
        <div class="status-block" aria-live="off">
          <div class="status-line"><span class="status-dot" aria-hidden="true"></span><span class="mode-status" data-testid="mode-status">联合播放 · 已暂停</span></div>
          <div class="status-sub">
            <span class="season-status" data-testid="season-status">春</span>
            <span class="sep" aria-hidden="true">·</span>
            <span class="time-status" data-testid="time-status">10:00</span>
            <span class="quality-badge" data-testid="quality-badge">高画质</span>
          </div>
        </div>
        <div class="head-spacer"></div>
        <div class="head-actions">
          <div class="orbit-controls">
            <button class="ghost-btn" type="button" data-action="orbit" aria-pressed="false">自动旋转</button>
            <input id="orbit-speed" type="range" min="1" max="12" step="0.5" value="3" aria-label="水平旋转速度" />
            <output for="orbit-speed">3°/秒</output>
          </div>
          <button class="ghost-btn" type="button" data-action="reset-view" title="复位视角（R）">复位视角</button>
          <button class="ghost-btn" type="button" data-action="hide-ui" title="隐藏界面（H）">隐藏界面</button>
          <button class="ghost-btn collapse-btn" type="button" data-action="toggle-collapse" aria-expanded="true" title="折叠或展开控制栏">收起</button>
        </div>
      </div>
      <div class="bar-body">
        <div class="row row-primary">
          <div class="group season-group" role="group" aria-label="季节选择">
            <span class="group-label">季节</span>
            <div class="segment" id="season-buttons">
              ${Pl.map((o,l)=>`<button class="season-chip" type="button" data-season="${o}" data-index="${l}" aria-pressed="false">${ah[o]}</button>`).join("")}
            </div>
          </div>
          <div class="group time-group" role="group" aria-label="一天中的时间">
            <div class="time-head">
              <span class="group-label">时刻</span>
              <span class="time-readout" data-testid="time-readout">10:00</span>
            </div>
            <div class="time-controls">
              <input id="time-slider" type="range" min="0" max="1439" step="1" value="600" aria-label="时间，00:00 到 23:59" />
              <div class="preset-chips" id="preset-buttons">
                ${Nt.timePresets.map(o=>`<button type="button" data-minutes="${o.minutes}" title="${Hs(o.minutes)}">${o.label}</button>`).join("")}
              </div>
            </div>
          </div>
        </div>
        <div class="row row-secondary">
          <div class="group mode-group" role="group" aria-label="自动播放模式">
            <span class="group-label">模式</span>
            <div class="segment" id="mode-buttons">
              <button type="button" data-mode="day" aria-pressed="false">昼夜循环</button>
              <button type="button" data-mode="season" aria-pressed="false">四季循环</button>
              <button type="button" data-mode="both" aria-pressed="false">联合播放</button>
            </div>
          </div>
          <div class="group speed-group" role="group" aria-label="播放速度">
            <span class="group-label">倍速</span>
            <div class="segment compact" id="speed-buttons">
              ${[.5,1,2,4].map(o=>`<button type="button" data-speed="${o}" aria-pressed="false">${L_[o]}</button>`).join("")}
            </div>
          </div>
          <div class="group more-group">
            <button class="ghost-btn more-toggle" type="button" data-action="toggle-more" aria-expanded="false" aria-controls="more-panel">时长 · 画质 · 动态 ▾</button>
          </div>
        </div>
        <div class="row row-more" id="more-panel" hidden>
          <div class="group inline-field">
            <label for="day-duration">每昼夜</label>
            <input id="day-duration" type="number" min="${Nt.dayDurationRange[0]}" max="${Nt.dayDurationRange[1]}" step="1" value="${Nt.initialDayDuration}" inputmode="decimal" />
            <span class="unit">秒</span>
          </div>
          <div class="group inline-field">
            <label for="season-duration">每季</label>
            <input id="season-duration" type="number" min="${Nt.seasonDurationRange[0]}" max="${Nt.seasonDurationRange[1]}" step="1" value="${Nt.initialSeasonDuration}" inputmode="decimal" />
            <span class="unit">秒</span>
          </div>
          <div class="more-hint">联合播放中每季 = 一整个昼夜（沿用「每昼夜」时长）；时长极短时过渡窗口自动收窄，保持连续。</div>
          <div class="group inline-field">
            <label for="quality-select">画质</label>
            <select id="quality-select" aria-label="渲染画质">
              <option value="auto">自动</option>
              <option value="high">高</option>
              <option value="low">低</option>
            </select>
          </div>
          <label class="switch" title="关闭后冻结风、花瓣、雨雪、萤火虫等环境微动画；静态季节覆盖不变">
            <input id="ambient-toggle" type="checkbox" checked />
            <span>环境动态</span>
          </label>
        </div>
        <div class="bar-foot">
          <span class="gesture-hint">左键旋转 · 滚轮缩放 · 右键平移 · 双指捏合 · 空格播放/暂停 · H 隐藏界面 · R 复位</span>
          <span class="weathered-note">昭和年间的杂货铺，四季都在等人回来。</span>
        </div>
      </div>
    `,this.root.appendChild(t),this.element=t,this.cacheElements(),this.bindEvents();const n=t.querySelector('[data-action="orbit"]'),s=t.querySelector("#orbit-speed"),a=t.querySelector(".orbit-controls output"),r=()=>{const o=n.getAttribute("aria-pressed")==="true";a.value=s.value+"°/秒",s.setAttribute("aria-valuetext","每秒"+s.value+"度"),s.title="约 "+Math.round(360/s.valueAsNumber)+" 秒一圈",e.onRotationChange(o?s.valueAsNumber:0)};this.listen(n,"click",()=>{n.setAttribute("aria-pressed",String(n.getAttribute("aria-pressed")!=="true")),r()}),this.listen(s,"input",r),r(),this.onKeyDown=o=>this.handleKeyDown(o),window.addEventListener("keydown",this.onKeyDown)}cacheElements(){const e=t=>{const n=this.element.querySelector(t);if(!n)throw new Error(`控制栏缺少元素：${t}`);return n};this.playBtn=e('[data-action="toggle-play"]'),this.playIcon=e(".play-icon"),this.playLabel=e(".play-label"),this.modeStatus=e('[data-testid="mode-status"]'),this.seasonStatus=e('[data-testid="season-status"]'),this.timeStatus=e('[data-testid="time-status"]'),this.qualityBadge=e('[data-testid="quality-badge"]'),this.seasonButtons=Array.from(this.element.querySelectorAll("#season-buttons button")),this.modeButtons=Array.from(this.element.querySelectorAll("#mode-buttons button")),this.speedButtons=Array.from(this.element.querySelectorAll("#speed-buttons button")),this.presetButtons=Array.from(this.element.querySelectorAll("#preset-buttons button")),this.slider=e("#time-slider"),this.timeReadout=e('[data-testid="time-readout"]'),this.collapseBtn=e('[data-action="toggle-collapse"]'),this.moreBtn=e('[data-action="toggle-more"]'),this.morePanel=e("#more-panel"),this.dayInput=e("#day-duration"),this.seasonInput=e("#season-duration"),this.qualitySelect=e("#quality-select"),this.ambientToggle=e("#ambient-toggle")}listen(e,t,n,s){e.addEventListener(t,n,s),this.domListeners.push({el:e,type:t,fn:n,opts:s})}bindEvents(){for(const e of["pointerdown","touchstart","wheel","contextmenu"])this.listen(this.element,e,t=>{t.stopPropagation()},{passive:!0});this.listen(this.playBtn,"click",()=>this.controller.togglePlay()),this.listen(this.element.querySelector('[data-action="reset-view"]'),"click",()=>this.onResetView()),this.listen(this.element.querySelector('[data-action="hide-ui"]'),"click",()=>this.controller.setUiHidden(!0)),this.listen(this.collapseBtn,"click",()=>this.controller.setCollapsed(!this.controller.collapsed)),this.listen(this.moreBtn,"click",()=>{this.moreOpen=!this.moreOpen,this.updateMorePanel()}),this.listen(this.restoreButton,"click",()=>this.controller.setUiHidden(!1)),this.seasonButtons.forEach((e,t)=>{this.listen(e,"click",()=>this.controller.setSeason(t))}),this.modeButtons.forEach(e=>{this.listen(e,"click",()=>{const t=e.dataset.mode;this.controller.setMode(t)})}),this.speedButtons.forEach(e=>{this.listen(e,"click",()=>this.controller.setSpeed(Number(e.dataset.speed)))}),this.listen(this.slider,"input",()=>{this.controller.setTimeMinutes(Number(this.slider.value))}),this.presetButtons.forEach(e=>{this.listen(e,"click",()=>{const t=Number(e.dataset.minutes);Number.isFinite(t)&&this.controller.setTimeMinutes(t)})}),this.listen(this.dayInput,"change",()=>{const e=Number(this.dayInput.value);Number.isFinite(e)&&this.controller.setDayDuration(e),this.dayInput.value=String(Math.round(this.controller.dayDuration))}),this.listen(this.seasonInput,"change",()=>{const e=Number(this.seasonInput.value);Number.isFinite(e)&&this.controller.setSeasonDuration(e),this.seasonInput.value=String(Math.round(this.controller.seasonDuration))}),this.listen(this.qualitySelect,"change",()=>{this.controller.setQuality(this.qualitySelect.value)}),this.listen(this.ambientToggle,"change",()=>{this.controller.setAmbient(this.ambientToggle.checked)})}updateMorePanel(){this.morePanel.hidden=!this.moreOpen,this.moreBtn.setAttribute("aria-expanded",String(this.moreOpen)),this.moreBtn.textContent=this.moreOpen?"收起设置 ▴":"时长 · 画质 · 动态 ▾",this.last.moreOpen=this.moreOpen}setText(e,t){e.textContent!==t&&(e.textContent=t)}update(e){const t=this.last;if(t.playing!==e.playing){const o=e.playing?"暂停":e.hasPlayed?"继续":"播放";this.playIcon.textContent=e.playing?"❚❚":"▶",this.playLabel.textContent=o,this.playBtn.setAttribute("aria-label",e.playing?"暂停播放":e.hasPlayed?"继续播放":"开始播放"),this.playBtn.title=e.playing?"暂停（空格）":"播放 / 继续（空格）",this.playBtn.dataset.state=e.playing?"playing":e.hasPlayed?"paused":"idle",this.element.classList.toggle("is-playing",e.playing),this.element.dataset.playing=String(e.playing),t.playing=e.playing,t.hasPlayed=e.hasPlayed}const n=`${D_[e.mode]} · ${e.playing?"播放中":"已暂停"}`;this.setText(this.modeStatus,n),this.setText(this.seasonStatus,ah[e.seasonName]),this.setText(this.timeStatus,Hs(e.timeMinutes)),this.setText(this.timeReadout,Hs(e.timeMinutes));const s=e.resolvedQuality==="high"?"高画质":"低画质";this.setText(this.qualityBadge,s),this.qualityBadge.title!==`当前画质：${e.quality==="auto"?"自动":e.quality==="high"?"高":"低"}`&&(this.qualityBadge.title=`当前画质：${e.quality==="auto"?"自动":e.quality==="high"?"高":"低"}`),this.element.dataset.mode=e.mode,this.element.dataset.season=e.seasonName,t.seasonIndex!==e.seasonIndex&&(this.seasonButtons.forEach((o,l)=>{const c=l===e.seasonIndex;o.classList.toggle("is-active",c),o.setAttribute("aria-pressed",String(c))}),t.seasonIndex=e.seasonIndex),t.mode!==e.mode&&(this.modeButtons.forEach(o=>{const l=o.dataset.mode===e.mode;o.classList.toggle("is-active",l),o.setAttribute("aria-pressed",String(l))}),t.mode=e.mode),t.speed!==e.speed&&(this.speedButtons.forEach(o=>{const l=Number(o.dataset.speed)===e.speed;o.classList.toggle("is-active",l),o.setAttribute("aria-pressed",String(l))}),t.speed=e.speed);const a=Math.floor(e.timeMinutes)%1440;Number(this.slider.value)!==a&&(this.slider.value=String(a)),this.slider.setAttribute("aria-valuetext",Hs(e.timeMinutes));const r=Nt.timePresets.find(o=>Math.abs(o.minutes-e.timeMinutes)<.75)?.minutes??-1;t.timeMinutes!==r&&(this.presetButtons.forEach(o=>{o.classList.toggle("is-current",Number(o.dataset.minutes)===r)}),t.timeMinutes=r),t.collapsed!==e.collapsed&&(this.element.classList.toggle("is-collapsed",e.collapsed),this.collapseBtn.textContent=e.collapsed?"展开":"收起",this.collapseBtn.setAttribute("aria-expanded",String(!e.collapsed)),this.collapseBtn.title=e.collapsed?"展开控制栏":"折叠控制栏",t.collapsed=e.collapsed),t.uiHidden!==e.uiHidden&&(this.root.classList.toggle("ui-hidden",e.uiHidden),this.restoreButton.hidden=!e.uiHidden||this.lockUiHidden,t.uiHidden=e.uiHidden,e.uiHidden?this.element.setAttribute("aria-hidden","true"):this.element.removeAttribute("aria-hidden")),document.activeElement!==this.dayInput&&Number(this.dayInput.value)!==e.dayDuration&&(this.dayInput.value=String(e.dayDuration)),document.activeElement!==this.seasonInput&&Number(this.seasonInput.value)!==e.seasonDuration&&(this.seasonInput.value=String(e.seasonDuration)),document.activeElement!==this.qualitySelect&&this.qualitySelect.value!==e.quality&&(this.qualitySelect.value=e.quality),this.ambientToggle.checked!==e.ambient&&(this.ambientToggle.checked=e.ambient)}handleKeyDown(e){const t=e.target,n=t?.tagName??"";if(n==="INPUT"||n==="SELECT"||n==="TEXTAREA"||t?.isContentEditable||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==="Space"){if(n==="BUTTON")return;e.preventDefault(),this.controller.togglePlay();return}const s=e.key.toLowerCase();if(s==="h"){if(this.lockUiHidden)return;e.preventDefault(),this.controller.setUiHidden(!this.controller.uiHidden)}else s==="r"?this.onResetView():s>="1"&&s<="4"&&this.controller.setSeason(Number(s)-1)}dispose(){window.removeEventListener("keydown",this.onKeyDown);for(const e of this.domListeners)e.el.removeEventListener(e.type,e.fn,e.opts);this.domListeners.length=0,this.element.remove()}}const jo="NamiyaJP",hh=`"${jo}", "Noto Sans JP", "Yu Gothic", "Hiragino Kaku Gothic ProN", sans-serif`,uh="ナミヤ雑貨店 浪 日用品 贈答品 文房具 荒物";async function dh(i,e,t){try{const n=new URL(`./fonts/${e}`,document.baseURI).href,s=new FontFace(i,`url(${n})`,{weight:t,style:"normal",display:"block"});return document.fonts.add(s),await s.load(),!0}catch(n){return console.error(`字体加载失败：${e}`,n),!1}}async function N_(){const[i,e]=await Promise.all([dh(jo,"NotoSansJP-Black.woff2","900"),dh("NamiyaJPBold","NotoSansJP-Bold.woff2","700")]);if(document.fonts?.ready)try{await document.fonts.ready}catch{}const t=i&&typeof document<"u"&&document.fonts.check(`900 64px "${jo}"`,uh),n=e&&typeof document<"u"&&document.fonts.check('700 48px "NamiyaJPBold"',"アイスクリーム");return t||console.error("日文字体校验失败：招牌字体可能回退到系统字体"),{loaded:t,black:t,bold:n,signSample:uh,error:t?void 0:"Noto Sans JP Black 未通过 document.fonts.check 校验"}}function At(i,e){return i===900?`900 ${e}px ${hh}`:`700 ${e}px "NamiyaJPBold", ${hh}`}function fi(i,e,t,n,s,a,r){const o=new Ml({map:i,color:e,transparent:!0,opacity:0,depthWrite:!1,blending:fs,toneMapped:!1}),l=new ou(o);return l.position.set(t,n,s),l.scale.setScalar(a),l.renderOrder=7,r.add(l),l}function Va(i,e,t,n,s,a,r,o,l=4){const c=new sa({map:i,color:e,transparent:!0,opacity:0,depthWrite:!1,blending:fs,toneMapped:!1}),h=new ie(new Pt(t,n),c);return h.rotation.x=-Math.PI/2,h.position.set(s,a,r),h.renderOrder=l,h.castShadow=!1,h.receiveShadow=!1,o.add(h),c}function Wa(i,e,t,n,s,a,r,o){const l=new sa({map:i,color:e,transparent:!0,opacity:0,depthWrite:!1,blending:fs,toneMapped:!1}),c=new ie(new Pt(t,n),l);return c.rotation.x=-Math.PI/2,c.position.set(s,a,r),c.renderOrder=5,c.castShadow=!1,c.receiveShadow=!1,o.add(c),l}function U_(i,e){const t=new Ve;t.name="namiya-lights",e.add(t);const n=new Ve;n.name="light-glow-visuals",t.add(n);const s=Xe.lampPole,a=s.lampX,r=s.z,o=s.lampY,l=new ja(16760954,0,7.5,1.65);l.position.set(-.25,2.2,2.35),l.castShadow=!1,t.add(l);const c=new ja(16757094,0,6.5,1.8);c.position.set(-.15,2.35,4.55),c.castShadow=!1,t.add(c);const h=new ja(16763022,0,3.2,1.8);h.position.set(2.21,2,4.3),h.castShadow=!1,t.add(h);const u=new ep(16757852,0,11,1.06,.82,1.55);u.position.set(a,o,r),u.target.position.set(a+.05,0,r-.05),u.castShadow=!1,t.add(u),t.add(u.target);const d=i.textures.glow,f={interior:[fi(d,16753228,-.18,1.55,4.2,2.1,n)],showcase:[fi(d,16757598,2.21,1.82,4.16,1.35,n)],upstairs:[fi(d,16757598,-1.97,4.72,4.18,1.35,n),fi(d,16757598,1.97,4.72,4.18,1.35,n),fi(d,16757598,3.74,2.45,1.3,1.2,n),fi(d,16757598,3.74,4.62,-1.6,1.05,n),fi(d,16757598,-3.74,4.62,.4,.95,n)],street:[fi(d,16757071,a,o-.02,r,2,n)]},g=be.sidewalk.topY,v={interior:[Va(d,16750916,3.3,1.4,-.2,g+.012,4.74,n),Va(d,16750916,2.7,.9,-.1,g+.014,5.68,n)],showcase:[Va(d,16755034,1.7,1.05,2.2,g+.012,4.92,n)],street:[Va(d,16752454,2,2.1,a-.12,be.alleyTop+.012,r,n)],wetInterior:[Wa(i.textures.wetReflection,16752715,1.25,1.28,-.2,g+.014,4.72,n),Wa(i.textures.wetReflection,16752715,1.35,.86,-.16,g+.016,5.73,n)],wetStreet:[Wa(i.textures.wetReflection,16752715,.8,2,a+.04,be.alleyTop+.016,r,n)],wetShowcase:[Wa(i.textures.wetReflection,16752715,.85,1.2,2.2,g+.015,4.86,n)]};return{group:t,decor:n,interior:l,spill:c,showcase:h,street:u,glows:f,spills:v}}function el(i,e){const t=Xe.roof,n=t.zMax-t.zMin,s=Math.hypot(t.halfWidth,t.ridgeY-t.eaveY),{position:a,normal:r,uv:o}=i.attributes;for(let l=0;l<a.count;l++){const c=r.getZ(l)?a.getY(l):a.getZ(l),h=r.getX(l)?a.getY(l):a.getX(l);o.setXY(l,.5+e*c/n,.5-e*h/s)}o.needsUpdate=!0}function Ll(i,e=!0,t=!0){i.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)})}function F(i,e,t,n,s={}){const a=new ie(new yt(t[0],t[1],t[2]),e);return a.position.set(n[0],n[1],n[2]),s.rot&&a.rotation.set(s.rot[0],s.rot[1],s.rot[2]),a.castShadow=s.cast??!0,a.receiveShadow=s.receive??!0,s.name&&(a.name=s.name),s.renderOrder!==void 0&&(a.renderOrder=s.renderOrder),i.add(a),a}function _t(i,e,t,n,s,a=s,r=8,o=!0,l=!0){const c=new A().subVectors(n,t),h=c.length(),u=new tt(a,s,h,r,1,!1),d=new ie(u,e);return d.position.copy(t).add(n).multiplyScalar(.5),d.quaternion.setFromUnitVectors(new A(0,1,0),c.normalize()),d.castShadow=o,d.receiveShadow=l,i.add(d),d}function fh(i,e,t,n,s,a,r=28,o=5){const l=new A().addVectors(t,n).multiplyScalar(.5);l.y-=s;const c=new ur([t,l,n]),h=new na(c,r,a,o,!1),u=new ie(h,e);return u.castShadow=!0,u.receiveShadow=!1,i.add(u),u}function ht(i,e,t,n,s=[1,1,1],a){const r=new ie(new un(t,16,12),e);return r.position.set(n[0],n[1],n[2]),r.scale.set(s[0],s[1],s[2]),r.castShadow=!0,r.receiveShadow=!0,a&&(r.name=a),i.add(r),r}function St(i,e={}){const t=new df(i);return t.colorSpace=e.srgb===!1?Vn:pn,t.wrapS=e.clamp?Ln:Li,t.wrapT=e.clamp?Ln:Li,t.magFilter=hn,t.minFilter=Ii,t.generateMipmaps=!0,t.anisotropy=e.anisotropy??8,(e.repeatX||e.repeatY)&&t.repeat.set(e.repeatX??1,e.repeatY??1),e.name&&(t.name=e.name),t.needsUpdate=!0,t}function F_(i,e,t){const n=i.clone();return n.repeat.set(e,t),n.wrapS=Li,n.wrapT=Li,n.needsUpdate=!0,n}function zt(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");if(!s)throw new Error("无法创建 2D Canvas 上下文");return t(s,i,e),n}function O_(){const i=zt(512,256,(e,t,n)=>{const s=Et(9317),a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,"#e7d8c4"),a.addColorStop(.45,"#dccbb4"),a.addColorStop(1,"#eadbc8"),e.fillStyle=a,e.fillRect(0,0,t,n);for(let r=0;r<95;r++){const o=s()*n,l=B(s,1.5,7),c=B(s,.004,.012),h=s()*Math.PI*2;e.beginPath();for(let u=0;u<=t;u+=8){const d=o+Math.sin(u*c+h)*l+Math.sin(u*c*2.7+h)*l*.25;u===0?e.moveTo(u,d):e.lineTo(u,d)}e.strokeStyle=s()>.45?`rgba(92,64,41,${B(s,.07,.24)})`:`rgba(255,246,230,${B(s,.06,.17)})`,e.lineWidth=B(s,.5,2.2),e.stroke()}for(let r=0;r<4;r++){const o=B(s,40,t-40),l=B(s,30,n-30);for(let c=0;c<5;c++)e.strokeStyle=`rgba(75,48,28,${.12-c*.018})`,e.lineWidth=1.2,e.beginPath(),e.ellipse(o,l,4+c*3.4,2+c*1.7,B(s,-.3,.3),0,Math.PI*2),e.stroke()}for(let r=0;r<240;r++){const o=s()*t,l=s()*n;e.fillStyle=s()>.5?"rgba(60,40,24,0.08)":"rgba(255,248,235,0.12)",e.fillRect(o,l,B(s,1,6),B(s,.5,1.5))}for(let r=0;r<8;r++){const o=s()*t,l=s()*n,c=e.createRadialGradient(o,l,0,o,l,B(s,30,80));c.addColorStop(0,"rgba(255,250,240,0.10)"),c.addColorStop(1,"rgba(255,250,240,0)"),e.fillStyle=c,e.fillRect(o-90,l-90,180,180)}});return St(i,{name:"wood-grain"})}function z_(){const i=zt(512,512,(e,t,n)=>{const s=Et(4211);e.fillStyle="#e9e4dc",e.fillRect(0,0,t,n);for(let r=0;r<36;r++){const o=s()*t,l=s()*n,c=B(s,30,130),h=e.createRadialGradient(o,l,0,o,l,c),u=s()>.5;h.addColorStop(0,u?"rgba(108,92,72,0.08)":"rgba(255,252,245,0.12)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(o-c,l-c,c*2,c*2)}for(let r=0;r<4200;r++){e.fillStyle=s()>.5?`rgba(70,58,44,${B(s,.02,.08)})`:`rgba(255,250,240,${B(s,.03,.1)})`;const o=B(s,.6,2.2);e.fillRect(s()*t,s()*n,o,o)}const a=e.createLinearGradient(0,n*.62,0,n);a.addColorStop(0,"rgba(72,62,48,0)"),a.addColorStop(1,"rgba(72,62,48,0.14)"),e.fillStyle=a,e.fillRect(0,0,t,n);for(let r=0;r<16;r++){const o=s()*t,l=B(s,30,130),c=e.createLinearGradient(0,0,0,l);c.addColorStop(0,"rgba(80,68,52,0.10)"),c.addColorStop(1,"rgba(80,68,52,0)"),e.fillStyle=c,e.fillRect(o,0,B(s,1,4),l)}for(let r=0;r<3;r++){let o=s()*t,l=s()*n;e.strokeStyle="rgba(88,76,60,0.14)",e.lineWidth=.8,e.beginPath(),e.moveTo(o,l);for(let c=0;c<6;c++)o+=B(s,-16,20),l+=B(s,8,28),e.lineTo(o,l);e.stroke()}});return St(i,{name:"plaster"})}function B_(){const i=zt(512,512,(e,t,n)=>{const s=Et(8142),a=8,r=t/a,o=3.4;e.fillStyle="#dfe7df",e.fillRect(0,0,t,n);const l=["#9cc5b3","#a6cdbb","#93bda9","#add5c1","#9bc3b0","#a1c9b6","#b1d6c5","#97c0ad"];for(let c=0;c<a;c++)for(let h=0;h<a;h++){const u=h*r+o/2,d=c*r+o/2,f=r-o,g=l[Math.floor(s()*l.length)];e.fillStyle=g,e.fillRect(u,d,f,f);const v=e.createLinearGradient(u,d,u+f,d+f);v.addColorStop(0,"rgba(255,255,255,0.34)"),v.addColorStop(.42,"rgba(255,255,255,0.03)"),v.addColorStop(1,"rgba(30,60,50,0.12)"),e.fillStyle=v,e.fillRect(u,d,f,f),e.fillStyle=s()>.5?`rgba(255,255,255,${B(s,.02,.08)})`:`rgba(40,80,64,${B(s,.02,.08)})`,e.fillRect(u+s()*f*.5,d+s()*f*.5,f*B(s,.2,.5),f*.25),s()>.82&&(e.fillStyle="rgba(50,80,70,0.3)",e.beginPath(),e.arc(u+s()*f,d+s()*f,1.1,0,Math.PI*2),e.fill())}for(let c=0;c<20;c++){const h=s()*t,u=s()*n,d=e.createRadialGradient(h,u,0,h,u,B(s,15,40));d.addColorStop(0,"rgba(95,112,95,0.10)"),d.addColorStop(1,"rgba(95,112,95,0)"),e.fillStyle=d,e.fillRect(h-40,u-40,80,80)}});return St(i,{name:"mosaic-tile"})}function k_(){const i=zt(2048,1024,(e,t,n)=>{const s=Et(1907),a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,"#4a556a"),a.addColorStop(.5,"#3e4859"),a.addColorStop(1,"#465167"),e.fillStyle=a,e.fillRect(0,0,t,n);for(let r=0;r<520;r++){const o=s()*t,l=s()>.45,c=e.createLinearGradient(o,0,o+B(s,-8,8),n);c.addColorStop(0,l?"rgba(175,190,215,0.0)":"rgba(10,16,28,0.0)"),c.addColorStop(.35,l?`rgba(175,190,215,${B(s,.04,.12)})`:`rgba(10,16,28,${B(s,.06,.16)})`),c.addColorStop(1,l?"rgba(175,190,215,0.0)":"rgba(10,16,28,0.0)"),e.strokeStyle=c,e.lineWidth=B(s,1,8),e.beginPath(),e.moveTo(o,0),e.lineTo(o,n),e.stroke()}for(let r=0;r<26;r++){const o=s()*t,l=s()*n,c=B(s,18,70),h=e.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,s()>.35?"rgba(124,92,72,0.09)":"rgba(190,205,225,0.07)"),h.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=h,e.fillRect(o-c,l-c,c*2,c*2)}for(let r=0;r<12;r++){const o=s()*t,l=s()*n;e.fillStyle=`rgba(160,110,70,${B(s,.04,.12)})`,e.beginPath(),e.ellipse(o,l,B(s,2,6),B(s,4,16),0,0,Math.PI*2),e.fill()}for(let r=0;r<35;r++){e.strokeStyle=`rgba(210,220,235,${B(s,.04,.1)})`,e.lineWidth=.7;const o=s()*t,l=s()*n;e.beginPath(),e.moveTo(o,l),e.lineTo(o+B(s,-4,4),l+B(s,12,60)),e.stroke()}});return St(i,{name:"roof-metal",clamp:!0})}function G_(){const i=zt(512,512,(e,t,n)=>{const s=Et(2701);e.fillStyle="#3c3f45",e.fillRect(0,0,t,n);for(let a=0;a<22;a++){const r=s()*t,o=s()*n,l=B(s,30,120),c=e.createRadialGradient(r,o,0,r,o,l);c.addColorStop(0,s()>.5?"rgba(92,95,102,0.16)":"rgba(18,20,25,0.18)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(r-l,o-l,l*2,l*2)}for(let a=0;a<9e3;a++){const r=s()>.52;e.fillStyle=r?`rgba(168,170,175,${B(s,.08,.36)})`:`rgba(12,14,18,${B(s,.1,.42)})`;const o=B(s,.7,2.6);e.fillRect(s()*t,s()*n,o,o)}for(let a=0;a<4;a++){let r=s()*t,o=s()*n;e.strokeStyle="rgba(12,13,16,0.55)",e.lineWidth=B(s,.8,1.7),e.beginPath(),e.moveTo(r,o);for(let l=0;l<12;l++)r+=B(s,-22,26),o+=B(s,-18,20),e.lineTo(r,o);e.stroke()}e.strokeStyle="rgba(24,26,30,0.35)",e.lineWidth=3,e.beginPath(),e.moveTo(0,n*.66),e.lineTo(t,n*.72),e.stroke()});return St(i,{name:"asphalt"})}function H_(){const i=zt(512,512,(e,t,n)=>{const s=Et(5510);e.fillStyle="#b8b6ae",e.fillRect(0,0,t,n);for(let a=0;a<38;a++){const r=s()*t,o=s()*n,l=B(s,25,95),c=e.createRadialGradient(r,o,0,r,o,l);c.addColorStop(0,s()>.45?"rgba(120,116,106,0.14)":"rgba(236,234,226,0.2)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(r-l,o-l,l*2,l*2)}for(let a=0;a<6e3;a++){e.fillStyle=s()>.5?`rgba(70,68,62,${B(s,.04,.14)})`:`rgba(255,255,248,${B(s,.04,.12)})`;const r=B(s,.6,2.2);e.fillRect(s()*t,s()*n,r,r)}for(let a=0;a<2;a++){const r=(a+.5)*(t/2)+B(s,-2,2),o=e.createLinearGradient(r-5,0,r+5,0);o.addColorStop(0,"rgba(60,56,48,0)"),o.addColorStop(.5,"rgba(60,56,48,0.55)"),o.addColorStop(1,"rgba(60,56,48,0)"),e.fillStyle=o,e.fillRect(r-5,0,10,n),e.fillStyle="rgba(235,232,222,0.35)",e.fillRect(r+5,0,3,n);const l=(a+.5)*(n/2)+B(s,-2,2),c=e.createLinearGradient(0,l-5,0,l+5);c.addColorStop(0,"rgba(60,56,48,0)"),c.addColorStop(.5,"rgba(60,56,48,0.55)"),c.addColorStop(1,"rgba(60,56,48,0)"),e.fillStyle=c,e.fillRect(0,l-5,t,10),e.fillStyle="rgba(235,232,222,0.35)",e.fillRect(0,l+5,t,3)}for(let a=0;a<7;a++){const r=s()*t,o=s()*n,l=B(s,12,34);e.fillStyle=s()>.4?"rgba(99,102,78,0.16)":"rgba(70,62,52,0.12)",e.beginPath(),e.ellipse(r,o,l,l*B(s,.3,.8),s()*3,0,Math.PI*2),e.fill()}for(let a=0;a<2;a++){let r=s()*t,o=s()*n;e.strokeStyle="rgba(55,52,46,0.4)",e.lineWidth=1,e.beginPath(),e.moveTo(r,o);for(let l=0;l<8;l++)r+=B(s,-16,18),o+=B(s,6,20),e.lineTo(r,o);e.stroke()}});return St(i,{name:"concrete"})}function V_(){const i=zt(512,512,(e,t,n)=>{const s=Et(7781);e.fillStyle="#5e4d3b",e.fillRect(0,0,t,n);for(let a=0;a<48;a++){const r=s()*t,o=s()*n,l=B(s,18,90),c=e.createRadialGradient(r,o,0,r,o,l);c.addColorStop(0,s()>.5?"rgba(102,88,60,0.28)":"rgba(43,36,27,0.3)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(r-l,o-l,l*2,l*2)}for(let a=0;a<3800;a++){const r=s()>.55;e.fillStyle=r?`rgba(160,140,106,${B(s,.1,.35)})`:`rgba(28,22,16,${B(s,.12,.4)})`;const o=B(s,1,4);e.fillRect(s()*t,s()*n,o,o)}for(let a=0;a<55;a++){const r=s()*t,o=s()*n,l=B(s,2,7);e.fillStyle=s()>.3?`rgba(140,132,118,${B(s,.3,.65)})`:"rgba(96,112,62,0.5)",e.beginPath(),e.ellipse(r,o,l,l*B(s,.4,.8),s()*3,0,Math.PI*2),e.fill()}});return St(i,{name:"soil"})}function W_(){const i=zt(256,512,(e,t,n)=>{const s=Et(3302);e.fillStyle="#c9a25d",e.fillRect(0,0,t,n);const a=32,r=n/a;for(let o=0;o<a;o++){const l=o*r,c=e.createLinearGradient(0,l,0,l+r),h=B(s,.82,1.05);c.addColorStop(0,`rgba(${Math.round(228*h)},${Math.round(190*h)},${Math.round(118*h)},1)`),c.addColorStop(.7,`rgba(${Math.round(202*h)},${Math.round(160*h)},${Math.round(90*h)},1)`),c.addColorStop(.86,"rgba(84,60,32,0.85)"),c.addColorStop(1,"rgba(196,152,84,1)"),e.fillStyle=c,e.fillRect(0,l,t,r);for(let u=0;u<5;u++)e.fillStyle=`rgba(85,58,28,${B(s,.05,.16)})`,e.fillRect(s()*t,l,B(s,.6,2),r*.8)}e.fillStyle="rgba(92,62,34,0.55)",e.fillRect(0,0,8,n),e.fillRect(t-8,0,8,n);for(let o=0;o<18;o++){const l=s()*t,c=s()*n,h=B(s,12,45),u=e.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,s()>.5?"rgba(76,50,26,0.14)":"rgba(255,236,190,0.15)"),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.fillRect(l-h,c-h,h*2,h*2)}});return St(i,{clamp:!0,name:"bamboo-blind"})}function X_(){const i=zt(256,512,(e,t,n)=>{const s=Et(6104),a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,"#f3dfbd"),a.addColorStop(.55,"#f1d5a6"),a.addColorStop(1,"#e8c58e"),e.fillStyle=a,e.fillRect(0,0,t,n);for(let r=0;r<18;r++){const o=r/18*t+B(s,-4,4),l=B(s,6,18),c=e.createLinearGradient(o-l,0,o+l,0);c.addColorStop(0,"rgba(112,76,40,0)"),c.addColorStop(.5,r%2===0?"rgba(112,76,40,0.20)":"rgba(255,247,224,0.27)"),c.addColorStop(1,"rgba(112,76,40,0)"),e.fillStyle=c,e.fillRect(o-l,0,l*2,n)}e.fillStyle="rgba(104,70,38,0.55)",e.fillRect(0,n*.5-5,t,10),e.fillRect(t*.5-4,0,8,n);for(let r=0;r<13;r++)e.strokeStyle="rgba(113,75,38,0.16)",e.lineWidth=1,e.beginPath(),e.arc(r/12*t,n*.88,15,Math.PI,0),e.stroke();for(let r=0;r<120;r++)e.fillStyle=`rgba(104,74,40,${B(s,.02,.08)})`,e.fillRect(s()*t,s()*n,B(s,1,4),B(s,1,3))});return St(i,{clamp:!0,name:"shoji-curtain"})}function Y_(){const i=zt(256,256,(e,t,n)=>{const s=Et(9042),a=e.createLinearGradient(0,0,t,n);a.addColorStop(0,"#d7d6cc"),a.addColorStop(.48,"#c5c8c3"),a.addColorStop(1,"#d9d4c3"),e.fillStyle=a,e.fillRect(0,0,t,n);for(let r=0;r<26;r++){const o=s()*t,l=s()*n,c=B(s,14,60),h=e.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,s()>.5?"rgba(255,255,255,0.20)":"rgba(82,92,96,0.13)"),h.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=h,e.fillRect(o-c,l-c,c*2,c*2)}for(let r=0;r<1600;r++)e.fillStyle=s()>.5?`rgba(255,255,255,${B(s,.03,.12)})`:`rgba(60,70,80,${B(s,.02,.06)})`,e.fillRect(s()*t,s()*n,1.4,1.4);for(let r=0;r<8;r++){const o=s()*t,l=e.createLinearGradient(0,0,0,n);l.addColorStop(0,"rgba(255,255,255,0.0)"),l.addColorStop(.5,"rgba(255,255,255,0.08)"),l.addColorStop(1,"rgba(255,255,255,0.0)"),e.fillStyle=l,e.fillRect(o,0,B(s,2,7),n)}});return St(i,{clamp:!0,name:"frosted-glass"})}function q_(){const i=zt(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.translate(t/2,n/2),e.rotate(-.55),e.beginPath(),e.moveTo(0,-52),e.bezierCurveTo(34,-32,34,20,0,52),e.bezierCurveTo(-34,20,-34,-32,0,-52),e.closePath();const s=e.createLinearGradient(-30,-50,30,50);s.addColorStop(0,"#ffffff"),s.addColorStop(.55,"#f1f1f1"),s.addColorStop(1,"#d4d4d4"),e.fillStyle=s,e.fill(),e.strokeStyle="rgba(105,105,105,0.55)",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,-48),e.lineTo(0,50),e.stroke(),e.lineWidth=1;for(let a=0;a<5;a++){const r=-30+a*16;e.beginPath(),e.moveTo(0,r),e.lineTo(20,r-14),e.moveTo(0,r),e.lineTo(-20,r-14),e.stroke()}});return St(i,{clamp:!0,name:"leaf-card"})}function Z_(){const i=zt(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.translate(t/2,n/2);for(let s=0;s<5;s++){e.save(),e.rotate(s/5*Math.PI*2+.25);const a=e.createRadialGradient(0,0,4,0,0,46);a.addColorStop(0,"#ffffff"),a.addColorStop(.7,"#f7f7f7"),a.addColorStop(1,"#dedede"),e.fillStyle=a,e.beginPath(),e.moveTo(0,-6),e.bezierCurveTo(24,-16,32,-44,12,-50),e.bezierCurveTo(4,-53,-4,-53,-12,-50),e.bezierCurveTo(-32,-44,-24,-16,0,-6),e.closePath(),e.fill(),e.restore()}e.fillStyle="#d8c26a",e.beginPath(),e.arc(0,0,7,0,Math.PI*2),e.fill();for(let s=0;s<8;s++)e.strokeStyle="rgba(170,140,60,0.7)",e.lineWidth=1.1,e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(s/8*Math.PI*2)*13,Math.sin(s/8*Math.PI*2)*13),e.stroke()});return St(i,{clamp:!0,name:"blossom-card"})}function $_(){const i=zt(64,64,(e,t,n)=>{e.clearRect(0,0,t,n),e.translate(t/2,n/2),e.rotate(.5);const s=e.createLinearGradient(0,-24,0,24);s.addColorStop(0,"#ffffff"),s.addColorStop(1,"#e4e4e4"),e.fillStyle=s,e.beginPath(),e.moveTo(0,-23),e.bezierCurveTo(18,-17,20,12,0,24),e.bezierCurveTo(-20,12,-18,-17,0,-23),e.closePath(),e.fill(),e.strokeStyle="rgba(160,140,140,0.45)",e.lineWidth=1.2,e.beginPath(),e.moveTo(0,-14),e.lineTo(0,16),e.stroke()});return St(i,{clamp:!0,name:"petal-card"})}function K_(){const i=zt(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.translate(t/2,n/2+2);const s=e.createLinearGradient(0,-52,0,52);s.addColorStop(0,"#ffffff"),s.addColorStop(1,"#cfcfcf"),e.fillStyle=s;const a=[[0,-55],[10,-31],[28,-39],[23,-20],[52,-20],[29,-2],[38,20],[14,11],[7,31],[0,42],[-7,31],[-14,11],[-38,20],[-29,-2],[-52,-20],[-23,-20],[-28,-39],[-10,-31]];e.beginPath(),a.forEach(([r,o],l)=>l===0?e.moveTo(r,o):e.lineTo(r,o)),e.closePath(),e.fill(),e.strokeStyle="rgba(96,80,60,0.5)",e.lineWidth=1.3,e.beginPath(),e.moveTo(0,-48),e.lineTo(0,38),e.moveTo(0,-10),e.lineTo(28,-28),e.moveTo(0,-10),e.lineTo(-28,-28),e.moveTo(0,6),e.lineTo(30,10),e.moveTo(0,6),e.lineTo(-30,10),e.moveTo(0,38),e.lineTo(0,54),e.stroke()});return St(i,{clamp:!0,name:"maple-leaf-card"})}function J_(){const i=zt(32,128,(t,n,s)=>{t.clearRect(0,0,n,s);const a=t.createLinearGradient(0,0,0,s);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.22,"rgba(225,238,255,0.25)"),a.addColorStop(.55,"rgba(240,247,255,0.95)"),a.addColorStop(.86,"rgba(225,238,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(n/2-.75,0,1.5,s),t.fillStyle=a,t.fillRect(n/2-1.6,s*.16,.8,s*.7)}),e=St(i,{clamp:!0,name:"rain-streak",srgb:!1});return e.colorSpace=Vn,e}function Q_(){const i=zt(64,64,(e,t,n)=>{e.clearRect(0,0,t,n);const s=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.45,"rgba(255,255,255,0.85)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,t,n)});return St(i,{clamp:!0,name:"snowflake",srgb:!1})}function j_(){const i=zt(128,128,(e,t,n)=>{e.clearRect(0,0,t,n);const s=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.28,"rgba(255,255,255,0.55)"),s.addColorStop(.62,"rgba(255,255,255,0.16)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,t,n)});return St(i,{clamp:!0,name:"glow",srgb:!1})}function ev(){const i=zt(128,512,(e,t,n)=>{e.clearRect(0,0,t,n);const s=Et(6123),a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,"rgba(255,255,255,0.07)"),a.addColorStop(.2,"rgba(255,255,255,0.58)"),a.addColorStop(.55,"rgba(255,255,255,0.34)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,0,t,n);for(let o=0;o<34;o++){const l=s()*n;e.fillStyle=`rgba(0,0,0,${B(s,.08,.36)})`,e.fillRect(0,l,t,B(s,1,5))}const r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(0,0,0,1)"),r.addColorStop(.3,"rgba(0,0,0,0)"),r.addColorStop(.7,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,1)"),e.fillStyle=r,e.fillRect(0,0,t,n)});return St(i,{clamp:!0,name:"wet-reflection",srgb:!1})}function tv(){const i=zt(1024,1024,(e,t,n)=>{e.clearRect(0,0,t,n);const s=e.createRadialGradient(t/2,n/2,t*.22,t/2,n/2,t*.5);s.addColorStop(0,"rgba(0,0,0,0.5)"),s.addColorStop(.55,"rgba(0,0,0,0.34)"),s.addColorStop(.82,"rgba(0,0,0,0.12)"),s.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=s,e.fillRect(0,0,t,n);const a=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t*.31);a.addColorStop(0,"rgba(0,0,0,0.26)"),a.addColorStop(.8,"rgba(0,0,0,0.22)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,t,n)});return St(i,{clamp:!0,name:"contact-shadow"})}function Il(i,e,t,n=[],s=.035,a){const r=zt(i,e,(o,l,c)=>{const h=Et(t);if(o.clearRect(0,0,l,c),o.fillStyle="rgba(244,248,255,1)",o.beginPath(),o.moveTo(0,0),o.lineTo(l,0),o.lineTo(l,c),o.lineTo(0,c),o.closePath(),o.fill("evenodd"),s>1e-6){o.globalCompositeOperation="destination-out";for(let u=0;u<42;u++){const d=Math.floor(h()*4),f=d<2?h()*l:d===2?0:l,g=d<2?d===0?0:c:h()*c,v=B(h,12,80)*s/.035,m=o.createRadialGradient(f,g,0,f,g,v);m.addColorStop(0,"rgba(0,0,0,0.75)"),m.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=m,o.fillRect(f-v,g-v,v*2,v*2)}}n.forEach(u=>{const d=u.u0*l,f=u.v0*c,g=(u.u1-u.u0)*l,v=(u.v1-u.v0)*c,m=(u.softness??.35)*Math.min(g,v);o.save(),o.filter=`blur(${Math.max(1,m*.35)}px)`,o.fillStyle="rgba(0,0,0,0.95)",o.beginPath();const p=Math.min(g,v)*.32;o.moveTo(d+p,f),o.arcTo(d+g,f,d+g,f+v,p),o.arcTo(d+g,f+v,d,f+v,p),o.arcTo(d,f+v,d,f,p),o.arcTo(d,f,d+g,f,p),o.closePath(),o.fill(),o.restore()}),o.globalCompositeOperation="source-over";for(let u=0;u<60;u++){const d=h()*l,f=h()*c,g=B(h,20,110),v=o.createRadialGradient(d,f,0,d,f,g);v.addColorStop(0,h()>.5?"rgba(255,255,255,0.24)":"rgba(185,205,235,0.22)"),v.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=v,o.fillRect(d-g,f-g,g*2,g*2)}for(let u=0;u<1400;u++){const d=h()*l,f=h()*c,g=B(h,.06,.22);o.fillStyle=h()>.5?`rgba(255,255,255,${g})`:`rgba(150,175,215,${g})`;const v=B(h,1,3);o.fillRect(d,f,v,v)}a&&(o.globalCompositeOperation="destination-in",o.beginPath(),o.ellipse(a.cx,a.cy,a.rx,a.ry,0,0,Math.PI*2),o.fillStyle="rgba(255,255,255,1)",o.fill(),o.globalCompositeOperation="source-over")});return St(r,{clamp:!0,name:`snow-cover-${t}`})}function nv(){const i=Et(905),e=zt(1024,1024,(t,n,s)=>{t.fillStyle="#897f70",t.fillRect(0,0,n,s);for(let r=0;r<n;r+=256)for(let o=0;o<s;o+=256){const l=211+Math.floor(i()*17);t.fillStyle="#f6efda",t.fillRect(r+2,o+2,252,252),t.fillStyle="#afa594",t.fillRect(r+5,o+5,249,249),t.fillStyle="rgb("+l+","+(l-6)+","+(l-18)+")",t.fillRect(r+5,o+5,246,246);for(let c=0;c<90;c++){const h=r+8+i()*240,u=o+8+i()*240,d=3+i()*42,f=t.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,i()<.5?"#62493312":"#ffffff30"),f.addColorStop(1,"transparent"),t.fillStyle=f,t.fillRect(h-d,u-d,2*d,2*d)}}const a=t.getImageData(0,0,n,s);for(let r=0;r<a.data.length;r+=4){const o=(i()+i()-1)*15-(i()<.009?38:0);for(let l=0;l<3;l++)a.data[r+l]+=o}t.putImageData(a,0,0)});return St(e,{name:"limestone"})}function iv(){const i=Et(785),e=zt(2048,128,(t,n,s)=>{const a=t.createLinearGradient(0,0,0,s);a.addColorStop(0,"#746456"),a.addColorStop(.19,"#c5b9ab"),a.addColorStop(.82,"#e1d4c3"),a.addColorStop(.97,"#fff3d8"),a.addColorStop(1,"#8e7f71"),t.fillStyle=a,t.fillRect(0,0,n,s);for(let r=0;r<520;r++){const o=i()*n,l=i()*s;t.beginPath();const c=10+i()*420;for(let h=0;h<c;h+=4){const u=o+h;t.lineTo(u,l+2*Math.sin(u*.021)+6*Math.sin(u*.006+l*.05)+i())}t.lineWidth=.4+i()*2,t.strokeStyle=i()<.53?"#492b1c42":"#fff4d74a",t.stroke()}for(let r=0;r<6500;r++)t.fillStyle=i()<.5?"#58301e45":"#ffefcb68",t.fillRect(i()*n,i()*s,1+i()*10,1+i()*2)});return St(e,{name:"weathered-cedar"})}function sv(){const i=zt(1024,1024,(t,n,s)=>{t.fillStyle="#fff",t.fillRect(0,0,n,s),t.translate(n/2,s/2);const a=(r,o,l,c,h=0)=>{t.save(),t.translate(r*64,o*64),t.rotate(h);for(const[u,d]of[[15,.42],[4,.56]])t.filter="blur("+u+"px)",t.fillStyle="rgba(0,0,0,"+d+")",t.fillRect(-l*32-2,-c*32-2,l*64+4,c*64+4);t.restore()};a(0,0,7.52,8.31),a(-4.59,-1.98,1.92,1.94),a(-.25,4.4,2.4,.57);for(const{x:r,z:o,width:l,depth:c}of[Xe.freezer,Xe.bench])a(r,o,l,c);a(Xe.mailbox.x,Xe.mailbox.z,.38,.34),a(Xe.tree.x,Xe.tree.z,.66,.65),a(Xe.lampPole.x,Xe.lampPole.z,.43,.43),a(-1.95,-4.64,1.1,.72),a(-.55,-4.35,1.05,.5);for(const r of[-3.02,2.95,2.42])a(r,r===2.42?-4.8:-4.61,.31,.31);for(let r=0;r<3;r++)a(.52+r*.62,r===1?-4.655:-4.57,.48,.48);Xe.fence.posts.forEach(([r,o],l)=>{if(!l)return;const[c,h]=Xe.fence.posts[l-1];a((r+c)/2,(o+h)/2,Math.hypot(o-h,r-c),.13,Math.atan2(o-h,r-c))})}),e=St(i,{srgb:!1,clamp:!0,name:"ground-occlusion"});return e.flipY=!1,e.channel=1,e}function tr(i,e){return e>=be.sidewalk.z0?be.sidewalk.topY:i>=Xe.xMax+.08?be.alleyTop:i<=Xe.gardenEdgeX?be.gardenTop:i<=Xe.xMin-.08?be.alleyTop:be.backTop}function ds(i,e,t=0){const n=i-be.centerX,s=e-be.centerZ,a=be.radius-t;return n*n+s*s<=a*a}function ph(i,e,t){return(e.x-i.x)*(t.z-i.z)-(e.z-i.z)*(t.x-i.x)}function mh(i,e,t,n){const s=e.x-i.x,a=e.z-i.z,r=n.x-t.x,o=n.z-t.z,l=s*o-a*r;if(Math.abs(l)<1e-12)return{x:e.x,z:e.z};const c=((t.x-i.x)*o-(t.z-i.z)*r)/l;return{x:i.x+s*c,z:i.z+a*c}}function av(i,e){let t=i;for(let n=0;n<e.length;n++){const s=e[n],a=e[(n+1)%e.length],r=t;t=[];for(let o=0;o<r.length;o++){const l=r[o],c=r[(o+r.length-1)%r.length],h=ph(s,a,l)>=-1e-9,u=ph(s,a,c)>=-1e-9;h?(u||t.push(mh(c,l,s,a)),t.push(l)):u&&t.push(mh(c,l,s,a))}if(!t.length)break}return t}function rv(i,e,t,n=96){const s=[];for(let a=0;a<n;a++){const r=a/n*Math.PI*2;s.push({x:i+Math.cos(r)*t,z:e+Math.sin(r)*t})}return s}const ov=rv(be.centerX,be.centerZ,be.layerRadius,96);function lv(i,e,t,n,s){let r=av([{x:i,z:t},{x:e,z:t},{x:e,z:n},{x:i,z:n}],ov);if(r=r.filter((d,f)=>{const g=r[(f+r.length-1)%r.length];return Math.hypot(d.x-g.x,d.z-g.z)>1e-4}),r.length<3)return null;const o=r.map(d=>({x:d.x,y:-d.z}));let l=0;for(let d=0;d<o.length;d++){const f=o[d],g=o[(d+1)%o.length];l+=f.x*g.y-g.x*f.y}l<0&&o.reverse();const c=new gr;c.moveTo(o[0].x,o[0].y);for(let d=1;d<o.length;d++)c.lineTo(o[d].x,o[d].y);c.closePath();const h=new aa(c,{depth:s,bevelEnabled:!1,steps:1,curveSegments:1});h.rotateX(-Math.PI/2);const u=h.getAttribute("uv");if(u){const d=e-i,f=n-t;for(let g=0;g<u.count;g++){const v=u.getX(g),m=u.getY(g);u.setXY(g,(v-i)/d,(-m-t)/f)}u.needsUpdate=!0}return h.computeVertexNormals(),h}function Fs(i,e,t){const n=t.textureW??1024,s=t.textureH??256,a=t.centerX-t.width/2,r=t.centerZ-t.depth/2,o={cx:(be.centerX-a)/t.width*n,cy:(be.centerZ-r)/t.depth*s,rx:(be.layerRadius-.004)/t.width*n,ry:(be.layerRadius-.004)/t.depth*s},l=Il(n,s,t.seed,t.holes,t.ragged??.03,o);l.anisotropy=e.maxAnisotropy;const c=new ve({map:l,color:14542836,roughness:.94,metalness:0,transparent:!0,opacity:0,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});e.registerSnowMaterial(c,0);const h=new Pt(t.width,t.depth,18,Math.max(4,Math.round(t.depth/t.width*18))),u=h.attributes.position,d=Et(t.seed+47);for(let g=0;g<u.count;g++){const v=u.getX(g),m=u.getY(g),p=Math.min(1,Math.min(v+t.width/2,t.width/2-v)*2.5,Math.min(m+t.depth/2,t.depth/2-m)*4),y=Math.sin(v*2.7+d()*.1)*.012+Math.sin(m*5.1+v*1.3)*.012+B(d,-.004,.004);u.setZ(g,Math.max(0,y)*Math.max(0,p))}h.rotateX(-Math.PI/2),h.computeVertexNormals();const f=new ie(h,c);return f.name=t.name,f.position.set(t.centerX,t.surfaceY+(t.lift??.024),t.centerZ),f.receiveShadow=!0,f.castShadow=!1,f.userData.noCameraFit=!0,i.add(f),{material:c,mesh:f}}function pi(i,e,t,n,s,a,r,o){return{u0:(i-s)/(a-s),u1:(e-s)/(a-s),v0:1-(n-r)/(o-r),v1:1-(t-r)/(o-r)}}function ao(i,e,t,n,s,a,r,o){const l=new Ve;l.name=o,l.position.set(t,r,n),F(l,e.drainMat,[s,.018,.035],[0,.008,-a/2+.0175],{cast:!1}),F(l,e.drainMat,[s,.018,.035],[0,.008,a/2-.0175],{cast:!1}),F(l,e.drainMat,[.035,.018,a],[-s/2+.0175,.008,0],{cast:!1}),F(l,e.drainMat,[.035,.018,a],[s/2-.0175,.008,0],{cast:!1});const c=Math.max(4,Math.floor(s/.075));for(let h=1;h<c;h++){const u=-s/2+h/c*s;F(l,e.ironMat,[.022,.014,a-.05],[u,.007,0],{cast:!1})}F(l,e.drainMat,[s-.05,.012,.024],[0,.006,0],{cast:!1}),i.add(l)}function cv(i){const e=new Ve;e.name="base-ground";const t=[],n=[],s=[],a=new ie(new Pt(17.6,17.6),i.contactShadowMat);a.name="base-contact-shadow",a.rotation.x=-Math.PI/2,a.position.set(be.centerX,-.285,be.centerZ),a.renderOrder=-2,e.add(a);const r=new tt(be.radius,be.radius,be.thickness,128,1,!1),o=new ie(r,i.concreteBaseMat);o.name="base-slab",o.userData.noBatch=!0,o.position.set(be.centerX,-.22/2,be.centerZ),o.castShadow=!0,o.receiveShadow=!0,e.add(o);const l=new ie(new Ms(be.radius-.015,.022,8,128),i.darkMetalMat);l.name="base-rim-top",l.rotation.x=Math.PI/2,l.position.set(be.centerX,-.014,be.centerZ),l.castShadow=!1,l.receiveShadow=!0,e.add(l);const c=new ie(new Ms(be.radius-.012,.028,8,128),i.roofEdgeMat);c.name="base-rim-bottom",c.rotation.x=Math.PI/2,c.position.set(be.centerX,-.188,be.centerZ),c.castShadow=!1,c.receiveShadow=!0,e.add(c);const h=new ie(new tt(be.radius+.004,be.radius+.004,.022,128,1,!0),i.darkMetalMat);h.name="base-side-band",h.position.set(be.centerX,-.036,be.centerZ),h.castShadow=!1,h.receiveShadow=!0,e.add(h);const u=be.layerRadius*2,d=-u/2,f=u/2,g=be.sidewalk.z0,v=be.centerZ+be.layerRadius,m=v-g,p=(W,ae,pe,Te,fe,Le,We)=>{const Me=lv(ae,pe,Te,fe,Le);if(!Me)return null;const Ie=We===i.soilMat?We.clone():We;Ie.aoMap=i.textures.groundAO;const Be=Me.getAttribute("uv").clone(),ee=Me.getAttribute("position");for(let oe=0;oe<ee.count;oe++)Be.setXY(oe,.5+ee.getX(oe)/16,.5+ee.getZ(oe)/16);Me.setAttribute("uv1",Be);const de=new ie(Me,Ie);if(de.name=W,We!==i.soilMat){const oe=Me.getAttribute("uv"),Re=Me.getAttribute("position");for(let _e=0;_e<Re.count;_e++)oe.setXY(_e,Re.getX(_e)/2.4,Re.getZ(_e)/2.4)}return de.receiveShadow=!0,de.castShadow=!1,de.userData.noBatch=!0,e.add(de),s.push(de),de},y=i.concreteMaterial(u,m);p("sidewalk-front",d,f,g,v,be.sidewalk.topY,y),t.push({material:y,dryRoughness:.86,wetRoughness:.3});const x=Xe.xMax+.08,_=be.layerRadius,b=_-x,S=i.concreteMaterial(b,8);p("alley-right",x,_,-4,4,be.alleyTop,S),t.push({material:S,dryRoughness:.86,wetRoughness:.3});const M=Xe.gardenEdgeX,w=Xe.xMin-.08,D=w-M,T=i.concreteMaterial(D,8);p("left-path",M,w,-4,4,be.alleyTop,T),t.push({material:T,dryRoughness:.87,wetRoughness:.34});const C=-6.54,L=Xe.gardenEdgeX,P=4,U=be.centerZ-be.layerRadius,z=L-C,V=P-U;p("garden-soil",C,L,U,P,be.gardenTop,i.soilMat);const H=Xe.gardenEdgeX,K=be.layerRadius,Y=be.centerZ-be.layerRadius,Q=-4,he=i.concreteMaterial(K-H,Q-Y);p("backyard",H,K,Y,Q,be.backTop,he),t.push({material:he,dryRoughness:.87,wetRoughness:.38}),F(e,i.drainMat,[.05,.012,7.2],[x+.12,be.alleyTop+.008,-.05],{cast:!1}),F(e,i.drainMat,[D-.02,.012,.055],[(M+w)/2,be.alleyTop+.008,-3.86],{cast:!1}),ao(e,i,-3.2,4.93,.46,.28,be.sidewalk.topY+.002,"drain-left"),ao(e,i,3.12,4.93,.46,.28,be.sidewalk.topY+.002,"drain-right"),ao(e,i,4.62,3.15,.5,.32,be.alleyTop+.004,"drain-alley");const ge=i.stoneStepMat,Fe=[[-4.06,3.78,.31,.3],[-4.02,3.28,.29,1.2],[-4.08,2.76,.32,2.1],[-4,2.25,.3,.8],[-4.07,1.72,.31,1.7],[-4.02,1.2,.28,.2],[-4.07,.68,.3,1.1],[-4,.14,.3,2.4],[-4.06,-.4,.29,.6]];for(const[W,ae,pe,Te]of Fe){if(!ds(W,ae,.5))continue;const fe=new tt(pe*.9,pe,.04,11,1),Le=fe.attributes.position;for(let Me=0;Me<Le.count;Me++){const Ie=Le.getX(Me),Be=Le.getZ(Me),ee=1+.07*Math.sin(Ie*21+Be*11+Te*3);Le.setX(Me,Ie*ee),Le.setZ(Me,Be*ee)}fe.computeVertexNormals();const We=new ie(fe,ge);We.position.set(W,be.alleyTop+.02,ae),We.rotation.y=Te,We.receiveShadow=!0,We.castShadow=!0,e.add(We)}F(e,i.stoneStepMat,[2.25,.13,.4],[-.25,be.sidewalk.topY+.065,4.24],{cast:!0,name:"entrance-step"}),F(e,i.stoneStepMat,[2.4,.06,.55],[-.25,be.sidewalk.topY+.03,4.43],{cast:!1,name:"entrance-step-low"});{const W=d,ae=f,pe=g,Te=v,fe=[{...pi(-1.45,1.02,3.98,4.86,W,ae,pe,Te),softness:.28},{...pi(-.22,.64,4.78,6.75,W,ae,pe,Te),softness:.2},{...pi(-4.48,-3.66,3.86,5.17,W,ae,pe,Te),softness:.25}];n.push(Fs(e,i,{name:"snow-sidewalk",width:u,depth:m,centerX:0,centerZ:(g+v)/2,surfaceY:be.sidewalk.topY,seed:1101,holes:fe,ragged:.028,lift:.022}))}{const W=x,ae=_,fe=[{...pi(x+.2,x+.75,-4,4,W,ae,-4,4),softness:.22}];n.push(Fs(e,i,{name:"snow-alley",width:b,depth:8,centerX:(x+_)/2,centerZ:0,surfaceY:be.alleyTop,seed:1303,holes:fe,textureW:512,textureH:1024,ragged:.04,lift:.022}))}{const fe=[{...pi(-4.28,-3.84,2.25,4,M,w,-4,4),softness:.3}];n.push(Fs(e,i,{name:"snow-left-path",width:D,depth:8,centerX:(M+w)/2,centerZ:0,surfaceY:be.alleyTop,seed:1404,holes:fe,textureW:384,textureH:1024,ragged:.04,lift:.022}))}{const W=H,ae=K,pe=Y,fe=[{...pi(-.8,.45,-4.45,-3.95,W,ae,pe,Q),softness:.25}];n.push(Fs(e,i,{name:"snow-backyard",width:K-H,depth:Q-Y,centerX:W+(K-H)/2,centerZ:pe+(Q-Y)/2,surfaceY:be.backTop,seed:1505,holes:fe,textureW:1024,textureH:192,ragged:.035,lift:.022}))}{const W=[{...pi(-5.5,-4.42,2.4,3.35,C,L,U,P),softness:.22},{...pi(-5.5,-4.42,-4.3,-.4,C,L,U,P),softness:.15}];n.push(Fs(e,i,{name:"snow-garden",width:z,depth:V,centerX:(C+L)/2,centerZ:(U+P)/2,surfaceY:be.gardenTop,seed:1606,holes:W,textureW:384,textureH:1024,ragged:.06,lift:.02}))}Ll(e,!0,!0);for(const W of n)W.mesh.castShadow=!1,W.mesh.receiveShadow=!0;for(const W of s)W.castShadow=!1;return a.castShadow=!1,a.receiveShadow=!1,l.castShadow=!1,c.castShadow=!1,h.castShadow=!1,{group:e,wetMaterials:t,snowOverlays:n}}const vs=["#e7d8bb","#c04d3a","#4e7c5b","#3f5678","#d2a43b","#8b6242","#4f8a86","#d39ba1","#7ea3c3","#ebe5d6","#a56a3a","#7f3e39"];class hv{boxes=[];cans=[];bottles=[];jars=[];box(e,t,n,s,a,r,o,l){this.boxes.push({x:e,y:t+a/2,z:n,w:s,h:a,d:r,rotY:o,color:l})}can(e,t,n,s,a,r){this.cans.push({x:e,y:t+a/2,z:n,r:s,h:a,color:r})}bottle(e,t,n,s,a,r){this.bottles.push({x:e,y:t,z:n,r:s,h:a,color:r})}jar(e,t,n,s,a,r){this.jars.push({x:e,y:t,z:n,r:s,h:a,color:r})}build(e,t){const n=new Gt,s=new A,a=new A,r=new je,o=new Ue;if(this.boxes.length){const l=new Qt(new yt(1,1,1),e.goodsBoxMat,this.boxes.length);l.name="goods-boxes",this.boxes.forEach((c,h)=>{n.setFromAxisAngle(new A(0,1,0),c.rotY),s.set(c.x,c.y,c.z),a.set(c.w,c.h,c.d),r.compose(s,n,a),l.setMatrixAt(h,r),l.setColorAt(h,o.set(c.color))}),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.castShadow=!1,l.receiveShadow=!0,l.frustumCulled=!1,t.add(l)}if(this.cans.length){const l=new tt(.5,.5,1,12),c=new Qt(l,e.goodsCanMat,this.cans.length);c.name="goods-cans",this.cans.forEach((h,u)=>{n.identity(),s.set(h.x,h.y,h.z),a.set(h.r*2,h.h,h.r*2),r.compose(s,n,a),c.setMatrixAt(u,r),c.setColorAt(u,o.set(h.color))}),c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.castShadow=!1,c.receiveShadow=!0,c.frustumCulled=!1,t.add(c)}if(this.bottles.length){const l=[new te(0,0),new te(.34,0),new te(.38,.04),new te(.38,.56),new te(.24,.72),new te(.2,.9),new te(.23,.94),new te(.2,1),new te(0,1)],c=new ra(l,12),h=new Qt(c,e.bottleMat,this.bottles.length);h.name="goods-bottles",this.bottles.forEach((u,d)=>{n.identity(),s.set(u.x,u.y,u.z),a.set(u.r*2,u.h,u.r*2),r.compose(s,n,a),h.setMatrixAt(d,r),h.setColorAt(d,o.set(u.color))}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.castShadow=!1,h.receiveShadow=!0,h.frustumCulled=!1,h.renderOrder=1,t.add(h)}if(this.jars.length){const l=new tt(.5,.46,1,14),c=new Qt(l,e.goodsJarMat,this.jars.length);c.name="goods-jars",this.jars.forEach((d,f)=>{n.identity(),s.set(d.x,d.y+d.h/2,d.z),a.set(d.r*2,d.h,d.r*2),r.compose(s,n,a),c.setMatrixAt(f,r),c.setColorAt(f,o.set(d.color))}),c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.castShadow=!1,c.receiveShadow=!0,c.frustumCulled=!1,c.renderOrder=2,t.add(c);const h=new tt(.5,.5,.18,12),u=new Qt(h,e.goldMat,this.jars.length);u.name="goods-jar-lids",this.jars.forEach((d,f)=>{n.identity(),s.set(d.x,d.y+d.h+d.h*.04,d.z),a.set(d.r*2.05,d.r*.6,d.r*2.05),r.compose(s,n,a),u.setMatrixAt(f,r)}),u.instanceMatrix.needsUpdate=!0,u.castShadow=!1,u.frustumCulled=!1,t.add(u)}}}function uv(i,e,t,n){let s=-1.58;const a=1.08;for(;s<a;){const r=e();if(n===3&&r<.5){const o=B(e,.034,.05),l=B(e,.2,.3);if(s+o*2>a)break;i.bottle(s+o,t,1.15+B(e,-.03,.03),o,l,Nn(e,["#4c7c58","#6c7b3e","#8e5c2c","#6b8c76","#3a4a3d"])),s+=o*2+B(e,.02,.06)}else if(n===1&&r<.42){const o=B(e,.05,.068),l=B(e,.14,.2);if(s+o*2>a)break;i.jar(s+o,t,1.16+B(e,-.02,.02),o,l,Nn(e,["#f3e1b6","#f1c4ae","#e7d4a0","#d9c4a1"])),s+=o*2+B(e,.03,.07)}else if(r<.7){const o=B(e,.043,.06),l=B(e,.12,.22);if(s+o*2>a)break;i.can(s+o,t,1.14+B(e,-.03,.03),o,l,Nn(e,vs)),s+=o*2+B(e,.025,.06)}else{const o=B(e,.12,.27),l=B(e,.11,.3),c=B(e,.13,.22);if(s+o>a)break;i.box(s+o/2,t,1.16,o,l,c,B(e,-.12,.12),Nn(e,vs)),s+=o+B(e,.012,.035)}}}function dv(i,e,t,n){let s=1.5;const a=3.28,r=-1.69;for(;s<a;){const o=e();if(n===2&&o<.42){const l=B(e,.032,.048),c=B(e,.19,.28);if(s+l*2>a)break;i.bottle(r+B(e,-.025,.025),t,s+l,l,c,Nn(e,["#4c7c58","#6c7b3e","#8e5c2c","#6b8c76"])),s+=l*2+.035}else if(o<.54){const l=B(e,.042,.058),c=B(e,.12,.21);if(s+l*2>a)break;i.can(r,t,s+l,l,c,Nn(e,vs)),s+=l*2+.04}else{const l=B(e,.11,.24),c=B(e,.11,.27),h=B(e,.13,.21);if(s+l>a)break;i.box(r,t,s+l/2,h,c,l,0,Nn(e,vs)),s+=l+.022}}}function ro(i,e,t){let n=-1.28;const s=.14;for(;n<s;){const a=B(e,.1,.22),r=B(e,.1,.24),o=B(e,.14,.22);if(n+a>s)break;e()>.38?i.box(n+a/2,t,2.15,a,r,o,B(e,-.1,.1),Nn(e,vs)):i.can(n+.06,t,2.15,.055,B(e,.12,.2),Nn(e,vs)),n+=a+B(e,.02,.045)}}function tl(i,e,t,n,s,a=1){const r=new Ve;r.name="milk-bottle";const o=[new te(0,0),new te(.046,0),new te(.05,.018),new te(.05,.115),new te(.036,.16),new te(.03,.2),new te(.035,.228),new te(.028,.245),new te(0,.245)],l=new ie(new ra(o,16),e.milkBottleMat);l.castShadow=!0,l.receiveShadow=!0,r.add(l);const c=new ie(new tt(.031,.033,.014,14),e.galvanizedMat);c.position.y=.25,r.add(c);const h=new ie(new tt(.0515,.0515,.026,16),e.blueMetalMat);h.position.y=.08,h.castShadow=!1,r.add(h);const u=new ie(new tt(.052,.052,.014,16),e.redPlasticMat);return u.position.y=.105,r.add(u),r.position.set(t,n,s),r.scale.setScalar(a),i.add(r),r}function Os(i,e,t,n,s,a,r=.09,o=.28){const l=new Ve;l.name="candy-jar";const c=[new te(0,0),new te(r*.86,0),new te(r,.02),new te(r*1.02,o*.8),new te(r*.86,o*.9),new te(r*.7,o*.94),new te(r*.7,o),new te(0,o)],h=new ie(new ra(c,18),e.jarGlassMat);h.castShadow=!1,h.renderOrder=3,l.add(h);const u=new ie(new tt(r*.78,r*.8,.035,18),e.woodTrimMat);u.position.y=o+.015,u.castShadow=!0,l.add(u);const d=new ie(new un(.028,10,8),e.woodTrimMat);d.position.y=o+.052,d.castShadow=!0,l.add(d);const f=["#d64235","#e7b83d","#3e8e6e","#4e79b7","#e18a3c","#d38caa","#f1e4c4"],g=13,v=new un(.5,8,6),m=new Qt(v,e.candyMat,g),p=new je,y=new Gt,x=new A,_=new A,b=new Ue;for(let M=0;M<g;M++){const w=a()*Math.PI*2,D=Math.sqrt(a())*r*.55;x.set(Math.cos(w)*D,.036+a()*o*.42,Math.sin(w)*D),_.setScalar(B(a,.038,.055)),p.compose(x,y,_),m.setMatrixAt(M,p),m.setColorAt(M,b.set(Nn(a,f)))}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),m.castShadow=!1,m.renderOrder=1,l.add(m);const S=new ie(new Pt(r*.9,o*.26),new ve({color:15787208,roughness:.85}));S.position.set(0,o*.4,r*.97),l.add(S),l.position.set(t,n,s),i.add(l)}function gh(i,e,t,n,s,a=1,r=0){const o=new Ve;o.name="toy-car";const l=F(o,e.toyRedMat,[.21,.065,.1],[0,.062,0],{name:"toy-car-body"});l.castShadow=!0,F(o,e.warmWhiteMat,[.19,.01,.085],[0,.098,0],{cast:!1}),F(o,e.toyBlueMat,[.105,.062,.088],[-.015,.128,0],{name:"toy-car-cabin"}),F(o,e.toyBlueMat,[.1,.012,.092],[-.015,.162,0],{cast:!1});for(const h of[-1,1])F(o,e.clearGlassMat,[.075,.036,.004],[-.015,.128,h*.046],{cast:!1});F(o,e.clearGlassMat,[.004,.036,.07],[.039,.128,0],{cast:!1});const c=new tt(.032,.032,.028,12);for(const h of[-.065,.065])for(const u of[-.055,.055]){const d=new ie(c,e.ironMat);d.rotation.x=Math.PI/2,d.position.set(h,.035,u),d.castShadow=!0,o.add(d);const f=new ie(new tt(.012,.012,.031,8),e.warmWhiteMat);f.rotation.x=Math.PI/2,f.position.set(h,.035,u),o.add(f)}return F(o,e.galvanizedMat,[.014,.022,.11],[.11,.04,0],{cast:!1}),F(o,e.galvanizedMat,[.014,.022,.11],[-.11,.04,0],{cast:!1}),o.position.set(t,n,s),o.rotation.y=r,o.scale.setScalar(a),i.add(o),o}function fv(i,e,t,n,s){const a=new Ve;a.name="maneki-neko";const r=new ve({color:16052454,roughness:.32,metalness:0}),o=new ve({color:15179934,roughness:.5}),l=new ve({color:1907224,roughness:.4}),c=new ve({color:11875621,roughness:.45}),h=e.goldMat,u=ht(a,r,.14,[0,.145,0],[1,1.12,.86],"cat-body");u.castShadow=!0;const d=new ie(new tt(.135,.15,.035,20),e.woodDarkMat);d.position.y=.018,d.castShadow=!0,a.add(d);const f=ht(a,r,.125,[0,.33,.012],[1.08,.94,.96],"cat-head");f.castShadow=!0;for(const y of[-1,1]){const x=new ie(new tt(.004,.065,.13,4),r);x.position.set(y*.088,.425,.01),x.rotation.z=y*-.24,x.rotation.y=Math.PI/4,x.castShadow=!0,a.add(x);const _=new ie(new tt(.003,.036,.08,4),o);_.position.set(y*.087,.42,.042),_.rotation.z=y*-.24,_.rotation.y=Math.PI/4,a.add(_)}for(const y of[-1,1]){ht(a,l,.017,[y*.05,.345,.123],[1,1.15,.6]),ht(a,r,.006,[y*.05+.006,.352,.13]);for(let x=0;x<2;x++){const _=F(a,l,[.085,.004,.004],[y*.115,.295-x*.025,.112],{cast:!1,rot:[0,0,y*(x===0?.12:-.08)]});_.castShadow=!1}}ht(a,o,.014,[0,.31,.127],[1.2,.8,.8]);const g=new ie(new Ms(.092,.016,8,24),c);g.rotation.x=Math.PI/2,g.position.set(0,.255,.01),g.castShadow=!0,a.add(g),ht(a,h,.028,[0,.235,.097]),F(a,l,[.035,.004,.004],[0,.232,.124],{cast:!1});const v=new Ve;v.name="maneki-neko-waving-arm",v.position.set(-.113,.228,.055),ht(a,r,.049,[-.113,.228,.055]),ht(v,r,.046,[0,.078,0],[.87,2.18,.88]),ht(v,r,.05,[0,.172,0],[1,1.1,.84]),ht(v,o,.021,[0,.16,.038],[1.1,.9,.35]);for(const y of[-1,0,1])ht(v,o,.009,[y*.021,.195-Math.abs(y)*.007,.036],[1,1.2,.5]);v.children.forEach(y=>{y.userData.noBatch=!0}),a.add(v);const m=new ie(new tt(.03,.034,.13,10),r);m.position.set(.12,.245,.075),m.rotation.z=-.55,m.castShadow=!0,a.add(m);const p=new ie(new tt(.085,.085,.018,20),h);return p.rotation.x=Math.PI/2,p.scale.set(.86,1,1.08),p.position.set(.11,.22,.125),p.castShadow=!0,a.add(p),F(a,l,[.008,.05,.004],[.11,.225,.138],{cast:!1}),F(a,l,[.034,.008,.004],[.11,.245,.138],{cast:!1}),F(a,l,[.034,.008,.004],[.11,.21,.138],{cast:!1}),ht(a,new ve({color:14197311,roughness:.45}),.03,[0,.145,.112],[1.2,1.2,.25]),a.position.set(t,n,s),a.rotation.y=-.18,i.add(a),v}function pv(i){const e=new Ve;e.name="interior";const t=Xe.interior,n=Et(20250308),s=(t.xMin+t.xMax)/2,a=(t.zMin+t.zMax)/2,r=t.xMax-t.xMin,o=t.zMax-t.zMin,l=.22,c=F(e,i.floorMaterial(r,o),[r,.04,o],[s,l-.02,a],{cast:!1});c.receiveShadow=!0,F(e,i.plasterInteriorMat,[r,t.ceilY-l,.06],[s,(t.ceilY+l)/2,t.zMin-.03],{cast:!1}),F(e,i.plasterInteriorMat,[.06,t.ceilY-l,o],[t.xMin-.03,(t.ceilY+l)/2,a],{cast:!1}),F(e,i.plasterInteriorMat,[.06,t.ceilY-l,o],[t.xMax+.03,(t.ceilY+l)/2,a],{cast:!1}),F(e,i.woodDarkMat,[r+.08,.05,o+.08],[s,t.ceilY+.025,a],{cast:!1,receive:!0}),F(e,i.woodTrimMat,[r,.12,.12],[s,t.ceilY-.065,2.2],{cast:!1}),F(e,i.woodTrimMat,[r,.12,.12],[s,t.ceilY-.065,1.25],{cast:!1}),F(e,i.woodTrimMat,[.09,2.3,.14],[t.xMin+.045,1.38,3.86],{cast:!1}),F(e,i.woodTrimMat,[.09,2.3,.14],[t.xMax-.045,1.38,3.86],{cast:!1});const h=new hv,u={x0:-1.62,x1:1.12},d=[.48,.92,1.36,1.8,2.24,2.62],f=1.15;F(e,i.woodLightMat,[u.x1-u.x0+.08,2.36,.035],[(u.x0+u.x1)/2,1.43,.98],{cast:!1}),F(e,i.woodTrimMat,[.055,2.38,.34],[u.x0-.02,1.42,f],{cast:!1}),F(e,i.woodTrimMat,[.055,2.38,.34],[u.x1+.02,1.42,f],{cast:!1});for(const W of d)F(e,i.woodLightMat,[u.x1-u.x0+.08,.045,.33],[(u.x0+u.x1)/2,W,f],{cast:!1});for(let W=0;W<d.length-1;W++){const ae=d[W]+.0225;uv(h,n,ae,W);for(let pe=0;pe<6;pe++)h.box(-1.42+pe*.46+B(n,-.05,.05),d[W]+.012,1.323,.085,.035,.008,0,"#f2ead7")}const g=-1.7;F(e,i.woodLightMat,[.035,2.36,2.05],[-1.87,1.43,2.4],{cast:!1}),F(e,i.woodTrimMat,[.34,2.36,.05],[g,1.42,1.36],{cast:!1}),F(e,i.woodTrimMat,[.34,2.36,.05],[g,1.42,3.42],{cast:!1});const v=[.48,.92,1.36,1.8,2.24];for(const W of v)F(e,i.woodLightMat,[.33,.045,2.05],[g,W,2.39],{cast:!1});for(let W=0;W<v.length-1;W++)dv(h,n,v[W]+.0225,W);const m=-1.4,p=.22,y=2.15;F(e,i.woodTrimMat,[.05,1.12,.34],[m,.78,y],{cast:!1}),F(e,i.woodTrimMat,[.05,1.12,.34],[p,.78,y],{cast:!1}),F(e,i.woodLightMat,[p-m,.045,.34],[(m+p)/2,1.12,y],{cast:!1}),F(e,i.woodLightMat,[p-m-.06,.045,.31],[(m+p)/2,.78,y],{cast:!1}),F(e,i.woodLightMat,[p-m-.06,.045,.31],[(m+p)/2,.46,y],{cast:!1}),F(e,i.woodDarkMat,[p-m+.02,.055,.36],[(m+p)/2,1.17,y],{cast:!1}),ro(h,n,.485),ro(h,n,.805),ro(h,n,1.2);const x=-1.38,_=-.16,b=_-x,S=(x+_)/2,M=2.72;F(e,i.woodTrimMat,[b,.86,.43],[S,.65,M],{cast:!1});for(let W=0;W<8;W++)F(e,i.woodLightMat,[.045,.7,.02],[x+.1+W*.146,.65,M+.225],{cast:!1});F(e,i.woodLightMat,[b+.09,.06,.5],[S,1.11,M],{cast:!1});const w=1.14+.005;Os(e,i,-1.24,w,2.74,n,.092,.27),Os(e,i,-1.03,w,2.78,n,.086,.25),Os(e,i,-.82,w,2.72,n,.094,.3),tl(e,i,-.6,w,2.78,1.15),tl(e,i,-.5,w,2.74,1.15),gh(e,i,-.31,w,2.77,.92,-.45),F(e,i.woodLightMat,[.16,.055,.12],[x+.09,w+.0275,2.59],{cast:!1}),F(e,i.goldMat,[.1,.018,.08],[x+.09,w+.065,2.59],{cast:!1}),F(e,i.ironMat,[.014,.13,.014],[x+.09,w+.13,2.56],{cast:!1}),h.build(i,e);const D=-.18,T=3.18;F(e,i.ironMat,[.014,.3,.014],[D,t.ceilY-.17,T],{cast:!1});const C=new ie(new tt(.06,.19,.13,16,1,!0),i.mintTrimMat);C.position.set(D,t.ceilY-.36,T),C.material=i.mintTrimMat.clone(),C.material.side=Ht,C.castShadow=!1,e.add(C);const L=new ve({color:16773586,emissive:16757850,emissiveIntensity:1.5,roughness:.2}),P=new ie(new un(.058,16,12),L);P.position.set(D,t.ceilY-.43,T),P.castShadow=!1,e.add(P);const U=Xe.displayWindow,z=Xe.displayNiche,V=(U.xMin+U.xMax)/2,H=(U.yMin+U.yMax)/2,K=U.xMax-U.xMin,Y=U.yMax-U.yMin,Q=4.02-z.zBack;F(e,i.plasterInteriorMat,[K+.04,Y+.04,.04],[V,H,z.zBack-.02],{cast:!1}),F(e,i.warmWhiteMat,[K+.04,.045,Q],[V,U.yMin-.02,z.zBack+Q/2],{cast:!1}),F(e,i.woodDarkMat,[K+.04,.045,Q],[V,U.yMax+.02,z.zBack+Q/2],{cast:!1}),F(e,i.woodLightMat,[.045,Y,Q],[U.xMin-.02,H,z.zBack+Q/2],{cast:!1}),F(e,i.woodLightMat,[.045,Y,Q],[U.xMax+.02,H,z.zBack+Q/2],{cast:!1});const he=new ie(new Pt(.82,.61),i.windowPosterMat);he.name="window-poster",he.position.set(V-.02,1.96,z.zBack+.015),e.add(he),F(e,i.woodTrimMat,[.9,.055,.045],[V-.02,2.29,z.zBack+.035],{cast:!1}),F(e,i.woodTrimMat,[.9,.055,.045],[V-.02,1.63,z.zBack+.035],{cast:!1}),F(e,i.woodTrimMat,[.055,.67,.045],[V-.02-.425,1.96,z.zBack+.035],{cast:!1}),F(e,i.woodTrimMat,[.055,.67,.045],[V-.02+.425,1.96,z.zBack+.035],{cast:!1});const ge=fv(e,i,2.63,1.085,3.755);Os(e,i,1.72,1.12,3.88,n,.062,.17),Os(e,i,1.9,1.12,3.92,n,.055,.15);for(let W=0;W<3;W++){const ae=new ie(new tt(.07,.07,.05,16),W===0?i.toyRedMat:W===1?i.goldMat:i.mintTrimMat);ae.position.set(2.28+W*.015,1.155+W*.052,3.82+W*.02),ae.rotation.y=W*.5,ae.castShadow=!1,e.add(ae)}F(e,i.woodLightMat,[.18,.12,.14],[2.06,1.18,3.78],{cast:!1}),F(e,i.woodLightMat,[.15,.09,.12],[2.045,1.285,3.79],{cast:!1});const Fe=new ve({color:16773328,emissive:16761725,emissiveIntensity:.6,roughness:.35});return F(e,Fe,[K-.22,.022,.045],[V,U.yMax-.055,3.8],{cast:!1,name:"showcase-light-strip"}),gh(e,i,.22,.2,4.24,.95,2.3),{group:e,pendantBulbMat:L,showcaseStripMat:Fe,wavingArm:ge}}function ls(i,e,t){const n=Xe,s=Et(t.seed),a=.08,r=.012,o=.01,l=[];for(let g=t.rowFrom;g<=t.rowTo;g++){const v=n.boardStartY+g*n.boardHeight,m=v+n.boardHeight/2,p=t.holes.filter(_=>_.y0<=v+1e-4&&_.y1>=v+n.boardHeight-1e-4).map(_=>({u0:Math.max(t.uMin,_.u0),u1:Math.min(t.uMax,_.u1)})).filter(_=>_.u1>_.u0).sort((_,b)=>_.u0-b.u0);let y=t.uMin;const x=[];for(const _ of p)_.u0-y>.03&&x.push([y,_.u0]),y=Math.max(y,_.u1);t.uMax-y>.03&&x.push([y,t.uMax]);for(const[_,b]of x){const S=b-_-r;if(S<=.02)continue;const M=new Ue(Nn(s,t.palette)),w=t.fadeTop?.94+.11*((v-3.03)/2.7):1,D=B(s,.86,1.07)*w;M.lerp(new Ue(11701359),.32).multiplyScalar(D),l.push({uCenter:(_+b)/2,yCenter:m,len:S,color:M})}}if(!l.length)return;const c=new Qt(new yt(1,1,1),i.woodBoardMat,l.length);c.name=t.name;const h=new je,u=new A,d=new A,f=t.axis==="x"?new Gt().setFromAxisAngle(new A(0,1,0),Math.PI/2):new Gt;l.forEach((g,v)=>{t.axis==="z"?u.set(g.uCenter,g.yCenter,t.fixed):u.set(t.fixed,g.yCenter,g.uCenter),d.set(g.len,n.boardHeight-o,a),h.compose(u,f,d),c.setMatrixAt(v,h),c.setColorAt(v,g.color)}),c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.castShadow=!0,c.receiveShadow=!0,c.frustumCulled=!1,e.add(c)}function Ri(i,e){const t=new Ve;t.name=e.name;const n=e.width,s=e.height,a=i.windowFrameMat,r=new ie(new Pt(n,s),e.glass);r.name=`${e.name}-glass`,r.position.z=0,r.receiveShadow=!0,t.add(r),F(t,a,[n+.15,.075,.11],[0,s/2+.0375,.045],{name:`${e.name}-frame-t`}),F(t,a,[n+.15,.075,.11],[0,-s/2-.0375,.045],{name:`${e.name}-frame-b`}),F(t,a,[.075,s+.01,.11],[-n/2-.0375,0,.045],{name:`${e.name}-frame-l`}),F(t,a,[.075,s+.01,.11],[n/2+.0375,0,.045],{name:`${e.name}-frame-r`});for(let l=1;l<e.cols;l++){const c=-n/2+l/e.cols*n,h=e.cols===2?.056:l===e.cols/2?.05:.03;F(t,a,[h,s,.062],[c,0,.052],{name:`${e.name}-mullion-v`})}for(let l=1;l<e.rows;l++){const c=-s/2+l/e.rows*s;F(t,a,[n,.032,.062],[0,c,.052],{name:`${e.name}-mullion-h`})}F(t,i.woodTrimMat,[n+.28,.065,.17],[0,-s/2-.075,.085],{name:`${e.name}-sill`}),F(t,a,[n+.2,.075,.12],[0,s/2+.09,.06],{name:`${e.name}-header`});const o=new ie(new yt(n+.2,.035,.12),i.snowPlainMat);if(o.position.set(0,-s/2-.032,.09),o.castShadow=!1,o.name=`${e.name}-snow-sill`,t.add(o),e.awning){const l=new Ve;l.name=`${e.name}-awning`,l.position.set(0,s/2+.2,.02),l.rotation.x=.29,F(l,i.roofEdgeMat,[n+.38,.035,.52],[0,0,.26],{}),F(l,i.roofEdgeMat,[n+.38,.055,.035],[0,-.03,.51],{});for(const h of[-1,1])F(l,i.darkMetalMat,[.028,.055,.42],[h*(n/2+.12),-.045,.24],{cast:!1});const c=new ie(new yt(n+.3,.032,.45),i.snowPlainMat);c.position.set(0,.033,.255),c.castShadow=!1,c.name=`${e.name}-snow-awning`,l.add(c),t.add(l)}return t}function Mh(i,e,t){const n=Xe,s=new gr;s.moveTo(-3.6,n.eaveY),s.lineTo(n.xMax,n.eaveY),s.lineTo(0,n.ridgeY),s.closePath();const a=new aa(s,{depth:.14,bevelEnabled:!1,steps:1}),r=new ie(a,i.plasterGableMat);r.name=t?"gable-front":"gable-back",r.position.z=t?3.9:-4.04,r.position.y=-.16,r.castShadow=!0,r.receiveShadow=!0,e.add(r);const o=t?4.055:-4.075,l=F(e,i.woodTrimMat,[7.34,.16,.15],[0,n.eaveY-.22,o],{name:t?"gable-beam-front":"gable-beam-back"});l.userData.noBatch=!0;const c=(n.ridgeY-n.eaveY)/n.xMax,h=t?4.02:-4.06;for(const v of[-1,1])for(const m of[.62,1.32,2.02,2.72]){const p=v*m,y=n.ridgeY-c*m-.21;F(e,i.woodTrimMat,[.095,.085,.34],[p,y,h],{cast:!0})}const u=n.gable.ventY,d=t?4.055:-4.085,f=new ie(new tt(n.gable.ventRadius,n.gable.ventRadius,.035,24),i.woodDarkMat);f.rotation.x=Math.PI/2,f.position.set(0,u,d),f.castShadow=!1,e.add(f);const g=new ie(new Ms(n.gable.ventRadius+.035,.04,8,28),i.woodTrimMat);g.position.set(0,u,d+(t?.02:-.02)),g.castShadow=!0,e.add(g);for(let v=0;v<4;v++)F(e,i.woodTrimMat,[.38,.026,.03],[0,u-.105+v*.07,d+(t?.025:-.025)],{cast:!1});F(e,i.woodTrimMat,[.026,.42,.03],[0,u,d+(t?.026:-.026)],{cast:!1})}function mv(i){const e=Xe.awning,t=new Ve;t.name="striped-awning";const n=16,s=new Ue("#e3ad35"),a=new Ue("#f1e2bf"),r=(e.xMin+e.xMax)/2,o=1.035,l=e.xMax-e.xMin,c=[],h=[],u=[],d=[],f=Et(6120),g=(T,C,L,P,U,z)=>(c.push(T,C,L),h.push(P.r,P.g,P.b),u.push(U,z),c.length/3-1);for(let T=0;T<n;T++){const C=T/n,L=(T+1)/n,P=e.xMin+l*C,U=e.xMin+l*L,z=r+(P-r)*o,V=r+(U-r)*o,H=(T%2===0?s:a).clone(),K=B(f,.95,1.035),Y=H.clone().multiplyScalar(K*1.025),Q=H.clone().multiplyScalar(K*.93),he=g(P,e.yTop,e.zTop,Y,0,1),ge=g(U,e.yTop,e.zTop,Y,1,1),Fe=g(V,e.yBottom,e.zBottom,Q,1,0),W=g(z,e.yBottom,e.zBottom,Q,0,0);d.push(he,Fe,ge,he,W,Fe);const ae=6,pe=e.yBottom-e.valance,Te=H.clone().multiplyScalar(K*.96),fe=H.clone().multiplyScalar(K*.88),Le=[];for(let We=0;We<=1;We++){const Me=[];for(let Ie=0;Ie<=ae;Ie++){const Be=Ie/ae,ee=z+(V-z)*Be;if(We===0)Me.push(g(ee,e.yBottom,e.zBottom,Te,Be,1));else{const de=Math.sin(Math.PI*Be),oe=pe+.06-.105*de,Re=e.zBottom+.018+.022*de;Me.push(g(ee,oe,Re,fe,Be,0))}}Le.push(Me)}for(let We=0;We<ae;We++){const Me=Le[0][We],Ie=Le[0][We+1],Be=Le[1][We],ee=Le[1][We+1];d.push(Me,Be,Ie,Ie,Be,ee)}}const v=new It;v.setAttribute("position",new nt(c,3)),v.setAttribute("color",new nt(h,3)),v.setAttribute("uv",new nt(u,2)),v.setIndex(d),v.computeVertexNormals();const m=new ie(v,i.awningMat);m.name="awning-cloth",m.castShadow=!0,m.receiveShadow=!0,t.add(m),F(t,i.darkMetalMat,[l+.08,.055,.06],[r,e.yTop+.025,e.zTop],{name:"awning-rail-top"});for(const T of[-1,1]){const C=r+T*(l/2),L=r+T*(l/2)*o;_t(t,i.darkMetalMat,new A(C,e.yTop+.005,e.zTop+.02),new A(L,e.yBottom-.02,e.zBottom-.005),.017,.017,6,!0,!1)}const p=e.yTop-e.yBottom,y=e.zBottom-e.zTop,x=Math.hypot(p,y),_=Il(512,160,8301,[],.045);_.anisotropy=i.maxAnisotropy;const b=new ve({map:_,color:16777215,roughness:.93,transparent:!0,opacity:0,depthWrite:!0,side:Ht,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});i.registerSnowMaterial(b,0);const S=l*1.035*.985,M=new ie(new Pt(S,x*.98,12,6),b);M.name="snow-awning",M.rotation.x=-Math.atan2(y,p);const w=y/x,D=p/x;return M.position.set(r,(e.yTop+e.yBottom)/2+w*.04,(e.zTop+e.zBottom)/2+D*.04),M.castShadow=!1,M.receiveShadow=!0,t.add(M),{group:t,snowMaterial:b}}function _h(i,e,t,n,s,a){const r=new Ve;r.name="bamboo-blind",r.position.set(e,t,n+.03);const o=new ie(new Pt(s,a),i.bambooMat);o.position.y=-a/2,o.castShadow=!0,o.receiveShadow=!0,r.add(o);const l=new ie(new tt(.038,.038,s+.02,10),i.woodLightMat);l.rotation.z=Math.PI/2,l.position.y=.012,l.castShadow=!0,r.add(l);const c=new ie(new tt(.028,.028,s+.02,10),i.woodTrimMat);c.rotation.z=Math.PI/2,c.position.y=-a-.005,c.castShadow=!0,r.add(c);for(const h of[-1,1]){const u=new ie(new tt(.006,.006,a*.55,5),i.ironMat);u.position.set(h*(s/2-.04),-a*.27,.012),u.castShadow=!1,r.add(u)}return r.children.forEach(h=>{h.userData.noBatch=!0}),r}function vh(i,e,t,n,s,a,r){const o=new Ve;o.name=r;const l=t-e,c=s-n,h=new ie(new Pt(l-.05,c-.06),i.clearGlassMat);h.position.set((e+t)/2,(n+s)/2,a),h.castShadow=!1,h.renderOrder=1,o.add(h);const u=i.mintTrimMat;return F(o,u,[.045,c,.045],[e+.0225,(n+s)/2,a+.012],{name:`${r}-frame-l`}),F(o,u,[.045,c,.045],[t-.0225,(n+s)/2,a+.012],{name:`${r}-frame-r`}),F(o,u,[l,.05,.045],[(e+t)/2,n+.025,a+.012],{name:`${r}-frame-b`}),F(o,u,[l,.05,.045],[(e+t)/2,s-.025,a+.012],{name:`${r}-frame-t`}),o}function gv(i,e){const t=new Ve;t.name="garden-side-house",i.add(t);const n=e.woodTrimMat,s=e.woodDarkMat,a=["#584237","#715340","#604938","#6c5343"];F(t,e.stoneStepMat,[1.92,.18,1.94],[-4.59,.09,-1.98]),F(t,e.plasterBackingMat,[1.78,3.3,1.76],[-4.55,1.83,-1.98]),ls(e,t,{axis:"x",fixed:-5.48,uMin:-2.9,uMax:-1.06,rowFrom:0,rowTo:21,holes:[],palette:a,seed:1412,name:"annex-weatherboards"});for(const u of[-2.9,-1.06]){ls(e,t,{axis:"z",fixed:u,uMin:-5.52,uMax:-3.67,rowFrom:0,rowTo:21,holes:[],palette:a,seed:u<-2?1413:1414,name:"annex-end"});const d=new gr;d.moveTo(-5.52,3.48),d.lineTo(-3.67,3.48),d.lineTo(-3.67,4.13),d.closePath();const f=new ie(new aa(d,{depth:.09,bevelEnabled:!1}),e.plasterGableMat);f.position.z=u-.045,t.add(f),F(t,n,[1.91,.085,.13],[-4.6,3.46,u]);for(const g of[-5.49,-3.74])F(t,n,[.11,3.32,.13],[g,1.84,u])}const r=Math.atan(.35),o=(u,d,f,g,v)=>F(t,u,[2.05/Math.cos(r),d,f],[-4.695,g,v],{rot:[0,0,r]}),l=o(e.roofMetalMat,.085,2.22,3.82,-1.98);el(l.geometry,-1);for(let u=0;u<6;u++)o(e.roofEdgeMat,.034,.033,3.88,-3.04+u*.424);for(const u of[-3.085,-.875])o(n,.12,.065,3.72,u);o(e.snowPlainMat,.09,2.26,3.95,-1.98).name="annex-snow",F(t,e.roofCapMat,[.1,.14,2.24],[-3.72,4.18,-1.98]),_t(t,e.gutterMat,new A(-5.72,3.41,-3.09),new A(-5.72,3.41,-.87),.055),_t(t,e.gutterMat,new A(-5.65,3.41,-1.07),new A(-5.65,.14,-1.07),.038);const c=Ri(e,{width:.86,height:.57,glass:e.frostedMat,cols:2,rows:1,awning:!1,name:"annex-loft"});c.position.set(-4.53,2.94,-1.01),t.add(c);const h=Ri(e,{width:.94,height:.82,glass:e.frostedMat,cols:3,rows:1,awning:!1,name:"annex-side"});h.rotation.y=-Math.PI/2,h.position.set(-5.53,1.8,-1.98),t.add(h),F(t,s,[1.39,2.05,.09],[-4.56,1.2,-1.03]);for(const u of[-4.88,-4.24]){F(t,n,[.62,1.95,.055],[u,1.18,-1.009]),F(t,e.frostedMat,[.52,.84,.025],[u,1.65,-.971]);for(let d=-2;d<=2;d++)F(t,s,[.021,.89,.03],[u+d*.105,1.65,-.95]);for(let d=-2;d<=2;d++)F(t,e.fenceWoodMat,[.104,.89,.025],[u+d*.11,.7,-.971])}F(t,e.roofEdgeMat,[1.69,.06,.43],[-4.56,2.33,-.82],{rot:[.18,0,0]}),F(t,e.snowPlainMat,[1.68,.045,.41],[-4.56,2.385,-.82],{rot:[.18,0,0],name:"annex-snow-hood"}),F(t,e.stoneStepMat,[1.39,.15,.31],[-4.56,.085,-.84])}function Mv(i){const e=Xe,t=new Ve;t.name="namiya-house";const n=pv(i);F(t,i.stoneStepMat,[7.44,e.floorY,8.24],[0,e.floorY/2,0],{name:"house-foundation"}),F(t,i.curbMat,[7.52,.055,8.32],[0,.145,0],{cast:!1,name:"foundation-band"}),F(t,i.plasterBackingMat,[.06,5.62,8],[e.xMax-.045,2.99,0],{cast:!1,name:"backing-right"}),F(t,i.plasterBackingMat,[.06,5.62,8],[e.xMin+.045,2.99,0],{cast:!1,name:"backing-left"}),F(t,i.plasterBackingMat,[7.2,5.62,.06],[0,2.99,e.zMin+.045],{cast:!1,name:"backing-back"}),F(t,i.plasterBackingMat,[7.2,2.83,.06],[0,3.02+1.415,e.zMax-.05],{cast:!1,name:"backing-front-upper"});const s=e.upperWindows.map(m=>({u0:m.xMin,u1:m.xMax,y0:m.yMin,y1:m.yMax})),a=[{u0:e.sideWindows.rightUpper.zMin,u1:e.sideWindows.rightUpper.zMax,y0:e.sideWindows.rightUpper.yMin,y1:e.sideWindows.rightUpper.yMax},{u0:e.sideWindows.rightLower.zMin,u1:e.sideWindows.rightLower.zMax,y0:e.sideWindows.rightLower.yMin,y1:e.sideWindows.rightLower.yMax}],r=[{u0:e.sideWindows.leftUpper.zMin,u1:e.sideWindows.leftUpper.zMax,y0:e.sideWindows.leftUpper.yMin,y1:e.sideWindows.leftUpper.yMax}],o=[{u0:e.sideWindows.backUpper.xMin,u1:e.sideWindows.backUpper.xMax,y0:e.sideWindows.backUpper.yMin,y1:e.sideWindows.backUpper.yMax}];ls(i,t,{axis:"z",fixed:4.02,uMin:e.xMin,uMax:e.xMax,rowFrom:19,rowTo:36,holes:s,palette:["#5b4131","#644936","#52382a","#6a4d39","#4e3427","#604535"],seed:1001,name:"siding-front-upper",fadeTop:!0}),ls(i,t,{axis:"x",fixed:3.64,uMin:e.zMin,uMax:e.zMax,rowFrom:0,rowTo:36,holes:a,palette:["#4c362a","#533c2e","#463025","#5b4131","#412c22","#574033"],seed:1002,name:"siding-right"}),ls(i,t,{axis:"x",fixed:-3.64,uMin:e.zMin,uMax:e.zMax,rowFrom:0,rowTo:36,holes:r,palette:["#4c362a","#533c2e","#463025","#5b4131","#412c22","#574033"],seed:1003,name:"siding-left"}),gv(t,i);{const p=new ie(new tt(.045,.045,5.22,16),i.roofCapMat);p.position.set(-3.82,2.87,3.8),t.add(p),_t(t,i.roofCapMat,new A(-3.82,5.46,3.8),new A(-3.97,5.6,3.8),.045,.045,12,!0,!0);for(const y of[.42,1.86,3.33,5.17])F(t,i.galvanizedMat,[.21,.035,.11],[-3.775,y,3.8])}ls(i,t,{axis:"z",fixed:-4.04,uMin:e.xMin,uMax:e.xMax,rowFrom:0,rowTo:36,holes:o,palette:["#4a3428","#513a2c","#443025","#563e30","#3f2b21","#554033"],seed:1004,name:"siding-back"});for(const m of[-1,1])for(const p of[-1,1])F(t,i.woodTrimMat,[.13,5.58,.13],[m*(e.xMax-.025),2.96,p*(e.zMax-.02)],{name:"corner-trim"});const l=[F(t,i.woodTrimMat,[7.4,.14,.14],[0,e.eaveY-.22,e.zMax+.02],{name:"eave-beam-front"}),F(t,i.woodTrimMat,[7.4,.14,.14],[0,e.eaveY-.22,e.zMin-.03],{name:"eave-beam-back"}),F(t,i.woodTrimMat,[.14,.14,8.06],[e.xMax+.03,e.eaveY-.22,0],{name:"eave-beam-right"}),F(t,i.woodTrimMat,[.14,.14,8.06],[e.xMin-.03,e.eaveY-.22,0],{name:"eave-beam-left"})];for(const m of l)m.userData.noBatch=!0;const c=e.shopOpening,h=e.displayWindow,u=3.98,d=4.076;F(t,i.plasterGroundMat,[2.3,1.93,.16],[-2.45,2.065,u],{name:"front-plaster-left"}),F(t,i.tileMaterial(2.3,.92),[2.3,.92,.032],[-2.45,.64,d],{cast:!1,name:"front-tile-left"}),F(t,i.plasterGroundMat,[2.1,.53,.16],[-.25,2.765,u],{name:"front-plaster-lintel"}),F(t,i.plasterGroundMat,[2.8,.9,.16],[2.2,.63,u],{name:"front-plaster-right-under"}),F(t,i.plasterGroundMat,[2.8,.55,.16],[2.2,2.755,u],{name:"front-plaster-right-top"}),F(t,i.plasterGroundMat,[.68,1.4,.16],[1.14,1.78,u],{name:"front-pier-left"}),F(t,i.plasterGroundMat,[.65,1.4,.16],[3.275,1.78,u],{name:"front-pier-right"}),F(t,i.tileMaterial(2.8,.9),[2.8,.9,.032],[2.2,.63,d],{cast:!1,name:"front-tile-right"}),F(t,i.mintTrimMat,[2.34,.035,.075],[-2.45,1.115,4.085],{cast:!1}),F(t,i.mintTrimMat,[2.84,.035,.075],[2.2,1.095,4.085],{cast:!1}),F(t,i.tileMaterial(7.2,.12),[7.24,.12,.035],[0,2.955,4.082],{cast:!1,name:"balcony-base-tile"}),F(t,i.curbMat,[.035,.34,8],[e.xMax+.06,.35,0],{cast:!1}),F(t,i.curbMat,[.035,.34,8],[e.xMin-.06,.35,0],{cast:!1}),F(t,i.curbMat,[7.2,.34,.035],[0,.35,e.zMin-.07],{cast:!1});for(const[m,p]of[[e.xMin,c.xMin],[c.xMax,e.xMax]])F(t,i.curbMat,[p-m,.34,.035],[(m+p)/2,.35,e.zMax+.065],{cast:!1});F(t,i.woodLightMat,[2.02,.04,.055],[-.25,.2,3.947],{name:"entry-floor-edge"}),F(t,i.woodDarkMat,[.09,2.38,.16],[c.xMin,1.34,4.03],{name:"door-jamb-left"}),F(t,i.woodDarkMat,[.09,2.38,.16],[c.xMax,1.34,4.03],{name:"door-jamb-right"}),F(t,i.woodDarkMat,[2.26,.11,.16],[(c.xMin+c.xMax)/2,2.5,4.03],{name:"door-lintel"}),F(t,i.woodDarkMat,[.1,.12,.17],[c.xMin-.22,.24,4.03],{cast:!1}),F(t,i.woodDarkMat,[.1,.12,.17],[c.xMax+.22,.24,4.03],{cast:!1}),F(t,i.darkMetalMat,[2.06,.04,.07],[(c.xMin+c.xMax)/2,2.46,4.01],{cast:!1,name:"door-top-track"}),F(t,i.galvanizedMat,[2.06,.028,.085],[(c.xMin+c.xMax)/2,.192,4.01],{cast:!1,name:"door-bottom-track"}),t.add(vh(i,c.xMin+.02,c.xMin+.34,.22,2.42,4,"sliding-door-left")),t.add(vh(i,c.xMax-.34,c.xMax-.02,.22,2.42,4,"sliding-door-right"));const f=[[.78,.56],[.5,.84]];e.upperWindows.forEach((m,p)=>{const y=m.xMax-m.xMin,x=m.yMax-m.yMin,_=Ri(i,{width:y,height:x,glass:i.shojiMat,cols:4,rows:2,awning:!1,name:`upper-front-window-${p}`});_.position.set((m.xMin+m.xMax)/2,(m.yMin+m.yMax)/2,4),t.add(_);const b=f[p]??[.6,.6],S=(m.xMin+m.xMax)/2;t.add(_h(i,S-.465,m.yMax-.04,4.138,.9,b[0])),t.add(_h(i,S+.465,m.yMax-.04,4.138,.9,b[1]))});{const m=e.sideWindows.rightUpper,p=e.sideWindows.rightLower,y=Ri(i,{width:m.zMax-m.zMin,height:m.yMax-m.yMin,glass:i.frostedMat,cols:2,rows:1,awning:!0,name:"right-upper-window"});y.rotation.y=Math.PI/2,y.position.set(3.6,(m.yMin+m.yMax)/2,(m.zMin+m.zMax)/2),t.add(y);const x=Ri(i,{width:p.zMax-p.zMin,height:p.yMax-p.yMin,glass:i.frostedMat,cols:2,rows:1,awning:!0,name:"right-lower-window"});x.rotation.y=Math.PI/2,x.position.set(3.6,(p.yMin+p.yMax)/2,(p.zMin+p.zMax)/2),t.add(x);const _=e.sideWindows.leftUpper,b=Ri(i,{width:_.zMax-_.zMin,height:_.yMax-_.yMin,glass:i.frostedMat,cols:2,rows:1,awning:!0,name:"left-upper-window"});b.rotation.y=-Math.PI/2,b.position.set(-3.6,(_.yMin+_.yMax)/2,(_.zMin+_.zMax)/2),t.add(b);const S=e.sideWindows.backUpper,M=Ri(i,{width:S.xMax-S.xMin,height:S.yMax-S.yMin,glass:i.frostedMat,cols:2,rows:1,awning:!0,name:"back-upper-window"});M.rotation.y=Math.PI,M.position.set((S.xMin+S.xMax)/2,(S.yMin+S.yMax)/2,-4),t.add(M)}{const m=(h.xMin+h.xMax)/2,p=(h.yMin+h.yMax)/2,y=h.xMax-h.xMin,x=h.yMax-h.yMin,_=4.045,b=i.mintTrimMat;F(t,b,[y+.16,.07,.11],[m,h.yMax+.035,4.075],{name:"display-frame-top"}),F(t,i.woodDarkMat,[y+.16,.07,.11],[m,h.yMin-.035,4.075],{name:"display-frame-bottom"}),F(t,b,[.07,x+.12,.11],[h.xMin-.035,p,4.075],{name:"display-frame-left"}),F(t,b,[.07,x+.12,.11],[h.xMax+.035,p,4.075],{name:"display-frame-right"});const S=new ie(new Pt(y-.01,x-.01),i.clearGlassMat);S.name="display-glass",S.position.set(m,p,_),S.castShadow=!1,S.renderOrder=1,t.add(S);const M=F(t,i.mintTrimMat,[y+.24,.06,.16],[m,h.yMin-.085,4.095],{name:"display-sill"});M.receiveShadow=!0;const w=new ie(new yt(y+.16,.04,.11),i.snowPlainMat);w.position.set(m,h.yMin-.035,4.095),w.castShadow=!1,t.add(w),F(t,i.roofEdgeMat,[y+.22,.045,.17],[m,h.yMax+.095,4.105],{name:"display-hood"}),F(t,i.roofEdgeMat,[y+.22,.055,.035],[m,h.yMax+.065,4.19],{cast:!1});const D=new ie(new yt(y+.15,.032,.12),i.snowPlainMat);D.position.set(m,h.yMax+.133,4.105),D.castShadow=!1,t.add(D)}{const m=e.balcony,p=m.zFront-m.zBack,y=(m.zBack+m.zFront)/2;F(t,i.woodDarkMat,[7.46,.13,p],[0,3.02,y],{name:"balcony-slab"}),F(t,i.woodTrimMat,[7.42,.035,p-.02],[0,3.102,y],{name:"balcony-deck"}),F(t,i.mintTrimMat,[7.5,.14,.055],[0,3.02,m.zFront+.01],{name:"balcony-edge-front"});for(const V of[-1,1])F(t,i.mintTrimMat,[.055,.14,p+.04],[V*3.73,3.02,y],{name:"balcony-edge-side"});const x=m.zFront-.05,_=m.railTop,b=m.topY+.09,S=i.mintMetalMat;F(t,S,[7.36,.07,.07],[0,_,x],{name:"railing-top-front"}),F(t,S,[7.36,.045,.045],[0,b,x],{name:"railing-bottom-front"});for(const V of[-1,1]){const H=V*3.68;F(t,S,[.07,.07,.54],[H,_,4.265],{name:"railing-top-side"}),F(t,S,[.045,.045,.54],[H,b,4.265],{name:"railing-bottom-side"})}const M=[],w=-3.6,D=3.6,T=.17;for(let V=w;V<=D+1e-6;V+=T)M.push({x:V,z:x});for(const V of[-1,1])for(const H of[4.1,4.24,4.38,4.5])M.push({x:V*3.68,z:H});const C=new yt(.028,_-b-.03,.028),L=new Qt(C,S,M.length);L.name="balcony-railing-bars";const P=new je;M.forEach((V,H)=>{P.makeTranslation(V.x,(_+b)/2,V.z),L.setMatrixAt(H,P)}),L.instanceMatrix.needsUpdate=!0,L.castShadow=!0,L.receiveShadow=!0,L.frustumCulled=!1,t.add(L);const U=[[-3.68,x],[3.68,x],[-3.68,4],[3.68,4],[-1.94,x],[1.94,x]];for(const[V,H]of U)F(t,S,[.072,_-b+.12,.072],[V,(_+b)/2,H],{name:"railing-post"}),Math.abs(H-x)<.01&&ht(t,S,.052,[V,_+.085,H]);const z=new ie(new yt(7.2,.032,.06),i.snowPlainMat);z.position.set(0,_+.05,x),z.castShadow=!1,t.add(z);for(const V of[-1,1]){const H=new ie(new yt(.06,.032,.5),i.snowPlainMat);H.position.set(V*3.68,_+.05,4.265),H.castShadow=!1,t.add(H)}}{const m=e.sign,p=m.xMax-m.xMin,y=m.yMax-m.yMin,x=(m.yMin+m.yMax)/2,_=[i.woodDarkMat,i.woodDarkMat,i.woodDarkMat,i.woodDarkMat,i.signMat,i.woodDarkMat],b=new ie(new yt(p,y,m.thickness),_);b.name="signboard",b.position.set(0,x,m.z),b.castShadow=!0,b.receiveShadow=!0,t.add(b),F(t,i.woodDarkMat,[p+.1,.065,.11],[0,m.yMax+.025,m.z-.005],{name:"sign-frame-top"}),F(t,i.woodDarkMat,[p+.1,.065,.11],[0,m.yMin-.025,m.z-.005],{name:"sign-frame-bottom"}),F(t,i.woodDarkMat,[.065,y+.04,.11],[m.xMin-.02,x,m.z-.005],{name:"sign-frame-left"}),F(t,i.woodDarkMat,[.065,y+.04,.11],[m.xMax+.02,x,m.z-.005],{name:"sign-frame-right"});const S=new ie(new yt(p-.04,.05,.095),i.snowPlainMat);S.position.set(0,m.yMax+.078,m.z-.005),S.castShadow=!1,S.name="sign-snow-top",t.add(S);for(const M of[-1,1])F(t,i.darkMetalMat,[.035,.09,.09],[M*1.5,4.04,4.585],{cast:!1}),F(t,i.darkMetalMat,[.035,.09,.09],[M*1.5,3.45,4.585],{cast:!1})}const g=mv(i);t.add(g.group),Mh(i,t,!0),Mh(i,t,!1);{const m=e.roof.halfWidth+.075,p=e.roof.eaveY-.115,y=new A(m-.02,p,4.16),x=new A(3.75,5.22,3.91);_t(t,i.gutterMat,y,x,.055,.055,10,!0,!0),_t(t,i.gutterMat,x,new A(3.75,.12,3.91),.055,.055,10,!0,!0),_t(t,i.gutterMat,new A(3.75,.2,3.91),new A(3.75,.12,4.08),.055,.055,10,!0,!0);for(const w of[4.7,3.7,2.7,1.7,.8])F(t,i.darkMetalMat,[.05,.06,.16],[3.71,w,3.91],{cast:!1,name:"downspout-bracket"});const _=new A(-m+.02,p,-4.16),b=new A(-3.76,5.2,-3.86);_t(t,i.gutterMat,_,b,.05,.05,10,!0,!0),_t(t,i.gutterMat,b,new A(-3.76,.12,-3.86),.05,.05,10,!0,!0);const S=new A(m-.02,p,-4.16),M=new A(3.75,5.2,-3.86);_t(t,i.gutterMat,S,M,.05,.05,10,!0,!0),_t(t,i.gutterMat,M,new A(3.75,.12,-3.86),.05,.05,10,!0,!0)}{const x=[i.meterMat,i.cabinetMat,i.cabinetMat,i.cabinetMat,i.cabinetMat,i.cabinetMat],_=new ie(new yt(.13,.36,.26),x);_.name="electric-meter",_.position.set(3.7,2.58,2.72),_.castShadow=!0,_.receiveShadow=!0,t.add(_),F(t,i.galvanizedMat,[.015,.31,.21],[3.7+.07,2.58,2.72],{cast:!1}),_t(t,i.galvanizedMat,new A(3.735,2.58+.18,2.72),new A(3.735,5.55,2.72),.022,.022,8,!0,!1);const b=new A(3.705,3.34,-4.02),S=new A(3.705,3.34,4);_t(t,i.wireMat,b,S,.016,.016,6,!1,!1),_t(t,i.wireMat,new A(3.705,3.42,-4.02),new A(3.705,3.42,4),.012,.012,6,!1,!1),_t(t,i.wireMat,new A(3.735,2.58+.18,2.72),new A(3.705,3.34,2.72),.014,.014,6,!1,!1);for(const M of[-3.3,-1.9,-.5,.9,2.1,3.5])F(t,i.darkMetalMat,[.028,.11,.05],[3.7,3.38,M],{cast:!1})}{F(t,i.woodDarkMat,[.86,1.98,.06],[-.55,1.18,-4.09],{name:"back-door-panel"});for(const y of[-1,1])F(t,i.woodTrimMat,[.08,2.08,.09],[-.55+y*.45,1.18,-4.09-.01],{name:"back-door-jamb"});F(t,i.woodTrimMat,[.98,.09,.09],[-.55,2.18,-4.09-.01],{name:"back-door-head"});for(const y of[-.2,.2])F(t,i.woodDarkMat,[.025,1.85,.02],[-.55+y,1.18,-4.09-.035],{cast:!1});ht(t,i.goldMat,.028,[-.55+.31,1.15,-4.09-.055]),F(t,i.stoneStepMat,[1.05,.12,.5],[-.55,.11,-4.35],{name:"back-door-step"}),F(t,i.roofEdgeMat,[1.14,.04,.36],[-.55,2.31,-4.09-.17],{rot:[.22,0,0],name:"back-door-hood"})}t.add(n.group),t.traverse(m=>{const p=m;p.isMesh&&(p.material===i.clearGlassMat||p.material===i.jarGlassMat||p.material===i.bottleMat||p.material===i.groundPetalMat||p.material===i.snowPlainMat)&&(p.castShadow=!1)}),Ll(t,!0,!0),t.traverse(m=>{const p=m;if(!p.isMesh)return;const y=Array.isArray(p.material)?p.material[0]:p.material;(y===i.clearGlassMat||y===i.snowPlainMat||y===i.shojiMat||y===i.frostedMat)&&(p.castShadow=!1),(p.name.startsWith("snow-")||p.name.endsWith("-snow-sill")||p.name.endsWith("-snow-awning"))&&(p.castShadow=!1)});const v=t.children.filter(m=>m.name==="bamboo-blind");return{group:t,interior:n,blinds:v}}const zs=new A;function wn(i,e,t,n,s,a){const r=2*Math.PI*s/4,o=Math.max(a-2*s,0),l=Math.PI/4;zs.copy(e),zs[n]=0,zs.normalize();const c=.5*r/(r+o),h=1-zs.angleTo(i)/l;return Math.sign(zs[t])===1?h*c:o/(r+o)+c+c*(1-h)}class xs extends yt{constructor(e=1,t=1,n=1,s=2,a=.1){const r=s*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:a},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new A,c=new A,h=new A(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new A,m=.5/r;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*a,u[p+1]=h.y*Math.sign(l.y)+c.y*a,u[p+2]=h.z*Math.sign(l.z)+c.z*a,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[y+0]=wn(v,c,"z","y",a,n),f[y+1]=1-wn(v,c,"y","z",a,t);break;case 1:v.set(-1,0,0),f[y+0]=1-wn(v,c,"z","y",a,n),f[y+1]=1-wn(v,c,"y","z",a,t);break;case 2:v.set(0,1,0),f[y+0]=1-wn(v,c,"x","z",a,e),f[y+1]=wn(v,c,"z","x",a,n);break;case 3:v.set(0,-1,0),f[y+0]=1-wn(v,c,"x","z",a,e),f[y+1]=1-wn(v,c,"z","x",a,n);break;case 4:v.set(0,0,1),f[y+0]=1-wn(v,c,"x","y",a,e),f[y+1]=1-wn(v,c,"y","x",a,t);break;case 5:v.set(0,0,-1),f[y+0]=wn(v,c,"x","y",a,e),f[y+1]=1-wn(v,c,"y","x",a,t);break}}static fromJSON(e){return new xs(e.width,e.height,e.depth,e.segments,e.radius)}}function oo(i,e,t,n,s,a,r,o,l){const c=new ie(new xs(t,n,s,2,Math.min(n*.45,.025)),e.snowPlainMat);return c.position.set(a,r,o),c.castShadow=!1,c.receiveShadow=!0,c.name="snow-cap",i.add(c),c}function _v(i){const e=new Ve;e.name="front-props";{const t=Xe.bulletin,n=new Ve;n.name="bulletin-board",F(n,i.woodTrimMat,[t.width+.14,.075,.09],[t.x,t.y+t.height/2+.04,t.z+.035],{name:"board-frame-top"}),F(n,i.woodTrimMat,[t.width+.14,.075,.09],[t.x,t.y-t.height/2-.04,t.z+.035],{name:"board-frame-bottom"}),F(n,i.woodTrimMat,[.075,t.height+.02,.09],[t.x-t.width/2-.04,t.y,t.z+.035],{name:"board-frame-left"}),F(n,i.woodTrimMat,[.075,t.height+.02,.09],[t.x+t.width/2+.04,t.y,t.z+.035],{name:"board-frame-right"}),F(n,i.woodDarkMat,[t.width+.07,t.height,.03],[t.x,t.y,t.z+.005],{cast:!1});const s=new ie(new Pt(t.width,t.height),i.bulletinMat);s.name="bulletin-map",s.position.set(t.x,t.y,t.z+.024),n.add(s),F(n,i.woodDarkMat,[t.width+.22,.035,.16],[t.x,t.y+t.height/2+.12,t.z+.07],{cast:!0}),oo(n,i,t.width+.16,.035,.11,t.x,t.y+t.height/2+.155,t.z+.07),e.add(n)}{const t=new Ve;t.name="door-plaque";const n=-1.76,s=1.84,a=4.085;F(t,i.woodDarkMat,[.27,.52,.035],[n,s,a+.012],{cast:!1});const r=new ie(new Pt(.22,.44),i.doorPlaqueMat);r.position.set(n,s,a+.032),t.add(r),e.add(t)}{const t=new Ve;t.name="red-mailbox";const n=Xe.mailbox.x,s=Xe.mailbox.z,a=be.sidewalk.topY;F(t,i.ironMat,[.44,.07,.41],[n,a+.035,s],{name:"mailbox-base"});const r=.38,o=.98,l=.35,c=a+.07+o/2,h=F(t,i.mailboxMat,[r,o,l],[n,c,s],{name:"mailbox-body"});h.castShadow=!0;const u=new ie(new tt(r/2,r/2,l,18,1,!1,0,Math.PI),i.mailboxMat);u.rotation.x=Math.PI/2,u.rotation.z=Math.PI/2,u.position.set(n,a+.07+o,s),u.castShadow=!0,u.receiveShadow=!0,t.add(u),F(t,i.ironMat,[.25,.035,.025],[n,c+.35,s+l/2+.006],{cast:!1,name:"mailbox-slot"}),F(t,i.ironMat,[.275,.022,.035],[n,c+.39,s+l/2+.014],{cast:!1});const d=new ie(new Pt(.23,.59),i.mailboxPlateMat);d.name="mailbox-plate",d.position.set(n,c-.14,s+l/2+.009),t.add(d),F(t,i.mailboxMat,[.03,o-.06,.02],[n-r/2+.025,c,s+l/2+.008],{cast:!1}),F(t,i.mailboxMat,[.03,o-.06,.02],[n+r/2-.025,c,s+l/2+.008],{cast:!1}),F(t,i.galvanizedMat,[.025,.12,.025],[n+.12,c-.31,s+l/2+.02],{cast:!1});const f=new ie(new xs(.31,.055,.29,3,.025),i.snowPlainMat);f.position.set(n,a+.07+o+r/2+.012,s),f.castShadow=!1,t.add(f),e.add(t)}{const t=new Ve;t.name="ice-cream-freezer";const n=Xe.freezer,s=be.sidewalk.topY,a=s+.075,r=.7,o=n.depth;F(t,i.darkMetalMat,[n.width-.08,.075,o-.08],[n.x,s+.0375,n.z],{cast:!1});for(const f of[-1,1])for(const g of[-1,1]){const v=new ie(new tt(.035,.035,.05,10),i.ironMat);v.position.set(n.x+f*(n.width/2-.09),s+.025,n.z+g*(o/2-.09)),t.add(v)}const l=[i.freezerBodyMat,i.freezerBodyMat,i.freezerBodyMat,i.freezerBodyMat,i.freezerFrontMat,i.freezerBodyMat],c=new ie(new yt(n.width,r,o),l);c.name="freezer-body",c.position.set(n.x,a+r/2,n.z),c.castShadow=!0,c.receiveShadow=!0,t.add(c);const h=[i.freezerBodyMat,i.freezerBodyMat,i.freezerTopMat,i.freezerBodyMat,i.freezerBodyMat,i.freezerBodyMat],u=new ie(new yt(n.width+.025,.055,o+.025),h);u.name="freezer-lid",u.position.set(n.x,a+r+.0275,n.z),u.castShadow=!0,u.receiveShadow=!0,t.add(u);const d=a+r*.63;F(t,i.blueMetalMat,[.012,.052,o-.04],[n.x+n.width/2+.004,d,n.z],{cast:!1}),F(t,i.blueMetalMat,[.012,.052,o-.04],[n.x-n.width/2-.004,d,n.z],{cast:!1}),F(t,i.blueMetalMat,[n.width-.04,.052,.012],[n.x,d,n.z-o/2-.004],{cast:!1});for(const f of[-1,1])F(t,i.darkMetalMat,[.028,.028,.2],[n.x+f*(n.width/2+.022),a+r*.82,n.z-.08],{cast:!1}),F(t,i.darkMetalMat,[.06,.024,.024],[n.x+f*(n.width/2+.012),a+r*.82,n.z-.17],{cast:!1}),F(t,i.darkMetalMat,[.06,.024,.024],[n.x+f*(n.width/2+.012),a+r*.82,n.z+.01],{cast:!1});F(t,i.darkMetalMat,[.25,.025,.03],[n.x,a+r+.067,n.z-.16],{cast:!1}),oo(t,i,n.width-.06,.04,o-.05,n.x,a+r+.078,n.z),F(t,i.galvanizedMat,[.025,r,.02],[n.x-n.width/2+.012,a+r/2,n.z+o/2+.01],{cast:!1}),F(t,i.galvanizedMat,[.025,r,.02],[n.x+n.width/2-.012,a+r/2,n.z+o/2+.01],{cast:!1}),e.add(t)}{const t=new Ve;t.name="wooden-bench";const n=Xe.bench,s=be.sidewalk.topY,a=.4,r=s+a,o=i.woodTrimMat,l=F(t,o,[n.width,.055,n.depth],[n.x,r+.0275,n.z],{name:"bench-seat"});l.castShadow=!0;for(const c of[-1,1]){const h=n.x+c*(n.width/2-.11);F(t,o,[.06,a,.06],[h,s+a/2,n.z-n.depth/2+.08],{}),F(t,o,[.06,a,.06],[h,s+a/2,n.z+n.depth/2-.08],{}),F(t,o,[.045,a*.9,.045],[h,s+a*.47,n.z],{rot:[.62,0,0]})}F(t,o,[n.width-.15,.045,.045],[n.x,s+a*.42,n.z],{}),F(t,o,[n.width-.16,.05,.05],[n.x,r-.02,n.z-n.depth/2+.08],{}),F(t,o,[n.width-.16,.05,.05],[n.x,r-.02,n.z+n.depth/2-.08],{});for(const c of[-.09,0,.09])F(t,i.woodDarkMat,[n.width-.05,.006,.012],[n.x,r+.058,n.z+c],{cast:!1});oo(t,i,n.width-.03,.045,n.depth-.02,n.x,r+.083,n.z),e.add(t)}{const t=new Ve;t.name="milk-crate";const n=Xe.crate,s=be.sidewalk.topY,a=.36,r=.29,o=.18;F(t,i.woodLightMat,[a,.025,r],[n.x,s+.0125,n.z],{cast:!1});for(const c of[.045,.125])F(t,i.woodLightMat,[a,.055,.022],[n.x,s+c+.03,n.z+r/2-.011],{}),F(t,i.woodLightMat,[a,.055,.022],[n.x,s+c+.03,n.z-r/2+.011],{}),F(t,i.woodLightMat,[.022,.055,r],[n.x-a/2+.011,s+c+.03,n.z],{}),F(t,i.woodLightMat,[.022,.055,r],[n.x+a/2-.011,s+c+.03,n.z],{});for(const c of[-1,1])for(const h of[-1,1])F(t,i.woodTrimMat,[.035,o+.03,.035],[n.x+c*(a/2-.0175),s+(o+.03)/2,n.z+h*(r/2-.0175)],{});const l=[[-.1,-.055],[0,-.055],[.1,-.055],[-.05,.05],[.055,.05]];for(const[c,h]of l)tl(t,i,n.x+c,s+.03,n.z+h,.92);F(t,i.toyBlueMat,[.1,.012,.16],[n.x+a/2-.085,s+o+.022,n.z+.04],{cast:!1,rot:[0,.2,.06]}),e.add(t)}{const t=new Ve;t.name="small-details";const n=new ie(new un(.018,8,6),i.goldMat);n.position.set(.4,be.sidewalk.topY+.018,4.95),n.scale.y=.35,t.add(n),e.add(t)}return e}function vv(i){const e=new Ve;e.name="roof";const t=Xe.roof,n=t.ridgeY,s=t.eaveY,a=t.halfWidth,r=n-s,o=Math.hypot(a,r),l=t.zMax-t.zMin,c=(t.zMin+t.zMax)/2,h=a/o,u=r/o,f=l-.09*2,g=t.zMin-.07,v=t.zMax+.07,m=v-g,p=new A(0,n,0),y=L=>{const P=new A(L*h,-u,0),U=new A(L*u,h,0),z=new A(0,0,L),V=new je().makeBasis(P,U,z);return{slopeDir:P,normal:U,basis:V,quat:new Gt().setFromRotationMatrix(V)}};for(const L of[-1,1]){const{slopeDir:P,normal:U,quat:z}=y(L),V=new ie(new yt(o,t.thickness,l),i.roofMetalMat);el(V.geometry,1),V.name=`roof-panel-${L>0?"right":"left"}`;const H=p.clone().addScaledVector(P,o/2).addScaledVector(U,-.065/2);V.position.copy(H),V.position.z=c,V.quaternion.copy(z),V.castShadow=!0,V.receiveShadow=!0,e.add(V);const K=Math.floor((l-.28)/t.seamSpacing)+1,Y=new yt(o-.04,.042,.036),Q=new Qt(Y,i.roofEdgeMat,K*2);Q.name=`roof-seams-${L>0?"right":"left"}`;const he=new je,ge=new A,Fe=new A(1,1,1);let W=0;for(let Me=0;Me<K;Me++){const Ie=t.zMin+.14+Me/Math.max(1,K-1)*(l-.28);for(const Be of[!1,!0]){const ee=Ie+(Be?.018:-.018);ge.copy(p).addScaledVector(P,o/2).addScaledVector(U,.022),ge.z=ee,he.compose(ge,z,Fe),Q.setMatrixAt(W++,he)}}Q.instanceMatrix.needsUpdate=!0,Q.castShadow=!0,Q.receiveShadow=!0,Q.frustumCulled=!1,e.add(Q);const ae=new ie(new yt(.2,.045,f),i.roofCapMat);el(ae.geometry,1),ae.name=`roof-ridge-cap-${L>0?"right":"left"}`,ge.copy(p).addScaledVector(P,.1).addScaledVector(U,.078),ge.z=c,ae.position.copy(ge),ae.quaternion.copy(z),ae.castShadow=!0,ae.receiveShadow=!0,e.add(ae);for(const Me of[t.zMax+.015,t.zMin-.015]){const Ie=new ie(new yt(o,.095,.105),i.woodTrimMat);Ie.name=`roof-rake-${L>0?"right":"left"}-${Me>0?"front":"back"}`,ge.copy(p).addScaledVector(P,o/2).addScaledVector(U,-.04),ge.z=Me,Ie.position.copy(ge),Ie.quaternion.copy(z),Ie.castShadow=!0,Ie.receiveShadow=!0,Ie.userData.noBatch=!0,e.add(Ie);const Be=new ie(new yt(o,.02,.105),i.roofEdgeMat);Be.position.copy(ge).addScaledVector(U,.0575),Be.quaternion.copy(z),Be.castShadow=Be.receiveShadow=!0,e.add(Be)}const pe=new ie(new yt(.075,.16,f),i.roofEdgeMat);pe.name=`roof-fascia-${L>0?"right":"left"}`,xv(pe,L,t.halfWidth,s,c),pe.castShadow=!0,e.add(pe);const Te=new ie(new tt(.07,.07,f,10,1,!0),i.gutterMat);Te.name=`roof-gutter-${L>0?"right":"left"}`,Te.rotation.x=Math.PI/2,Te.position.set(L*(t.halfWidth+.075),s-.105,c),Te.castShadow=!0,Te.receiveShadow=!0,e.add(Te);for(const Me of[c-f/2-.005,c+f/2+.005]){const Ie=new ie(new tt(.074,.074,.03,10),i.gutterMat);Ie.rotation.x=Math.PI/2,Ie.position.set(L*(t.halfWidth+.075),s-.105,Me),e.add(Ie)}for(let Me=t.zMin+.45;Me<=t.zMax-.3;Me+=1.25)F(e,i.gutterMat,[.09,.05,.06],[L*(t.halfWidth-.01),s-.12,Me],{cast:!1});const fe=Il(512,1024,L>0?711:712,[],0);fe.anisotropy=i.maxAnisotropy;const Le=new ve({map:fe,color:14542836,roughness:.93,metalness:0,transparent:!0,opacity:0,depthWrite:!0,side:Ht});i.registerSnowMaterial(Le,0);const We=new ie(yv(L,P,U,o,g,v,p),Le);We.name=`roof-snow-${L>0?"right":"left"}`,We.castShadow=!1,We.receiveShadow=!0,e.add(We)}const x=new ie(new tt(.24,.3,m+.004,16,1),i.snowPlainMat);x.name="roof-snow-ridge",x.rotation.x=Math.PI/2,x.position.set(0,n+.22,c),x.scale.set(1,1,.38),x.castShadow=!1,e.add(x);for(const L of[-1,1]){const P=new ie(new yt(.12,.06,f),i.snowPlainMat);P.name=`roof-snow-gutter-${L>0?"right":"left"}`,P.position.set(L*(t.halfWidth+.075),s-.045,c),P.castShadow=!1,e.add(P)}const _=new Ve;_.name="roof-antenna";const b=Xe.antenna.z,S=Xe.antenna.topY;_t(_,i.galvanizedMat,new A(0,n+.04,b),new A(0,S,b),.03,.02,8,!0,!0),F(_,i.galvanizedMat,[.17,.1,.17],[0,n+.16,b],{name:"antenna-mount"}),_t(_,i.galvanizedMat,new A(0,n+.2,b),new A(.42,n-.27,b),.016,.014,6),_t(_,i.galvanizedMat,new A(0,n+.2,b),new A(-.42,n-.27,b),.016,.014,6);const M=[S-.95,S-.42],w=[.36,.52,.66,.58,.46,.34],D=1.34;for(let L=0;L<M.length;L++){const P=M[L];_t(_,i.galvanizedMat,new A(-D/2,P,b),new A(D/2,P,b),.018,.014,6,!0,!0);for(let U=0;U<w.length;U++){const z=-D/2+.12+U/(w.length-1)*(D-.24),V=w[U]/2;_t(_,i.galvanizedMat,new A(z,P,b-V),new A(z,P,b+V),.011,.011,5,!0,!1)}F(_,i.roofEdgeMat,[.11,.045,.1],[0,P,b],{cast:!1})}const T=new ie(new tt(.17,.17,.02,18,1,!0),i.galvanizedMat);T.name="antenna-loop",T.position.set(.36,S-.68,b+.08),T.rotation.y=Math.PI/2,T.rotation.x=.35,_.add(T),_t(_,i.galvanizedMat,new A(0,S-.08,b),new A(0,S+.22,b),.012,.006,6,!1,!1);const C=new ie(new yt(D*.96,.022,.075),i.snowPlainMat);return C.position.set(0,M[0]+.03,b),_.add(C),Ll(_,!0,!0),_.traverse(L=>{const P=L;P.isMesh&&(P.castShadow=P.castShadow&&P.material!==i.snowPlainMat)}),e.add(_),{group:e,ridgeY:n,roofSnowMaterial:i.snowMaterials[i.snowMaterials.length-1]}}function xv(i,e,t,n,s){i.position.set(e*t,n-.055,s)}function yv(i,e,t,n,s,a,r){const c=[],h=[],u=[],d=Math.sin,f=M=>Math.max(0,Math.min(1,M)),g=M=>{const w=f(M);return w*w*(3-2*w)},v=.088,m=.122,p=.029,y=M=>v+(m-v)*(1-g((M-.045)/.065)),x=(M,w)=>{const D=Math.min(1,Math.min(M,1-M)*10+.58,Math.min(w,1-w)*14+.58),T=i>0?.75:2.1,C=.038+.027*d(w*13+M*5+T)+.021*d(w*31-M*9+T*.7)+.009*d(w*90+M*23);return Math.max(.027,C*D)},_=(M,w,D)=>{const T=M*n,C=r.clone().addScaledVector(e,T).addScaledVector(t,D);return C.z=s+(a-s)*w,C};for(let M=0;M<=56;M++){const w=M/56;for(let D=0;D<=24;D++){const T=D/24,C=_(T,w,y(T)+x(T,w));c.push(C.x,C.y,C.z),h.push(w,1-T)}}for(let M=0;M<56;M++)for(let w=0;w<24;w++){const D=M*25+w,T=D+1,C=D+24+1,L=C+1;u.push(D,T,C,T,L,C)}const b=(M,w,D,T)=>{const C=c.length/3;for(let L=0;L<M;L++){const P=w(L),U=D(L),z=T(L);c.push(P.x,P.y,P.z,U.x,U.y,U.z),h.push(z[0],z[1],z[0],Math.max(.018,z[1]-.02))}for(let L=0;L<M-1;L++){const P=C+L*2,U=P+1,z=P+2,V=P+3;u.push(P,U,z,U,V,z)}};b(25,M=>{const w=M/24;return _(w,0,y(w)+x(w,0))},M=>_(M/24,0,p),M=>[.018,1-M/24]),b(25,M=>{const w=M/24;return _(w,1,y(w)+x(w,1))},M=>_(M/24,1,p),M=>[.982,1-M/24]),b(57,M=>{const w=M/56;return _(1,w,y(1)+x(1,w))},M=>_(1,M/56,p),M=>[.018+.964*(M/56),.018]);const S=new It;return S.setAttribute("position",new nt(c,3)),S.setAttribute("uv",new nt(h,2)),S.setIndex(u),S.computeVertexNormals(),S}function Sv(i,e){const t=Xe.fence,n=Et(3001),s=be.gardenTop,a=["#907457","#79634f","#806147","#987f62"].map(r=>{const o=i.fenceWoodMat.clone();return o.color.set(r),o});t.posts.forEach(([r,o],l)=>{const c=t.height+.14;if(F(e,i.woodTrimMat,[.13,c,.13],[r,s+c/2,o]),F(e,i.woodDarkMat,[.17,.05,.17],[r,s+c+.025,o]),F(e,i.snowPlainMat,[.15,.04,.15],[r,s+c+.07,o],{cast:!1,name:"fence-snow"}),!l)return;const[h,u]=t.posts[l-1],d=Math.hypot(r-h,o-u),f=new Ve;f.position.set((r+h)/2,s,(o+u)/2),f.rotation.y=Math.atan2(r-h,o-u),e.add(f);const g=Math.round((d-.13)/.152),v=(d-.13)/g;for(let m=0;m<g;m++){const p=t.height-B(n,.025,.065);F(f,a[Math.floor(n()*a.length)],[.045,p,v-.009],[0,t.height-p/2,(m-(g-1)/2)*v])}for(const m of[.28,.93])F(f,i.woodTrimMat,[.055,.077,d-.1],[-.05,m,0]);F(f,i.woodTrimMat,[.115,.055,d-.1],[0,t.height+.0275,0]),F(f,i.snowPlainMat,[.11,.04,d-.14],[0,t.height+.075,0],{cast:!1,name:"fence-snow-rail"})})}function bv(i,e){const t=Xe.lampPole,n=be.alleyTop,s=i.woodTrimMat.clone();s.color.set("#8a7662"),s.roughness=.93;const a=new A(t.x,n,t.z),r=new A(t.x,n+t.height,t.z);_t(e,s,a,r,.17,.115,14,!0,!0);const o=new ie(new tt(.24,.28,.22,18),i.curbMat);o.position.set(t.x,n+.11,t.z),o.castShadow=!0,o.receiveShadow=!0,e.add(o);for(const C of[1.35,2.8,4.3,5.55,7.15]){const L=new ie(new tt(.175-C/t.height*.045,.18-C/t.height*.045,.055,14,1,!0),i.ironMat);L.position.set(t.x,n+C,t.z),L.castShadow=!0,e.add(L)}const l=[n+t.height-.42,n+t.height-.08];for(let C=0;C<l.length;C++){const L=l[C],P=C===1,U=P?1.72:1.3;F(e,i.woodDarkMat,[U,.105,.11],[t.x,L,t.z],{name:"pole-crossarm"});const z=P?4:3;for(let V=0;V<z;V++){const H=t.x-U/2+.16+V/(z-1)*(U-.32),K=new ie(new tt(.032,.045,.11,10),V%2===0?i.mintTrimMat:i.warmWhiteMat);K.position.set(H,L+.105,t.z),K.castShadow=!0,e.add(K);const Y=new ie(new un(.04,10,8),i.mintTrimMat);Y.position.set(H,L+.17,t.z),Y.scale.y=.7,e.add(Y)}}F(e,i.woodDarkMat,[.085,.085,1],[t.x,n+t.height-.78,t.z],{name:"pole-crossarm-side"});for(const C of[-.34,0,.34]){const L=new ie(new tt(.03,.042,.1,10),i.warmWhiteMat);L.position.set(t.x,n+t.height-.68,t.z+C),e.add(L)}for(let C=0;C<11;C++){const L=n+1.9+C*.42,P=C%2===0?1:-1;_t(e,i.galvanizedMat,new A(t.x+P*.125,L,t.z),new A(t.x+P*.34,L,t.z),.013,.013,6,!1,!1)}F(e,i.cabinetMat,[.24,.4,.17],[t.x+.11,n+6.45,t.z+.05],{name:"pole-junction-box"}),F(e,i.darkMetalMat,[.26,.03,.2],[t.x+.11,n+6.67,t.z+.05],{cast:!1}),_t(e,i.galvanizedMat,new A(t.x+.13,n+6.25,t.z+.06),new A(t.x+.1,n+2.2,t.z+.06),.022,.022,8,!1,!1);const c=[new A(t.x-.04,n+6.28,t.z),new A(t.x-.28,n+6.54,t.z),new A(t.x-.58,n+6.53,t.z),new A(t.lampX+.02,n+6.34,t.z)],h=new ur(c),u=new ie(new na(h,26,.036,8,!1),i.lampMetalMat);u.name="street-lamp-arm",u.castShadow=!0,e.add(u);const d=[new A(t.x-.08,n+6.02,t.z),new A(t.x-.33,n+6.08,t.z),new A(t.x-.44,n+6.28,t.z),new A(t.x-.28,n+6.43,t.z),new A(t.x-.2,n+6.3,t.z)],f=new ie(new na(new ur(d),20,.02,6,!1),i.lampMetalMat);f.castShadow=!0,e.add(f);const g=n+6.14,v=i.lampMetalMat.clone();v.side=Ht;const m=new ie(new tt(.085,.22,.15,16,1,!0),v);m.name="street-lamp-shade",m.position.set(t.lampX,g,t.z),m.castShadow=!0,e.add(m);const p=new ie(new tt(.05,.1,.08,12),i.lampMetalMat);p.position.set(t.lampX,g+.105,t.z),p.castShadow=!0,e.add(p);const y=new ie(new un(.035,10,8),i.lampMetalMat);y.position.set(t.lampX,g+.17,t.z),e.add(y);const x=new ie(new un(.072,16,12),i.lampGlassMat);x.name="street-lamp-bulb",x.position.set(t.lampX,g-.065,t.z),x.castShadow=!1,e.add(x);const _=new ie(new tt(.09,.16,.055,14),i.snowPlainMat);_.position.set(t.lampX,g+.055,t.z),_.castShadow=!1,e.add(_);for(let C=0;C<l.length;C++){const L=C===1?1.68:1.26,P=new ie(new yt(L,.034,.09),i.snowPlainMat);P.position.set(t.x,l[C]+.07,t.z),P.castShadow=!1,e.add(P)}const b=new ie(new un(.125,12,8),i.snowPlainMat);b.position.set(t.x,n+t.height+.02,t.z),b.scale.set(1,.55,1),b.castShadow=!1,e.add(b);const S=Xe.roof,M=S.halfWidth-.35,w=(S.ridgeY-S.eaveY)/S.halfWidth,D=S.ridgeY-M*w,T=[{from:new A(t.x,n+t.height-.64,t.z-.34),z:.46},{from:new A(t.x-.49,l[0]+.17,t.z),z:1.61},{from:new A(t.x-.7,l[1]+.17,t.z),z:3.18},{from:new A(t.x,n+t.height-.64,t.z+.34),z:3.76}];for(const{from:C,z:L}of T){const P=new A(M,D+.46,L);F(e,i.roofCapMat,[.26,.055,.19],[M,D+.02,L],{rot:[0,0,-Math.atan(w)],name:"roof-anchor-plate"}),_t(e,i.galvanizedMat,new A(M,D,L),P,.036,.022),_t(e,i.darkMetalMat,new A(M+.1,D-.02,L),new A(M,D+.23,L),.014);for(const U of[-.07,-.025,.02])_t(e,i.mintTrimMat,new A(M,P.y+U-.02,L),new A(M,P.y+U+.02,L),.061,.04,12);fh(e,i.wireMat,C,P,.38,.012,32)}F(e,i.cabinetMat,[.16,.24,.19],[3.735,2.93,2.72],{name:"service-terminal"}),F(e,i.ironMat,[.2,.28,.22],[t.x-.1,n+5.77,t.z]);for(const C of[-1,1])fh(e,i.wireMat,new A(t.x-.18,n+5.77+C*.065,t.z),new A(3.79,2.93+C*.065,2.72),.36,.012,30);return{group:e,lampPosition:new A(t.lampX,g-.06,t.z)}}function wv(i){const e=new Ve;e.name="street",Sv(i,e);const t=bv(i,e);return{group:e,lampPosition:t.lampPosition}}class Ev{group=new Ve;body=new Ve;head=new Ve;tail=[];legs=[];blink=new Ve;constructor(e){this.group.name="shop-cat",this.group.userData.noCameraFit=!0,this.group.add(this.body);const t=h=>new ve({color:h,roughness:.87}),n=t(15043385),s=t(16774365),a=t(9978145),r=t(14648438),o=t(2103570),l=new ie(new Pt(.94,.49),e.contactShadowMat);l.rotation.x=-Math.PI/2,l.position.y=.003,this.group.add(l),ht(this.body,n,.115,[0,.228,0],[2,.93,.88]),ht(this.body,s,.09,[.05,.19,0],[1.78,.87,1]),ht(this.body,s,.097,[.17,.256,0],[.88,1.1,.96]);for(const h of[-.105,-.043,.022])ht(this.body,a,.09,[h,.256,0],[.16,.93,1.06]);this.body.add(this.head),this.head.position.set(.224,.344,0),ht(this.head,n,.114,[0,0,0],[.91,.94,1.04]),this.head.add(this.blink),this.blink.position.set(0,.013,0);for(const h of[-1,1]){const u=new ie(new mr(.058,.118,4),n);u.position.set(-.018,.099,h*.07),u.rotation.set(h*.26,Math.PI/4,-.08),u.castShadow=!0,this.head.add(u),ht(this.head,r,.024,[.014,.099,h*.07],[.45,1.45,.77]),ht(this.head,s,.046,[.077,-.036,h*.03],[.9,.84,1.08]),ht(this.blink,o,.016,[.091,0,h*.052],[.79,1.25,1]),ht(this.blink,s,.005,[.103,.006,h*.052]);for(const d of[-.142,.14]){const f=new Ve;f.position.set(d,.218,h*.055),this.group.add(f),this.legs.push(f),ht(f,n,.05,[0,-.036,0],[1,1.62,.94]),ht(f,s,.034,[0,-.137,0],[.88,2.18,.87]),ht(f,s,.035,[.013,-.191,0],[1.22,.78,.94])}}ht(this.head,r,.015,[.12,-.019,0],[.75,.72,1]);let c=this.body;for(let h=0;h<9;h++){const u=new Ve;c.add(u),h===0?u.position.set(-.177,.251,0):u.position.y=.048,ht(u,h>6?s:h%2?a:n,.032-h*.001,[0,.024,0],[1,1.55,1]),this.tail.push(u),c=u}}update(e,t){const a=5.4+2*Math.PI*.28,r=e*.53+1.35,o=r%a,l=o<a/2?1:-1,c=o%(a/2),h=Math.max(0,c-2*1.35)/.28,u=Math.min(c,2*1.35)-1.35+.28*Math.sin(h);this.group.position.set(l*u,be.sidewalk.topY+t*.018,5.81-l*.28*Math.cos(h)),this.group.rotation.y=-(h+(l===1?0:Math.PI));const d=r/a*17,f=d*2*Math.PI;this.legs.forEach((g,v)=>{const m=(d+[0,.36,.5,.86][v])%1,p=Math.max(0,(m-.6)/.4);g.rotation.z=m<.6?.56*(1-2*m/.6):-.56*Math.cos(Math.PI*p),g.position.y=.027+.191*Math.cos(g.rotation.z)+.048*Math.sin(Math.PI*p)}),this.body.position.y=.007*Math.sin(2*f),this.head.rotation.y=-.18*Math.sin(e*1.7)-.26*Math.sin(h),this.head.rotation.z=.055*Math.sin(f)-.07,this.blink.scale.y=1-.94*Math.pow(Math.max(0,Math.cos(e*1.6)),160),this.tail.forEach((g,v)=>{g.rotation.z=v===0?1.15:-.19+.04*Math.sin(e*2-v*.4),g.rotation.x=.105*Math.sin(e*2.3-v*.38)})}}function Tv(i,e){const t=new Ve;t.name="backyard-props",t.position.y=be.backTop,i.add(t);const n=Et(1094),s=u=>new ve({map:e.textures.plaster,color:u,roughness:.76,bumpMap:e.textures.plaster,bumpScale:.002}),a=s(11691331),r=s(3691595),o=[3164961,5599534,8559938,10532949].map(s),l=new un(1,6,4);function c(u,d,f,g,v){const m=new Ve;t.add(m),m.position.set(u,d,f),m.scale.setScalar(g);const p=(x,_,b,S,M)=>{const w=new ie(new tt(x,_,b,24),M);w.position.y=S,w.castShadow=w.receiveShadow=!0,m.add(w)};p(.21,.145,.286,.143,v),p(.228,.225,.048,.272,v),p(.2,.2,.012,.293,e.soilMat);const y=new A(.035,.55,0);_t(m,e.barkMat,new A(0,.29,0),y,.036,.025);for(let x=0;x<8;x++){const _=x*2.4,b=.23-x*.028,S=new A(Math.cos(_)*b,.64+x*.063,Math.sin(_)*b);_t(m,e.barkMat,y,S,.016,.006);for(let M=0;M<26;M++){const w=M*2.4,D=.145*Math.sqrt(n()),T=new ie(l,o[Math.floor(n()*o.length)]);T.position.copy(S),T.position.x+=D*Math.cos(w),T.position.z+=D*Math.sin(w),T.position.y+=.15*n()-.055,T.scale.set(.092,.018,.044),T.rotation.set(n(),-w,.95-n()*1.6,"YZX"),T.castShadow=T.receiveShadow=!0,m.add(T)}if(x%2===1){const M=new ie(l,e.snowPlainMat);M.position.copy(S),M.position.y+=.105,M.scale.set(.166,.047,.14),m.add(M)}}}for(const[u,d]of[[-4.43,.48],[-4.84,.22]]){for(const f of[-2.44,-1.46]){for(const g of[-.13,.13])F(t,e.woodDarkMat,[.052,d,.052],[f,d/2,u+g]);F(t,e.woodTrimMat,[.064,.056,.39],[f,d-.047,u])}for(let f=-1;f<=1;f++)F(t,e.fenceWoodMat,[1.16,.04,.116],[-1.95,d-.02,u+f*.126])}c(-2.23,.48,-4.43,.73,r),c(-1.62,.48,-4.43,.56,a),c(-1.94,.22,-4.84,.58,r),c(-3.02,0,-4.62,1.14,a),c(2.95,0,-4.57,.92,r),c(2.42,0,-4.8,.53,a);const h=s(14802893);[5797737,5399928,9783349].forEach((u,d)=>{const f=new Ve;f.name="pedal-bin-"+d,f.position.set(.52+d*.62,0,-4.57-(d===1?.085:0)),f.rotation.y=[.08,-.05,.13][d],t.add(f);const g=[.73,.87,.69][d],v=s(u),m=new xs(.52,g,.53,2,.04),p=m.attributes.position;for(let _=0;_<p.count;_++){const b=.93+.14*p.getY(_)/g;p.setXYZ(_,p.getX(_)*b,p.getY(_),p.getZ(_)*b)}m.computeVertexNormals();const y=new ie(m,h);y.position.y=g/2;const x=new ie(new xs(.566,.085,.58,2,.032),v);x.position.y=g+.042;for(const _ of[x,y])_.castShadow=_.receiveShadow=!0,f.add(_);F(f,e.ironMat,[.34,.055,.07],[0,g,.27]),F(f,e.ironMat,[.2,.108,.04],[0,.096,-.23]),F(f,e.galvanizedMat,[.17,.036,.12],[0,.08,-.295]),F(f,v,[.23,.095,.01],[0,g*.73,-.257]),F(f,e.warmWhiteMat,[.135,.019,.01],[0,g*.73,-.264]),F(f,e.snowPlainMat,[.51,.038,.52],[0,g+.101,0],{cast:!1,name:"bin-snow"})})}const Zs=Xe.roof,xh=2.94,Av=(Zs.ridgeY-Zs.eaveY)/Zs.halfWidth,yh=Xe.sign.yMax+.0575,Sh=Xe.sign.z-.005,bh=[{at:new A(-.24,yh,Sh),side:-1,delay:0,stay:6.5},{at:new A(xh,Zs.ridgeY-Av*xh,Zs.zMax-.4),side:1,delay:.56,stay:7.35},{at:new A(1.78,yh,Sh),side:1,delay:1.18,stay:5.8},{at:new A(Xe.bench.x+.06,be.sidewalk.topY+.455,Xe.bench.z+.045),side:1,delay:1.92,stay:7.5}];function Rv(i){const e=new Ve,t=new Ve,n=new Ve,s=new Ve;e.name="spring-sparrow-"+i,e.add(t),t.add(n,s);const a=f=>new ve({color:f,roughness:.86}),r=a([10967855,8868663,12152888,9589299][i]),o=a(4402984),l=a(16770492),c=a(1577229),h=a(11892557);ht(t,r,.09,[0,.14,0],[1.43,1,.94]),ht(t,l,.078,[.03,.117,0],[1.32,.94,1]),n.position.set(.088,.218,0),ht(n,r,.079,[0,0,0]);const u=new ie(new mr(.021,.059,8),c);u.rotation.z=-Math.PI/2,u.position.set(.097,-.006,0),n.add(u),s.position.set(-.089,.15,0),ht(s,o,.041,[-.078,0,0],[2.55,.39,1.1]);const d=[-1,1].map(f=>{ht(n,l,.041,[.018,-.021,f*.051],[1.19,.87,.69]),ht(n,o,.014,[-.002,-.02,f*.077]),ht(n,c,.012,[.045,.011,f*.063]),ht(n,l,.0035,[.05,.016,f*.071]),_t(e,h,new A(0,.073,f*.027),new A(0,.006,f*.027),.005),_t(e,h,new A(-.014,.005,f*.027),new A(.031,.005,f*.027),.005);const g=new Ve;g.position.set(.025,.16,f*.067),t.add(g),ht(g,r,.07,[-.01,0,f*.092],[1,.35,1.7]);for(let v=0;v<4;v++){const m=ht(g,o,.025,[-.078+v*.035,0,f*(.176+v*.014)],[.96,.46,4]);m.rotation.y=f*(v-2)*.14}return ht(g,l,.014,[0,.017,f*.123],[4,.55,.75]),g});return{root:e,body:t,head:n,tail:s,wings:d}}class Cv{group=new Ve;birds=bh.map((e,t)=>Rv(t));start;constructor(){this.group.name="spring-sparrows",this.group.userData.noCameraFit=!0;for(const e of this.birds)this.group.add(e.root)}update(e,t){t<.01&&(this.start=void 0),this.start===void 0&&t>.45&&(this.start=e);const n=e-(this.start??e);this.birds.forEach(({root:s,body:a,head:r,tail:o,wings:l},c)=>{const{at:h,side:u,delay:d,stay:f}=bh[c],g=en(n-d,22),v=2.3,m=v+f;if(s.visible=this.start!==void 0&&g<m+2,!s.visible)return;const p=Math.max(0,1-g/v),y=Math.max(0,(g-m)/2),x=p+y,_=Xn(0,.115,x),b=g*(32+c*1.8),S=x*(.24+.76*x);s.position.copy(h),s.position.x+=u*S*(p?8:6),s.position.z+=S*(p?4:6),s.position.y+=4.7*x*x+1.5*y+_*.045*Math.sin(b),s.scale.setScalar((1-.09*(c%2))*(1-Xn(.78,1,x))*Xn(.01,.32,t));const M=u>0?Math.PI:0,w=Xn(m-.6,m,g);s.rotation.y=M-u*(.45*p+w*2.36);const D=1-_;a.rotation.z=.04+.17*_+D*.035*Math.sin(g*4),a.position.y=D*(.003*Math.sin(g*6)-.017*Math.exp(-((g-v-.07)**2)/.012)),r.rotation.y=D*.7*Math.tanh(3*Math.sin(g*2.45+c)),r.rotation.z=-D*.5*Math.pow(Math.max(0,Math.cos(g*3.2+c)),12),o.rotation.z=-.22+.11*Math.sin(g*5+c),l.forEach((T,C)=>{const L=C?1:-1;T.rotation.order="YXZ",T.rotation.y=-L*(1.5-1.32*_),T.rotation.x=-L*(.18+.97*Math.sin(b))*_,T.rotation.z=L*1.32*D,T.scale.z=.54+.46*_})})}}function Ou(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,l=new It;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in a){const u=wh(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);const g=wh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function wh(i){let e,t,n,s=-1,a=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=h.isInterleavedBufferAttribute?xn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}const r=new e(a),o=new yn(r,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else r.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const Pv=new Float64Array(1);new Int32Array(Pv.buffer);const cs=Xe.xMin-.55,Eh=cs-.18,Dv=cs-.13;function Lv(i,e){const t=[],n=[],s=[],a=new A(0,1,0),r=new A(1,1,1),o=f=>{const g=new A().subVectors(f.end,f.start),v=g.length(),m=new tt(f.r1,f.r0,v,7,1,!1),p=new Gt().setFromUnitVectors(a,g.clone().normalize()),y=new A().addVectors(f.start,f.end).multiplyScalar(.5),x=new je().compose(y,p,r);m.applyMatrix4(x),t.push(m),n.push(f)},l=(f,g,v,m,p)=>{const y=g.clone();let x=f.clone().addScaledVector(y,v);if(x.x>cs){const S=Math.max(0,cs-f.x);S<=.02?y.x=-Math.abs(y.x)-.14:y.x=Math.min(y.x,S/v),y.normalize(),x=f.clone().addScaledVector(y,v),x.x>cs&&(x.x=cs)}x.z<-.46&&(x.z=-.46+(-.46-x.z)*.35);const _=m*.7;if(o({start:f,end:x,r0:m,r1:_,depth:p}),p<=0){s.push(x.clone());return}p===1&&s.push(x.clone());const b=p>=5?3:2;for(let S=0;S<b;S++){const M=new A(B(e,-1,1),B(e,-1,1),B(e,-1,1)).normalize(),w=B(e,.4,p>=4?.68:.82),D=y.clone().applyAxisAngle(M,w);D.y=Math.max(D.y,p>=3?.28:.16),D.normalize();const T=v*B(e,.68,.84);l(x,D,T,_,p-1)}},c=new A(.1,1,.05).normalize(),h=new A(i.x,i.y,i.z),d=h.clone().addScaledVector(c,2.05);o({start:h.clone().add(new A(0,-.08,0)),end:d,r0:.26,r1:.2,depth:5});for(let f=0;f<3;f++){const g=f/3*Math.PI*2+B(e,-.35,.35)+.5,v=B(e,.55,.78),m=new A(Math.cos(g)*Math.sin(v),Math.cos(v),Math.sin(g)*Math.sin(v));m.normalize(),l(d.clone(),m,1.42*B(e,.9,1.08),.195,4)}return{geos:t,segs:n,tips:s}}function Iv(i,e,t){const n=[];if(!i.length){for(let a=0;a<e;a++)n.push(new A(Xe.tree.x-.2+B(t,-1,1),5.2+B(t,-.7,.9),Xe.tree.z+B(t,-.9,.9)));return n}let s=i[0];for(const a of i)a.y>s.y&&(s=a);for(n.push(s.clone());n.length<e;){let a=i[0],r=-1/0;for(const l of i){let c=1/0;for(const u of n)c=Math.min(c,l.distanceToSquared(u));const h=c+l.y*.22;h>r&&(r=h,a=l)}if(Math.sqrt(Math.max(0,r-a.y*.22))<.42){const l=t()*Math.PI*2;n.push(new A(Xe.tree.x+Math.cos(l)*.85,5.2+B(t,-.6,.8),Xe.tree.z+Math.sin(l)*.85))}else n.push(a.clone())}return n.map(a=>new A(a.x,a.y+.18,a.z))}class Nv{group=new Ve;mats;clusters=[];rng=Et(70707);branchGeos;currentQuality="high";leafBudget=dt.treeLeafPerCluster.high;blossomBudget=dt.treeBlossomPerCluster.high;swayAmp=1;constructor(e){this.mats=e,this.group.name="namiya-tree";const t=new A(Xe.tree.x,be.gardenTop,Xe.tree.z);this.branchGeos=Lv(t,this.rng);const n=Ou(this.branchGeos.geos,!1);if(!n)throw new Error("树干几何合批失败");const s=new ie(n,e.barkMat);s.name="tree-trunk-branches",s.castShadow=!0,s.receiveShadow=!0,this.group.add(s);for(const o of this.branchGeos.geos)o.dispose();const a=new ie(new un(.42,16,8),e.soilMat);a.position.set(t.x,t.y+.025,t.z),a.scale.set(1.1,.2,1),a.receiveShadow=!0,a.name="tree-mound",this.group.add(a);for(let o=0;o<5;o++){const l=o/5*Math.PI*2+.4,c=new A(t.x+Math.cos(l)*.1,t.y+.2,t.z+Math.sin(l)*.1),h=new A(t.x+Math.cos(l)*.52,t.y+.015,t.z+Math.sin(l)*.48);_t(this.group,e.barkMat,c,h,.085,.035,7,!0,!0)}Iv(this.branchGeos.tips,9,this.rng).forEach((o,l)=>this.buildCluster(o,l));for(const o of this.branchGeos.segs){if(o.r0<.035)continue;const l=new A(0,o.r0*.8,0),c=_t(this.group,e.snowPlainMat,o.start.clone().add(l).add(new A(0,.01,0)),o.end.clone().add(l),Math.max(.016,o.r0*.52),Math.max(.012,o.r1*.52),6,!1,!1);c.name="tree-branch-snow"}for(let o=0;o<16;o++){const l=this.branchGeos.tips[o*7%this.branchGeos.tips.length],c=new ie(new un(B(this.rng,.08,.14),8,6),e.snowPlainMat);c.position.set(Math.min(l.x,Dv),l.y+.06,l.z),c.scale.set(1,.55,1),c.castShadow=!1,c.name="tree-snow-lump",this.group.add(c)}}buildCluster(e,t){const n=new Ve;n.name=`tree-canopy-${t}`,n.position.copy(e),n.position.z=Math.max(.4,e.z);const s=B(this.rng,.58,.82);n.userData.fitRadius=s*1.14+.27;const a=dt.treeLeafPerCluster.high,r=dt.treeBlossomPerCluster.high,o=new Pt(.34,.34),l=new Qt(o,this.mats.leafMat,a);l.name=`tree-leaves-${t}`,l.frustumCulled=!1,l.castShadow=!0,l.receiveShadow=!1,l.renderOrder=1;const c=new Pt(.3,.3),h=new Qt(c,this.mats.blossomMat,r);h.name=`tree-blossoms-${t}`,h.frustumCulled=!1,h.castShadow=!0,h.receiveShadow=!1,h.renderOrder=2,l.instanceMatrix.setUsage(35048),h.instanceMatrix.setUsage(35048);const u={group:n,leaves:l,blossoms:h,leafPos:[],leafQuat:[],leafScale:[],leafPick:[],blossomPos:[],blossomQuat:[],blossomScale:[],blossomPick:[],leafMax:a,blossomMax:r,swayPhase:B(this.rng,0,Math.PI*2)},d=new je,f=new Sn,g=new A;for(let v=0;v<a;v++){const m=this.rng()*Math.PI*2,p=2*this.rng()-1,y=Math.sqrt(1-p*p),x=s*Math.pow(this.rng(),.32);let _=y*Math.cos(m)*x*1.05;const b=Eh-e.x;_>b&&(_=b-(_-b)),_=Math.max(_,-s*1.1),u.leafPos.push(new A(_,p*x*.82,y*Math.sin(m)*x)),f.set(B(this.rng,-Math.PI,Math.PI),B(this.rng,-Math.PI,Math.PI),B(this.rng,-Math.PI,Math.PI)),u.leafQuat.push(new Gt().setFromEuler(f)),u.leafScale.push(B(this.rng,.72,1.28)),u.leafPick.push(this.rng()),d.compose(u.leafPos[v],u.leafQuat[v],g.setScalar(1e-4)),l.setMatrixAt(v,d)}for(let v=0;v<r;v++){const m=this.rng()*Math.PI*2,p=2*this.rng()-1,y=Math.sqrt(1-p*p),x=s*Math.pow(this.rng(),.3);let _=y*Math.cos(m)*x*1.08;const b=Eh-e.x;_>b&&(_=b-(_-b)),_=Math.max(_,-s*1.12),u.blossomPos.push(new A(_,p*x*.82+.06,y*Math.sin(m)*x*1.05)),f.set(B(this.rng,-Math.PI,Math.PI),B(this.rng,-Math.PI,Math.PI),B(this.rng,-Math.PI,Math.PI)),u.blossomQuat.push(new Gt().setFromEuler(f)),u.blossomScale.push(B(this.rng,.8,1.35)),u.blossomPick.push(this.rng()),d.compose(u.blossomPos[v],u.blossomQuat[v],g.setScalar(1e-4)),h.setMatrixAt(v,d)}l.count=0,h.count=0,n.add(l),n.add(h),this.group.add(n),this.clusters.push(u)}setQuality(e){this.currentQuality=e,this.leafBudget=dt.treeLeafPerCluster[e],this.blossomBudget=dt.treeBlossomPerCluster[e];for(const t of this.clusters)t.leaves.castShadow=e==="high",t.blossoms.castShadow=e==="high"}applySeason(e){const t=this.leafBudget,n=this.blossomBudget,s=Lt.spring.leafDensity*e[0]+Lt.summer.leafDensity*e[1]+Lt.autumn.leafDensity*e[2]+Lt.winter.leafDensity*e[3],a=Lt.spring.blossomDensity*e[0];this.swayAmp=.65+.55*(e[1]+.6*e[0]+.7*e[2]);const r=Lt.spring.leafColors,o=Lt.summer.leafColors,l=Lt.autumn.leafColors,c=new Ue,h=new Ue,u=new je,d=new A,f=Math.max(1e-5,e[0]+e[1]+e[2]),g=e[0]/f,v=e[1]/f,m=e[2]/f,y=.86+.14*(g*Lt.spring.leafDensity+v*Lt.summer.leafDensity+m*Lt.autumn.leafDensity);for(const x of this.clusters){const _=Math.max(0,Math.min(t,Math.round(t*s)));x.leaves.count=_;const b=x.leafMax/t;for(let T=0;T<_;T++){const C=Math.min(x.leafMax-1,Math.floor(T*b));if(c.setRGB(0,0,0),g>.001){const L=Math.abs(Math.floor(x.leafPick[C]*9973+.11))%r.length;c.add(h.set(r[L]).multiplyScalar(g))}if(v>.001){const L=Math.abs(Math.floor(x.leafPick[C]*7919+.37))%o.length;c.add(h.set(o[L]).multiplyScalar(v))}if(m>.001){const L=Math.abs(Math.floor(x.leafPick[C]*6271+.53))%l.length;c.add(h.set(l[L]).multiplyScalar(m))}x.leaves.setColorAt(T,c),d.setScalar(x.leafScale[C]*y),u.compose(x.leafPos[C],x.leafQuat[C],d),x.leaves.setMatrixAt(T,u)}x.leaves.visible=_>0,x.leaves.instanceColor&&(x.leaves.instanceColor.needsUpdate=!0),x.leaves.instanceMatrix.needsUpdate=!0;const S=Math.max(0,Math.min(n,Math.round(n*a)));x.blossoms.count=S;const M=x.blossomMax/n,w=Lt.spring.blossomColors,D=Math.min(1,e[0]*1.05+.03);for(let T=0;T<S;T++){const C=Math.min(x.blossomMax-1,Math.floor(T*M)),L=Math.abs(Math.floor(x.blossomPick[C]*8831+.23))%w.length;c.set(w[L]),x.blossoms.setColorAt(T,c),d.setScalar(x.blossomScale[C]*(.85+.15*D)),u.compose(x.blossomPos[C],x.blossomQuat[C],d),x.blossoms.setMatrixAt(T,u)}x.blossoms.visible=S>0,x.blossoms.instanceColor&&(x.blossoms.instanceColor.needsUpdate=!0),x.blossoms.instanceMatrix.needsUpdate=!0}this.currentQuality}updateSway(e){for(const t of this.clusters){const n=t.swayPhase;t.group.rotation.z=Math.sin(e*.82+n)*.014*this.swayAmp+Math.sin(e*.31+n*1.7)*.008*this.swayAmp,t.group.rotation.x=Math.cos(e*.67+n*.9)*.011*this.swayAmp,t.group.rotation.y=Math.sin(e*.24+n*2.1)*.006*this.swayAmp}}}const mi=4.16,Uv=-4.96,lo=[{x:mi,z:3.25,radius:.42,height:.78,hydrangea:1.15,phase:.2},{x:mi,z:2.35,radius:.4,height:.72,hydrangea:1,phase:1.1},{x:mi,z:1.4,radius:.44,height:.82,hydrangea:1.2,phase:2},{x:mi,z:.45,radius:.42,height:.75,hydrangea:1,phase:2.9},{x:mi,z:-.5,radius:.4,height:.7,hydrangea:.95,phase:3.7},{x:mi,z:-1.45,radius:.44,height:.82,hydrangea:1.1,phase:4.4},{x:mi,z:-2.4,radius:.42,height:.74,hydrangea:.95,phase:5.2},{x:mi,z:-3.3,radius:.38,height:.66,hydrangea:.75,phase:5.9},{x:Uv,z:2.42,radius:.48,height:.74,hydrangea:.9,phase:.6},{x:-5.39,z:.04,radius:.29,height:.7,hydrangea:.8,phase:1.8},{x:-5.96,z:-1.4,radius:.31,height:.78,hydrangea:.85,phase:2.6},{x:-4.81,z:-3.47,radius:.32,height:.7,hydrangea:.7,phase:3.5},{x:-4.72,z:3.21,radius:.24,height:.58,hydrangea:.45,phase:4.8},{x:4.78,z:-3.7,radius:.34,height:.5,hydrangea:.2,phase:5.4},{x:-4.08,z:-3.45,radius:.3,height:.46,hydrangea:.25,phase:.9}],Fv=3.98,Ov=-4.72,Th=4.02,Ah=-4.82,zv=3.98,Bv=-4.78;function Rh(i,e,t){let n=i;return e!==void 0&&n<e&&(n=2*e-n),t!==void 0&&n>t&&(n=2*t-n),e!==void 0&&(n=Math.max(e,n)),t!==void 0&&(n=Math.min(t,n)),n}class kv{group=new Ve;bushes=[];puffs=[];hydrangeaMesh;rng=Et(31415);currentQuality="high";bushBudget=dt.bushLeaf.high;hydrangeaBudget=dt.hydrangeaPuffs.high;swayAmp=.8;constructor(e){this.group.name="garden-bushes";const t=this.rng,n=new Pt(.26,.26);for(let a=0;a<lo.length;a++){const r=lo[a],o=new Ve;o.name=`bush-${a}`;const l=r.x>0?.055:.05;o.position.set(r.x,l,r.z);const c=Math.ceil(dt.bushLeaf.high/lo.length)+8,h=new Qt(n,e.bushMat,c);h.name=`bush-leaves-${a}`,h.frustumCulled=!1,h.castShadow=!0,h.receiveShadow=!1,h.renderOrder=1,h.instanceMatrix.setUsage(35048);const u={def:r,group:o,leaves:h,leafPos:[],leafQuat:[],leafScale:[],leafPick:[]},d=new Sn,f=r.x>0,g=f?Fv-r.x:void 0,v=f?void 0:Ov-r.x;for(let y=0;y<c;y++){const x=t()*Math.PI*2,_=r.radius*Math.pow(t(),.5),b=Math.pow(t(),.72)*r.height,S=Math.sqrt(Math.max(.05,1-Math.pow((b-r.height*.35)/(r.height*.95),2))),M=_*S*.85+.06,w=Rh(Math.cos(x)*M*1.05,g,v);u.leafPos.push(new A(w,.06+b,Math.sin(x)*M)),d.set(B(t,-1.1,1.1),B(t,-Math.PI,Math.PI),B(t,-1.2,1.2)),u.leafQuat.push(new Gt().setFromEuler(d)),u.leafScale.push(B(t,.62,1.15)),u.leafPick.push(t())}h.count=0,o.add(h),this.bushes.push(u),this.group.add(o);const m=Math.round(r.hydrangea*8.5);for(let y=0;y<m;y++){const x=t()*Math.PI*2,_=r.radius*B(t,.35,.8),b=r.height*B(t,.62,.98);let S=r.x+Math.cos(x)*_;f?(S<Th&&(S=2*Th-S),S=Math.min(S,r.x+r.radius*.92)):(S>Ah&&(S=2*Ah-S),S=Math.max(S,r.x-r.radius*.92)),this.puffs.push({x:S,y:l+b,z:r.z+Math.sin(x)*_,scale:B(t,.13,.215),pick:t()})}const p=new Ve;p.name=`bush-snow-${a}`;for(let y=0;y<2;y++){const x=B(t,0,Math.PI*2),_=r.radius*B(t,.12,.42),b=new ie(new un(1,9,6),e.snowPlainMat),S=Rh(Math.cos(x)*_,f?zv-r.x:void 0,f?void 0:Bv-r.x);b.position.set(S,r.height*B(t,.82,.93),Math.sin(x)*_),b.scale.set(r.radius*B(t,.24,.4),B(t,.05,.085),r.radius*B(t,.2,.32)),b.castShadow=!1,b.receiveShadow=!0,p.add(b)}o.add(p)}const s=this.puffs.length;this.hydrangeaMesh=new Qt(new wl(1,1),e.hydrangeaMat,s),this.hydrangeaMesh.name="hydrangea-puffs",this.hydrangeaMesh.frustumCulled=!1,this.hydrangeaMesh.castShadow=!1,this.hydrangeaMesh.receiveShadow=!1,this.hydrangeaMesh.count=0,this.hydrangeaMesh.instanceMatrix.setUsage(35048),this.group.add(this.hydrangeaMesh)}setQuality(e){this.currentQuality=e,this.bushBudget=dt.bushLeaf[e],this.hydrangeaBudget=dt.hydrangeaPuffs[e];for(const t of this.bushes)t.leaves.castShadow=e==="high";this.currentQuality}applySeason(e){const t=Lt.spring.bushDensity*e[0]+Lt.summer.bushDensity*e[1]+Lt.autumn.bushDensity*e[2]+Lt.winter.bushDensity*e[3],n=Lt.summer.hydrangeaDensity*e[1];this.swayAmp=.55+.6*(e[1]+.65*e[0]+.7*e[2]);const s=[Lt.spring.bushLeafColors,Lt.summer.bushLeafColors,Lt.autumn.bushLeafColors],a=e[0]+e[1]+e[2],r=a>1e-5?[e[0]/a,e[1]/a,e[2]/a]:[0,0,0],o=new Ue,l=new Ue,c=new je,h=new A,u=new Gt,d=new A,f=new Ue,g=["#5e79e8","#7a62dc","#8ea8f5","#b58ae8","#5168c9","#6f8bea","#9b78e6"],v=this.bushBudget/this.bushes.length;for(const x of this.bushes){const _=Math.max(0,Math.min(x.leaves.instanceMatrix.count,Math.round(v*t)));x.leaves.count=_;const b=x.leafPos.length/v;for(let S=0;S<_;S++){const M=Math.min(x.leafPos.length-1,Math.floor(S*b));o.setRGB(0,0,0);let w=!1;for(let D=0;D<3;D++)if(r[D]>.001){const T=s[D],C=Math.abs(Math.floor(x.leafPick[M]*7717+D*.37))%T.length;o.add(l.set(T[C]).multiplyScalar(r[D])),w=!0}w||o.set("#8a8066"),x.leaves.setColorAt(S,o),h.setScalar(x.leafScale[M]*(.78+.22*t)),c.compose(x.leafPos[M],x.leafQuat[M],h),x.leaves.setMatrixAt(S,c)}x.leaves.visible=_>0,x.leaves.instanceColor&&(x.leaves.instanceColor.needsUpdate=!0),x.leaves.instanceMatrix.needsUpdate=!0}const m=Math.max(0,Math.min(this.hydrangeaBudget,Math.round(this.hydrangeaBudget*n)));this.hydrangeaMesh.count=m;const p=this.puffs.length/this.hydrangeaBudget,y=.45+.55*n;for(let x=0;x<m;x++){const _=Math.min(this.puffs.length-1,Math.floor(x*p)),b=this.puffs[_];d.set(b.x,b.y,b.z),u.setFromEuler(new Sn(b.pick*2.1,b.pick*5.3,b.pick*1.7)),h.set(b.scale*y,b.scale*.82*y,b.scale*y),c.compose(d,u,h),this.hydrangeaMesh.setMatrixAt(x,c);const S=Math.abs(Math.floor(b.pick*9283+.4))%g.length;f.set(g[S]),this.hydrangeaMesh.setColorAt(x,f)}this.hydrangeaMesh.visible=m>0,this.hydrangeaMesh.instanceColor&&(this.hydrangeaMesh.instanceColor.needsUpdate=!0),this.hydrangeaMesh.instanceMatrix.needsUpdate=!0}updateSway(e){for(let t=0;t<this.bushes.length;t++){const n=this.bushes[t],s=n.def.phase;n.group.rotation.z=Math.sin(e*.95+s)*.02*this.swayAmp,n.group.rotation.x=Math.cos(e*.78+s*1.3)*.016*this.swayAmp}}}function Ch(i,e){const t=[],n=e==="petal"?dt.groundPetals.high:dt.groundLeaves.high,s=n*30;let a=0;const r=-3.86,o=3.86,l=-4.45,c=4.75;for(;t.length<n&&a<s;){a++;let h=0,u=0;const d=i();if(e==="petal"?d<.34?(h=B(i,-5.4,-3.72),u=B(i,-.9,4)):d<.62?(h=B(i,-5.3,5.3),u=B(i,4.04,5.12)):d<.8?(h=B(i,-5.3,5.3),u=B(i,5.34,6.14)):d<.92?(h=B(i,-4.4,-3.74),u=B(i,-3.9,3.9)):(h=B(i,3.76,5.4),u=B(i,-3.9,3.9)):d<.3?(h=B(i,3.9,4.3),u=B(i,-3.9,3.9)):d<.5?(h=B(i,-5.42,-3.72),u=B(i,-3.5,4)):d<.72?(h=B(i,-5.3,5.3),u=B(i,4.04,5.12)):d<.86?(h=B(i,-5.3,5.3),u=B(i,5.34,6.14)):d<.94?(h=B(i,-4.2,5.2),u=B(i,-5.6,-4.15)):(h=B(i,3.76,5.4),u=B(i,-3.9,3.9)),h>r&&h<o&&u>l&&u<c||!ds(h,u,.18))continue;const f=tr(h,u)+(e==="petal"?.014:.016)+B(i,0,.008);t.push({x:h,y:f,z:u,yaw:i()*Math.PI*2,scale:e==="petal"?B(i,.085,.135):B(i,.115,.2),colorPick:i()})}return t}class Gv{group=new Ve;petalItems;leafItems;petalMesh;leafMesh;petalBudget;leafBudget;constructor(e){this.group.name="ground-cover";const t=Et(88421);this.petalItems=Ch(t,"petal"),this.leafItems=Ch(t,"leaf"),this.petalBudget=new Ph(dt.groundPetals.high,dt.groundPetals.low),this.leafBudget=new Ph(dt.groundLeaves.high,dt.groundLeaves.low);const n=new Pt(1,1);this.petalMesh=new Qt(n,e.groundPetalMat,this.petalItems.length),this.petalMesh.name="ground-petals",this.petalMesh.frustumCulled=!1,this.petalMesh.castShadow=!1,this.petalMesh.receiveShadow=!0,this.petalMesh.count=0,this.petalMesh.visible=!1,this.petalMesh.instanceMatrix.setUsage(35048),this.petalMesh.renderOrder=1,this.group.add(this.petalMesh);const s=new Pt(1,1);this.leafMesh=new Qt(s,e.groundLeafMat,this.leafItems.length),this.leafMesh.name="ground-leaves",this.leafMesh.frustumCulled=!1,this.leafMesh.castShadow=!1,this.leafMesh.receiveShadow=!0,this.leafMesh.count=0,this.leafMesh.visible=!1,this.leafMesh.instanceMatrix.setUsage(35048),this.leafMesh.renderOrder=1,this.group.add(this.leafMesh)}setQuality(e){this.petalBudget.setQuality(e),this.leafBudget.setQuality(e)}applySeason(e){const t=e[0],n=e[2],s=new Gt().setFromAxisAngle(new A(1,0,0),-Math.PI/2),a=new Gt,r=new Gt,o=new je,l=new A,c=new A,h=new Ue,u=new A(0,1,0),d=Math.min(this.petalBudget.budget(),this.petalItems.length),f=Math.max(0,Math.min(d,Math.round(d*t)));this.petalMesh.count=f,this.petalMesh.visible=f>0;const g=Lt.spring.blossomColors,v=this.petalItems.length/d;for(let _=0;_<f;_++){const b=Math.min(this.petalItems.length-1,Math.floor(_*v)),S=this.petalItems[b];a.setFromAxisAngle(u,S.yaw),r.copy(a).multiply(s),l.set(S.x,S.y,S.z),c.setScalar(S.scale*(.7+.3*t)),o.compose(l,r,c),this.petalMesh.setMatrixAt(_,o);const M=Math.abs(Math.floor(S.colorPick*8111))%g.length;h.set(g[M]).multiplyScalar(Hv(S.colorPick)),this.petalMesh.setColorAt(_,h)}this.petalMesh.instanceColor&&(this.petalMesh.instanceColor.needsUpdate=!0),this.petalMesh.instanceMatrix.needsUpdate=!0;const m=Math.min(this.leafBudget.budget(),this.leafItems.length),p=Math.max(0,Math.min(m,Math.round(m*n)));this.leafMesh.count=p,this.leafMesh.visible=p>0;const y=Lt.autumn.leafColors,x=this.leafItems.length/m;for(let _=0;_<p;_++){const b=Math.min(this.leafItems.length-1,Math.floor(_*x)),S=this.leafItems[b];a.setFromAxisAngle(u,S.yaw),r.copy(a).multiply(s),l.set(S.x,S.y,S.z),c.setScalar(S.scale*(.72+.28*n)),o.compose(l,r,c),this.leafMesh.setMatrixAt(_,o);const M=Math.abs(Math.floor(S.colorPick*9337+.2))%y.length;h.set(y[M]),this.leafMesh.setColorAt(_,h)}this.leafMesh.instanceColor&&(this.leafMesh.instanceColor.needsUpdate=!0),this.leafMesh.instanceMatrix.needsUpdate=!0}}function Hv(i){return .84+.3*(i*17.13%1)}class Ph{quality="high";highCount;lowCount;constructor(e,t){this.highCount=e,this.lowCount=t}setQuality(e){this.quality=e}budget(){return this.quality==="high"?this.highCount:this.lowCount}}const Vv=`
  uniform float uTime;
  uniform float uHeight;
  uniform float uPixel;
  uniform float uSize;
  uniform float uZoom;
  attribute float aSpeed;
  attribute float aPhase;
  varying float vFade;
  void main() {
    vec3 p = position;
    float fall = mod(p.y - uTime * aSpeed, uHeight);
    p.y = fall - 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixel * uZoom * (0.72 + 0.5 * aPhase);
    vFade = smoothstep(0.0, 0.8, fall) * (1.0 - smoothstep(uHeight - 1.5, uHeight, fall));
  }
`,Wv=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying float vFade;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * uOpacity * (0.45 + 0.55 * vFade);
    if (a < 0.005) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,Dh=`
  uniform float uTime;
  uniform float uHeight;
  uniform float uPixel;
  uniform float uSize;
  uniform float uZoom;
  attribute float aSpeed;
  attribute float aPhase;
  varying float vFade;
  void main() {
    vec3 p = position;
    float fall = mod(p.y - uTime * aSpeed, uHeight);
    p.y = fall - 0.25;
    p.x += sin(uTime * 0.55 + aPhase * 6.283) * 0.34 + sin(uTime * 0.21 + aPhase * 9.3) * 0.18;
    p.z += cos(uTime * 0.47 + aPhase * 4.7) * 0.24;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixel * uZoom * (0.7 + 0.65 * aPhase);
    vFade = smoothstep(0.0, 0.8, fall) * (1.0 - smoothstep(uHeight - 1.2, uHeight, fall));
  }
`,Lh=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying float vFade;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * uOpacity * (0.35 + 0.65 * vFade);
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;function Xv(i,e,t){return!(i>Xe.xMin-t&&i<Xe.xMax+t&&e>Xe.zMin-t&&e<Xe.zMax+t)}function co(i,e,t,n,s,a){const r=[],o=[],l=[];let c=0;for(;r.length/3<e&&c<e*40;){c++;const u=B(i,be.minX-.35,be.maxX+.35),d=B(i,be.minZ-.35,be.maxZ+.35);Xv(u,d,n)&&ds(u,d,.08)&&(r.push(u,i()*t,d),o.push(B(i,s,a)),l.push(i()))}const h=new It;return h.setAttribute("position",new yn(new Float32Array(r),3)),h.setAttribute("aSpeed",new yn(new Float32Array(o),1)),h.setAttribute("aPhase",new yn(new Float32Array(l),1)),h.boundingSphere=null,h}class Yv{group=new Ve;mats;rng=Et(66002);weatherTime=0;rainPoints;snowNear;snowFar;rainMat;snowNearMat;snowFarMat;rainHeight=11.2;snowHeight=10.8;ripples=[];puddles=[];fireflies=[];petals;leaves;petalPool=[];leafPool=[];petalEmitAcc=0;leafEmitAcc=0;tmpM=new je;tmpQ=new Gt;tmpS=new A;tmpColor=new Ue;constructor(e){this.mats=e,this.group.name="weather",this.buildPoints(),this.buildRipples(),this.buildPuddles(),this.buildFireflies();const t=new Pt(1,1);this.petals=new Qt(t,e.groundPetalMat,dt.petals.high),this.petals.name="falling-petals",this.petals.frustumCulled=!1,this.petals.castShadow=!1,this.petals.receiveShadow=!1,this.petals.instanceMatrix.setUsage(35048),this.petals.renderOrder=5,this.petals.visible=!1,this.group.add(this.petals);const n=new Pt(1,1);this.leaves=new Qt(n,e.groundLeafMat,dt.leaves.high),this.leaves.name="falling-leaves",this.leaves.frustumCulled=!1,this.leaves.castShadow=!1,this.leaves.receiveShadow=!1,this.leaves.instanceMatrix.setUsage(35048),this.leaves.renderOrder=5,this.leaves.visible=!1,this.group.add(this.leaves);for(let s=0;s<dt.petals.high;s++)this.petalPool.push(this.newAirParticle()),this.petals.setMatrixAt(s,this.tmpM.makeScale(0,0,0)),this.petals.setColorAt(s,this.tmpColor.set("#f6c7d5"));for(let s=0;s<dt.leaves.high;s++)this.leafPool.push(this.newAirParticle()),this.leaves.setMatrixAt(s,this.tmpM.makeScale(0,0,0)),this.leaves.setColorAt(s,this.tmpColor.set("#c84b22"));this.petals.instanceMatrix.needsUpdate=!0,this.leaves.instanceMatrix.needsUpdate=!0,this.petals.instanceColor&&(this.petals.instanceColor.needsUpdate=!0),this.leaves.instanceColor&&(this.leaves.instanceColor.needsUpdate=!0)}newAirParticle(){return{active:!1,pos:new A,vel:new A,rot:new Sn,spin:new A,age:0,life:0,scale:1,phase:0,color:new Ue}}buildPoints(){const e=co(this.rng,dt.rain.high,this.rainHeight,.32,9,14);this.rainMat=new Fn({uniforms:{uTime:{value:0},uHeight:{value:this.rainHeight},uPixel:{value:1},uZoom:{value:1},uSize:{value:32},uOpacity:{value:0},uColor:{value:new Ue("#c6dbf7")},uMap:{value:this.mats.textures.rain}},vertexShader:Vv,fragmentShader:Wv,transparent:!0,depthWrite:!1,depthTest:!0,blending:gi}),this.rainPoints=new Zr(e,this.rainMat),this.rainPoints.name="rain-points",this.rainPoints.frustumCulled=!1,this.rainPoints.renderOrder=8,this.rainPoints.visible=!1,this.group.add(this.rainPoints);const t=co(this.rng,dt.snowNear.high,this.snowHeight,.95,.62,1.05);this.snowNearMat=new Fn({uniforms:{uTime:{value:0},uHeight:{value:this.snowHeight},uPixel:{value:1},uZoom:{value:1},uSize:{value:11},uOpacity:{value:0},uColor:{value:new Ue("#ffffff")},uMap:{value:this.mats.textures.snowflake}},vertexShader:Dh,fragmentShader:Lh,transparent:!0,depthWrite:!1,blending:gi}),this.snowNear=new Zr(t,this.snowNearMat),this.snowNear.name="snow-near",this.snowNear.frustumCulled=!1,this.snowNear.renderOrder=8,this.snowNear.visible=!1,this.group.add(this.snowNear);const n=co(this.rng,dt.snowFar.high,this.snowHeight,.6,.42,.78);this.snowFarMat=new Fn({uniforms:{uTime:{value:0},uHeight:{value:this.snowHeight},uPixel:{value:1},uZoom:{value:1},uSize:{value:5.2},uOpacity:{value:0},uColor:{value:new Ue("#e8f0ff")},uMap:{value:this.mats.textures.snowflake}},vertexShader:Dh,fragmentShader:Lh,transparent:!0,depthWrite:!1,blending:gi}),this.snowFar=new Zr(n,this.snowFarMat),this.snowFar.name="snow-far",this.snowFar.frustumCulled=!1,this.snowFar.renderOrder=7,this.snowFar.visible=!1,this.group.add(this.snowFar)}buildRipples(){const e=new El(.78,1,28),n=[[-.8,4.62,.34],[.45,4.55,.26],[1.8,4.86,.22],[-2.35,4.8,.28],[3,4.7,.2],[-4,4.55,.24],[-1.3,4.15,.18],[4.25,3.2,.3],[4.45,1.2,.24],[4.1,-.8,.28],[4.5,-2.2,.22],[-1.9,5.48,.34],[.8,5.45,.3],[2.8,5.58,.32],[-3.9,5.56,.28],[3.35,5.52,.2],[-2.9,5.68,.2],[4.78,3.85,.2],[-4,4.9,.22],[0,5.9,.22]].filter(([s,a,r])=>ds(s,a,r*1.06+.14));for(let s=0;s<dt.ripples.high;s++){const[a,r,o]=n[s%n.length],l=new sa({color:14674687,transparent:!0,opacity:0,depthWrite:!1,side:Ht,toneMapped:!1}),c=new ie(e,l);c.rotation.x=-Math.PI/2,c.position.set(a,tr(a,r)+.026,r);const h=o;c.scale.setScalar(h),c.visible=!1,c.renderOrder=6,this.group.add(c),this.ripples.push({mesh:c,material:l,age:this.rng()*1.4,rate:.45/h})}}buildPuddles(){const t=[[-1.35,4.88,.8,.3],[.35,4.48,.62,.26],[1.85,4.95,.5,.22],[-3.2,4.68,.62,.25],[-1.8,5.58,.95,.28],[.9,5.62,.85,.25],[3.1,5.55,.75,.22],[4.3,2.6,.5,.65],[4.4,-.7,.46,.7],[4.28,-2.5,.42,.55],[-4.08,2.8,.26,.6],[-4.9,4.15,.28,.45],[0,5.78,.5,.2],[-2,5.62,.6,.22],[2.2,5.64,.5,.2]].filter(([n,s,a,r])=>ds(n,s,Math.max(a,r)+.08));for(const[n,s,a,r]of t){const o=new ve({color:1845302,roughness:.05,metalness:.35,transparent:!0,opacity:0,depthWrite:!1,envMapIntensity:1.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),l=new ie(new xl(1,28),o);l.rotation.x=-Math.PI/2,l.rotation.z=this.rng()*Math.PI,l.scale.set(a,r,1),l.position.set(n,tr(n,s)+.024,s),l.visible=!1,l.renderOrder=3,l.receiveShadow=!1,this.group.add(l),this.puddles.push({mesh:l,material:o})}}buildFireflies(){const e=[[4.42,1.25,3.25],[4.62,1.5,1.85],[4.38,1.05,.45],[4.56,1.6,-1.05],[4.42,1.15,-2.55],[4.7,1.45,-3.55],[-4.15,1.35,4.45],[-3.65,1.05,4.95],[-4.72,1.6,.8],[-4.45,1.25,-.9],[-3.86,1.5,-2],[-2.45,1.45,4.85],[.95,1.2,5.02],[2.7,1.4,4.95]];for(let t=0;t<dt.fireflies.high;t++){const[n,s,a]=e[t%e.length],r=new Ml({map:this.mats.textures.glow,color:15269784,transparent:!0,opacity:0,depthWrite:!1,blending:fs,toneMapped:!1}),o=new ou(r);o.position.set(n,s,a),o.scale.setScalar(.26),o.visible=!1,o.renderOrder=9,this.group.add(o),this.fireflies.push({sprite:o,material:r,base:new A(n,s,a),phase:this.rng()*Math.PI*2,speed:B(this.rng,.35,.75)})}}setQuality(e){this.rainPoints.geometry.setDrawRange(0,dt.rain[e]),this.snowNear.geometry.setDrawRange(0,dt.snowNear[e]),this.snowFar.geometry.setDrawRange(0,dt.snowFar[e]);const t=dt.petals[e],n=dt.leaves[e];for(let s=t;s<this.petalPool.length;s++)this.killParticle(this.petalPool[s],this.petals,s);for(let s=n;s<this.leafPool.length;s++)this.killParticle(this.leafPool[s],this.leaves,s);for(let s=dt.ripples[e];s<this.ripples.length;s++)this.ripples[s].mesh.visible=!1;for(let s=dt.fireflies[e];s<this.fireflies.length;s++)this.fireflies[s].sprite.visible=!1}killParticle(e,t,n){e.active=!1,t.setMatrixAt(n,this.tmpM.makeScale(0,0,0)),t.instanceMatrix.needsUpdate=!0}advance(e){this.weatherTime+=e}get time(){return this.weatherTime}getShowerEnvelope(){const e=en(this.weatherTime,Us.showerCycleSeconds),t=Us.showerWetSeconds,n=Us.rainFadeSeconds;return e<t-n?1:e<t?1-Xn(0,1,(e-(t-n))/n):e<Us.showerCycleSeconds-n?0:Xn(0,1,(e-(Us.showerCycleSeconds-n))/n)}update(e,t){const n=t.weights[1],s=t.weights[3],a=t.weights[0],r=t.weights[2],o=t.nightFactor,l=t.quality,c=this.getShowerEnvelope(),h=n*o,u=h*c,d=s*(.42+.58*o),g=h*(c+(1-c)*.24),v=h*Xn(.22,.9,1-c),m=this.weatherTime,p=t.pixelRatio,y=t.zoom;this.rainMat.uniforms.uTime.value=m,this.rainMat.uniforms.uPixel.value=p,this.rainMat.uniforms.uZoom.value=y,this.rainMat.uniforms.uOpacity.value=.5*u,this.snowNearMat.uniforms.uTime.value=m,this.snowNearMat.uniforms.uPixel.value=p,this.snowNearMat.uniforms.uZoom.value=y,this.snowNearMat.uniforms.uOpacity.value=.62*d,this.snowFarMat.uniforms.uTime.value=m,this.snowFarMat.uniforms.uPixel.value=p,this.snowFarMat.uniforms.uZoom.value=y,this.snowFarMat.uniforms.uOpacity.value=.46*d,this.rainPoints.visible=t.ambientEnabled&&u>.012,this.snowNear.visible=t.ambientEnabled&&d>.012,this.snowFar.visible=t.ambientEnabled&&d>.012;const x=dt.ripples[l];for(let T=0;T<x;T++){const C=this.ripples[T],L=t.ambientEnabled&&u>.03;if(C.mesh.visible=L,!L)continue;C.age+=e*(.8+.5*(T%3)/2);const P=1.35;C.age>P&&(C.age-=P);const U=C.age/P,z=.14+.3*(T*7%5)/4;C.mesh.scale.setScalar(z*(.25+.75*U)),C.material.opacity=Math.sin(Math.PI*Math.min(1,U*1.05))*.5*u}for(const T of this.puddles)T.material.opacity=.6*g,T.mesh.visible=g>.015;const _=dt.fireflies[l];for(let T=0;T<_;T++){const C=this.fireflies[T],L=t.ambientEnabled&&v>.02;if(C.sprite.visible=L,!L)continue;const P=m*C.speed+C.phase;C.sprite.position.set(C.base.x+Math.sin(P)*.42+Math.sin(P*2.3)*.12,C.base.y+Math.sin(P*1.4+1.2)*.22,C.base.z+Math.cos(P*.8)*.36);const U=.5+.5*Math.sin(P*2.6+C.phase);C.material.opacity=Math.min(1,v*1.35)*(.36+.64*U),C.sprite.scale.setScalar(.21+.08*U)}const b=dt.petals[l],S=dt.leaves[l],M=l==="high"?1:.5;if(t.ambientEnabled&&e>0?(this.petalEmitAcc+=e*M*5.2*a,this.leafEmitAcc+=e*M*4*r):t.ambientEnabled||(this.petalEmitAcc=0,this.leafEmitAcc=0),e>0&&t.ambientEnabled){for(;this.petalEmitAcc>=1;)this.petalEmitAcc-=1,this.emitAirParticle(this.petalPool,b,this.petals,"petal");for(;this.leafEmitAcc>=1;)this.leafEmitAcc-=1,this.emitAirParticle(this.leafPool,S,this.leaves,"leaf");this.simulateAirPool(this.petalPool,b,this.petals,e,"petal"),this.simulateAirPool(this.leafPool,S,this.leaves,e,"leaf")}let w=!1;for(let T=0;T<b;T++)this.petalPool[T].active&&(w=!0);let D=!1;for(let T=0;T<S;T++)this.leafPool[T].active&&(D=!0);return this.petals.visible=t.ambientEnabled&&w,this.leaves.visible=t.ambientEnabled&&D,{rainAmount:u,snowAmount:d,wetness:g,fireflies:v,showerEnvelope:c}}emitAirParticle(e,t,n,s){let a=-1;for(let l=0;l<t;l++)if(!e[l].active){a=l;break}if(a<0)return;const r=e[a];r.active=!0,r.age=0,r.life=s==="petal"?B(this.rng,8,12):B(this.rng,7.5,11),r.pos.set(B(this.rng,-5.65,-3.8),B(this.rng,4.7,6.3),B(this.rng,-.2,2.6)),r.vel.set(B(this.rng,.14,.38),B(this.rng,-.58,-.38),B(this.rng,.05,.3)),r.rot.set(this.rng()*6.28,this.rng()*6.28,this.rng()*6.28),r.spin.set(B(this.rng,-2.2,2.2),B(this.rng,-2.6,2.6),B(this.rng,-2,2)),r.scale=s==="petal"?B(this.rng,.08,.12):B(this.rng,.1,.17),r.phase=this.rng()*6.28;const o=s==="petal"?Lt.spring.blossomColors:Lt.autumn.leafColors;r.color.set(o[Math.floor(this.rng()*o.length)%o.length]),n.setColorAt(a,this.tmpColor.copy(r.color)),n.instanceColor&&(n.instanceColor.needsUpdate=!0)}simulateAirPool(e,t,n,s,a){for(let r=0;r<t;r++){const o=e[r];if(!o.active)continue;if(o.age+=s,o.age>=o.life){o.active=!1,n.setMatrixAt(r,this.tmpM.makeScale(0,0,0));continue}const l=Math.sin(o.age*(a==="petal"?2.1:1.6)+o.phase);o.pos.x+=(o.vel.x+l*.28)*s,o.pos.z+=(o.vel.z+Math.cos(o.age*1.4+o.phase)*.14)*s,o.pos.x>-4.12&&o.pos.x<5.6&&o.pos.z>-4.72&&o.pos.z<4.82&&(o.pos.x=-4.12,o.vel.x=-Math.abs(o.vel.x)*.18,o.vel.z*=.55);const c=tr(o.pos.x,o.pos.z)+.02;if(o.pos.y<=c+.12&&!ds(o.pos.x,o.pos.z,.1)){o.age=Math.max(o.age,o.life-.1),this.tmpS.setScalar(0),n.setMatrixAt(r,this.tmpM.makeScale(0,0,0));continue}const h=o.pos.y>c;o.pos.y+=o.vel.y*s+(a==="petal"?Math.sin(o.age*3.2+o.phase)*.12*s:0),o.pos.y<c&&(o.pos.y=c),!h&&o.age<o.life-.6&&(o.age=o.life-.6),o.rot.x+=o.spin.x*s*(h?1:.1),o.rot.y+=o.spin.y*s*(h?1:.1),o.rot.z+=o.spin.z*s*(h?1:.1),this.tmpQ.setFromEuler(o.rot),this.tmpS.setScalar(o.scale*Math.min(1,(o.life-o.age)/.7)),this.tmpM.compose(o.pos,this.tmpQ,this.tmpS),n.setMatrixAt(r,this.tmpM)}n.instanceMatrix.needsUpdate=!0}setVisible(e){this.group.visible=e}clearAirParticles(){for(let e=0;e<this.petalPool.length;e++)this.killParticle(this.petalPool[e],this.petals,e);for(let e=0;e<this.leafPool.length;e++)this.killParticle(this.leafPool[e],this.leaves,e);this.petalEmitAcc=0,this.leafEmitAcc=0}setWeatherTime(e){this.weatherTime=e}dispose(){this.group.traverse(e=>{const t=e;t.geometry&&t.geometry.dispose();const n=t.material;n&&n.dispose()});for(const e of this.puddles)e.material.dispose();for(const e of this.ripples)e.material.dispose();for(const e of this.fireflies)e.material.dispose()}}function zi(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");if(!s)throw new Error("无法创建 CanvasTexture 绘制上下文");return t(s,i,e),n}function xr(i,e,t,n,s=1){const a=Et(n);for(let o=0;o<36;o++){const l=a()*e,c=a()*t,h=B(a,e*.03,e*.16),u=i.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,a()>.35?`rgba(86,60,26,${.1*s})`:`rgba(255,244,206,${.12*s})`),u.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=u,i.fillRect(l-h,c-h,h*2,h*2)}for(let o=0;o<16;o++){const l=a()*e,c=a()>.5?0:t,h=B(a,t*.1,t*.42),u=c===0?1:-1,d=i.createLinearGradient(0,c,0,c+u*h);d.addColorStop(0,`rgba(70,48,20,${.2*s})`),d.addColorStop(1,"rgba(70,48,20,0)"),i.fillStyle=d,i.fillRect(l,Math.min(c,c+u*h),B(a,2,10),h)}i.save();for(let o=0;o<e*t*.006;o++){const l=B(a,.02,.1)*s;i.fillStyle=a()>.5?`rgba(48,34,16,${l})`:`rgba(255,246,220,${l})`;const c=B(a,1,3);i.fillRect(a()*e,a()*t,c,c)}i.restore();const r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,`rgba(55,35,12,${.16*s})`),r.addColorStop(.12,"rgba(55,35,12,0)"),r.addColorStop(.87,"rgba(55,35,12,0)"),r.addColorStop(1,`rgba(55,35,12,${.2*s})`),i.fillStyle=r,i.fillRect(0,0,e,t)}function qv(){const i=zi(2048,720,(e,t,n)=>{const s=e.createLinearGradient(0,0,0,n);s.addColorStop(0,"#dcab32"),s.addColorStop(.45,"#e3b43a"),s.addColorStop(1,"#c89625"),e.fillStyle=s,e.fillRect(0,0,t,n);const a=Et(5512);for(let f=0;f<30;f++){e.fillStyle=a()>.5?"rgba(255,226,130,0.035)":"rgba(105,70,20,0.035)";const g=a()*n;e.fillRect(0,g,t,B(a,8,38))}e.strokeStyle="#2d4839",e.lineWidth=22,e.strokeRect(18,18,t-36,n-36),e.strokeStyle="#ead27a",e.lineWidth=7,e.strokeRect(44,44,t-88,n-88),e.strokeStyle="rgba(45,72,57,0.75)",e.lineWidth=3,e.strokeRect(60,60,t-120,n-120);const r=t/2,o=146;e.fillStyle="rgba(243,222,164,0.72)",e.beginPath(),e.arc(r,o,82,0,Math.PI*2),e.fill(),e.strokeStyle="#b23520",e.lineWidth=15,e.beginPath(),e.arc(r,o,82,0,Math.PI*2),e.stroke(),e.fillStyle="#ae2d1c",e.textAlign="center",e.textBaseline="middle",e.font=At(900,122),e.fillText("浪",r,o+7),e.fillStyle="#261f15",e.font=At(900,72),e.textBaseline="middle";const l=[{text:"日用品",x:288},{text:"贈答品",x:620},{text:"文房具",x:1428},{text:"荒物",x:1720}];for(const f of l){const g=Array.from(f.text),v=74,m=f.x-(g.length-1)*v/2;g.forEach((p,y)=>e.fillText(p,m+y*v,152))}e.strokeStyle="rgba(45,72,57,0.65)",e.lineWidth=4,e.beginPath(),e.moveTo(140,202),e.lineTo(r-118,202),e.moveTo(r+118,202),e.lineTo(t-140,202),e.stroke();const c=["ナ","ミ","ヤ","雑","貨","店"],h=284,u=r-(c.length-1)*h/2;e.font=At(900,268),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.strokeStyle="rgba(65,42,12,0.42)",e.lineWidth=7,c.forEach((f,g)=>e.strokeText(f,u+g*h,492)),e.fillStyle="#211a12",c.forEach((f,g)=>e.fillText(f,u+g*h,492)),e.globalCompositeOperation="destination-out";for(let f=0;f<38;f++){const g=a()*t,v=a()*n,m=B(a,2,10),p=e.createRadialGradient(g,v,0,g,v,m);p.addColorStop(0,`rgba(0,0,0,${B(a,.12,.4)})`),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.fillRect(g-m,v-m,m*2,m*2)}e.globalCompositeOperation="source-over",xr(e,t,n,8123,.9);const d=e.createLinearGradient(0,0,0,110);d.addColorStop(0,"rgba(255,235,160,0.22)"),d.addColorStop(1,"rgba(255,235,160,0)"),e.fillStyle=d,e.fillRect(0,0,t,110)});return St(i,{clamp:!0,name:"sign-namiya"})}function Zv(){const i=zi(1024,768,(e,t,n)=>{const s=Et(4402);e.fillStyle="#b78d5b",e.fillRect(0,0,t,n);for(let h=0;h<5e3;h++){e.fillStyle=s()>.5?`rgba(80,52,26,${B(s,.05,.22)})`:`rgba(240,208,158,${B(s,.05,.2)})`;const u=B(s,1,4);e.fillRect(s()*t,s()*n,u,u)}const a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,"rgba(70,42,18,0.2)"),a.addColorStop(.2,"rgba(70,42,18,0)"),a.addColorStop(.8,"rgba(70,42,18,0)"),a.addColorStop(1,"rgba(70,42,18,0.26)"),e.fillStyle=a,e.fillRect(0,0,t,n);const r=(h,u,d="#b23a2d")=>{e.fillStyle="rgba(0,0,0,0.25)",e.beginPath(),e.arc(h+3,u+5,10,0,Math.PI*2),e.fill(),e.fillStyle=d,e.beginPath(),e.arc(h,u,9,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.45)",e.beginPath(),e.arc(h-3,u-3,3,0,Math.PI*2),e.fill()},o=(h,u,d,f,g,v,m=!0)=>{e.save(),e.translate(h,u),e.rotate(g),m&&(e.fillStyle="rgba(40,24,8,0.28)",e.fillRect(-d/2+5,-f/2+7,d,f)),e.fillStyle=v,e.fillRect(-d/2,-f/2,d,f);const p=e.createLinearGradient(0,-f/2,0,f/2);p.addColorStop(0,"rgba(120,90,40,0.08)"),p.addColorStop(.5,"rgba(120,90,40,0)"),p.addColorStop(1,"rgba(95,64,24,0.18)"),e.fillStyle=p,e.fillRect(-d/2,-f/2,d,f),e.restore()};o(340,358,420,510,-.032,"#f4ecd9"),e.save(),e.translate(340,358),e.rotate(-.032),e.fillStyle="#382a1b",e.textAlign="center",e.font=At(900,66),e.fillText("お知らせ",0,-158),e.fillStyle="#a23422",e.fillRect(-168,-122,336,7),e.fillStyle="#4a3a28",e.textAlign="left",e.font=At(700,28),["いつも浪矢雑貨店を","ご利用いただき、","ありがとうございます。","","夜の相談は","ポストの投函口へ。","朝までに必ずお返事を。"].forEach((h,u)=>e.fillText(h,-166,-70+u*48)),e.fillStyle="#b23520",e.beginPath(),e.arc(120,168,44,0,Math.PI*2),e.fill(),e.fillStyle="#f7ead0",e.textAlign="center",e.font=At(900,58),e.fillText("浪",120,190),e.restore(),r(338,116,"#a93527"),o(760,150,260,170,.045,"#e9e2c7"),e.save(),e.translate(760,150),e.rotate(.045),e.fillStyle="#3a2b1c",e.textAlign="center",e.font=At(900,46),e.fillText("夏祭り",0,-20),e.font=At(700,24),e.fillText("八月・神社境内",0,28),e.font=At(700,22),e.fillText("提灯と金魚すくい",0,60),e.restore(),r(760,82,"#2f5a79"),o(752,530,258,220,-.06,"#efe4c9"),e.save(),e.translate(752,530),e.rotate(-.06),e.fillStyle="#382a1b",e.textAlign="center",e.font=At(900,40),e.fillText("特売のお知らせ",0,-66),e.font=At(700,24),e.fillText("石鹸　みそ　砂糖",0,-14),e.fillText("荒物・文房具",0,24),e.fillText("各種取り揃えております",0,62),e.restore(),r(752,432,"#b1892a"),o(110,640,160,120,.07,"#e8d7ad"),e.save(),e.translate(110,640),e.rotate(.07),e.fillStyle="#3c2d1e",e.textAlign="center",e.font=At(700,22),e.fillText("本日",0,-20),e.font=At(900,34),e.fillText("営業中",0,18),e.restore(),r(110,592,"#3a7a4a"),o(868,700,180,100,.02,"#f3efe1"),e.save(),e.translate(868,700),e.rotate(.02),e.fillStyle="#3d2e1f",e.textAlign="center",e.font=At(700,22),e.fillText("牛乳 あります",0,4),e.font=At(700,18),e.fillText("配達も承ります",0,32),e.restore(),r(868,660,"#2f5a79"),o(98,118,150,128,-.05,"#efd9a5"),e.save(),e.translate(98,118),e.rotate(-.05),e.fillStyle="#7d2a1e",e.textAlign="center",e.font=At(900,42),e.fillText("求人",0,-4),e.fillStyle="#3e2d1c",e.font=At(700,20),e.fillText("店番できます方",0,34),e.restore(),r(98,68,"#b1892a");const c=e.createRadialGradient(t/2,n/2,t*.2,t/2,n/2,t*.75);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(35,20,6,0.28)"),e.fillStyle=c,e.fillRect(0,0,t,n)});return St(i,{clamp:!0,name:"bulletin-board"})}function $v(){const i=zi(512,384,(e,t,n)=>{const s=Et(621);e.fillStyle="#e9dcc0",e.fillRect(0,0,t,n);const a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,"#efe4cb"),a.addColorStop(1,"#dfcfae"),e.fillStyle=a,e.fillRect(0,0,t,n),e.strokeStyle="#7b5d3a",e.lineWidth=10,e.strokeRect(22,22,t-44,n-44),e.fillStyle="#a7b6aa",e.beginPath(),e.moveTo(40,230),e.quadraticCurveTo(120,130,200,210),e.quadraticCurveTo(270,150,350,200),e.quadraticCurveTo(420,160,472,220),e.lineTo(472,300),e.lineTo(40,300),e.closePath(),e.fill(),e.fillStyle="#7e9484",e.beginPath(),e.moveTo(40,260),e.quadraticCurveTo(110,205,190,250),e.quadraticCurveTo(280,220,360,252),e.quadraticCurveTo(420,230,472,258),e.lineTo(472,316),e.lineTo(40,316),e.closePath(),e.fill(),e.fillStyle="#c64a30",e.beginPath(),e.arc(360,112,42,0,Math.PI*2),e.fill(),e.fillStyle="#493a2b",e.fillRect(152,244,132,66),e.beginPath(),e.moveTo(138,246),e.lineTo(218,202),e.lineTo(298,246),e.closePath(),e.fill(),e.fillStyle="#e7b83e",e.fillRect(176,264,84,26),e.fillStyle="#382a1b",e.textAlign="left",e.font=At(900,42),e.fillText("思い出の",44,96),e.fillText("雑貨店",44,144),e.fillStyle="#b13322",e.beginPath(),e.arc(430,322,26,0,Math.PI*2),e.fill(),e.fillStyle="#f7ead0",e.textAlign="center",e.font=At(900,34),e.fillText("浪",430,335);for(let r=0;r<800;r++)e.fillStyle=s()>.5?`rgba(90,60,25,${B(s,.02,.08)})`:`rgba(255,246,222,${B(s,.03,.1)})`,e.fillRect(s()*t,s()*n,B(s,1,3),B(s,1,3));xr(e,t,n,1204,.6)});return St(i,{clamp:!0,name:"window-poster"})}function Kv(){const i=zi(160,420,(e,t,n)=>{e.fillStyle="#f0eadb",e.fillRect(0,0,t,n),e.strokeStyle="#b23120",e.lineWidth=8,e.strokeRect(9,9,t-18,n-18),e.fillStyle="#a92d1c",e.textAlign="center",e.textBaseline="middle",e.font=At(900,80),["郵","便","切","手"].forEach((a,r)=>e.fillText(a,t/2,62+r*82)),e.fillStyle="#3d2a1c",e.font=At(700,24),e.fillText("はがき",t/2,384)});return St(i,{clamp:!0,name:"mailbox-plate"})}function Ih(i="front"){const[e,t]=i==="front"?[768,512]:[768,448],n=zi(e,t,s=>{const a=Et(7811);s.fillStyle="#eeece4",s.fillRect(0,0,e,t);for(let r=0;r<22;r++){const o=a()*e,l=a()*t,c=B(a,30,120),h=s.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,a()>.5?"rgba(168,170,165,0.15)":"rgba(255,255,255,0.2)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=h,s.fillRect(o-c,l-c,c*2,c*2)}if(i==="front"){s.fillStyle="#2b5da8",s.fillRect(0,t*.56,e,t*.075),s.fillStyle="#5683c2",s.fillRect(0,t*.645,e,t*.025),s.fillStyle="#c73b2c",s.beginPath(),s.moveTo(e*.5,t*.72),s.lineTo(e*.5+120,t*.9),s.lineTo(e*.5-120,t*.9),s.closePath(),s.fill(),s.fillStyle="#1e355f",s.textAlign="center",s.textBaseline="middle",s.font=At(900,86),s.fillText("アイスクリーム",e/2,t*.34),s.font=At(700,34),s.fillStyle="#7e2b21",s.fillText("浪矢雑貨店",e/2,t*.45),s.strokeStyle="#2b5da8",s.lineWidth=6,s.strokeRect(e-182,36,142,84),s.fillStyle="#2b5da8",s.font=At(700,34),s.fillText("氷",e-111,80);for(let r=0;r<9;r++){const o=a()*e,l=t-B(a,2,28),c=B(a,6,26),h=s.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"rgba(110,70,35,0.28)"),h.addColorStop(1,"rgba(110,70,35,0)"),s.fillStyle=h,s.fillRect(o-c,l-c,c*2,c*2)}}else{s.fillStyle="#d6d9d4",s.fillRect(26,28,e-52,t-56);for(let r=0;r<2;r++){const o=52+r*(e-104)/2,l=(e-104)/2-10,c=s.createLinearGradient(o,54,o+l,54+(t-110));c.addColorStop(0,"rgba(185,202,205,0.92)"),c.addColorStop(.45,"rgba(224,232,231,0.92)"),c.addColorStop(1,"rgba(156,178,186,0.92)"),s.fillStyle=c,s.fillRect(o,54,l,t-140),s.strokeStyle="#8e9898",s.lineWidth=6,s.strokeRect(o,54,l,t-140),s.fillStyle="#5f696d",s.fillRect(o+l*.5-42,64,84,14)}s.fillStyle="#2b5da8",s.fillRect(0,t-58,e,10),s.fillStyle="#1e355f",s.textAlign="center",s.textBaseline="middle",s.font=At(900,30),s.fillText("アイスクリーム　アイスキャンデー",e/2,t-25)}xr(s,e,t,3301,.65)});return St(n,{clamp:!0,name:`freezer-${i}`})}function Jv(){const i=zi(256,512,(e,t,n)=>{e.fillStyle="#e7d8b8",e.fillRect(0,0,t,n),e.strokeStyle="#5a3e25",e.lineWidth=10,e.strokeRect(12,12,t-24,n-24),e.fillStyle="#3a2817",e.textAlign="center",e.font=At(900,46),e.fillText("営業案内",t/2,90),e.font=At(700,32),["朝九時より","夕六時まで","水曜定休","","浪矢雑貨店"].forEach((a,r)=>e.fillText(a,t/2,170+r*50)),xr(e,t,n,1490,.75)});return St(i,{clamp:!0,name:"door-plaque"})}function Qv(){const i=zi(256,256,(e,t,n)=>{e.fillStyle="#8e9491",e.fillRect(0,0,t,n),e.fillStyle="#d6d8cf",e.fillRect(24,30,t-48,100),e.fillStyle="#313639",e.font="700 28px monospace",e.textAlign="center",e.fillText("kWh",t/2,70),e.fillStyle="#e7e2cf",e.fillRect(42,88,t-84,28),e.fillStyle="#3a2a1b";for(let s=0;s<5;s++)e.fillRect(54+s*32,90,22,24);e.strokeStyle="#5d6360",e.lineWidth=8,e.strokeRect(18,18,t-36,n-36),e.fillStyle="#b23a2b",e.beginPath(),e.arc(64,190,15,0,Math.PI*2),e.fill(),e.fillStyle="#d6d8cf",e.font="700 20px sans-serif",e.fillText("昭和電機",t/2+20,198)});return St(i,{clamp:!0,name:"meter-face"})}function Mn(i,e,t){return F_(i,e,t)}class jv{maxAnisotropy;snowMaterials=[];tileCache=new Map;concreteCache=new Map;textures={siding:iv(),pavers:nv(),groundAO:sv(),wood:O_(),plaster:z_(),tile:B_(),roof:k_(),asphalt:G_(),concrete:H_(),soil:V_(),bamboo:W_(),curtain:X_(),frosted:Y_(),leaf:q_(),blossom:Z_(),petal:$_(),maple:K_(),rain:J_(),snowflake:Q_(),glow:j_(),wetReflection:ev(),contactShadow:tv(),sign:qv(),bulletin:Zv(),windowPoster:$v(),mailboxPlate:Kv(),freezerFront:Ih("front"),freezerTop:Ih("top"),doorPlaque:Jv(),meter:Qv()};woodBoardMat;fenceWoodMat;woodTrimMat;woodDarkMat;woodLightMat;plasterGroundMat;plasterGableMat;plasterInteriorMat;plasterBackingMat;roofMetalMat;roofEdgeMat;roofCapMat;gutterMat;mintMetalMat;mintTrimMat;darkMetalMat;galvanizedMat;rustMetalMat;concreteBaseMat;asphaltMat;soilMat;curbMat;stoneStepMat;roadLineMat;drainMat;barkMat;windowFrameMat;shojiMat;frostedMat;clearGlassMat;jarGlassMat;bottleGlassMat;milkBottleMat;signMat;bambooMat;awningMat;bulletinMat;windowPosterMat;mailboxMat;mailboxPlateMat;freezerBodyMat;freezerFrontMat;freezerTopMat;blueMetalMat;redPlasticMat;warmWhiteMat;toyRedMat;toyBlueMat;goldMat;ironMat;wireMat;lampMetalMat;lampGlassMat;meterMat;doorPlaqueMat;cabinetMat;leafMat;blossomMat;groundPetalMat;groundLeafMat;bushMat;hydrangeaMat;goodsBoxMat;goodsCanMat;goodsJarMat;bottleMat;candyMat;snowPlainMat;contactShadowMat;constructor(e=8){this.maxAnisotropy=e;for(const t of Object.values(this.textures))t.anisotropy=e;this.woodBoardMat=new ve({map:this.textures.siding,color:16777215,roughness:.86,metalness:0,bumpMap:this.textures.siding,bumpScale:.003}),this.woodBoardMat.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        #ifdef USE_INSTANCING
          vMapUv.x = uv.x * length(instanceMatrix[0].xyz) / 3.8 + fract(float(gl_InstanceID) * 0.618034);
          vBumpMapUv = vMapUv;
        #endif
      `)},this.fenceWoodMat=new ve({map:this.textures.wood,color:16777215,roughness:.9,metalness:0,bumpMap:this.textures.wood,bumpScale:.008}),this.woodTrimMat=new ve({map:this.textures.wood,color:6965812,roughness:.82,metalness:0}),this.woodDarkMat=new ve({map:this.textures.wood,color:2825493,roughness:.85,metalness:0}),this.woodLightMat=new ve({map:this.textures.wood,color:11567693,roughness:.8,metalness:0}),this.plasterGroundMat=new ve({map:Mn(this.textures.plaster,2,1.2),color:14860444,roughness:.95,metalness:0,bumpMap:Mn(this.textures.plaster,2,1.2),bumpScale:.012}),this.plasterGableMat=new ve({map:Mn(this.textures.plaster,1.6,1.2),color:15325111,roughness:.96,metalness:0,bumpMap:this.textures.plaster,bumpScale:.01}),this.plasterInteriorMat=new ve({map:Mn(this.textures.plaster,2,1.6),color:15191461,roughness:.94,metalness:0}),this.plasterBackingMat=new ve({color:2760987,roughness:.95}),this.roofMetalMat=new ve({map:this.textures.roof,color:16777215,roughness:.4,metalness:.58,bumpMap:this.textures.roof,bumpScale:.003,envMapIntensity:1.05}),this.roofEdgeMat=new ve({color:5265255,roughness:.48,metalness:.62,envMapIntensity:1}),this.roofCapMat=new ve({map:this.textures.roof,color:12568276,roughness:.43,metalness:.55}),this.gutterMat=new ve({color:3818064,roughness:.5,metalness:.58}),this.mintMetalMat=new ve({color:9286563,roughness:.44,metalness:.42}),this.mintTrimMat=new ve({color:8300696,roughness:.4,metalness:.48}),this.darkMetalMat=new ve({color:2829618,roughness:.55,metalness:.5}),this.galvanizedMat=new ve({color:9410204,roughness:.45,metalness:.65}),this.rustMetalMat=new ve({color:7162422,roughness:.8,metalness:.25}),this.concreteBaseMat=new ve({map:Mn(this.textures.concrete,2.2,2.4),color:10328722,roughness:.88,metalness:0,bumpMap:Mn(this.textures.concrete,2.2,2.4),bumpScale:.01}),this.asphaltMat=new ve({map:Mn(this.textures.asphalt,5.5,.5),color:16777215,roughness:.86,metalness:.02,bumpMap:Mn(this.textures.asphalt,5.5,.5),bumpScale:.045}),this.soilMat=new ve({map:Mn(this.textures.soil,1.2,6),color:16777215,roughness:.94,metalness:0,bumpMap:this.textures.soil,bumpScale:.02}),this.curbMat=new ve({map:Mn(this.textures.concrete,3.2,.12),color:12039080,roughness:.85}),this.stoneStepMat=new ve({map:Mn(this.textures.concrete,.5,.5),color:9342600,roughness:.8,metalness:0}),this.roadLineMat=new ve({color:14210248,roughness:.78,metalness:0}),this.drainMat=new ve({color:3290682,roughness:.65,metalness:.45}),this.barkMat=new ve({map:Mn(this.textures.soil,.5,1.4),color:9270106,roughness:.95,bumpMap:this.textures.soil,bumpScale:.1}),this.windowFrameMat=new ve({map:this.textures.wood,color:5913899,roughness:.82}),this.shojiMat=new ve({map:this.textures.curtain,emissiveMap:this.textures.curtain,color:16777215,emissive:16761725,emissiveIntensity:.04,roughness:.82,metalness:0}),this.frostedMat=new ve({map:this.textures.frosted,emissiveMap:this.textures.frosted,color:16777215,emissive:16764822,emissiveIntensity:.03,roughness:.58,metalness:0}),this.clearGlassMat=new ve({color:13624287,transparent:!0,opacity:.17,roughness:.06,metalness:.12,depthWrite:!1,envMapIntensity:1.4}),this.jarGlassMat=new ve({color:14216159,transparent:!0,opacity:.32,roughness:.08,metalness:.06,depthWrite:!1,envMapIntensity:1.2}),this.bottleGlassMat=new ve({color:8824204,transparent:!0,opacity:.62,roughness:.12,metalness:.06,envMapIntensity:1.1}),this.milkBottleMat=new ve({color:15855330,roughness:.38,metalness:0}),this.signMat=new ve({map:this.textures.sign,emissiveMap:this.textures.sign,emissive:16777215,emissiveIntensity:.04,color:16777215,roughness:.8,metalness:0}),this.bambooMat=new ve({map:this.textures.bamboo,bumpMap:this.textures.bamboo,bumpScale:.003,color:16777215,roughness:.86,side:Ht}),this.awningMat=new ve({color:16777215,roughness:.88,metalness:0,side:Ht,vertexColors:!0}),this.bulletinMat=new ve({map:this.textures.bulletin,color:16777215,roughness:.9}),this.windowPosterMat=new ve({map:this.textures.windowPoster,emissiveMap:this.textures.windowPoster,emissive:16763274,emissiveIntensity:.02,roughness:.88,color:16777215}),this.mailboxMat=new ve({color:11545631,roughness:.42,metalness:.2}),this.mailboxPlateMat=new ve({map:this.textures.mailboxPlate,roughness:.65}),this.freezerBodyMat=new ve({color:15460833,roughness:.4,metalness:.12}),this.freezerFrontMat=new ve({map:this.textures.freezerFront,roughness:.45,metalness:.08}),this.freezerTopMat=new ve({map:this.textures.freezerTop,roughness:.3,metalness:.25}),this.blueMetalMat=new ve({color:2842024,roughness:.42,metalness:.3}),this.redPlasticMat=new ve({color:12991276,roughness:.45,metalness:.1}),this.warmWhiteMat=new ve({color:15656658,roughness:.45}),this.toyRedMat=new ve({color:13121834,roughness:.35,metalness:.2}),this.toyBlueMat=new ve({color:3633070,roughness:.38,metalness:.2}),this.goldMat=new ve({color:13804347,roughness:.32,metalness:.75}),this.ironMat=new ve({color:2763309,roughness:.6,metalness:.55}),this.wireMat=new ve({color:1513756,roughness:.58,metalness:.35}),this.lampMetalMat=new ve({color:3029558,roughness:.5,metalness:.5}),this.lampGlassMat=new ve({color:14210246,emissive:16757850,emissiveIntensity:0,roughness:.28,metalness:.08}),this.meterMat=new ve({map:this.textures.meter,color:16777215,roughness:.62,metalness:.35}),this.doorPlaqueMat=new ve({map:this.textures.doorPlaque,roughness:.8}),this.cabinetMat=new ve({color:9145740,roughness:.55,metalness:.45}),this.leafMat=new ve({map:this.textures.leaf,alphaTest:.42,side:Ht,roughness:.8,metalness:0,color:16777215}),this.blossomMat=new ve({map:this.textures.blossom,alphaTest:.3,side:Ht,roughness:.78,metalness:0,color:16777215}),this.groundPetalMat=new ve({map:this.textures.petal,alphaTest:.35,side:Ht,roughness:.82,color:16777215,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.groundLeafMat=new ve({map:this.textures.maple,alphaTest:.35,side:Ht,roughness:.88,color:16777215,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.bushMat=new ve({map:this.textures.leaf,alphaTest:.42,side:Ht,roughness:.82,color:16777215}),this.hydrangeaMat=new ve({color:16777215,roughness:.78,metalness:0}),this.goodsBoxMat=new ve({color:16777215,roughness:.72,metalness:.02}),this.goodsCanMat=new ve({color:16777215,roughness:.4,metalness:.35}),this.goodsJarMat=new ve({color:16777215,transparent:!0,opacity:.45,roughness:.1,metalness:.05,depthWrite:!1}),this.bottleMat=new ve({color:16777215,roughness:.12,metalness:.05,transparent:!0,opacity:.72}),this.candyMat=new ve({color:16777215,roughness:.55,metalness:0}),this.snowPlainMat=new ve({color:14411508,roughness:.94,metalness:0,transparent:!0,opacity:0,depthWrite:!0}),this.snowMaterials.push(this.snowPlainMat),this.contactShadowMat=new sa({map:this.textures.contactShadow,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1})}tileMaterial(e,t){const n=`${e.toFixed(2)}x${t.toFixed(2)}`,s=this.tileCache.get(n);if(s)return s;const a=Math.max(.25,e/.8),r=Math.max(.25,t/.8),o=Mn(this.textures.tile,a,r),l=new ve({map:o,color:16777215,roughness:.36,metalness:.03,envMapIntensity:.9});return this.tileCache.set(n,l),l}concreteMaterial(e,t,n=16777215){const s=`${e.toFixed(2)}x${t.toFixed(2)}:${n.toString(16)}`,a=this.concreteCache.get(s);if(a)return a;const r=this.textures.pavers,o=new ve({map:r,color:n,roughness:.86,metalness:0,bumpMap:r,bumpScale:.008});return this.concreteCache.set(s,o),o}floorMaterial(e,t){const n=this.textures.wood.clone();return n.center.set(.5,.5),n.rotation=Math.PI/2,n.repeat.set(t/1.7,e/.46),n.anisotropy=this.maxAnisotropy,n.needsUpdate=!0,new ve({map:n,color:11106636,roughness:.74,metalness:0})}registerSnowMaterial(e,t=0){e.transparent=!0,e.opacity=t,e.depthWrite=!0,this.snowMaterials.push(e)}setSnow(e){const t=Math.max(0,Math.min(1,e));for(const n of this.snowMaterials)n.opacity=t,n.visible=t>.005}dispose(){for(const t of Object.values(this.textures))t.dispose();const e=new Set([this.woodBoardMat,this.fenceWoodMat,this.woodTrimMat,this.woodDarkMat,this.woodLightMat,this.plasterGroundMat,this.plasterGableMat,this.plasterInteriorMat,this.plasterBackingMat,this.roofMetalMat,this.roofEdgeMat,this.roofCapMat,this.gutterMat,this.mintMetalMat,this.mintTrimMat,this.darkMetalMat,this.galvanizedMat,this.rustMetalMat,this.concreteBaseMat,this.asphaltMat,this.soilMat,this.curbMat,this.stoneStepMat,this.roadLineMat,this.drainMat,this.barkMat,this.windowFrameMat,this.shojiMat,this.frostedMat,this.clearGlassMat,this.jarGlassMat,this.bottleGlassMat,this.milkBottleMat,this.signMat,this.bambooMat,this.awningMat,this.bulletinMat,this.windowPosterMat,this.mailboxMat,this.mailboxPlateMat,this.freezerBodyMat,this.freezerFrontMat,this.freezerTopMat,this.blueMetalMat,this.redPlasticMat,this.warmWhiteMat,this.toyRedMat,this.toyBlueMat,this.goldMat,this.ironMat,this.wireMat,this.lampMetalMat,this.lampGlassMat,this.meterMat,this.doorPlaqueMat,this.cabinetMat,this.leafMat,this.blossomMat,this.groundPetalMat,this.groundLeafMat,this.bushMat,this.hydrangeaMat,this.goodsBoxMat,this.goodsCanMat,this.goodsJarMat,this.bottleMat,this.candyMat,this.snowPlainMat,...this.snowMaterials,...this.tileCache.values(),...this.concreteCache.values()]);for(const t of e){const n=t.map;n&&!Object.values(this.textures).includes(n)&&n.dispose(),t.dispose()}this.contactShadowMat.dispose()}}function ex(i){const{roots:e,target:t,worldRoot:n,skipMaterials:s}=i;t.updateWorldMatrix(!0,!0);for(const f of e)f.updateWorldMatrix(!0,!0);const a=new je().copy(t.matrixWorld).invert(),r=new Map;let o=0;n.traverse(f=>{const g=f;g.isMesh&&o++,g.isMesh&&g.geometry&&r.set(g.geometry,(r.get(g.geometry)??0)+1)});const l=new Map;for(const f of e)f.traverse(g=>{const v=g,m=v;if(!v.isMesh||m.isInstancedMesh||m.isSkinnedMesh||v.children.length>0||v.userData.noBatch===!0||Array.isArray(v.material))return;const p=v.material;if(!p||p.transparent||p.visible===!1||s.has(p)||p.vertexColors||v.renderOrder!==0)return;const y=(p.name||"").toLowerCase();if(y.includes("snow")||y.includes("glass")||v.name.toLowerCase().includes("snow")||!p.isMeshStandardMaterial||!v.geometry||!v.geometry.attributes.position)return;const x=`${p.uuid}|${v.castShadow?1:0}|${v.receiveShadow?1:0}`,_=l.get(x);_?_.push({mesh:v,parent:v.parent??f,material:p,key:x}):l.set(x,[{mesh:v,parent:v.parent??f,material:p,key:x}])});let c=0,h=0;const u=new Set;for(const f of l.values()){if(f.length<2)continue;const g=[],v=new je;for(const x of f){const _=x.mesh.geometry;let b;if(_.index){const S=_.toNonIndexed();b=new It,b.setAttribute("position",S.getAttribute("position").clone()),S.getAttribute("normal")&&b.setAttribute("normal",S.getAttribute("normal").clone()),S.getAttribute("uv")&&b.setAttribute("uv",S.getAttribute("uv").clone()),S.dispose()}else b=new It,b.setAttribute("position",_.getAttribute("position").clone()),_.getAttribute("normal")&&b.setAttribute("normal",_.getAttribute("normal").clone()),_.getAttribute("uv")&&b.setAttribute("uv",_.getAttribute("uv").clone());if(b.getAttribute("normal")||b.computeVertexNormals(),!b.getAttribute("uv")){const S=b.getAttribute("position").count;b.setAttribute("uv",new nt(new Float32Array(S*2),2))}v.multiplyMatrices(a,x.mesh.matrixWorld),b.applyMatrix4(v),g.push(b)}const m=Ou(g,!1);for(const x of g)x.dispose();if(!m)continue;m.computeBoundingSphere(),m.computeBoundingBox();const p=f[0],y=new ie(m,p.material);y.name=`static-batch-${c}-${p.material.name||"mat"}`,y.castShadow=p.mesh.castShadow,y.receiveShadow=p.mesh.receiveShadow,y.matrixAutoUpdate=!1,y.updateMatrix(),t.add(y),c++;for(const x of f){x.parent.remove(x.mesh),h++;const _=r.get(x.mesh.geometry)??0;r.set(x.mesh.geometry,Math.max(0,_-1)),_<=1&&x.mesh.geometry.dispose(),x.parent!==t&&x.parent.children.length===0&&u.add(x.parent)}}let d=0;return n.traverse(f=>{f.isMesh&&d++}),{beforeMeshes:o,afterMeshes:d,mergedGroups:c,removedDrawables:h}}class tx{group=new Ve;mats;base;roof;house;props;street;batchResult;tree;cat;birds=new Cv;springWeight=0;snowWeight=0;garden;groundCover;weather;rig;quality="high";debugActive=!1;debugHidden=new Map;constructor(e){this.group.name="namiya-world",this.mats=new jv(e),this.base=cv(this.mats),this.group.add(this.base.group),this.roof=vv(this.mats),this.group.add(this.roof.group),this.house=Mv(this.mats),this.group.add(this.house.group),this.props=_v(this.mats),Tv(this.props,this.mats),this.group.add(this.props),this.street=wv(this.mats),this.group.add(this.street.group);const t=new Set([this.mats.snowPlainMat,...this.mats.snowMaterials]);this.batchResult=ex({roots:[this.base.group,this.roof.group,this.house.group,this.props,this.street.group],target:this.group,worldRoot:this.group,skipMaterials:t}),this.cat=new Ev(this.mats),this.group.add(this.cat.group),this.group.add(this.birds.group),this.tree=new Nv(this.mats),this.group.add(this.tree.group),this.garden=new kv(this.mats),this.group.add(this.garden.group),this.groundCover=new Gv(this.mats),this.group.add(this.groundCover.group),this.rig=U_(this.mats,this.group),this.weather=new Yv(this.mats),this.group.add(this.weather.group)}applySeason(e){this.tree.applySeason(e),this.garden.applySeason(e),this.groundCover.applySeason(e);const t=e[3];this.snowWeight=t,this.springWeight=e[0],this.mats.setSnow(t);for(const n of this.base.snowOverlays)n.mesh.visible=t>.005}applyAmbient(e){this.cat.update(e,this.snowWeight),this.birds.update(e,this.springWeight),this.tree.updateSway(e),this.garden.updateSway(e);const t=.5-.5*Math.cos(e*3.55);this.house.interior.wavingArm.rotation.set(.04+1.05*t**1.5,0,.22);for(const n of this.house.blinds){const s=e*1.7-n.position.x*.75,a=.55+.45*Math.sin(e*.83);n.rotation.x=-.035-a*(.14+.105*Math.sin(s)+.03*Math.sin(s*2.4))}}applyWetness(e){const t=Math.max(0,Math.min(1,e));for(const n of this.base.wetMaterials)n.material.roughness=n.dryRoughness+(n.wetRoughness-n.dryRoughness)*t,n.material.envMapIntensity=.55+t*1.35;this.mats.curbMat.roughness=.85-.35*t,this.mats.stoneStepMat.roughness=.8-.4*t}setQuality(e){this.quality=e,this.tree.setQuality(e),this.garden.setQuality(e),this.groundCover.setQuality(e),this.weather.setQuality(e)}getQuality(){return this.quality}setDebugSimplified(e){if(e===this.debugActive)return;const t=n=>{this.debugHidden.has(n)||this.debugHidden.set(n,n.visible),n.visible=!1};if(e){this.debugActive=!0,this.debugHidden.clear(),t(this.cat.group),t(this.birds.group),t(this.weather.group),t(this.rig.decor),t(this.groundCover.group),t(this.garden.group);const n=this.group.getObjectByName("base-contact-shadow");n&&t(n);const s=new Set([this.mats.snowPlainMat,...this.mats.snowMaterials]);this.group.traverse(a=>{if(a===this.group)return;const r=a.name.toLowerCase();(r.startsWith("tree-canopy-")||r.includes("snow"))&&t(a);const o=a;if(o.isMesh){const l=o.material;(Array.isArray(l)?l:[l]).some(h=>s.has(h))&&t(a)}})}else{for(const[n,s]of this.debugHidden)n.visible=s;this.debugHidden.clear(),this.debugActive=!1,this.weather.setVisible(!0),this.rig.decor.visible=!0,this.groundCover.group.visible=!0,this.garden.group.visible=!0;for(const n of this.base.snowOverlays)n.mesh.visible=this.mats.snowMaterials.includes(n.material)?n.material.visible:!0}}dispose(){this.weather.dispose();const e=new Set,t=new Set;this.group.traverse(n=>{const s=n;if(s.geometry&&e.add(s.geometry),s.material)if(Array.isArray(s.material))for(const a of s.material)t.add(a);else t.add(s.material)});for(const n of e)n.dispose();for(const n of t)n.dispose();this.mats.dispose(),this.group.clear()}}const nx="1.0.0",Zt=new URLSearchParams(window.location.search);function Xa(i){if(i==null)return null;if(typeof i=="number")return Number.isFinite(i)?en(Math.round(i),4):null;const e=i.trim().toLowerCase(),t={spring:0,summer:1,autumn:2,winter:3,春:0,夏:1,秋:2,冬:3};if(e in t)return t[e];const n=Number(e);return Number.isFinite(n)?en(Math.round(n),4):null}function Ya(i){if(i==null)return null;if(typeof i=="number")return Number.isFinite(i)?en(i,1440):null;const e=i.trim();if(e.includes(":"))return w_(e);const t=Number(e);return Number.isFinite(t)?en(t,1440):null}function nl(i){const e=document.getElementById("loading"),t=document.getElementById("loading-sub"),n=e?.querySelector(".loading-title");e&&e.classList.add("is-error"),n&&(n.textContent="场景未能点亮"),t&&(t.textContent=i)}async function ix(){const i=document.getElementById("scene"),e=document.getElementById("ui-root"),t=document.getElementById("ui-restore"),n=document.getElementById("music-toggle"),s=document.getElementById("loading"),a=document.getElementById("loading-sub");if(!i||!e||!t||!n)throw new Error("页面缺少必要的 DOM 节点");const r=new Audio(new URL(""+new URL("bgm-bZ9r-ZD2.m4a",import.meta.url).href,import.meta.url).href);r.loop=!0;const o=new AbortController,l=document.querySelector("#music-controls"),c=document.querySelector("#music-volume"),h=document.querySelector("#music-level");try{c.value=localStorage.getItem("namiya.volume")??"72"}catch{}const u=()=>{r.volume=c.valueAsNumber/100,h.value=c.value+"%"};u(),c.addEventListener("input",()=>{u();try{localStorage.setItem("namiya.volume",c.value)}catch{}},{signal:o.signal});const d=n.querySelector(".music-label");n.addEventListener("click",()=>{r.paused?r.play().then(()=>{n.setAttribute("aria-pressed","true"),n.setAttribute("aria-label","暂停背景音乐"),d&&(d.textContent="暂停音乐")}).catch(O=>{console.warn("背景音乐无法播放",O),d&&(d.textContent="音乐不可用")}):(r.pause(),n.setAttribute("aria-pressed","false"),n.setAttribute("aria-label","播放背景音乐"),d&&(d.textContent="播放音乐"))},{signal:o.signal});let f;try{f=new i_({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch(O){throw console.error("WebGL 初始化失败",O),nl("当前浏览器或显卡环境不支持 WebGL2，请换用新版 Chrome / Edge 并开启硬件加速。"),O}f.outputColorSpace=pn,f.toneMapping=al,f.toneMappingExposure=1,f.shadowMap.enabled=!0,f.shadowMap.type=Vs,f.setClearColor(0,0);const g=await N_();!g.loaded&&a&&(a.textContent="日文字体加载失败，已回退到系统字体；请检查 /fonts 资源。");const v=Math.min(8,f.capabilities.getMaxAnisotropy()),m=new iu,p=new tx(v);m.add(p.group),p.weather.group.userData.noCameraFit=!0,p.rig.decor.userData.noCameraFit=!0;const y=p.group.getObjectByName("base-contact-shadow");y&&(y.userData.noCameraFit=!0);const x=new E_(i,p.group),_=new C_(f,m,p.rig,p.mats,p.house.interior),b=new P_,S=Zt.get("ui")==="0";b.collapsed=window.innerWidth<820,S&&b.setUiHidden(!0);const M=Zt.get("whitebox")==="1";let w=!1;const D=window.matchMedia?.("(pointer: coarse)").matches??!1,T=O=>O==="high"||O==="low"?O:window.innerWidth<760||D?"low":"high";let C=null,L=0,P=b.quality,U=!0,z=[-1,-1,-1,-1];const V=(O=!1)=>{const J=Math.max(1,window.innerWidth),ue=Math.max(1,window.innerHeight),N=b.quality,$=T(N);b.setResolvedQuality($);const re=$==="high"?2:1,me=Math.min(window.devicePixelRatio||1,re);(O||J!==x.width||ue!==x.height||me!==L||$!==C)&&(f.setPixelRatio(me),f.setSize(J,ue,!1),x.resize(J,ue),L=me,K(!0)),$!==C&&(C=$,_.setQuality($),p.setQuality($),U=!0)},H=new I_({root:e,restoreButton:t,controller:b,onResetView:()=>x.resetView(),onRotationChange:O=>x.setRotationSpeed(O),lockUiHidden:S}),K=(O=!1)=>{const J=window.innerHeight;if(l.hidden=S||b.uiHidden,b.uiHidden){x.setSafeBottom(0);return}const ue=H.element.getBoundingClientRect(),N=Math.min(J*.55,ue.height+26);x.setSafeBottom(N)},Y=new ResizeObserver(()=>{b.uiHidden||K(!0)});Y.observe(H.element),V(!0),K(!0);const Q=new ve({color:15196888,roughness:.93,metalness:0,side:2});let he=[];const ge=O=>{if(O!==w)if(w=O,O)_.setDecorVisible(!1),p.setDebugSimplified(!0),he=[],m.traverse(J=>{const ue=J;if(!ue.isMesh)return;const N=ue,$=!!N.isInstancedMesh;he.push({mesh:ue,material:ue.material,isInstanced:$,instanceColor:$?N.instanceColor:null}),ue.material=Q,$&&(N.instanceColor=null)});else{for(const J of he)if(J.mesh.material=J.material,J.isInstanced){const ue=J.mesh;ue.instanceColor=J.instanceColor,ue.instanceColor&&(ue.instanceColor.needsUpdate=!0)}he=[],_.setDecorVisible(!0),p.setDebugSimplified(!1)}},Fe=Xa(Zt.get("season")),W=Ya(Zt.get("time")),ae=Zt.get("view"),pe=Fe!==null||W!==null||M;M?b.snapScene(Fe??0,W??720):pe&&b.snapScene(Fe??b.seasonIndex,W??b.timeMinutes);const Te=Zt.get("mode");(Te==="day"||Te==="season"||Te==="both")&&(b.mode=Te);const fe=Number(Zt.get("speed"));[.5,1,2,4].includes(fe)&&(b.speed=fe);const Le=Number(Zt.get("dayDuration"));Number.isFinite(Le)&&Zt.get("dayDuration")&&b.setDayDuration(Le);const We=Number(Zt.get("seasonDuration"));Number.isFinite(We)&&Zt.get("seasonDuration")&&b.setSeasonDuration(We);const Me=Zt.get("quality");(Me==="auto"||Me==="high"||Me==="low")&&b.setQuality(Me),Zt.get("ambient")==="0"&&b.setAmbient(!1),Zt.get("playing")==="1"&&b.play(),(pe||Zt.get("mode")||Zt.get("speed")||Zt.get("quality")||Zt.get("dayDuration")||Zt.get("seasonDuration")||S)&&V(!0),M&&ge(!0),(ae==="front"||ae==="right"||ae==="default")&&x.setViewMode(ae,!1);let Ie=performance.now(),Be=0,ee=0,de=0,oe=0,Re=0,_e={rainAmount:0,snowAmount:0,wetness:0,fireflies:0,showerEnvelope:1},Ze={sceneChildren:0,worldChildren:0,objects:0,meshes:0,lights:0},ke=b.uiHidden,it=!1,at=0,pt;const k=new Promise(O=>{pt=O}),Ut=()=>{let O=0,J=0,ue=0;p.group.traverse(N=>{O++,N.isMesh&&J++,N.isLight&&ue++}),Ze={sceneChildren:m.children.length,worldChildren:p.group.children.length,objects:O,meshes:J,lights:ue}},ot=()=>{const O=b.getSnapshot(),J=x.getDebugState(),ue=H.element.getBoundingClientRect();return{...O,displayTime:Hs(O.timeMinutes),camera:J,weather:{time:p.weather.time,..._e},whitebox:w,fonts:g,ui:{moreOpen:H.moreOpen,barHeight:ue.height,restoreHidden:t.hidden},render:{frames:Be,fps:ee,drawCalls:f.info.render.calls,triangles:f.info.render.triangles}}},bt=()=>{Ut();let O="unknown",J="unknown";try{const N=f.getContext(),$=N.getExtension("WEBGL_debug_renderer_info");$?(O=String(N.getParameter($.UNMASKED_VENDOR_WEBGL)),J=String(N.getParameter($.UNMASKED_RENDERER_WEBGL))):(O=String(N.getParameter(N.VENDOR)),J=String(N.getParameter(N.RENDERER)))}catch{}const ue=navigator;return{fps:ee,frameCount:Be,averageFrameMs:Re,drawCalls:f.info.render.calls,triangles:f.info.render.triangles,points:f.info.render.points,lines:f.info.render.lines,geometries:f.info.memory.geometries,textures:f.info.memory.textures,programs:f.info.programs?.length??0,pixelRatio:f.getPixelRatio(),width:window.innerWidth,height:window.innerHeight,dpr:window.devicePixelRatio||1,quality:b.quality,resolvedQuality:b.resolvedQuality,webglVendor:O,webglRenderer:J,deviceMemory:ue.deviceMemory,hardwareConcurrency:navigator.hardwareConcurrency,sceneChildCount:Ze.sceneChildren,worldChildCount:Ze.worldChildren,objectCount:Ze.objects,meshCount:Ze.meshes,lightCount:Ze.lights,createdAt:performance.now()}},xe=O=>{const J=b.getSnapshot(),ue=so(J.timeMinutes);J.ambient&&O>0&&!w&&p.weather.advance(O);const N=p.weather.update(J.ambient?O:0,{weights:J.weights,nightFactor:ue.night,ambientEnabled:J.ambient&&!w,zoom:x.getRelativeZoom(),pixelRatio:f.getPixelRatio(),quality:J.resolvedQuality});_e={rainAmount:N.rainAmount,snowAmount:N.snowAmount,wetness:N.wetness,fireflies:N.fireflies,showerEnvelope:N.showerEnvelope};let $=U||J.resolvedQuality!==C;if(!$){for(let re=0;re<4;re++)if(Math.abs(z[re]-J.weights[re])>2e-4){$=!0;break}}if($&&(p.applySeason(J.weights),z=[J.weights[0],J.weights[1],J.weights[2],J.weights[3]],U=!1),p.applyAmbient(p.weather.time),p.applyWetness(N.wetness),_.apply(ue,J.weights,N.wetness),w){const re=document.documentElement.style;re.setProperty("--bg-top","#7488a1"),re.setProperty("--bg-mid","#9fb1c4"),re.setProperty("--bg-bottom","#73869f")}},Rt=f.extensions.has("EXT_color_buffer_float")?new l_:null,Ye=()=>{Rt&&b.resolvedQuality==="high"&&!w?Rt.render(f,m,x.camera):f.render(m,x.camera)},$e=O=>{x.update(O),xe(O),Ye()},I=O=>{if(X)return;if(requestAnimationFrame(I),document.hidden||it){Ie=O;return}const J=(O-Ie)/1e3;if(Ie=O,J>1.25)return;const ue=Math.max(0,J);if(Be++,de++,oe+=ue,oe>=.5){const $=de/oe;ee=ee===0?$:ee*.65+$*.35,Re=Re===0?oe/de*1e3:Re*.7+oe/de*1e3*.3,de=0,oe=0}b.update(ue),b.quality!==P&&(P=b.quality,V(!1));const N=b.getSnapshot();H.update(N),N.uiHidden!==ke&&(ke=N.uiHidden,K(!0)),$e(ue),at<2&&(at++,at===1&&(s?.classList.add("is-done"),pt()))},E=()=>{V(!1),K(!0)};window.addEventListener("resize",E,{passive:!0,signal:o.signal}),window.addEventListener("orientationchange",E,{passive:!0,signal:o.signal}),window.visualViewport?.addEventListener("resize",E,{passive:!0,signal:o.signal}),document.addEventListener("visibilitychange",()=>{Ie=performance.now()},{signal:o.signal}),document.addEventListener("freeze",()=>{it=!0,Ie=performance.now()},{signal:o.signal}),document.addEventListener("resume",()=>{it=!1,Ie=performance.now()},{signal:o.signal}),i.addEventListener("webglcontextlost",O=>{O.preventDefault(),nl("WebGL 上下文已丢失，请刷新页面重新点亮杂货铺。")},{signal:o.signal});let X=!1;const le=()=>{X||(X=!0,o.abort(),r.pause(),Y.disconnect(),H.dispose(),x.dispose(),_.dispose(),p.dispose(),Q.dispose(),Rt?.dispose(),f.dispose(),window.__NAMIYA_INTERNALS__=void 0)},se=(O,J=!1)=>{const ue=Xa(O);ue!==null&&b.setSeason(ue,{immediate:J})},ye={version:nx,isReady:!1,ready:k,debug:{getState:ot,getStats:bt,setSeason:(O,J=!1)=>se(O,J),setTime:O=>{const J=Ya(O);J!==null&&b.setTimeMinutes(J)},setMode:O=>b.setMode(O),setPlaying:O=>O?b.play():b.pause(),togglePlay:()=>b.togglePlay(),setSpeed:O=>{[.5,1,2,4].includes(O)&&b.setSpeed(O)},setDayDuration:O=>b.setDayDuration(O),setSeasonDuration:O=>b.setSeasonDuration(O),setQuality:O=>{b.setQuality(O),P=O,V(!1)},setAmbient:O=>b.setAmbient(O),setUiHidden:O=>b.setUiHidden(O),setCollapsed:O=>b.setCollapsed(O),resetCamera:()=>x.resetView(),setViewMode:(O,J=!1)=>x.setViewMode(O,J),setWhitebox:O=>ge(O),setScene:O=>{const J=O.season!==void 0?Xa(O.season):b.seasonIndex,ue=O.time!==void 0?Ya(O.time):b.timeMinutes;b.snapScene(J??b.seasonIndex,ue??b.timeMinutes),O.mode&&(b.mode=O.mode),O.playing===!0?b.play():O.playing===!1&&b.pause(),U=!0},snapScene:(O,J)=>{const ue=Xa(O),N=Ya(J);b.snapScene(ue??b.seasonIndex,N??b.timeMinutes),U=!0},simulate:O=>{Number.isFinite(O)&&O>0&&b.simulate(O),U=!0},setWeatherTime:O=>p.weather.setWeatherTime(O),clearAirParticles:()=>p.weather.clearAirParticles(),applyNow:()=>{K(!0),$e(0)},dispose:()=>le(),getCurveSamples:()=>Uu.map(O=>{const J=so(O.t);return{minutes:O.t,elevationDeg:Math.asin(Math.max(-1,Math.min(1,J.keyDir.y)))*180/Math.PI,keyIntensity:J.keyIntensity,night:J.night,interior:J.lights.interior,streetLamp:J.lights.streetLamp}}),sampleDay:O=>{const J=so(O);return{minutes:en(O,1440),keyIntensity:J.keyIntensity,keyElevationDeg:Math.asin(Math.max(-1,Math.min(1,J.keyDir.y)))*180/Math.PI,keyColor:`#${J.keyColor.getHexString()}`,night:J.night,hemiIntensity:J.hemiIntensity,exposure:J.exposure,lights:{...J.lights}}}}};window.__NAMIYA__=ye,window.__NAMIYA_INTERNALS__={scene:m,renderer:f,world:p,state:b,cameraRig:x,environment:_},xe(0),Ye(),Ut(),Object.defineProperty(ye,"isReady",{get:()=>at>=1,configurable:!0}),requestAnimationFrame(()=>{requestAnimationFrame(I)});let Se=0;const ne=window.setInterval(()=>{Se++,(Be>=1||Se>120)&&(window.clearInterval(ne),window.dispatchEvent(new CustomEvent("namiya-ready")))},16)}ix().catch(i=>{console.error("场景初始化失败",i),nl(i instanceof Error?i.message:"未知错误")});
