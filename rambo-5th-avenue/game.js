(()=>{var Ug=0,Vd=1,Og=2;var da=1,Fg=2,_o=3,ms=0,En=1,gn=2,Bn=0,So=1,xn=2,Gd=3,Wd=4,ru=5;var zi=100,Bg=101,zg=102,Hg=103,kg=104,pa=200,Vg=201,Gg=202,Wg=203,Xd=204,qd=205,kl=206,Xg=207,Vl=208,qg=209,Yg=210,jg=211,Kg=212,Zg=213,Jg=214,Nh=0,Uh=1,Oh=2,ao=3,Fh=4,Bh=5,zh=6,Hh=7,au=0,Qg=1,$g=2,gs=0,Gl=1,Wl=2,Xl=3,ma=4,ql=5,Yl=6,jl=7,Ld="attached",ex="detached",Yd=300,ga=301,To=302,bo=303,ou=304,Sn=1e3,ri=1001,oo=1002,At=1003,lu=1004;var xa=1005;var wt=1006,Eo=1007;var Ii=1008;var wn=1009,jd=1010,Kd=1011,wo=1012,cu=1013,Hi=1014,On=1015,Pt=1016,hu=1017,uu=1018,Js=1020,Zd=35902,Jd=35899,Qd=1021,$d=1022,Fn=1023,Hs=1026,ss=1027,fu=1028,Kl=1029,wr=1030,du=1031;var pu=1033,Zl=33776,Jl=33777,Ql=33778,$l=33779,mu=35840,gu=35841,xu=35842,vu=35843,yu=36196,Mu=37492,_u=37496,Su=37488,Tu=37489,ec=37490,bu=37491,Eu=37808,wu=37809,Au=37810,Ru=37811,Cu=37812,Pu=37813,Iu=37814,Lu=37815,Du=37816,Nu=37817,Uu=37818,Ou=37819,Fu=37820,Bu=37821,zu=36492,Hu=36494,ku=36495,Vu=36283,Gu=36284,tc=36285,Wu=36286,Ao=2200,tx=2201,nx=2202,na=2300,ia=2301,Lh=2302,Dd=2303,$r=2400,ea=2401,dl=2402,Xu=2500,ix=2501,ep=0,nc=1,Ro=2,sx=3200;var Co=0,rx=1,Qs="",Wt="srgb",Tn="srgb-linear",pl="linear",yt="srgb";var Dh=7680;var ax=519,ox=512,lx=513,cx=514,tp=515,hx=516,ux=517,np=518,ip=519,sp=35044;var rp="300 es",Bi=2e3,lo=2001;function Qy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $y(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fx(){let n=co("canvas");return n.style.display="block",n}var W0={},ho=null;function ml(...n){let e="THREE."+n.shift();ho?ho("log",e,...n):console.log(e,...n)}function dx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=dx(n);let e="THREE."+n.shift();if(ho)ho("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){n=dx(n);let e="THREE."+n.shift();if(ho)ho("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ta(...n){let e=n.join(" ");e in W0||(W0[e]=!0,Ue(...n))}function px(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var mx={[Nh]:Nh,[Oh]:zh,[Fh]:Fh,[ao]:Bh,[Uh]:Uh,[zh]:Oh,[Hh]:Hh,[Bh]:ao},Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],X0=1234567,ul=Math.PI/180,sa=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function ap(n,e){return(n%e+e)%e}function eM(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function tM(n,e,t){return n!==e?(t-n)/(e-n):0}function fl(n,e,t){return(1-t)*n+t*e}function nM(n,e,t,i){return fl(n,e,1-Math.exp(-t*i))}function iM(n,e=1){return e-Math.abs(ap(n,e*2)-e)}function sM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function aM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function oM(n,e){return n+Math.random()*(e-n)}function lM(n){return n*(.5-Math.random())}function cM(n){n!==void 0&&(X0=n);let e=X0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hM(n){return n*ul}function uM(n){return n*sa}function fM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function dM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function op(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pM(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*d,o*h,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lp(n,e){if(e.constructor===Float32Array)return n;let t=qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function cp(n,e){if(e.constructor===Float32Array)return n;let t=qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Yu={DEG2RAD:ul,RAD2DEG:sa,generateUUID:xs,clamp:ht,euclideanModulo:ap,mapLinear:eM,inverseLerp:tM,lerp:fl,damp:nM,pingpong:iM,smoothstep:sM,smootherstep:rM,randInt:aM,randFloat:oM,randFloatSpread:lM,seededRandom:cM,degToRad:hM,radToDeg:uM,isPowerOfTwo:fM,ceilPowerOfTwo:dM,floorPowerOfTwo:op,setQuaternionFromProperEuler:pM,normalize:cp,denormalize:lp},pp=class pp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pp.prototype.isVector2=!0;var he=pp,gt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mp=class mp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(q0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(q0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sd.copy(this).projectOnVector(e),this.sub(sd)}reflect(e){return this.sub(sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mp.prototype.isVector3=!0;var A=mp,sd=new A,q0=new gt,gp=class gp{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],v=s[0],m=s[3],g=s[6],M=s[1],b=s[4],_=s[7],R=s[2],E=s[5],y=s[8];return r[0]=a*v+o*M+l*R,r[3]=a*m+o*b+l*E,r[6]=a*g+o*_+l*y,r[1]=c*v+h*M+u*R,r[4]=c*m+h*b+u*E,r[7]=c*g+h*_+u*y,r[2]=f*v+d*M+p*R,r[5]=f*m+d*b+p*E,r[8]=f*g+d*_+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rd.makeScale(e,t)),this}rotate(e){return ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rd.makeRotation(-e)),this}translate(e,t){return ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gp.prototype.isMatrix3=!0;var Ke=gp,rd=new Ke,Y0=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),j0=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mM(){let n={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qs?pl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Tn]:{primaries:e,whitePoint:i,transfer:pl,toXYZ:Y0,fromXYZ:j0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Y0,fromXYZ:j0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}var $e=mM();function zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ka,kh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ka===void 0&&(ka=co("canvas")),ka.width=e.width,ka.height=e.height;let s=ka.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ka}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zs(t[i]/255)*255):t[i]=zs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gM=0,ra=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ad(s[a].image)):r.push(ad(s[a]))}else r=ad(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ad(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var xM=0,od=new A,en=class n extends Qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ri,s=ri,r=wt,a=Ii,o=Fn,l=wn,c=n.DEFAULT_ANISOTROPY,h=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=xs(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Yd;en.DEFAULT_ANISOTROPY=1;var xp=class xp{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,R=(g+1)/2,E=(h+f)/4,y=(u+v)/4,S=(p+m)/4;return b>_&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=y/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=y/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xp.prototype.isVector4=!0;var Et=xp,Vh=class extends Qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ra(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Vh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},gl=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gh=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var su=class su{constructor(e,t,i,s,r,a,o,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,d,p,v,m)}set(e,t,i,s,r,a,o,l,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new su().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Va.setFromMatrixColumn(e,0).length(),r=1/Va.setFromMatrixColumn(e,1).length(),a=1/Va.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vM,e,yM)}lookAt(e,t,i){let s=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),dr.crossVectors(i,Ri),dr.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),dr.crossVectors(i,Ri)),dr.normalize(),nh.crossVectors(Ri,dr),s[0]=dr.x,s[4]=nh.x,s[8]=Ri.x,s[1]=dr.y,s[5]=nh.y,s[9]=Ri.y,s[2]=dr.z,s[6]=nh.z,s[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],M=i[3],b=i[7],_=i[11],R=i[15],E=s[0],y=s[4],S=s[8],P=s[12],C=s[1],L=s[5],U=s[9],z=s[13],D=s[2],H=s[6],k=s[10],X=s[14],ne=s[3],q=s[7],Q=s[11],te=s[15];return r[0]=a*E+o*C+l*D+c*ne,r[4]=a*y+o*L+l*H+c*q,r[8]=a*S+o*U+l*k+c*Q,r[12]=a*P+o*z+l*X+c*te,r[1]=h*E+u*C+f*D+d*ne,r[5]=h*y+u*L+f*H+d*q,r[9]=h*S+u*U+f*k+d*Q,r[13]=h*P+u*z+f*X+d*te,r[2]=p*E+v*C+m*D+g*ne,r[6]=p*y+v*L+m*H+g*q,r[10]=p*S+v*U+m*k+g*Q,r[14]=p*P+v*z+m*X+g*te,r[3]=M*E+b*C+_*D+R*ne,r[7]=M*y+b*L+_*H+R*q,r[11]=M*S+b*U+_*k+R*Q,r[15]=M*P+b*z+_*X+R*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],M=l*d-c*f,b=o*d-c*u,_=o*f-l*u,R=a*d-c*h,E=a*f-l*h,y=a*u-o*h;return t*(v*M-m*b+g*_)-i*(p*M-m*R+g*E)+s*(p*b-v*R+g*y)-r*(p*_-v*E+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],M=t*o-i*a,b=t*l-s*a,_=t*c-r*a,R=i*l-s*o,E=i*c-r*o,y=s*c-r*l,S=h*v-u*p,P=h*m-f*p,C=h*g-d*p,L=u*m-f*v,U=u*g-d*v,z=f*g-d*m,D=M*z-b*U+_*L+R*C-E*P+y*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/D;return e[0]=(o*z-l*U+c*L)*H,e[1]=(s*U-i*z-r*L)*H,e[2]=(v*y-m*E+g*R)*H,e[3]=(f*E-u*y-d*R)*H,e[4]=(l*C-a*z-c*P)*H,e[5]=(t*z-s*C+r*P)*H,e[6]=(m*_-p*y-g*b)*H,e[7]=(h*y-f*_+d*b)*H,e[8]=(a*U-o*C+c*S)*H,e[9]=(i*C-t*U-r*S)*H,e[10]=(p*E-v*_+g*M)*H,e[11]=(u*_-h*E-d*M)*H,e[12]=(o*P-a*L-l*S)*H,e[13]=(t*L-i*P+s*S)*H,e[14]=(v*b-p*R-m*M)*H,e[15]=(h*R-u*b+f*M)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,v=a*h,m=a*u,g=o*u,M=l*c,b=l*h,_=l*u,R=i.x,E=i.y,y=i.z;return s[0]=(1-(v+g))*R,s[1]=(d+_)*R,s[2]=(p-b)*R,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+g))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(p+b)*y,s[9]=(m-M)*y,s[10]=(1-(f+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Va.set(s[0],s[1],s[2]).length(),o=Va.set(s[4],s[5],s[6]).length(),l=Va.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ji.copy(this);let c=1/a,h=1/o,u=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=u,ji.elements[9]*=u,ji.elements[10]*=u,t.setFromRotationMatrix(ji),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Bi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Bi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===lo)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Bi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Bi)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===lo)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};su.prototype.isMatrix4=!0;var Ae=su,Va=new A,ji=new Ae,vM=new A(0,0,0),yM=new A(1,1,1),dr=new A,nh=new A,Ri=new A,K0=new Ae,Z0=new gt,Pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return K0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(K0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Z0.setFromEuler(this),this.setFromQuaternion(Z0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var xl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},MM=0,J0=new A,Ga=new gt,Is=new Ae,ih=new A,$o=new A,_M=new A,SM=new gt,Q0=new A(1,0,0),$0=new A(0,1,0),eg=new A(0,0,1),tg={type:"added"},TM={type:"removed"},Wa={type:"childadded",child:null},ld={type:"childremoved",child:null},Rt=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new Pi,i=new gt,s=new A(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Ke}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.multiply(Ga),this}rotateOnWorldAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.premultiply(Ga),this}rotateX(e){return this.rotateOnAxis(Q0,e)}rotateY(e){return this.rotateOnAxis($0,e)}rotateZ(e){return this.rotateOnAxis(eg,e)}translateOnAxis(e,t){return J0.copy(e).applyQuaternion(this.quaternion),this.position.add(J0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Q0,e)}translateY(e){return this.translateOnAxis($0,e)}translateZ(e){return this.translateOnAxis(eg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ih.copy(e):ih.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt($o,ih,this.up):Is.lookAt(ih,$o,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),Ga.setFromRotationMatrix(Is),this.quaternion.premultiply(Ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tg),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(TM),ld.child=e,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Is.multiply(e.parent.matrixWorld)),e.applyMatrix4(Is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tg),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,_M),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,SM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new A(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bM={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},gx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},sh={h:0,s:0,l:0};function cd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=ap(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=cd(a,r,e+1/3),this.g=cd(a,r,e),this.b=cd(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=gx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return $e.workingToColorSpace(ii.copy(this),e),Math.round(ht(ii.r*255,0,255))*65536+Math.round(ht(ii.g*255,0,255))*256+Math.round(ht(ii.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(ii.copy(this),t);let i=ii.r,s=ii.g,r=ii.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=Wt){$e.workingToColorSpace(ii.copy(this),e);let t=ii.r,i=ii.g,s=ii.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(sh);let i=fl(pr.h,sh.h,t),s=fl(pr.s,sh.s,t),r=fl(pr.l,sh.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new oe;oe.NAMES=gx;var vl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ki=new A,Ls=new A,hd=new A,Ds=new A,Xa=new A,qa=new A,ng=new A,ud=new A,fd=new A,dd=new A,pd=new Et,md=new Et,gd=new Et,Fs=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ki.subVectors(e,t),s.cross(Ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ki.subVectors(s,t),Ls.subVectors(i,t),hd.subVectors(e,t);let a=Ki.dot(Ki),o=Ki.dot(Ls),l=Ki.dot(hd),c=Ls.dot(Ls),h=Ls.dot(hd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(a,Ds.y),l.addScaledVector(o,Ds.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return pd.setScalar(0),md.setScalar(0),gd.setScalar(0),pd.fromBufferAttribute(e,t),md.fromBufferAttribute(e,i),gd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pd,r.x),a.addScaledVector(md,r.y),a.addScaledVector(gd,r.z),a}static isFrontFacing(e,t,i,s){return Ki.subVectors(i,t),Ls.subVectors(e,t),Ki.cross(Ls).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),Ki.cross(Ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Xa.subVectors(s,i),qa.subVectors(r,i),ud.subVectors(e,i);let l=Xa.dot(ud),c=qa.dot(ud);if(l<=0&&c<=0)return t.copy(i);fd.subVectors(e,s);let h=Xa.dot(fd),u=qa.dot(fd);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Xa,a);dd.subVectors(e,r);let d=Xa.dot(dd),p=qa.dot(dd);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(qa,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return ng.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(ng,o);let g=1/(m+v+f);return a=v*g,o=f*g,t.copy(i).addScaledVector(Xa,a).addScaledVector(qa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_n=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rh.copy(i.boundingBox)),rh.applyMatrix4(e.matrixWorld),this.union(rh)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(el),ah.subVectors(this.max,el),Ya.subVectors(e.a,el),ja.subVectors(e.b,el),Ka.subVectors(e.c,el),mr.subVectors(ja,Ya),gr.subVectors(Ka,ja),jr.subVectors(Ya,Ka);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-jr.z,jr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,jr.z,0,-jr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-jr.y,jr.x,0];return!xd(t,Ya,ja,Ka,ah)||(t=[1,0,0,0,1,0,0,0,1],!xd(t,Ya,ja,Ka,ah))?!1:(oh.crossVectors(mr,gr),t=[oh.x,oh.y,oh.z],xd(t,Ya,ja,Ka,ah))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ns=[new A,new A,new A,new A,new A,new A,new A,new A],Zi=new A,rh=new _n,Ya=new A,ja=new A,Ka=new A,mr=new A,gr=new A,jr=new A,el=new A,ah=new A,oh=new A,Kr=new A;function xd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Kr.fromArray(n,r);let o=s.x*Math.abs(Kr.x)+s.y*Math.abs(Kr.y)+s.z*Math.abs(Kr.z),l=e.dot(Kr),c=t.dot(Kr),h=i.dot(Kr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bs=EM();function EM(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function wM(n){Math.abs(n)>65504&&Ue("DataUtils.toHalfFloat(): Value out of range."),n=ht(n,-65504,65504),Bs.floatView[0]=n;let e=Bs.uint32View[0],t=e>>23&511;return Bs.baseTable[t]+((e&8388607)>>Bs.shiftTable[t])}function AM(n){let e=n>>10;return Bs.uint32View[0]=Bs.mantissaTable[Bs.offsetTable[e]+(n&1023)]+Bs.exponentTable[e],Bs.floatView[0]}var yr=class{static toHalfFloat(e){return wM(e)}static fromHalfFloat(e){return AM(e)}},dn=new A,lh=new he,RM=0,Xt=class extends Qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:RM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sp,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?qu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lh.fromBufferAttribute(this,t),lh.applyMatrix3(e),this.setXY(t,lh.x,lh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cp(e,this.array)}};var yl=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ml=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},CM=new _n,tl=new A,vd=new A,mn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):CM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tl.subVectors(e,this.center);let t=tl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(tl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tl.copy(e.center).add(vd)),this.expandByPoint(tl.copy(e.center).sub(vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},PM=0,Fi=new Ae,yd=new Rt,Za=new A,Ci=new _n,nl=new _n,Un=new A,Mt=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PM++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qy(e)?Ml:yl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,i){return Fi.makeTranslation(e,t,i),this.applyMatrix4(Fi),this}scale(e,t,i){return Fi.makeScale(e,t,i),this.applyMatrix4(Fi),this}lookAt(e){return yd.lookAt(e),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Za).negate(),this.translate(Za.x,Za.y,Za.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];nl.setFromBufferAttribute(o),this.morphTargetsRelative?(Un.addVectors(Ci.min,nl.min),Ci.expandByPoint(Un),Un.addVectors(Ci.max,nl.max),Ci.expandByPoint(Un)):(Ci.expandByPoint(nl.min),Ci.expandByPoint(nl.max))}Ci.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Un.fromBufferAttribute(o,c),l&&(Za.fromBufferAttribute(e,c),Un.add(Za)),s=Math.max(s,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new A,l[P]=new A;let h=new A,u=new A,f=new A,d=new he,p=new he,v=new he,m=new A,g=new A;function M(P,C,L){c[P]=c[C]=c[L]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(U),o[P].add(m),o[C].add(m),o[L].add(m),l[P].add(g),l[C].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,C=b.length;P<C;++P){let L=b[P],U=L.start,z=L.count;for(let D=U,H=U+z;D<H;D+=3)M(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new A,R=new A,E=new A,y=new A;function S(P){E.fromBufferAttribute(s,P),y.copy(E);let C=o[P];_.copy(C),_.sub(E.multiplyScalar(E.dot(C))).normalize(),R.crossVectors(y,C);let U=R.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,U)}for(let P=0,C=i.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Xt(f,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sp,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ig(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ig(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ig(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=xs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var fi=new A,$i=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?qu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix4(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyNormalMatrix(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.transformDirection(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ml("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ml("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cp(e,this.data.array)}},Md=new A,IM=new A,LM=new Ke,Ji=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Md.subVectors(i,t).cross(IM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Md),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||LM.getNormalMatrix(e),s=this.coplanarPoint(Md).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},DM=0,Gn=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=So,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xd,this.blendDst=qd,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ax,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dh,this.stencilZFail=Dh,this.stencilZPass=Dh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ai=class extends Gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ja,il=new A,Qa=new A,$a=new A,eo=new he,sl=new he,xx=new Ae,ch=new A,rl=new A,hh=new A,sg=new he,_d=new he,rg=new he,di=class extends Rt{constructor(e=new ai){if(super(),this.isSprite=!0,this.type="Sprite",Ja===void 0){Ja=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vs(t,5);Ja.setIndex([0,1,2,0,2,3]),Ja.setAttribute("position",new $i(i,3,0,!1)),Ja.setAttribute("uv",new $i(i,2,3,!1))}this.geometry=Ja,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qa.setFromMatrixScale(this.matrixWorld),xx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$a.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qa.multiplyScalar(-$a.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;uh(ch.set(-.5,-.5,0),$a,a,Qa,s,r),uh(rl.set(.5,-.5,0),$a,a,Qa,s,r),uh(hh.set(.5,.5,0),$a,a,Qa,s,r),sg.set(0,0),_d.set(1,0),rg.set(1,1);let o=e.ray.intersectTriangle(ch,rl,hh,!1,il);if(o===null&&(uh(rl.set(-.5,.5,0),$a,a,Qa,s,r),_d.set(0,1),o=e.ray.intersectTriangle(ch,hh,rl,!1,il),o===null))return;let l=e.ray.origin.distanceTo(il);l<e.near||l>e.far||t.push({distance:l,point:il.clone(),uv:Fs.getInterpolation(il,ch,rl,hh,sg,_d,rg,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function uh(n,e,t,i,s,r){eo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(sl.x=r*eo.x-s*eo.y,sl.y=s*eo.x+r*eo.y):sl.copy(eo),n.copy(e),n.x+=sl.x,n.y+=sl.y,n.applyMatrix4(xx)}var Us=new A,Sd=new A,fh=new A,dh=new A,aa=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Us.copy(this.origin).addScaledVector(this.direction,t),Us.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sd.copy(e).add(t).multiplyScalar(.5),fh.copy(t).sub(e).normalize(),dh.copy(this.origin).sub(Sd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fh),o=dh.dot(this.direction),l=-dh.dot(fh),c=dh.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sd).addScaledVector(fh,f),d}intersectSphere(e,t){if(e.radius<0)return null;Us.subVectors(e.center,this.origin);let i=Us.dot(this.direction),s=Us.dot(Us)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Us)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,M=i.y-a.y,b=i.z-a.z,_=Math.abs(l),R=Math.abs(c),E=Math.abs(h),y,S,P,C,L,U,z,D,H,k,X,ne;if(_>=R&&_>=E?(P=l,U=u,H=p,ne=g,l>=0?(y=c,S=h,C=f,L=d,z=v,D=m,k=M,X=b):(y=h,S=c,C=d,L=f,z=m,D=v,k=b,X=M)):R>=E?(P=c,U=f,H=v,ne=M,c>=0?(y=h,S=l,C=d,L=u,z=m,D=p,k=b,X=g):(y=l,S=h,C=u,L=d,z=p,D=m,k=g,X=b)):(P=h,U=d,H=m,ne=b,h>=0?(y=l,S=c,C=u,L=f,z=p,D=v,k=g,X=M):(y=c,S=l,C=f,L=u,z=v,D=p,k=M,X=g)),P===0)return null;let q=y/P,Q=S/P,te=1/P,Me=C-q*U,Ne=L-Q*U,Z=z-q*H,ye=D-Q*H,we=k-q*ne,Le=X-Q*ne,ge=we*ye-Le*Z,He=Me*Le-Ne*we,It=Z*Ne-ye*Me;if(s){if(ge<0||He<0||It<0)return null}else if((ge<0||He<0||It<0)&&(ge>0||He>0||It>0))return null;let ke=ge+He+It;if(ke===0)return null;let xt=te*(ge*U+He*H+It*ne);return(ke>0?xt<0:xt>0)?null:this.at(xt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ag=new Ae,Zr=new aa,ph=new mn,og=new A,mh=new A,gh=new A,xh=new A,Td=new A,vh=new A,lg=new A,yh=new A,se=class extends Rt{constructor(e=new Mt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Td.fromBufferAttribute(u,e),a?vh.addScaledVector(Td,h):vh.addScaledVector(Td.sub(t),h))}t.add(vh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ph.copy(i.boundingSphere),ph.applyMatrix4(r),Zr.copy(e.ray).recast(e.near),!(ph.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(ph,og)===null||Zr.origin.distanceToSquared(og)>(e.far-e.near)**2))&&(ag.copy(r).invert(),Zr.copy(e.ray).applyMatrix4(ag),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,R=b;_<R;_+=3){let E=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);s=Mh(this,g,e,i,c,h,u,E,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let M=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=Mh(this,a,e,i,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,R=b;_<R;_+=3){let E=_,y=_+1,S=_+2;s=Mh(this,g,e,i,c,h,u,E,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let M=m,b=m+1,_=m+2;s=Mh(this,a,e,i,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function NM(n,e,t,i,s,r,a,o){let l;if(e.side===En?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;yh.copy(o),yh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yh);return c<t.near||c>t.far?null:{distance:c,point:yh.clone(),object:n}}function Mh(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,mh),n.getVertexPosition(l,gh),n.getVertexPosition(c,xh);let h=NM(n,e,t,i,mh,gh,xh,lg);if(h){let u=new A;Fs.getBarycoord(lg,mh,gh,xh,u),s&&(h.uv=Fs.getInterpolatedAttribute(s,o,l,c,u,new he)),r&&(h.uv1=Fs.getInterpolatedAttribute(r,o,l,c,u,new he)),a&&(h.normal=Fs.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new A,materialIndex:0};Fs.getNormal(mh,gh,xh,f.normal),h.face=f,h.barycoord=u}return h}var al=new Et,cg=new Et,hg=new Et,UM=new Et,ug=new Ae,_h=new A,bd=new mn,fg=new Ae,Ed=new aa,_l=class extends se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ld,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_h),this.boundingBox.expandByPoint(_h)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_h),this.boundingSphere.expandByPoint(_h)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bd.copy(this.boundingSphere),bd.applyMatrix4(s),e.ray.intersectsSphere(bd)!==!1&&(fg.copy(s).invert(),Ed.copy(e.ray).applyMatrix4(fg),!(this.boundingBox!==null&&Ed.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ed)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ld?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ex?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;cg.fromBufferAttribute(s.attributes.skinIndex,e),hg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(al.copy(t),t.set(0,0,0,0)):(al.set(t.x,t.y,t.z,1),t.set(0,0,0)),al.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=hg.getComponent(r);if(a!==0){let o=cg.getComponent(r);ug.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(UM.copy(al).applyMatrix4(ug),a)}}return t.isVector4&&(t.w=al.w),t.applyMatrix4(this.bindMatrixInverse)}},fo=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vn=class extends en{constructor(e=null,t=1,i=1,s,r,a,o,l,c=At,h=At,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dg=new Ae,OM=new Ae,Sl=class n{constructor(e=[],t=[]){this.uuid=xs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ae;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:OM;dg.multiplyMatrices(o,t[r]),dg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Vn(t,e,e,Fn,On);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ue("Skeleton: No bone found with UUID:",r),a=new fo),this.bones.push(a),this.boneInverses.push(new Ae().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Gs=class extends Xt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},to=new Ae,pg=new Ae,Sh=[],mg=new _n,FM=new Ae,ol=new se,ll=new mn,pi=class extends se{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,FM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,to),mg.copy(e.boundingBox).applyMatrix4(to),this.boundingBox.union(mg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,to),ll.copy(e.boundingSphere).applyMatrix4(to),this.boundingSphere.union(ll)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ol.geometry=this.geometry,ol.material=this.material,ol.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(i),e.ray.intersectsSphere(ll)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,to),pg.multiplyMatrices(i,to),ol.matrixWorld=pg,ol.raycast(e,Sh);for(let a=0,o=Sh.length;a<o;a++){let l=Sh[a];l.instanceId=r,l.object=this,t.push(l)}Sh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(s*this.count),s,this.count,fu,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jr=new mn,BM=new he(.5,.5),Th=new A,es=class{constructor(e=new Ji,t=new Ji,i=new Ji,s=new Ji,r=new Ji,a=new Ji){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],M=r[12],b=r[13],_=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,g-p,R-M).normalize(),s[1].setComponents(c+a,d+h,g+p,R+M).normalize(),s[2].setComponents(c+o,d+u,g+v,R+b).normalize(),s[3].setComponents(c-o,d-u,g-v,R-b).normalize(),i)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,g-m,R-_).normalize();else if(s[4].setComponents(c-l,d-f,g-m,R-_).normalize(),t===Bi)s[5].setComponents(c+l,d+f,g+m,R+_).normalize();else if(t===lo)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);let t=BM.distanceTo(e.center);return Jr.radius=.7071067811865476+t,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Th.x=s.normal.x>0?e.max.x:e.min.x,Th.y=s.normal.y>0?e.max.y:e.min.y,Th.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Th)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gg=new Ae,Tl=class n{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new es),i[s].setFromProjectionMatrix(gg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};function wd(n,e){return n-e}function zM(n,e){return n.z-e.z}function HM(n,e){return e.z-n.z}var Nd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}},Si=new Ae,kM=new oe(1,1,1),VM=new es,GM=new Tl,bh=new _n,Qr=new mn,Ad=new A,xg=new A,vg=new A,WM=new A,Rd=new Nd,si=new se,Eh=[];function XM(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let s=n.count;for(let r=0;r<s;r++)for(let a=0;a<i;a++)e.setComponent(r+t,a,n.getComponent(r,a))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function cs(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var bl=class extends se{constructor(e,t,i=t*2,s){super(new Mt,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Vn(t,e,e,Fn,On);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Vn(t,e,e,Kl,Hi);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Vn(t,e,e,Fn,On);i.colorSpace=$e.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(i*l),u=new Xt(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new Xt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,Si),this.getBoundingBoxAt(r,bh).applyMatrix4(Si),e.union(bh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,Si),this.getBoundingSphereAt(r,Qr).applyMatrix4(Si),e.union(Qr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(wd),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Si.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(kM.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?a.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(wd),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let u=t.getAttribute(h),f=i.getAttribute(h);XM(u,f,l);let d=u.itemSize;for(let p=u.count,v=c;p<v;p++){let m=l+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,s=i.map((a,o)=>o).sort((a,o)=>i[a].vertexStart-i[o].vertexStart),r=this.geometry;for(let a=0,o=i.length;a<o;a++){let l=s[a],c=i[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,v=e-u;for(let m=h;m<h+f;m++)p[m]=p[m]+v;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:v,itemSize:m}=p;v.copyWithin(e*m,h*m,(h+u)*m),p.addUpdateRange(e*m,u*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new _n,a=i.index,o=i.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Ad.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new mn;this.getBoundingBoxAt(e,bh),bh.getCenter(r.center);let a=i.index,o=i.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Ad.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Ad))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(wd);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);cs(this._multiDrawCounts,s),cs(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);cs(this._mergedDrawCounts,a),cs(this._mergedDrawStarts,o),cs(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._initIndirectTexture(),cs(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),cs(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),cs(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...i.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Mt,this._initializeGeometry(r));let a=this.geometry;r.index&&cs(r.index.array,a.index.array);for(let o in r.attributes)cs(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;si.material=this.material,si.geometry.index=a.index,si.geometry.attributes=a.attributes,si.geometry.boundingBox===null&&(si.geometry.boundingBox=new _n),si.geometry.boundingSphere===null&&(si.geometry.boundingSphere=new mn);for(let o=0,l=i.length;o<l;o++){if(!i[o].visible||!i[o].active)continue;let c=i[o].geometryIndex,h=s[c];si.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,si.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,si.geometry.boundingBox),this.getBoundingSphereAt(c,si.geometry.boundingSphere),si.raycast(e,Eh);for(let u=0,f=Eh.length;u<f;u++){let d=Eh[u];d.object=this,d.batchId=o,t.push(d)}Eh.length=0}si.material=null,si.geometry.index=null,si.geometry.attributes={},si.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,i,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=t.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,o=1;i.wireframe&&(o=2,a=t.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._mergedDrawStarts,f=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,p=this._geometryInfo,v=this.perObjectFrustumCulled,m=this._indirectTexture,g=m.image.data,M=e.isArrayCamera?GM:VM;v&&(e.isArrayCamera?M.setFromArrayCamera(e):(Si.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(Si,e.coordinateSystem,e.reversedDepth)));let b=0,_=0;if(this.sortObjects){Si.copy(this.matrixWorld).invert(),xg.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Si),vg.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Si);for(let y=0,S=l.length;y<S;y++)if(l[y].visible&&l[y].active){let P=l[y].geometryIndex;this.getMatrixAt(y,Si),this.getBoundingSphereAt(P,Qr).applyMatrix4(Si);let C=!1;if(v&&(C=!M.intersectsSphere(Qr)),!C){let L=p[P],U=WM.subVectors(Qr.center,xg).dot(vg);Rd.push(L.start,L.count,U,y)}}let R=Rd.list,E=this.customSort;E===null?R.sort(i.transparent?HM:zM):E.call(this,R,e);for(let y=0,S=R.length;y<S;y++){let P=R[y],C=P.start*a*o,L=P.count*o;s==="merged"?_>0&&u[_-1]===C&&f[_-1]===L?d[_-1]++:(u[_]=C,f[_]=L,d[_]=1,_++):(c[b]=C,h[b]=L),g[b]=P.index,b++}Rd.reset()}else for(let R=0,E=l.length;R<E;R++)if(l[R].visible&&l[R].active){let y=l[R].geometryIndex,S=!1;if(v&&(this.getMatrixAt(R,Si),this.getBoundingSphereAt(y,Qr).applyMatrix4(Si),S=!M.intersectsSphere(Qr)),!S){let P=p[y],C=P.start*a*o,L=P.count*o;s==="merged"?_>0&&u[_-1]===C&&f[_-1]===L?d[_-1]++:(u[_]=C,f[_]=L,d[_]=1,_++):(c[b]=C,h[b]=L),g[b]=R,b++}}m.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=_,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,i,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,s,r)}onBeforeShadow(e,t,i,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},po=class extends Gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wh=new A,Xh=new A,yg=new Ae,cl=new aa,wh=new mn,Cd=new A,Mg=new A,oa=class extends Rt{constructor(e=new Mt,t=new po){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Wh.fromBufferAttribute(t,s-1),Xh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Wh.distanceTo(Xh);e.setAttribute("lineDistance",new Qe(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wh.copy(i.boundingSphere),wh.applyMatrix4(s),wh.radius+=r,e.ray.intersectsSphere(wh)===!1)return;yg.copy(s).invert(),cl.copy(e.ray).applyMatrix4(yg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),M=h.getX(v+1),b=Ah(this,e,cl,l,g,M,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=Ah(this,e,cl,l,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=Ah(this,e,cl,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Ah(this,e,cl,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ah(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Wh.fromBufferAttribute(o,s),Xh.fromBufferAttribute(o,r),t.distanceSqToSegment(Wh,Xh,Cd,Mg)>i)return;Cd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cd);if(!(c<e.near||c>e.far))return{distance:c,point:Mg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var _g=new A,Sg=new A,El=class extends oa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)_g.fromBufferAttribute(t,s),Sg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+_g.distanceTo(Sg);e.setAttribute("lineDistance",new Qe(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wl=class extends oa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mr=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tg=new Ae,Ud=new aa,Rh=new mn,Ch=new A,la=class extends Rt{constructor(e=new Mt,t=new Mr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rh.copy(i.boundingSphere),Rh.applyMatrix4(s),Rh.radius+=r,e.ray.intersectsSphere(Rh)===!1)return;Tg.copy(s).invert(),Ud.copy(e.ray).applyMatrix4(Tg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);Ch.fromBufferAttribute(u,m),bg(Ch,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,v=d;p<v;p++)Ch.fromBufferAttribute(u,p),bg(Ch,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bg(n,e,t,i,s,r,a){let o=Ud.distanceSqToPoint(n);if(o<t){let l=new A;Ud.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var mo=class extends en{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=At,this.minFilter=At,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new ra(Object.assign({},e.image)),this}};var Al=class extends en{constructor(e=[],t=ga,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends en{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends en{constructor(e,t,i=Hi,s,r,a,o=At,l=At,c,h=Hs,u=1){if(h!==Hs&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rl=class extends ts{constructor(e,t=Hi,i=ga,s,r,a=At,o=At,l,c=Hs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cl=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mt=class n extends Mt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function p(v,m,g,M,b,_,R,E,y,S,P){let C=_/y,L=R/S,U=_/2,z=R/2,D=E/2,H=y+1,k=S+1,X=0,ne=0,q=new A;for(let Q=0;Q<k;Q++){let te=Q*L-z;for(let Me=0;Me<H;Me++){let Ne=Me*C-U;q[v]=Ne*M,q[m]=te*b,q[g]=D,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(Me/y),u.push(1-Q/S),X+=1}}for(let Q=0;Q<S;Q++)for(let te=0;te<y;te++){let Me=f+te+H*Q,Ne=f+te+H*(Q+1),Z=f+(te+1)+H*(Q+1),ye=f+(te+1)+H*Q;l.push(Me,Ne,ye),l.push(Ne,Z,ye),ne+=6}o.addGroup(d,ne,P),d+=ne,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ws=class n extends Mt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new A,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class n extends Mt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=i/2,g=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function M(){let _=new A,R=new A,E=0,y=(t-e)/i;for(let S=0;S<=r;S++){let P=[],C=S/r,L=C*(t-e)+e;for(let U=0;U<=s;U++){let z=U/s,D=z*l+o,H=Math.sin(D),k=Math.cos(D);R.x=L*H,R.y=-C*i+m,R.z=L*k,u.push(R.x,R.y,R.z),_.set(H,y,k).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-C),P.push(p++)}v.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let C=v[P][S],L=v[P+1][S],U=v[P+1][S+1],z=v[P][S+1];(e>0||P!==0)&&(h.push(C,L,z),E+=3),(t>0||P!==r-1)&&(h.push(L,U,z),E+=3)}c.addGroup(g,E,0),g+=E}function b(_){let R=p,E=new he,y=new A,S=0,P=_===!0?e:t,C=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),p++;let L=p;for(let U=0;U<=s;U++){let D=U/s*l+o,H=Math.cos(D),k=Math.sin(D);y.x=P*k,y.y=m*C,y.z=P*H,u.push(y.x,y.y,y.z),f.push(0,C,0),E.x=H*.5+.5,E.y=k*.5*C+.5,d.push(E.x,E.y),p++}for(let U=0;U<s;U++){let z=R+U,D=L+U;_===!0?h.push(D,D+1,z):h.push(D+1,D,z),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},go=class n extends Zt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qh=class n extends Mt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new A,_=new A,R=new A;for(let E=0;E<t.length;E+=3)d(t[E+0],b),d(t[E+1],_),d(t[E+2],R),l(b,_,R,M)}function l(M,b,_,R){let E=R+1,y=[];for(let S=0;S<=E;S++){y[S]=[];let P=M.clone().lerp(_,S/E),C=b.clone().lerp(_,S/E),L=E-S;for(let U=0;U<=L;U++)U===0&&S===E?y[S][U]=P:y[S][U]=P.clone().lerp(C,U/L)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){let C=Math.floor(P/2);P%2===0?(f(y[S][C+1]),f(y[S+1][C]),f(y[S][C])):(f(y[S][C+1]),f(y[S+1][C+1]),f(y[S+1][C]))}}function c(M){let b=new A;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let M=new A;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let _=m(M)/2/Math.PI+.5,R=g(M)/Math.PI+.5;a.push(_,1-R)}p(),u()}function u(){for(let M=0;M<a.length;M+=6){let b=a[M+0],_=a[M+2],R=a[M+4],E=Math.max(b,_,R),y=Math.min(b,_,R);E>.9&&y<.1&&(b<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,b){let _=M*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function p(){let M=new A,b=new A,_=new A,R=new A,E=new he,y=new he,S=new he;for(let P=0,C=0;P<r.length;P+=9,C+=6){M.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),E.set(a[C+0],a[C+1]),y.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),R.copy(M).add(b).add(_).divideScalar(3);let L=m(R);v(E,C+0,M,L),v(y,C+2,b,L),v(S,C+4,_,L)}}function v(M,b,_,R){R<0&&M.x===1&&(a[b]=M.x-1),_.x===0&&_.z===0&&(a[b]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Pl=class n extends qh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var bn=class n extends Mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let M=g*f-a;for(let b=0;b<c;b++){let _=b*u-r;p.push(_,-M,0),v.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let b=M+c*g,_=M+c*(g+1),R=M+1+c*(g+1),E=M+1+c*g;d.push(b,_,E),d.push(_,R,E)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},xo=class n extends Mt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new A,p=new he;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let M=g+m,b=M,_=M+i+1,R=M+i+2,E=M+1;o.push(b,_,E),o.push(_,R,E)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var fs=class n extends Mt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,f=new A,d=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let M=[],b=g/i,_=a+b*o,R=e*Math.cos(_),E=Math.sqrt(e*e-R*R),y=0;g===0&&a===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let P=S/t,C=s+P*r;u.x=-E*Math.cos(C),u.y=R,u.z=E*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(P+y,1-b),M.push(c++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<t;M++){let b=h[g][M+1],_=h[g][M],R=h[g+1][M],E=h[g+1][M+1];(g!==0||a>0)&&d.push(b,_,E),(g!==i-1||l<Math.PI)&&d.push(_,R,E)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Sr=class n extends Mt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new A,d=new A,p=new A;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=s;g++){let M=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(M),d.y=(e+t*Math.cos(m))*Math.sin(M),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(g,M,_),l.push(M,b,_)}this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function va(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Eg(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Eg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function oi(n){let e={};for(let t=0;t<n.length;t++){let i=va(n[t]);for(let s in i)e[s]=i[s]}return e}function Eg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var un={clone:va,merge:oi},YM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YM,this.fragmentShader=jM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=qM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new he().fromArray(s.value);break;case"v3":this.uniforms[i].value=new A().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ds=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_e=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mi=class extends _e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ta('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ta('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Il=class extends Gn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Ll=class extends Gn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=au,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yh=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jh=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function KM(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function wg(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function ZM(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kh=class extends ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$r,endingEnd:$r}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ea:r=e,o=2*t-i;break;case dl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ea:a=e,l=2*i-t;break;case dl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,M=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*v+.5*p,_=d*m-d*v;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+M*a[c+R]+b*a[l+R]+_*a[u+R];return r}},Dl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Zh=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jh=class extends ps{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*f+p*2,M=u[g],b=u[g+1],_=e*f+p*2,R=h[_],E=h[_+1],y=QM(i,t,M,R,s);r[p]=vx(y,v,b,E,m)}return r}};function vx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function JM(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function QM(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=vx(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=JM(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),hl(e.settings)&&(i.settings={inTangents:vr(e.settings.inTangents,Array),outTangents:vr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case ia:t=this.InterpolantFactoryMethodLinear;break;case Lh:t=this.InterpolantFactoryMethodSmooth;break;case Dd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return Lh;case this.InterpolantFactoryMethodBezier:return Dd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;hl(this.settings)&&(Ag(this.settings.inTangents,e),Ag(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;hl(this.settings)&&(Rg(this.settings.inTangents,e),Rg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$y(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lh,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ag(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Rg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=ia;var Xs=class extends Ti{constructor(e,t,i){super(e,t,i)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=na;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Nl.prototype.ValueTypeName="color";var qs=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};qs.prototype.ValueTypeName="number";var Qh=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)gt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ys=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Qh(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends Ti{constructor(e,t,i){super(e,t,i)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=na;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Tr.prototype.ValueTypeName="vector";var ca=class{constructor(e="",t=-1,i=[],s=Xu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=xs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(e_(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Ti.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=KM(l);l=wg(l,1,h),c=wg(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new qs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $M(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qs;case"vector":case"vector2":case"vector3":case"vector4":return Tr;case"color":return Nl;case"quaternion":return Ys;case"bool":case"boolean":return Xs;case"string":return js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function e_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$M(n.type);if(n.times===void 0){let i=[],s=[];ZM(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),hl(n.settings)&&(t.settings={inTangents:vr(n.settings.inTangents,Float32Array),outTangents:vr(n.settings.outTangents,Float32Array)}),t}var us={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Cg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Cg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Cg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $h=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yx=new $h,ns=class{constructor(e){this.manager=e!==void 0?e:yx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os={},Od=class extends Error{constructor(e,t){super(e),this.response=t}},ha=class extends ns{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=us.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Os[e]!==void 0){Os[e].push({onLoad:t,onProgress:i,onError:s});return}Os[e]=[],Os[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Os[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,m=new ReadableStream({start(g){M();function M(){u.read().then(({done:b,value:_})=>{if(b)g.close();else{v+=_.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let E=0,y=h.length;E<y;E++){let S=h[E];S.onProgress&&S.onProgress(R)}g.enqueue(_),M()}},b=>{g.error(b)})}}});return new Response(m)}else throw new Od(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{us.add(`file:${e}`,c);let h=Os[e];delete Os[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Os[e];if(h===void 0)throw this.manager.itemError(e),c;delete Os[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var no=new WeakMap,eu=class extends ns{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=us.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=no.get(a);u===void 0&&(u=[],no.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=co("img");function l(){h(),t&&t(this);let u=no.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}no.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),us.remove(`image:${e}`);let f=no.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}no.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),us.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ul=class extends ns{constructor(e){super(e)}load(e,t,i,s){let r=this,a=new Vn,o=new ha(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Ge(h);return}r._applyTexData(a,c),t&&t(a,c)},i,s),a}createDataTexture(e){let t=new Vn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:ri,e.wrapT=t.wrapT!==void 0?t.wrapT:ri,e.magFilter=t.magFilter!==void 0?t.magFilter:wt,e.minFilter=t.minFilter!==void 0?t.minFilter:wt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ii),t.mipmapCount===1&&(e.minFilter=wt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},ua=class extends ns{constructor(e){super(e)}load(e,t,i,s){let r=new en,a=new eu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},fa=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vo=class extends fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pd=new Ae,Pg=new A,Ig=new A,yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Pg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pg),Ig.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ig),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Pd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ph=new A,Ih=new gt,hs=new A,Ol=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ph,Ih,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ph,Ih,hs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ph,Ih,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ph,Ih,hs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xr=new A,Lg=new he,Dg=new he,pn=class extends Ol{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,Lg,Dg),t.subVectors(Dg,Lg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ul*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fd=class extends yo{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=sa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Fl=class extends fa{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bd=class extends yo{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},is=class extends fa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Bd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ks=class extends Ol{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zd=class extends yo{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new zd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Id=new WeakMap,Bl=class extends ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=us.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Id.has(a)===!0?(s&&s(Id.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return us.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Id.set(l,c),us.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});us.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var io=-90,so=1,Mo=class extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(io,so,e,t);s.layers=this.layers,this.add(s);let r=new pn(io,so,e,t);r.layers=this.layers,this.add(r);let a=new pn(io,so,e,t);a.layers=this.layers,this.add(a);let o=new pn(io,so,e,t);o.layers=this.layers,this.add(o);let l=new pn(io,so,e,t);l.layers=this.layers,this.add(l);let c=new pn(io,so,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},tu=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},zl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=t_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function t_(){this._document.hidden===!1&&this.reset()}var nu=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){gt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;gt.multiplyQuaternionsFlat(e,a,e,t,e,i),gt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},up="\\[\\]\\.:\\/",n_=new RegExp("["+up+"]","g"),fp="[^"+up+"]",i_="[^"+up.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",fp),r_=/(WCOD+)?/.source.replace("WCOD",i_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fp),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fp),l_=new RegExp("^"+s_+r_+a_+o_+"$"),c_=["material","materials","bones","map"],Hd=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(e){let t=l_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);c_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Hd;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iu=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:$r,endingEnd:$r};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=tx,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ix:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Xu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===nx;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===Ao){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=ea,s.endingEnd=ea):(e?s.endingStart=this.zeroSlopeAtStart?ea:$r:s.endingStart=dl,t?s.endingEnd=this.zeroSlopeAtEnd?ea:$r:s.endingEnd=dl)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}},h_=new Float32Array(1),Er=class extends Qi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;p=new nu(Ut.create(i,d,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Dl(new Float32Array(2),new Float32Array(2),1,h_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ca.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Xu),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new iu(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?ca.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var vp=class vp{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};vp.prototype.isMatrix2=!0;var kd=vp,Ng=new he,Hl=class{constructor(e=new he(1/0,1/0),t=new he(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ng.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ng).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function dp(n,e,t,i){let s=u_(i);switch(t){case Qd:return n*e;case fu:return n*e/s.components*s.byteLength;case Kl:return n*e/s.components*s.byteLength;case wr:return n*e*2/s.components*s.byteLength;case du:return n*e*2/s.components*s.byteLength;case $d:return n*e*3/s.components*s.byteLength;case Fn:return n*e*4/s.components*s.byteLength;case pu:return n*e*4/s.components*s.byteLength;case Zl:case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ql:case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gu:case vu:return Math.max(n,16)*Math.max(e,8)/4;case mu:case xu:return Math.max(n,8)*Math.max(e,8)/2;case yu:case Mu:case Su:case Tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _u:case ec:case bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Au:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Du:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zu:case Hu:case ku:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vu:case Gu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case tc:case Wu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u_(n){switch(n){case wn:case jd:return{byteLength:1,components:1};case wo:case Kd:case Pt:return{byteLength:2,components:1};case hu:case uu:return{byteLength:2,components:4};case Hi:case cu:case On:return{byteLength:4,components:1};case Zd:case Jd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kx(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function d_(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var p_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m_=`#ifdef USE_ALPHAHASH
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
#endif`,g_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M_=`#ifdef USE_AOMAP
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
#endif`,__=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S_=`#ifdef USE_BATCHING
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
#endif`,T_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A_=`#ifdef USE_IRIDESCENCE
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
#endif`,R_=`#ifdef USE_BUMPMAP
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F_=`#define PI 3.141592653589793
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
} // validated`,B_=`vec3 transformedNormal = objectNormal;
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
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",W_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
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
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,u1=`uniform sampler2D dfgLUT;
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
}`,f1=`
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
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
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q1=`float getShadowMask() {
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
}`,$1=`#ifdef USE_SKINNING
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
#endif`,nS=`#ifdef USE_SKINNING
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
#endif`,iS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oS=`#ifdef USE_TRANSMISSION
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
}`,xS=`varying vec3 vWorldDirection;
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
}`,yS=`#include <common>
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
}`,MS=`#if DEPTH_PACKING == 3200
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
}`,_S=`#define DISTANCE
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
}`,SS=`#define DISTANCE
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
}`,TS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ES=`uniform float scale;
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
}`,wS=`uniform vec3 diffuse;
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
}`,AS=`#include <common>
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
}`,RS=`uniform vec3 diffuse;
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
}`,CS=`#define LAMBERT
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
}`,US=`#define PHONG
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
}`,FS=`#define STANDARD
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
}`,HS=`#define TOON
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
}`,kS=`uniform float size;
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
}`,VS=`uniform vec3 diffuse;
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
}`,GS=`#include <common>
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
}`,qS=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:p_,alphahash_pars_fragment:m_,alphamap_fragment:g_,alphamap_pars_fragment:x_,alphatest_fragment:v_,alphatest_pars_fragment:y_,aomap_fragment:M_,aomap_pars_fragment:__,batching_pars_vertex:S_,batching_vertex:T_,begin_vertex:b_,beginnormal_vertex:E_,bsdfs:w_,iridescence_fragment:A_,bumpmap_pars_fragment:R_,clipping_planes_fragment:C_,clipping_planes_pars_fragment:P_,clipping_planes_pars_vertex:I_,clipping_planes_vertex:L_,color_fragment:D_,color_pars_fragment:N_,color_pars_vertex:U_,color_vertex:O_,common:F_,defaultnormal_vertex:B_,displacementmap_pars_vertex:z_,displacementmap_vertex:H_,emissivemap_fragment:k_,emissivemap_pars_fragment:V_,colorspace_fragment:G_,colorspace_pars_fragment:W_,envmap_fragment:X_,envmap_common_pars_fragment:q_,envmap_pars_fragment:Y_,envmap_pars_vertex:j_,envmap_physical_pars_fragment:r1,envmap_vertex:K_,fog_vertex:Z_,fog_pars_vertex:J_,fog_fragment:Q_,fog_pars_fragment:$_,gradientmap_pars_fragment:e1,lightmap_pars_fragment:t1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:s1,lights_toon_fragment:a1,lights_toon_pars_fragment:o1,lights_phong_fragment:l1,lights_phong_pars_fragment:c1,lights_physical_fragment:h1,lights_physical_pars_fragment:u1,lights_fragment_begin:f1,lights_fragment_maps:d1,lights_fragment_end:p1,lightprobes_pars_fragment:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:y1,map_fragment:M1,map_pars_fragment:_1,map_particle_fragment:S1,map_particle_pars_fragment:T1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:E1,morphinstance_vertex:w1,morphcolor_vertex:A1,morphnormal_vertex:R1,morphtarget_pars_vertex:C1,morphtarget_vertex:P1,normal_fragment_begin:I1,normal_fragment_maps:L1,normal_pars_fragment:D1,normal_pars_vertex:N1,normal_vertex:U1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:H1,opaque_fragment:k1,packing:V1,premultiplied_alpha_fragment:G1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:K1,shadowmap_pars_vertex:Z1,shadowmap_vertex:J1,shadowmask_pars_fragment:Q1,skinbase_vertex:$1,skinning_pars_vertex:eS,skinning_vertex:tS,skinnormal_vertex:nS,specularmap_fragment:iS,specularmap_pars_fragment:sS,tonemapping_fragment:rS,tonemapping_pars_fragment:aS,transmission_fragment:oS,transmission_pars_fragment:lS,uv_pars_fragment:cS,uv_pars_vertex:hS,uv_vertex:uS,worldpos_vertex:fS,background_vert:dS,background_frag:pS,backgroundCube_vert:mS,backgroundCube_frag:gS,cube_vert:xS,cube_frag:vS,depth_vert:yS,depth_frag:MS,distance_vert:_S,distance_frag:SS,equirect_vert:TS,equirect_frag:bS,linedashed_vert:ES,linedashed_frag:wS,meshbasic_vert:AS,meshbasic_frag:RS,meshlambert_vert:CS,meshlambert_frag:PS,meshmatcap_vert:IS,meshmatcap_frag:LS,meshnormal_vert:DS,meshnormal_frag:NS,meshphong_vert:US,meshphong_frag:OS,meshphysical_vert:FS,meshphysical_frag:BS,meshtoon_vert:zS,meshtoon_frag:HS,points_vert:kS,points_frag:VS,shadow_vert:GS,shadow_frag:WS,sprite_vert:XS,sprite_frag:qS},Te={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ys={basic:{uniforms:oi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:oi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:oi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:oi([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:oi([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new oe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:oi([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:oi([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:oi([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:oi([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:oi([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:oi([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:oi([Te.common,Te.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:oi([Te.lights,Te.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ys.physical={uniforms:oi([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ju={r:0,b:0,g:0},YS=new Ae,Vx=new Ke;Vx.set(-1,0,0,0,1,0,0,0,1);function jS(n,e,t,i,s,r){let a=new oe(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let _=M.backgroundBlurriness>0;b=e.get(b,_)}return b}function p(M){let b=!1,_=d(M);_===null?m(a,o):_&&_.isColor&&(m(_,1),b=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,b){let _=d(b);_&&_.isCubeTexture?(c===void 0&&(c=new se(new mt(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:va(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(YS.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vx),c.material.toneMapped=$e.getTransfer(_.colorSpace)!==yt,(h!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new se(new bn(2,2),new Ct({name:"BackgroundMaterial",uniforms:va(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=$e.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(ju,hp(n)),t.buffers.color.setClear(ju.r,ju.g,ju.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:p,addToRenderList:v,dispose:g}}function KS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,U,z,D,H){let k=!1,X=u(L,D,z,U);r!==X&&(r=X,c(r.object)),k=d(L,D,z,H),k&&p(L,D,z,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(L,U,z,D),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,U,z,D){let H=D.wireframe===!0,k=i[U.id];k===void 0&&(k={},i[U.id]=k);let X=L.isInstancedMesh===!0?L.id:0,ne=k[X];ne===void 0&&(ne={},k[X]=ne);let q=ne[z.id];q===void 0&&(q={},ne[z.id]=q);let Q=q[H];return Q===void 0&&(Q=f(l()),q[H]=Q),Q}function f(L){let U=[],z=[],D=[];for(let H=0;H<t;H++)U[H]=0,z[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,U,z,D){let H=r.attributes,k=U.attributes,X=0,ne=z.getAttributes();for(let q in ne)if(ne[q].location>=0){let te=H[q],Me=k[q];if(Me===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor)),te===void 0||te.attribute!==Me||Me&&te.data!==Me.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function p(L,U,z,D){let H={},k=U.attributes,X=0,ne=z.getAttributes();for(let q in ne)if(ne[q].location>=0){let te=k[q];te===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));let Me={};Me.attribute=te,te&&te.data&&(Me.data=te.data),H[q]=Me,X++}r.attributes=H,r.attributesNum=X,r.index=D}function v(){let L=r.newAttributes;for(let U=0,z=L.length;U<z;U++)L[U]=0}function m(L){g(L,0)}function g(L,U){let z=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;z[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),H[L]!==U&&(n.vertexAttribDivisor(L,U),H[L]=U)}function M(){let L=r.newAttributes,U=r.enabledAttributes;for(let z=0,D=U.length;z<D;z++)U[z]!==L[z]&&(n.disableVertexAttribArray(z),U[z]=0)}function b(L,U,z,D,H,k,X){X===!0?n.vertexAttribIPointer(L,U,z,H,k):n.vertexAttribPointer(L,U,z,D,H,k)}function _(L,U,z,D){v();let H=D.attributes,k=z.getAttributes(),X=U.defaultAttributeValues;for(let ne in k){let q=k[ne];if(q.location>=0){let Q=H[ne];if(Q===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let te=Q.normalized,Me=Q.itemSize,Ne=e.get(Q);if(Ne===void 0)continue;let Z=Ne.buffer,ye=Ne.type,we=Ne.bytesPerElement,Le=ye===n.INT||ye===n.UNSIGNED_INT||Q.gpuType===cu;if(Q.isInterleavedBufferAttribute){let ge=Q.data,He=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,It=Q.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ke=0;ke<q.locationSize;ke++)g(q.location+ke,ge.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ke=0;ke<q.locationSize;ke++)m(q.location+ke);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ke=0;ke<q.locationSize;ke++)b(q.location+ke,Me/q.locationSize,ye,te,He*we,(It+Me/q.locationSize*ke)*we,Le)}else{if(Q.isInstancedBufferAttribute){for(let ge=0;ge<q.locationSize;ge++)g(q.location+ge,Q.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ge=0;ge<q.locationSize;ge++)m(q.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ge=0;ge<q.locationSize;ge++)b(q.location+ge,Me/q.locationSize,ye,te,Me*we,Me/q.locationSize*ge*we,Le)}}else if(X!==void 0){let te=X[ne];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(q.location,te);break;case 3:n.vertexAttrib3fv(q.location,te);break;case 4:n.vertexAttrib4fv(q.location,te);break;default:n.vertexAttrib1fv(q.location,te)}}}}M()}function R(){P();for(let L in i){let U=i[L];for(let z in U){let D=U[z];for(let H in D){let k=D[H];for(let X in k)h(k[X].object),delete k[X];delete D[H]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let z in U){let D=U[z];for(let H in D){let k=D[H];for(let X in k)h(k[X].object),delete k[X];delete D[H]}}delete i[L.id]}function y(L){for(let U in i){let z=i[U];for(let D in z){let H=z[D];if(H[L.id]===void 0)continue;let k=H[L.id];for(let X in k)h(k[X].object),delete k[X];delete H[L.id]}}}function S(L){for(let U in i){let z=i[U],D=L.isInstancedMesh===!0?L.id:0,H=z[D];if(H!==void 0){for(let k in H){let X=H[k];for(let ne in X)h(X[ne].object),delete X[ne];delete H[k]}delete z[D],Object.keys(z).length===0&&delete i[U]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function ZS(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function JS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Fn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Pt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==wn&&y!==On&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,maxSamples:R,samples:E}}function QS(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ji,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,b=M*4,_=g.clippingState||null;l.value=_,_=h(p,f,b,d);for(let R=0;R!==b;++R)_[R]=t[R];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=d;b!==v;++b,_+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var rc=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Al(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mt(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:va(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Bn});r.uniforms.tEquirect.value=t;let a=new se(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=wt),new Mo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Mx=256,$S=3,eT=20,Gx=256,Wx=16,tT=3,nT=new A,iT=new oe,Ar=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mo(1,10,null),this._boxMesh=new se(new mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=nT}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(iT));let m=new Mo(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mx,op(e))}_fromTexture(e,t){e.mapping===ga||e.mapping===To?this._setSize(e.image.length===0?Mx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=_x(e,!1,!1),i=Math.log2(e)-$S;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_x(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ga||e.mapping===To?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sT(),this._integrationMaterial=rT());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wx);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-tT)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Gx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=aT());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function _x(n,e,t){return new rc(n,{minFilter:Ii,generateMipmaps:e,type:Pt,colorSpace:Tn,depthBuffer:t})}function ac(n,e,t){return new Ct({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:En,blending:Bn,depthTest:!1,depthWrite:!1})}function sT(){return ac("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gx}u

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
	`)}function rT(){return ac("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wx}},`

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
	`)}function aT(){return ac("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eT}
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
	`)}function Sx(){return ac("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tx(){return ac("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function oT(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===bo||d===ou)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new rc(p.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===bo||d===ou,v=d===ga||d===To;if(p||v){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Ar(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return p&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Ar(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===bo?f.mapping=ga:d===ou&&(f.mapping=To),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function lT(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ta("WebGLRenderer: "+i+" extension not supported."),s}}}function cT(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?Ml:yl,_=new b(Math.ceil(M/3)*6,1),R=_.array;if(v!==null){let y=v.array;g=v.version;for(let S=0,P=0;S<M;S+=3){let C=y[S+0],L=y[S+1],U=y[S+2];R[P++]=C,R[P++]=L,R[P++]=L,R[P++]=U,R[P++]=U,R[P++]=C}}else{g=m.version;for(let y=0,S=0;y<M;y+=3){let P=y+0,C=y+1,L=y+2;R[S++]=P,R[S++]=C,R[S++]=C,R[S++]=L,R[S++]=L,R[S++]=P}}_.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,_)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function hT(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function uT(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fT(n,e,t){let i=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let P=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let _=o.attributes.position.count*b,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*R*4*u),y=new gl(E,_,R,u);y.type=On,y.needsUpdate=!0;let S=b*4;for(let C=0;C<u;C++){let L=m[C],U=g[C],z=M[C],D=_*R*4*C;for(let H=0;H<L.count;H++){let k=H*S;d===!0&&(s.fromBufferAttribute(L,H),E[D+k+0]=s.x,E[D+k+1]=s.y,E[D+k+2]=s.z,E[D+k+3]=0),p===!0&&(s.fromBufferAttribute(U,H),E[D+k+4]=s.x,E[D+k+5]=s.y,E[D+k+6]=s.z,E[D+k+7]=0),v===!0&&(s.fromBufferAttribute(z,H),E[D+k+8]=s.x,E[D+k+9]=s.y,E[D+k+10]=s.z,E[D+k+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new he(_,R)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function dT(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var pT={[Gl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[Xl]:"CINEON_TONE_MAPPING",[ma]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[jl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function mT(n,e,t,i,s,r){let a=new Bt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Mt;h.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let u=new ds({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new se(h,u),d=new Ks(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,M=null,b=[],_=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),l!==null&&l.setSize(R,E);for(let y=0;y<b.length;y++){let S=b[y];S.setSize&&S.setSize(R,E)}},this.setEffects=function(R){b=R,_=b.length>0&&b[0].isRenderPass===!0;let E=a.width,y=a.height;b.length>0&&o===null&&(o=new Bt(E,y,{type:Pt,depthBuffer:!1,stencilBuffer:!1}),l=new Bt(E,y,{type:Pt,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ts(E,y),r===!0&&(c.format=ss,c.type=Js)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<b.length;P++){let C=b[P];C.setSize&&C.setSize(E,y),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(R,E){if(m||R.toneMapping===gs&&b.length===0)return!1;if(M=E,E!==null){let y=E.width,S=E.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return _===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=gs,!0},this.hasRenderPass=function(){return _},this.end=function(R,E){R.toneMapping=g,m=!0;let y=a,S=o;for(let P=0;P<b.length;P++){let C=b[P];C.enabled!==!1&&(C.render(R,S,y,E),C.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(p!==R.outputColorSpace||v!==R.toneMapping){p=R.outputColorSpace,v=R.toneMapping,u.defines={},$e.getTransfer(p)===yt&&(u.defines.SRGB_TRANSFER="");let P=pT[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(M),R.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Xx=new en,qx=new ts(1,1),Yx=new Rl(1),jx=new gl,Kx=new Gh,Zx=new Al,bx=[],Ex=[],wx=new Float32Array(16),Ax=new Float32Array(9),Rx=new Float32Array(4);function Io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bx[s];if(r===void 0&&(r=new Float32Array(s),bx[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function An(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ju(n,e){let t=Ex[e];t===void 0&&(t=new Int32Array(e),Ex[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2fv(this.addr,e),Rn(t,e)}}function vT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;n.uniform3fv(this.addr,e),Rn(t,e)}}function yT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4fv(this.addr,e),Rn(t,e)}}function MT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,i))return;Rx.set(i),n.uniformMatrix2fv(this.addr,!1,Rx),Rn(t,i)}}function _T(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,i))return;Ax.set(i),n.uniformMatrix3fv(this.addr,!1,Ax),Rn(t,i)}}function ST(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,i))return;wx.set(i),n.uniformMatrix4fv(this.addr,!1,wx),Rn(t,i)}}function TT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function bT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2iv(this.addr,e),Rn(t,e)}}function ET(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3iv(this.addr,e),Rn(t,e)}}function wT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4iv(this.addr,e),Rn(t,e)}}function AT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function RT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2uiv(this.addr,e),Rn(t,e)}}function CT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3uiv(this.addr,e),Rn(t,e)}}function PT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4uiv(this.addr,e),Rn(t,e)}}function Qu(n){return n.version===0&&(n.compareFunction=ip,n.needsUpdate=!0),n}function IT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Qu(qx):r=Xx,t.setTexture2D(e||r,s)}function LT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Kx,s)}function DT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Qu(Yx):r=Zx,t.setTextureCube(e||r,s)}function NT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||jx,s)}function UT(n){switch(n){case 5126:return gT;case 35664:return xT;case 35665:return vT;case 35666:return yT;case 35674:return MT;case 35675:return _T;case 35676:return ST;case 5124:case 35670:return TT;case 35667:case 35671:return bT;case 35668:case 35672:return ET;case 35669:case 35673:return wT;case 5125:return AT;case 36294:return RT;case 36295:return CT;case 36296:return PT;case 35678:case 36198:case 36298:case 36306:case 35682:return IT;case 35679:case 36299:case 36307:return LT;case 35680:case 36300:case 36308:case 36293:return DT;case 36289:case 36303:case 36311:case 36292:return NT}}function OT(n,e){n.uniform1fv(this.addr,e)}function FT(n,e){let t=Io(e,this.size,2);n.uniform2fv(this.addr,t)}function BT(n,e){let t=Io(e,this.size,3);n.uniform3fv(this.addr,t)}function zT(n,e){let t=Io(e,this.size,4);n.uniform4fv(this.addr,t)}function HT(n,e){let t=Io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kT(n,e){let t=Io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function VT(n,e){let t=Io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function GT(n,e){n.uniform1iv(this.addr,e)}function WT(n,e){n.uniform2iv(this.addr,e)}function XT(n,e){n.uniform3iv(this.addr,e)}function qT(n,e){n.uniform4iv(this.addr,e)}function YT(n,e){n.uniform1uiv(this.addr,e)}function jT(n,e){n.uniform2uiv(this.addr,e)}function KT(n,e){n.uniform3uiv(this.addr,e)}function ZT(n,e){n.uniform4uiv(this.addr,e)}function JT(n,e,t){let i=this.cache,s=e.length,r=Ju(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Qu(qx):a=Xx;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function QT(n,e,t){let i=this.cache,s=e.length,r=Ju(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Kx,r[a])}function $T(n,e,t){let i=this.cache,s=e.length,r=Ju(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Qu(Yx):a=Zx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function eb(n,e,t){let i=this.cache,s=e.length,r=Ju(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jx,r[a])}function tb(n){switch(n){case 5126:return OT;case 35664:return FT;case 35665:return BT;case 35666:return zT;case 35674:return HT;case 35675:return kT;case 35676:return VT;case 5124:case 35670:return GT;case 35667:case 35671:return WT;case 35668:case 35672:return XT;case 35669:case 35673:return qT;case 5125:return YT;case 36294:return jT;case 36295:return KT;case 36296:return ZT;case 35678:case 36198:case 36298:case 36306:case 35682:return JT;case 35679:case 36299:case 36307:return QT;case 35680:case 36300:case 36308:case 36293:return $T;case 36289:case 36303:case 36311:case 36292:return eb}}var _p=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=UT(t.type)}},Sp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tb(t.type)}},Tp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},yp=/(\w+)(\])?(\[|\.)?/g;function Cx(n,e){n.seq.push(e),n.map[e.id]=e}function nb(n,e,t){let i=n.name,s=i.length;for(yp.lastIndex=0;;){let r=yp.exec(i),a=yp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cx(t,c===void 0?new _p(o,n,e):new Sp(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Tp(o),Cx(t,u)),t=u}}}var Po=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);nb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Px(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ib=37297,sb=0;function rb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ix=new Ke;function ab(n){$e._getMatrix(Ix,$e.workingColorSpace,n);let e=`mat3( ${Ix.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case pl:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+rb(n.getShaderSource(e),o)}else return r}function ob(n,e){let t=ab(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lb={[Gl]:"Linear",[Wl]:"Reinhard",[Xl]:"Cineon",[ma]:"ACESFilmic",[Yl]:"AgX",[jl]:"Neutral",[ql]:"Custom"};function cb(n,e){let t=lb[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ku=new A;function hb(){$e.getLuminanceCoefficients(Ku);let n=Ku.x.toFixed(4),e=Ku.y.toFixed(4),t=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sc).join(`
`)}function fb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function db(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function sc(n){return n!==""}function Dx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function bp(n){return n.replace(pb,mb)}function mb(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bp(t)}var gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ux(n){return n.replace(gb,xb)}function xb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ox(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var vb={[da]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function yb(n){return vb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mb={[To]:"ENVMAP_MODE_REFRACTION"};function _b(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sb={[au]:"ENVMAP_BLENDING_MULTIPLY",[Qg]:"ENVMAP_BLENDING_MIX",[$g]:"ENVMAP_BLENDING_ADD"};function Tb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sb[n.combine]||"ENVMAP_BLENDING_NONE"}function bb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=yb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_b(t),u=Tb(t),f=ub(t),d=fb(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sc).join(`
`),m.length>0&&(m+=`
`)):(v=[Ox(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sc).join(`
`),m=[Ox(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?rt.tonemapping_pars_fragment:"",t.toneMapping!==gs?cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,ob("linearToOutputTexel",t.outputColorSpace),hb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sc).join(`
`)),a=bp(a),a=Dx(a,t),a=Nx(a,t),o=bp(o),o=Dx(o,t),o=Nx(o,t),a=Ux(a),o=Ux(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+v+a,b=g+m+o,_=Px(s,s.VERTEX_SHADER,M),R=Px(s,s.FRAGMENT_SHADER,b);s.attachShader(p,_),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(R)||"",D=L.trim(),H=U.trim(),k=z.trim(),X=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,R);else{let q=Lx(s,_,"vertex"),Q=Lx(s,R,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+q+`
`+Q)}else D!==""?Ue("WebGLProgram: Program Info Log:",D):(H===""||k==="")&&(ne=!1);ne&&(C.diagnostics={runnable:X,programLog:D,vertexShader:{log:H,prefix:v},fragmentShader:{log:k,prefix:m}})}s.deleteShader(_),s.deleteShader(R),y=new Po(s,p),S=db(s,p)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,ib)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=R,this}var Eb=0,Ep=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wp(e),t.set(e,i)),i}},wp=class{constructor(e){this.id=Eb++,this.code=e,this.usedTimes=0}};function wb(n){return n===wr||n===ec||n===tc}function Ab(n,e,t,i,s,r){let a=new xl,o=new Ep,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,P,C,L,U){let z=C.fog,D=L.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||H,k),ne=f[y.type],q=i.precision;y.precision!==null&&(q=i.getMaxPrecision(y.precision),q!==y.precision&&Ue("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,te=Q!==void 0?Q.length:0,Me=0;D.morphAttributes.position!==void 0&&(Me=1),D.morphAttributes.normal!==void 0&&(Me=2),D.morphAttributes.color!==void 0&&(Me=3);let Ne,Z,ye,we;if(ne){let Se=ys[ne];Ne=Se.vertexShader,Z=Se.fragmentShader}else{Ne=y.vertexShader,Z=y.fragmentShader;let Se=o.getVertexShaderStage(y),Lt=o.getFragmentShaderStage(y);o.update(y,Se,Lt),ye=Se.id,we=Lt.id}let Le=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),He=L.isInstancedMesh===!0,It=L.isBatchedMesh===!0,ke=!!y.map,xt=!!y.matcap,St=!!X,it=St&&X.isPMREMTexture===!0,hn=!!y.aoMap,Qt=!!y.lightMap,Ln=!!y.bumpMap&&y.wireframe===!1,Ot=!!y.normalMap,_i=!!y.displacementMap,ln=!!y.emissiveMap,Zn=!!y.metalnessMap,Jn=!!y.roughnessMap,Qn=y.anisotropy>0,B=y.clearcoat>0,$n=y.diffuseRoughness>0,Dt=y.dispersion>0,Nt=y.retroreflectivity>0,de=y.iridescence>0,Gt=y.sheen>0,Oe=y.transmission>0,Ve=Qn&&!!y.anisotropyMap,I=B&&!!y.clearcoatMap,T=B&&!!y.clearcoatNormalMap,V=B&&!!y.clearcoatRoughnessMap,ie=$n&&!!y.diffuseRoughnessMap,ee=de&&!!y.iridescenceMap,ae=de&&!!y.iridescenceThicknessMap,fe=Gt&&!!y.sheenColorMap,j=Gt&&!!y.sheenRoughnessMap,J=!!y.specularMap,ce=!!y.specularColorMap,O=!!y.specularIntensityMap,$=Oe&&!!y.transmissionMap,K=Oe&&!!y.thicknessMap,me=!!y.gradientMap,ue=!!y.alphaMap,pe=y.alphaTest>0,Fe=!!y.alphaHash,st=!!y.extensions,re=gs;y.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(re=n.toneMapping);let ze=it?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,tt={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:Z,defines:y.defines,customVertexShaderID:ye,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:It,batchingColor:It&&L._colorsTexture!==null,instancing:He,instancingColor:He&&L.instanceColor!==null,instancingMorph:He&&L.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:xt,envMap:St,envMapMode:St&&X.mapping,envMapPMREM:it,envMapMaxLod:it?ze.length-1:null,envMapSize:it?ze[0].width:null,aoMap:hn,lightMap:Qt,bumpMap:Ln,normalMap:Ot,displacementMap:_i,emissiveMap:ln,normalMapObjectSpace:Ot&&y.normalMapType===rx,normalMapTangentSpace:Ot&&y.normalMapType===Co,packedNormalMap:Ot&&y.normalMapType===Co&&wb(y.normalMap.format),metalnessMap:Zn,roughnessMap:Jn,anisotropy:Qn,anisotropyMap:Ve,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:$n,diffuseRoughnessMap:ie,dispersion:Dt,retroreflection:Nt,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:ae,sheen:Gt,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:J,specularColorMap:ce,specularIntensityMap:O,transmission:Oe,transmissionMap:$,thicknessMap:K,gradientMap:me,opaque:y.transparent===!1&&y.blending===So&&y.alphaToCoverage===!1,alphaMap:ue,alphaTest:pe,alphaHash:Fe,combine:y.combine,mapUv:ke&&d(y.map.channel),aoMapUv:hn&&d(y.aoMap.channel),lightMapUv:Qt&&d(y.lightMap.channel),bumpMapUv:Ln&&d(y.bumpMap.channel),normalMapUv:Ot&&d(y.normalMap.channel),displacementMapUv:_i&&d(y.displacementMap.channel),emissiveMapUv:ln&&d(y.emissiveMap.channel),metalnessMapUv:Zn&&d(y.metalnessMap.channel),roughnessMapUv:Jn&&d(y.roughnessMap.channel),anisotropyMapUv:Ve&&d(y.anisotropyMap.channel),clearcoatMapUv:I&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(y.sheenRoughnessMap.channel),specularMapUv:J&&d(y.specularMap.channel),specularColorMapUv:ce&&d(y.specularColorMap.channel),specularIntensityMapUv:O&&d(y.specularIntensityMap.channel),transmissionMapUv:$&&d(y.transmissionMap.channel),thicknessMapUv:K&&d(y.thicknessMap.channel),alphaMapUv:ue&&d(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ot||Qn),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(ke||ue),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&Ot===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&$e.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:ln&&y.emissiveMap.isVideoTexture===!0&&$e.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gn,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:st&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&y.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function v(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let S=f[y.type],P;if(S){let C=ys[S];P=un.clone(C.uniforms)}else P=y.uniforms;return P}function b(y,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new bb(n,S,y,s),c.push(P),h.set(S,P)),P}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:b,releaseProgram:_,releaseShaderCache:R,programs:c,dispose:E}}function Rb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Cb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Fx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},n[e]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=p,M.materialVariant=a(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=m,M.group=g),e++,M}function l(f,d,p,v,m,g,M){M.reversedDepth===!0&&(m=-m);let b=o(f,d,p,v,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(f,d,p,v,m,g){let M=o(f,d,p,v,m,g);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function h(f,d){t.length>1&&t.sort(f||Cb),i.length>1&&i.sort(d||Fx),s.length>1&&s.sort(d||Fx)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Pb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Bx,n.set(i,[a])):s>=r.length?(a=new Bx,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ib(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new oe};break;case"SpotLight":t={position:new A,direction:new A,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new A,halfWidth:new A,halfHeight:new A};break}return n[e.id]=t,t}}}function Lb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Db=0;function Nb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ub(n){let e=new Ib,t=Lb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let s=new A,r=new Ae,a=new Ae;function o(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,M=0,b=0,_=0,R=0,E=0,y=0,S=0,P=0,C=0;c.sort(Nb);for(let U=0,z=c.length;U<z;U++){let D=c[U],H=D.color,k=D.intensity,X=D.distance,ne=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===wr?ne=D.shadow.map.texture:ne=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*k,u+=H.g*k,f+=H.b*k;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],k);C++}else if(D.isSunLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,te=t.get(D);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[p]=te,i.sunShadowMap[p]=ne;let Me=Q.getViewportCount();for(let Ne=0;Ne<Me;Ne++)i.sunShadowMatrix[v+Ne]=Q.getMatrix(Ne),i.sunShadowCascade[v+Ne]=Q._cascadeData[Ne];v+=Me,p++}i.sun[d]=q,d++}else if(D.isDirectionalLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,te=t.get(D);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=D.shadow.matrix,R++}i.directional[m]=q,m++}else if(D.isSpotLight){let q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(H).multiplyScalar(k),q.distance=X,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[M]=q;let Q=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,Q.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[M]=Q.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.spotShadow[M]=te,i.spotShadowMap[M]=ne,y++}M++}else if(D.isRectAreaLight){let q=e.get(D);q.color.copy(H).multiplyScalar(k),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=q,b++}else if(D.isPointLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let Q=D.shadow,te=t.get(D);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=D.shadow.matrix,E++}i.point[g]=q,g++}else if(D.isHemisphereLight){let q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(k),q.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[_]=q,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==M||L.rectAreaLength!==b||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==R||L.numPointShadows!==E||L.numSpotShadows!==y||L.numSpotMaps!==S||L.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=M,i.rectArea.length=b,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=M,L.rectAreaLength=b,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=R,L.numPointShadows=E,L.numSpotShadows=y,L.numSpotMaps=S,L.numLightProbes=C,i.version=Db++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let _=c[M];if(_.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(_.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function zx(n){let e=new Ub(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ob(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zx(n),e.set(s,[o])):r>=a.length?(o=new zx(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Fb=`void main() {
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
}`,zb=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],Hb=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Hx=new Ae,ic=new A,Mp=new A;function kb(n,e,t){let i=new es,s=new he,r=new he,a=new Et,o=new Yh,l=new jh,c={},h=t.maxTextureSize,u={[ms]:En,[En]:ms,[gn]:gn},f=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Fb,fragmentShader:Bb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new se(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let g=this.type;this.render=function(E,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Fg&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Bn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=g!==this.type;z&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=E.length;D<H;D++){let k=E[D],X=k.shadow;if(X===void 0){Ue("WebGLShadowMap:",k,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ne=X.getFrameExtents();s.multiply(ne),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,X.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===_o){if(k.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Bt(s.x,s.y,{format:wr,type:Pt,minFilter:wt,magFilter:wt,generateMipmaps:!1}),X.map.texture.name=k.name+".shadowMap",X.map.depthTexture=new ts(s.x,s.y,On),X.map.depthTexture.name=k.name+".shadowMapDepth",X.map.depthTexture.format=Hs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=At,X.map.depthTexture.magFilter=At}else k.isPointLight?(X.map=new rc(s.x),X.map.depthTexture=new Rl(s.x,Hi)):(X.map=new Bt(s.x,s.y),X.map.depthTexture=new ts(s.x,s.y,Hi)),X.map.depthTexture.name=k.name+".shadowMap",X.map.depthTexture.format=Hs,this.type===da?(X.map.depthTexture.compareFunction=q?np:tp,X.map.depthTexture.minFilter=wt,X.map.depthTexture.magFilter=wt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=At,X.map.depthTexture.magFilter=At);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Q=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();k.isPointLight!==!0&&X.updateMatrices(k,S);let te=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let Me=0;Me<Q;Me++){let Ne=X.getCamera(Me);if(k.isPointLight){let Z=X.camera,ye=X.matrix,we=k.distance||Z.far;we!==Z.far&&(Z.far=we,Z.updateProjectionMatrix()),ic.setFromMatrixPosition(k.matrixWorld),Z.position.copy(ic),Mp.copy(Z.position),Mp.add(zb[Me]),Z.up.copy(Hb[Me]),Z.lookAt(Mp),Z.updateMatrixWorld(),ye.makeTranslation(-ic.x,-ic.y,-ic.z),Hx.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Hx,Z.coordinateSystem,Z.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(X.map),n.clear());let Z=X.getViewport(Me);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=X.getFrustum(Me),_(y,S,Ne,k,te,this.type)}X.isPointLightShadow!==!0&&this.type===_o&&M(X,S),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,C,L)};function M(E,y){let S=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Bt(s.x,s.y,{format:wr,type:Pt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,S,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,S,d,v,null)}function b(E,y,S,P){let C=null,L=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=C.uuid,z=y.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let H=D[z];H===void 0&&(H=C.clone(),D[z]=H,y.addEventListener("dispose",R)),C=H}if(C.visible=y.visible,C.wireframe=y.wireframe,P===_o?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=S}return C}function _(E,y,S,P,C,L){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===_o)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=e.update(E),H=E.material;if(Array.isArray(H)){let k=D.groups;for(let X=0,ne=k.length;X<ne;X++){let q=k[X],Q=H[q.materialIndex];if(Q&&Q.visible){let te=b(E,Q,P,L);E.onBeforeShadow(n,E,y,S,D,te,q),n.renderBufferDirect(S,null,D,te,E,q),E.onAfterShadow(n,E,y,S,D,te,q)}}}else if(H.visible){let k=b(E,H,P,L);E.onBeforeShadow(n,E,y,S,D,k,null),n.renderBufferDirect(S,null,D,k,E,null),E.onAfterShadow(n,E,y,S,D,k,null)}}let z=E.children;for(let D=0,H=z.length;D<H;D++)_(z[D],y,S,P,C,L)}function R(E){E.target.removeEventListener("dispose",R);for(let S in c){let P=c[S],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Vb(n,e){function t(){let O=!1,$=new Et,K=null,me=new Et(0,0,0,0);return{setMask:function(ue){K!==ue&&!O&&(n.colorMask(ue,ue,ue,ue),K=ue)},setLocked:function(ue){O=ue},setClear:function(ue,pe,Fe,st,re){re===!0&&(ue*=st,pe*=st,Fe*=st),$.set(ue,pe,Fe,st),me.equals($)===!1&&(n.clearColor(ue,pe,Fe,st),me.copy($))},reset:function(){O=!1,K=null,me.set(-1,0,0,0)}}}function i(){let O=!1,$=!1,K=null,me=null,ue=null;return{setReversed:function(pe){if($!==pe){let Fe=e.get("EXT_clip_control");pe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),$=pe;let st=ue;ue=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(pe){pe?ge(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(pe){K!==pe&&!O&&(n.depthMask(pe),K=pe)},setFunc:function(pe){if($&&(pe=mx[pe]),me!==pe){switch(pe){case Nh:n.depthFunc(n.NEVER);break;case Uh:n.depthFunc(n.ALWAYS);break;case Oh:n.depthFunc(n.LESS);break;case ao:n.depthFunc(n.LEQUAL);break;case Fh:n.depthFunc(n.EQUAL);break;case Bh:n.depthFunc(n.GEQUAL);break;case zh:n.depthFunc(n.GREATER);break;case Hh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=pe}},setLocked:function(pe){O=pe},setClear:function(pe){ue!==pe&&(ue=pe,$&&(pe=1-pe),n.clearDepth(pe))},reset:function(){O=!1,K=null,me=null,ue=null,$=!1}}}function s(){let O=!1,$=null,K=null,me=null,ue=null,pe=null,Fe=null,st=null,re=null;return{setTest:function(ze){O||(ze?ge(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(ze){$!==ze&&!O&&(n.stencilMask(ze),$=ze)},setFunc:function(ze,tt,Se){(K!==ze||me!==tt||ue!==Se)&&(n.stencilFunc(ze,tt,Se),K=ze,me=tt,ue=Se)},setOp:function(ze,tt,Se){(pe!==ze||Fe!==tt||st!==Se)&&(n.stencilOp(ze,tt,Se),pe=ze,Fe=tt,st=Se)},setLocked:function(ze){O=ze},setClear:function(ze){re!==ze&&(n.clearStencil(ze),re=ze)},reset:function(){O=!1,$=null,K=null,me=null,ue=null,pe=null,Fe=null,st=null,re=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,M=null,b=null,_=null,R=null,E=null,y=null,S=new oe(0,0,0),P=0,C=!1,L=null,U=null,z=null,D=null,H=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=ne>=2);let Q=null,te={},Me=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),Z=new Et().fromArray(Me),ye=new Et().fromArray(Ne);function we(O,$,K,me){let ue=new Uint8Array(4),pe=n.createTexture();n.bindTexture(O,pe),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<K;Fe++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D($+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return pe}let Le={};Le[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(ao),Ln(!1),Ot(Vd),ge(n.CULL_FACE),hn(Bn);function ge(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function He(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function It(O,$){return f[O]!==$?(n.bindFramebuffer(O,$),f[O]=$,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=$),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=$),!0):!1}function ke(O,$){let K=p,me=!1;if(O){K=d.get($),K===void 0&&(K=[],d.set($,K));let ue=O.textures;if(K.length!==ue.length||K[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Fe=ue.length;pe<Fe;pe++)K[pe]=n.COLOR_ATTACHMENT0+pe;K.length=ue.length,me=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,me=!0);me&&n.drawBuffers(K)}function xt(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let St={[zi]:n.FUNC_ADD,[Bg]:n.FUNC_SUBTRACT,[zg]:n.FUNC_REVERSE_SUBTRACT};St[Hg]=n.MIN,St[kg]=n.MAX;let it={[pa]:n.ZERO,[Vg]:n.ONE,[Gg]:n.SRC_COLOR,[Xd]:n.SRC_ALPHA,[Yg]:n.SRC_ALPHA_SATURATE,[Vl]:n.DST_COLOR,[kl]:n.DST_ALPHA,[Wg]:n.ONE_MINUS_SRC_COLOR,[qd]:n.ONE_MINUS_SRC_ALPHA,[qg]:n.ONE_MINUS_DST_COLOR,[Xg]:n.ONE_MINUS_DST_ALPHA,[jg]:n.CONSTANT_COLOR,[Kg]:n.ONE_MINUS_CONSTANT_COLOR,[Zg]:n.CONSTANT_ALPHA,[Jg]:n.ONE_MINUS_CONSTANT_ALPHA};function hn(O,$,K,me,ue,pe,Fe,st,re,ze){if(O===Bn){m===!0&&(He(n.BLEND),m=!1);return}if(m===!1&&(ge(n.BLEND),m=!0),O!==ru){if(O!==g||ze!==C){if((M!==zi||R!==zi)&&(n.blendEquation(n.FUNC_ADD),M=zi,R=zi),ze)switch(O){case So:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xn:n.blendFunc(n.ONE,n.ONE);break;case Gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",O);break}else switch(O){case So:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gd:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",O);break}b=null,_=null,E=null,y=null,S.set(0,0,0),P=0,g=O,C=ze}return}ue=ue||$,pe=pe||K,Fe=Fe||me,($!==M||ue!==R)&&(n.blendEquationSeparate(St[$],St[ue]),M=$,R=ue),(K!==b||me!==_||pe!==E||Fe!==y)&&(n.blendFuncSeparate(it[K],it[me],it[pe],it[Fe]),b=K,_=me,E=pe,y=Fe),(st.equals(S)===!1||re!==P)&&(n.blendColor(st.r,st.g,st.b,re),S.copy(st),P=re),g=O,C=!1}function Qt(O,$){O.side===gn?He(n.CULL_FACE):ge(n.CULL_FACE);let K=O.side===En;$&&(K=!K),Ln(K),O.blending===So&&O.transparent===!1?hn(Bn):hn(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let me=O.stencilWrite;o.setTest(me),me&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ln(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ln(O){L!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),L=O)}function Ot(O){O!==Ug?(ge(n.CULL_FACE),O!==U&&(O===Vd?n.cullFace(n.BACK):O===Og?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),U=O}function _i(O){O!==z&&(X&&n.lineWidth(O),z=O)}function ln(O,$,K){O?(ge(n.POLYGON_OFFSET_FILL),(D!==$||H!==K)&&(D=$,H=K,a.getReversed()&&($=-$,K=-K),n.polygonOffset($,K))):He(n.POLYGON_OFFSET_FILL)}function Zn(O){O?ge(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Jn(O){O===void 0&&(O=n.TEXTURE0+k-1),Q!==O&&(n.activeTexture(O),Q=O)}function Qn(O,$,K){K===void 0&&(Q===null?K=n.TEXTURE0+k-1:K=Q);let me=te[K];me===void 0&&(me={type:void 0,texture:void 0},te[K]=me),(me.type!==O||me.texture!==$)&&(Q!==K&&(n.activeTexture(K),Q=K),n.bindTexture(O,$||Le[O]),me.type=O,me.texture=$)}function B(){let O=te[Q];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $n(){try{n.compressedTexImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function Dt(){try{n.compressedTexImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function Nt(){try{n.texSubImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function de(){try{n.texSubImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function Ve(){try{n.texStorage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function I(){try{n.texStorage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function T(){try{n.texImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function V(){try{n.texImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function ie(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function ee(O,$){u[O]!==$&&(n.pixelStorei(O,$),u[O]=$)}function ae(O){Z.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function fe(O){ye.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),ye.copy(O))}function j(O,$){let K=c.get($);K===void 0&&(K=new WeakMap,c.set($,K));let me=K.get(O);me===void 0&&(me=n.getUniformBlockIndex($,O.name),n.uniformBlockBinding($,me,me),K.set(O,me))}function J(O,$,K){let ue=c.get($).get(O);l[ue]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,K),l[ue]=K)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,te={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,M=null,b=null,_=null,R=null,E=null,y=null,S=new oe(0,0,0),P=0,C=!1,L=null,U=null,z=null,D=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:He,bindFramebuffer:It,drawBuffers:ke,useProgram:xt,setBlending:hn,setMaterial:Qt,setFlipSided:Ln,setCullFace:Ot,setLineWidth:_i,setPolygonOffset:ln,setScissorTest:Zn,activeTexture:Jn,bindTexture:Qn,unbindTexture:B,compressedTexImage2D:$n,compressedTexImage3D:Dt,texImage2D:T,texImage3D:V,pixelStorei:ee,getParameter:ie,updateUBOMapping:j,uniformBlockBinding:J,texStorage2D:Ve,texStorage3D:I,texSubImage2D:Nt,texSubImage3D:de,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Oe,scissor:ae,viewport:fe,reset:ce}}function Gb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):co("canvas")}function M(I,T,V){let ie=1,ee=Ve(I);if((ee.width>V||ee.height>V)&&(ie=V/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ae=Math.floor(ie*ee.width),fe=Math.floor(ie*ee.height);f===void 0&&(f=g(ae,fe));let j=T?g(ae,fe):f;return j.width=ae,j.height=fe,j.getContext("2d").drawImage(I,0,0,ae,fe),Ue("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+fe+")."),j}else return"data"in I&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function b(I){return I.generateMipmaps}function _(I){n.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,T,V,ie,ee,ae=!1){if(I!==null){if(n[I]!==void 0)return n[I];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8),V===n.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),V===n.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),T===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8),V===n.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),V===n.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(V===n.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),V===n.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let J=ae?pl:$e.getTransfer(ee);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=J===yt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),V===n.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(I,T){let V;return I?T===null||T===Hi||T===Js?V=n.DEPTH24_STENCIL8:T===On?V=n.DEPTH32F_STENCIL8:T===wo&&(V=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===Js?V=n.DEPTH_COMPONENT24:T===On?V=n.DEPTH_COMPONENT32F:T===wo&&(V=n.DEPTH_COMPONENT16),V}function S(I,T){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==At&&I.minFilter!==wt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function P(I){let T=new WeakRef(I);i.get(I).__ref=T,p.add(T),v.register(I,T,T)}function C(I){let T=i.get(I).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function L(I){z(I.target)}function U(I){D(I.target)}function z(I){I.removeEventListener("dispose",L),C(I),k(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",U),C(I),ne(I)}function H(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):z(T))}p.clear(),u.clear()}function k(I){let T=i.get(I);if(T.__webglInit===void 0)return;let V=I.source,ie=d.get(V);if(ie){let ee=ie[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&X(I),Object.keys(ie).length===0&&d.delete(V)}i.remove(I)}function X(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let V=I.source,ie=d.get(V);delete ie[T.__cacheKey],a.memory.textures--}function ne(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&z(V),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let ae=0;ae<T.__webglFramebuffer[ee].length;ae++)n.deleteFramebuffer(T.__webglFramebuffer[ee][ae]);else n.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)n.deleteFramebuffer(T.__webglFramebuffer[ee]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ie=I.textures;for(let ee=0,ae=ie.length;ee<ae;ee++){let fe=i.get(ie[ee]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(I)}let q=0;function Q(){q=0}function te(){return q}function Me(I){q=I}function Ne(){let I=q;return I>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,I}function Z(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ye(I,T){let V=i.get(I);if(I.isVideoTexture&&Gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let ie=I.image;if(ie===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function we(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Qt(V,I,T);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function Le(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Qt(V,I,T);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function ge(I,T){let V=i.get(I);if(I.version>0&&V.__version!==I.version){Ln(V,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}let He={[Sn]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[oo]:n.MIRRORED_REPEAT},It={[At]:n.NEAREST,[lu]:n.NEAREST_MIPMAP_NEAREST,[xa]:n.NEAREST_MIPMAP_LINEAR,[wt]:n.LINEAR,[Eo]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},ke={[ox]:n.NEVER,[ip]:n.ALWAYS,[lx]:n.LESS,[tp]:n.LEQUAL,[cx]:n.EQUAL,[np]:n.GEQUAL,[hx]:n.GREATER,[ux]:n.NOTEQUAL};function xt(I,T){if(T.type===On&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===wt||T.magFilter===Eo||T.magFilter===xa||T.magFilter===Ii||T.minFilter===wt||T.minFilter===Eo||T.minFilter===xa||T.minFilter===Ii)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,He[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,He[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,He[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,It[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,It[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ke[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===At||T.minFilter!==xa&&T.minFilter!==Ii||T.type===On&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function St(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),P(T));let ie=T.source,ee=d.get(ie);ee===void 0&&(ee={},d.set(ie,ee));let ae=Z(T);if(ae!==I.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[ae].usedTimes++;let fe=ee[I.__cacheKey];fe!==void 0&&(ee[I.__cacheKey].usedTimes--,fe.usedTimes===0&&X(T)),I.__cacheKey=ae,I.__webglTexture=ee[ae].texture}return V}function it(I,T,V){return Math.floor(Math.floor(I/V)/T)}function hn(I,T,V,ie){let ae=I.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,V,ie,T.data);else{ae.sort((O,$)=>O.start-$.start);let fe=0;for(let O=1;O<ae.length;O++){let $=ae[fe],K=ae[O],me=$.start+$.count,ue=it(K.start,T.width,4),pe=it($.start,T.width,4);K.start<=me+1&&ue===pe&&it(K.start+K.count-1,T.width,4)===ue?$.count=Math.max($.count,K.start+K.count-$.start):(++fe,ae[fe]=K)}ae.length=fe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let O=0,$=ae.length;O<$;O++){let K=ae[O],me=Math.floor(K.start/4),ue=Math.ceil(K.count/4),pe=me%T.width,Fe=Math.floor(me/T.width),st=ue,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(n.TEXTURE_2D,0,pe,Fe,st,re,V,ie,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function Qt(I,T,V){let ie=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=n.TEXTURE_3D);let ee=St(I,T),ae=T.source;t.bindTexture(ie,I.__webglTexture,n.TEXTURE0+V);let fe=i.get(ae);if(ae.version!==fe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let re=$e.getPrimaries($e.workingColorSpace),ze=T.colorSpace===Qs?null:$e.getPrimaries(T.colorSpace),tt=T.colorSpace===Qs||re===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let J=M(T.image,!1,s.maxTextureSize);J=Oe(T,J);let ce=r.convert(T.format,T.colorSpace),O=r.convert(T.type),$=E(T.internalFormat,ce,O,T.normalized,T.colorSpace,T.isVideoTexture);xt(ie,T);let K,me=T.mipmaps,ue=T.isVideoTexture!==!0,pe=fe.__version===void 0||ee===!0,Fe=ae.dataReady,st=S(T,J);if(T.isDepthTexture)$=y(T.format===ss,T.type),pe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,$,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,$,J.width,J.height,0,ce,O,null));else if(T.isDataTexture)if(me.length>0){ue&&pe&&t.texStorage2D(n.TEXTURE_2D,st,$,me[0].width,me[0].height);for(let re=0,ze=me.length;re<ze;re++)K=me[re],ue?Fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,ce,O,K.data):t.texImage2D(n.TEXTURE_2D,re,$,K.width,K.height,0,ce,O,K.data);T.generateMipmaps=!1}else ue?(pe&&t.texStorage2D(n.TEXTURE_2D,st,$,J.width,J.height),Fe&&hn(T,J,ce,O)):t.texImage2D(n.TEXTURE_2D,0,$,J.width,J.height,0,ce,O,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,$,me[0].width,me[0].height,J.depth);for(let re=0,ze=me.length;re<ze;re++)if(K=me[re],T.format!==Fn)if(ce!==null)if(ue){if(Fe)if(T.layerUpdates.size>0){let tt=dp(K.width,K.height,T.format,T.type);for(let Se of T.layerUpdates){let Lt=K.data.subarray(Se*tt/K.data.BYTES_PER_ELEMENT,(Se+1)*tt/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Se,K.width,K.height,1,ce,Lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,J.depth,ce,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,$,K.width,K.height,J.depth,0,K.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,J.depth,ce,O,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,$,K.width,K.height,J.depth,0,ce,O,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ue&&pe&&t.texStorage2D(n.TEXTURE_2D,st,$,me[0].width,me[0].height);for(let re=0,ze=me.length;re<ze;re++)K=me[re],T.format!==Fn?ce!==null?ue?Fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,ce,K.data):t.compressedTexImage2D(n.TEXTURE_2D,re,$,K.width,K.height,0,K.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,ce,O,K.data):t.texImage2D(n.TEXTURE_2D,re,$,K.width,K.height,0,ce,O,K.data)}else if(T.isDataArrayTexture)if(ue){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,$,J.width,J.height,J.depth),Fe)if(T.layerUpdates.size>0){let re=dp(J.width,J.height,T.format,T.type);for(let ze of T.layerUpdates){let tt=J.data.subarray(ze*re/J.data.BYTES_PER_ELEMENT,(ze+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,J.width,J.height,1,ce,O,tt)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,O,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,ce,O,J.data);else if(T.isData3DTexture)ue?(pe&&t.texStorage3D(n.TEXTURE_3D,st,$,J.width,J.height,J.depth),Fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,O,J.data)):t.texImage3D(n.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,ce,O,J.data);else if(T.isFramebufferTexture){if(pe)if(ue)t.texStorage2D(n.TEXTURE_2D,st,$,J.width,J.height);else{let re=J.width,ze=J.height;for(let tt=0;tt<st;tt++)t.texImage2D(n.TEXTURE_2D,tt,$,re,ze,0,ce,O,null),re>>=1,ze>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),J.parentNode!==re){re.appendChild(J),u.add(T),re.onpaint=ze=>{let tt=ze.changedElements;for(let Se of u)tt.includes(Se.image)&&(Se.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let tt=n.RGBA,Se=n.RGBA,Lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,tt,Se,Lt,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(ue&&pe){let re=Ve(me[0]);t.texStorage2D(n.TEXTURE_2D,st,$,re.width,re.height)}for(let re=0,ze=me.length;re<ze;re++)K=me[re],ue?Fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ce,O,K):t.texImage2D(n.TEXTURE_2D,re,$,ce,O,K);T.generateMipmaps=!1}else if(ue){if(pe){let re=Ve(J);t.texStorage2D(n.TEXTURE_2D,st,$,re.width,re.height)}Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,O,J)}else t.texImage2D(n.TEXTURE_2D,0,$,ce,O,J);b(T)&&T.mipmapsAutoUpdate===!0&&_(ie),fe.__version=ae.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ln(I,T,V){if(T.image.length!==6)return;let ie=St(I,T),ee=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+V);let ae=i.get(ee);if(ee.version!==ae.__version||ie===!0){t.activeTexture(n.TEXTURE0+V);let fe=$e.getPrimaries($e.workingColorSpace),j=T.colorSpace===Qs?null:$e.getPrimaries(T.colorSpace),J=T.colorSpace===Qs||fe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,$=[];for(let Se=0;Se<6;Se++)!ce&&!O?$[Se]=M(T.image[Se],!0,s.maxCubemapSize):$[Se]=O?T.image[Se].image:T.image[Se],$[Se]=Oe(T,$[Se]);let K=$[0],me=r.convert(T.format,T.colorSpace),ue=r.convert(T.type),pe=E(T.internalFormat,me,ue,T.normalized,T.colorSpace),Fe=T.isVideoTexture!==!0,st=ae.__version===void 0||ie===!0,re=ee.dataReady,ze=S(T,K);xt(n.TEXTURE_CUBE_MAP,T);let tt;if(T.isDepthTexture){if(pe=y(T.format===ss,T.type),st)if(Fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,K.width,K.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,K.width,K.height,0,me,ue,null)}else if(ce){Fe&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,pe,K.width,K.height);for(let Se=0;Se<6;Se++){tt=$[Se].mipmaps;for(let Lt=0;Lt<tt.length;Lt++){let Dn=tt[Lt];T.format!==Fn?me!==null?Fe?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt,0,0,Dn.width,Dn.height,me,Dn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt,pe,Dn.width,Dn.height,0,Dn.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt,0,0,Dn.width,Dn.height,me,ue,Dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt,pe,Dn.width,Dn.height,0,me,ue,Dn.data)}}}else{if(tt=T.mipmaps,Fe&&st){tt.length>0&&ze++;let Se=Ve($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,pe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(O){Fe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,$[Se].width,$[Se].height,me,ue,$[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,$[Se].width,$[Se].height,0,me,ue,$[Se].data);for(let Lt=0;Lt<tt.length;Lt++){let ur=tt[Lt].image[Se].image;Fe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt+1,0,0,ur.width,ur.height,me,ue,ur.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt+1,pe,ur.width,ur.height,0,me,ue,ur.data)}}else{Fe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me,ue,$[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,me,ue,$[Se]);for(let Lt=0;Lt<tt.length;Lt++){let Dn=tt[Lt];Fe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt+1,0,0,me,ue,Dn.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt+1,pe,me,ue,Dn.image[Se])}}}b(T)&&T.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ae.__version=ee.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ot(I,T,V,ie,ee,ae){let fe=r.convert(V.format,V.colorSpace),j=r.convert(V.type),J=E(V.internalFormat,fe,j,V.normalized,V.colorSpace),ce=i.get(T),O=i.get(V);if(O.__renderTarget=T,!ce.__hasExternalTextures){let $=Math.max(1,T.width>>ae),K=Math.max(1,T.height>>ae);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,J,$,K,T.depth,0,fe,j,null):t.texImage2D(ee,ae,J,$,K,0,fe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),de(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,O.__webglTexture,0,Nt(T)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,O.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _i(I,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let ie=T.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,ae=y(T.stencilBuffer,ee),fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(T),ae,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(T),ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ae,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,I)}else{let ie=T.textures;for(let ee=0;ee<ie.length;ee++){let ae=ie[ee],fe=r.convert(ae.format,ae.colorSpace),j=r.convert(ae.type),J=E(ae.internalFormat,fe,j,ae.normalized,ae.colorSpace);de(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(T),J,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(T),J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ln(I,T,V){let ie=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(T.depthTexture);ee.__renderTarget=T;let ae=ie?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||ae.width!==T.width||ae.height!==T.height)&&(ae.width=T.width,ae.height=T.height,T.depthTexture.needsUpdate=!0),ie?ge(T.depthTexture,0):ye(T.depthTexture,0);let fe=ee.__webglTexture,j=Nt(T),J=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ce=T.depthTexture.format===ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Hs)de(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,fe,0);else if(T.depthTexture.format===ss)de(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zn(I){let T=i.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=ie}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let ie=0;ie<6;ie++)ln(T.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?ln(T.__webglFramebuffer[0],I,0):ln(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=n.createRenderbuffer(),_i(T.__webglDepthbuffer[ie],I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ae)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),_i(T.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jn(I,T,V){let ie=i.get(I);T!==void 0&&Ot(ie.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Zn(I)}function Qn(I){let T=I.texture,V=i.get(I),ie=i.get(T);I.addEventListener("dispose",U),P(I);let ee=I.textures,ae=I.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=T.version,a.memory.textures++),ae){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[j][J]=n.createFramebuffer()}else V.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)V.__webglFramebuffer[j]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(fe)for(let j=0,J=ee.length;j<J;j++){let ce=i.get(ee[j]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&de(I)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){let J=ee[j];V.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let ce=r.convert(J.format,J.colorSpace),O=r.convert(J.type),$=E(J.internalFormat,ce,O,J.normalized,J.colorSpace,I.isXRRenderTarget===!0),K=Nt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,$,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,V.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),_i(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),xt(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Ot(V.__webglFramebuffer[j][J],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else Ot(V.__webglFramebuffer[j],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(T)?_(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let j=0,J=ee.length;j<J;j++){let ce=ee[j],O=i.get(ce),$=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,O.__webglTexture),xt($,ce),Ot(V.__webglFramebuffer,I,ce,n.COLOR_ATTACHMENT0+j,$,0),b(ce)&&_($)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,ie.__webglTexture),xt(j,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Ot(V.__webglFramebuffer[J],I,T,n.COLOR_ATTACHMENT0,j,J);else Ot(V.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,j,0);b(T)?_(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Zn(I)}function B(I){let T=I.textures;for(let V=0,ie=T.length;V<ie;V++){let ee=T[V];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let ae=R(I),fe=i.get(ee).__webglTexture;t.bindTexture(ae,fe),_(ae),t.unbindTexture()}}}let $n=[];function Dt(I){if(I.samples>0){if(de(I)===!1){let T=I.textures,V=I.width,ie=I.height,ee=n.COLOR_BUFFER_BIT,ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(I),j=T.length>1;if(j)for(let ce=0;ce<T.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ce=0;ce<T.length;ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);let O=i.get(T[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,V,ie,0,0,V,ie,ee,n.NEAREST),l===!0&&($n.length=0,$n.push(n.COLOR_ATTACHMENT0+ce),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&$n.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$n))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ce=0;ce<T.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);let O=i.get(T[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Nt(I){return Math.min(s.maxSamples,I.samples)}function de(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Gt(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Oe(I,T){let V=I.colorSpace,ie=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Tn&&V!==Qs&&($e.getTransfer(V)===yt?(ie!==Fn||ee!==wn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",V)),T}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=Me,this.setTexture2D=ye,this.setTexture2DArray=we,this.setTexture3D=Le,this.setTextureCube=ge,this.rebindTextures=Jn,this.setupRenderTarget=Qn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Zn,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=de,this.dispose=H}function Wb(n,e){function t(i,s=Qs){let r,a=$e.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===hu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jd)return n.BYTE;if(i===Kd)return n.SHORT;if(i===wo)return n.UNSIGNED_SHORT;if(i===cu)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Pt)return n.HALF_FLOAT;if(i===Qd)return n.ALPHA;if(i===$d)return n.RGB;if(i===Fn)return n.RGBA;if(i===Hs)return n.DEPTH_COMPONENT;if(i===ss)return n.DEPTH_STENCIL;if(i===fu)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===wr)return n.RG;if(i===du)return n.RG_INTEGER;if(i===pu)return n.RGBA_INTEGER;if(i===Zl||i===Jl||i===Ql||i===$l)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mu||i===gu||i===xu||i===vu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yu||i===Mu||i===_u||i===Su||i===Tu||i===ec||i===bu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yu||i===Mu)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_u)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Su)return r.COMPRESSED_R11_EAC;if(i===Tu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ec)return r.COMPRESSED_RG11_EAC;if(i===bu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eu||i===wu||i===Au||i===Ru||i===Cu||i===Pu||i===Iu||i===Lu||i===Du||i===Nu||i===Uu||i===Ou||i===Fu||i===Bu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eu)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wu)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Au)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ru)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cu)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pu)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Iu)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lu)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Du)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nu)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uu)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ou)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fu)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bu)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zu||i===Hu||i===ku)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zu)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ku)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vu||i===Gu||i===tc||i===Wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qb=`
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

}`,Ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ct({vertexShader:Xb,fragmentShader:qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new se(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rp=class extends Qi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Ap,g={},M=t.getContextAttributes(),b=null,_=null,R=[],E=[],y=new he,S=null,P=null,C=new pn;C.viewport=new Et;let L=new pn;L.viewport=new Et;let U=[C,L],z=new tu,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=R[Z];return ye===void 0&&(ye=new uo,R[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=R[Z];return ye===void 0&&(ye=new uo,R[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=R[Z];return ye===void 0&&(ye=new uo,R[Z]=ye),ye.getHandSpace()};function k(Z){let ye=E.indexOf(Z.inputSource);if(ye===-1)return;let we=R[ye];we!==void 0&&(we.update(Z.inputSource,Z.frame,c||a),we.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ne);for(let Z=0;Z<R.length;Z++){let ye=E[Z];ye!==null&&(E[Z]=null,R[Z].disconnect(ye))}D=null,H=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,_=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ne),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Le=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=M.stencil?ss:Hs,Le=M.stencil?Js:Hi);let He={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Bt(f.textureWidth,f.textureHeight,{format:Fn,type:wn,depthTexture:new ts(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Bt(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Z){for(let ye=0;ye<Z.removed.length;ye++){let we=Z.removed[ye],Le=E.indexOf(we);Le>=0&&(E[Le]=null,R[Le].disconnect(we))}for(let ye=0;ye<Z.added.length;ye++){let we=Z.added[ye],Le=E.indexOf(we);if(Le===-1){for(let He=0;He<R.length;He++)if(He>=E.length){E.push(we),Le=He;break}else if(E[He]===null){E[He]=we,Le=He;break}if(Le===-1)break}let ge=R[Le];ge&&ge.connect(we)}}function q(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ye=Z.near,we=Z.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(we=m.depthFar)),z.near=L.near=C.near=ye,z.far=L.far=C.far=we,(D!==z.near||H!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),D=z.near,H=z.far),z.layers.mask=Z.layers.mask|6,C.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let Le=Z.parent,ge=z.cameras;q(z,Le);for(let He=0;He<ge.length;He++)q(ge[He],Le);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,z,Le)};function Q(Z,ye,we){we===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(we.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=sa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Z){return g[Z]};let te=null;function Me(Z,ye){if(h=ye.getViewerPose(c||a),p=ye,h!==null){let we=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Le=!1;we.length!==z.cameras.length&&(z.cameras.length=0,Le=!0);for(let ke=0;ke<we.length;ke++){let xt=we[ke],St=null;if(d!==null)St=d.getViewport(xt);else{let hn=u.getViewSubImage(f,xt);St=hn.viewport,ke===0&&(e.setRenderTargetTextures(_,hn.colorTexture,hn.depthStencilTexture),e.setRenderTarget(_))}let it=U[ke];it===void 0&&(it=new pn,it.layers.enable(ke),it.viewport=new Et,U[ke]=it),it.matrix.fromArray(xt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(xt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(St.x,St.y,St.width,St.height),ke===0&&(z.matrix.copy(it.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Le===!0&&z.cameras.push(it)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let ke=u.getDepthInformation(we[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let ke=0;ke<we.length;ke++){let xt=we[ke].camera;if(xt){let St=g[xt];St||(St=new Cl,g[xt]=St);let it=u.getCameraImage(xt);St.sourceTexture=it}}}}for(let we=0;we<R.length;we++){let Le=E[we],ge=R[we];Le!==null&&ge!==void 0&&ge.update(Le,ye,c||a)}te&&te(Z,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),p=null}let Ne=new kx;Ne.setAnimationLoop(Me),this.setAnimationLoop=function(Z){te=Z},this.dispose=function(){}}},Yb=new Ae,Jx=new Ke;Jx.set(-1,0,0,0,1,0,0,0,1);function jb(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,hp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kb(n,e,t,i){let s={},r={};function a(M,b){let _=b.program;i.uniformBlockBinding(M,_,s[M.id])}function o(M,b){let _=s[M.id];_===void 0&&(p(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",m));let R=b.program;i.updateUBOMapping(M,R);let E=e.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let b=n.createBuffer(),_=M.__size,R=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,R),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],_=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,y=_.length;E<y;E++){let S=_[E];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],E,P,R);else h(S,E,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,b,_,R){if(f(M,b,_,R)===!0){let E=M.__offset,y=M.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){let C=y[P],L=v(C,!0);u(C,M.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function u(M,b,_){typeof M=="number"||typeof M=="boolean"?b[_]=M:M.isMatrix3?(b[_]=M.elements[0],b[_+1]=M.elements[1],b[_+2]=M.elements[2],b[_+3]=0,b[_+4]=M.elements[3],b[_+5]=M.elements[4],b[_+6]=M.elements[5],b[_+7]=0,b[_+8]=M.elements[6],b[_+9]=M.elements[7],b[_+10]=M.elements[8],b[_+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-_),_):M.toArray(b,_)}function f(M,b,_,R){let E=M.value,y=b+"_"+_;if(Array.isArray(E)){R[y]===void 0&&(R[y]=[]);let S=R[y],P=!1;for(let C=0;C<E.length;C++)d(E[C],S,C)===!0&&(P=!0);return P}return d(E,R,y)}function d(M,b,_){if(b[_]===void 0)return typeof M=="number"||typeof M=="boolean"?b[_]=M:ArrayBuffer.isView(M)?b[_]=M.slice():b[_]=M.clone(),!0;{let R=b[_];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return b[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function p(M){let b=M.uniforms,_=0,R=16;for(let y=0,S=b.length;y<S;y++){let P=Array.isArray(b[y])?b[y]:[b[y]];for(let C=0,L=P.length;C<L;C++){let U=P[C],z=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(b[y])||Array.isArray(U.value),H=_;for(let X=0,ne=z.length;X<ne;X++){let q=z[X],Q=v(q,D),te=_%R,Me=te%Q.boundary,Ne=te+Me;_+=Me,Ne!==0&&R-Ne<Q.storage&&(_+=R-Ne),X===0&&(H=_),_+=Q.storage}let k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((_-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let E=_%R;return E>0&&(_+=R-E),M.__size=_,M.__cache={},this}function v(M,b){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(M){let b=M.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var Zb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vs=null;function Jb(){return vs===null&&(vs=new Vn(Zb,16,16,wr,Pt),vs.name="DFG_LUT",vs.minFilter=wt,vs.magFilter=wt,vs.wrapS=ri,vs.wrapT=ri,vs.generateMipmaps=!1,vs.needsUpdate=!0),vs}var Zu=class{constructor(e={}){let{canvas:t=fx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=wn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,m=new Set([pu,du,Kl]),g=new Set([wn,Hi,wo,Js,hu,uu]),M=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},R=null,E=null,y=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,U=null,z=null,D=null,H=null;this._outputColorSpace=Wt;let k=0,X=0,ne=null,q=-1,Q=null,te=new Et,Me=new Et,Ne=null,Z=new oe(0),ye=0,we=t.width,Le=t.height,ge=1,He=null,It=null,ke=new Et(0,0,we,Le),xt=new Et(0,0,we,Le),St=!1,it=new es,hn=new Tl,Qt=!1,Ln=!1,Ot=new Ae,_i=new A,ln=new Et,Zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function Qn(){return ne===null?ge:1}let B=i;function $n(w,F){return t.getContext(w,F)}let Dt,Nt,de,Gt,Oe,Ve,I,T,V,ie,ee,ae,fe,j,J,ce,O,$,K,me,ue,pe,Fe;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let F="webgl2";if(B=$n(F,w),B===null)throw $n(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(w){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ge("WebGLRenderer: "+w.message),w}function st(){Dt=new lT(B),Dt.init(),ue=new Wb(B,Dt),Nt=new JS(B,Dt,e,ue),de=new Vb(B,Dt),Nt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),z=B.createFramebuffer(),D=B.createFramebuffer(),H=B.createFramebuffer(),Gt=new uT(B),Oe=new Rb,Ve=new Gb(B,Dt,de,Oe,Nt,ue,Gt),I=new oT(C),T=new d_(B),pe=new KS(B,T),V=new cT(B,T,Gt,pe),ie=new dT(B,V,T,pe,Gt),$=new fT(B,Nt,Ve),J=new QS(Oe),ee=new Ab(C,I,Dt,Nt,pe,J),ae=new jb(C,Oe),fe=new Pb,j=new Ob(Dt),O=new jS(C,I,de,ie,p,l),ce=new kb(C,ie,Nt),Fe=new Kb(B,Gt,Nt,de),K=new ZS(B,Dt,Gt),me=new hT(B,Dt,Gt),Gt.programs=ee.programs,C.capabilities=Nt,C.extensions=Dt,C.properties=Oe,C.renderLists=fe,C.shadowMap=ce,C.state=de,C.info=Gt}v!==wn&&(P=new mT(v,t.width,t.height,o,s,r));let re=new Rp(C,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w!==void 0&&(ge=w,this.setSize(we,Le,!1))},this.getSize=function(w){return w.set(we,Le)},this.setSize=function(w,F,Y=!0){if(re.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}we=w,Le=F,t.width=Math.floor(w*ge),t.height=Math.floor(F*ge),Y===!0&&(t.style.width=w+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(we*ge,Le*ge).floor()},this.setDrawingBufferSize=function(w,F,Y){we=w,Le=F,ge=Y,t.width=Math.floor(w*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(v===wn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(te)},this.getViewport=function(w){return w.copy(ke)},this.setViewport=function(w,F,Y,G){w.isVector4?ke.set(w.x,w.y,w.z,w.w):ke.set(w,F,Y,G),de.viewport(te.copy(ke).multiplyScalar(Qn()).round())},this.getScissor=function(w){return w.copy(xt)},this.setScissor=function(w,F,Y,G){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,F,Y,G),de.scissor(Me.copy(xt).multiplyScalar(Qn()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(w){de.setScissorTest(St=w)},this.setOpaqueSort=function(w){He=w},this.setTransparentSort=function(w){It=w},this.getClearColor=function(w){return w.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,Y=!0){let G=0;if(w){let W=!1;if(ne!==null){let ve=ne.texture.format;W=m.has(ve)}if(W){let ve=ne.texture.type,Ce=g.has(ve),xe=O.getClearColor(),Ee=O.getClearAlpha(),De=xe.r,Ze=xe.g,ft=xe.b;Ce?(M[0]=De,M[1]=Ze,M[2]=ft,M[3]=Ee,B.clearBufferuiv(B.COLOR,0,M)):(b[0]=De,b[1]=Ze,b[2]=ft,b[3]=Ee,B.clearBufferiv(B.COLOR,0,b))}else G|=B.COLOR_BUFFER_BIT}F&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),O.dispose(),fe.dispose(),j.dispose(),Ve.dispose(),Oe.dispose(),I.dispose(),ie.dispose(),V.dispose(),pe.dispose(),Fe.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",N0),re.removeEventListener("sessionend",U0),Xr.stop()};function ze(w){w.preventDefault(),ml("WebGLRenderer: Context Lost."),L=!0}function tt(){ml("WebGLRenderer: Context Restored."),L=!1;let w=Gt.autoReset,F=ce.enabled,Y=ce.autoUpdate,G=ce.needsUpdate,W=ce.type;st(),Gt.autoReset=w,ce.enabled=F,ce.autoUpdate=Y,ce.needsUpdate=G,ce.type=W}function Se(w){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Lt(w){let F=w.target;F.removeEventListener("dispose",Lt),Dn(F)}function Dn(w){ur(w),Oe.remove(w)}function ur(w){let F=Oe.get(w).programs;F!==void 0&&(F.forEach(function(Y){ee.releaseProgram(Y)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,Y,G,W,ve){F===null&&(F=Zn);let Ce=W.isMesh&&W.matrixWorld.determinantAffine()<0,xe=Ky(w,F,Y,G,W);de.setMaterial(G,Ce);let Ee=Y.index,De=1;if(G.wireframe===!0){if(Ee=V.getWireframeAttribute(Y),Ee===void 0)return;De=2}let Ze=Y.drawRange,ft=Y.attributes.position,Pe=Ze.start*De,dt=(Ze.start+Ze.count)*De;ve!==null&&(Pe=Math.max(Pe,ve.start*De),dt=Math.min(dt,(ve.start+ve.count)*De)),Ee!==null?(Pe=Math.max(Pe,0),dt=Math.min(dt,Ee.count)):ft!=null&&(Pe=Math.max(Pe,0),dt=Math.min(dt,ft.count));let fn=dt-Pe;if(fn<0||fn===1/0)return;pe.setup(W,G,xe,Y,Ee);let Ht,Ft=K;if(Ee!==null&&(Ht=T.get(Ee),Ft=me,Ft.setIndex(Ht)),W.isMesh)G.wireframe===!0?(de.setLineWidth(G.wireframeLinewidth*Qn()),Ft.setMode(B.LINES)):Ft.setMode(B.TRIANGLES);else if(W.isLine){let ei=G.linewidth;ei===void 0&&(ei=1),de.setLineWidth(ei*Qn()),W.isLineSegments?Ft.setMode(B.LINES):W.isLineLoop?Ft.setMode(B.LINE_LOOP):Ft.setMode(B.LINE_STRIP)}else W.isPoints?Ft.setMode(B.POINTS):W.isSprite&&Ft.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ei=W._multiDrawStarts,Ie=W._multiDrawCounts,ui=W._multiDrawCount,Tt=Ee?T.get(Ee).bytesPerElement:1,qr=Oe.get(G).currentProgram.getUniforms();for(let ti=0;ti<ui;ti++)qr.setValue(B,"_gl_DrawID",ti),Ft.render(ei[ti]/Tt,Ie[ti])}else if(W.isInstancedMesh)Ft.renderInstances(Pe,fn,W.count);else if(Y.isInstancedBufferGeometry){let ei=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ie=Math.min(Y.instanceCount,ei);Ft.renderInstances(Pe,fn,Ie)}else Ft.render(Pe,fn)};function D0(w,F,Y,G){U!==null&&w.isNodeMaterial&&U.setObject(G,w),Qt===!0&&J.setState(w,Y,!1),w.transparent===!0&&w.side===gn&&w.forceSinglePass===!1?(w.side=En,w.needsUpdate=!0,Qo(w,F,G),w.side=ms,w.needsUpdate=!0,Qo(w,F,G),w.side=gn):Qo(w,F,G)}this.compile=function(w,F,Y=null){Y===null&&(Y=w),U!==null&&U.renderStart(w,F,Y),E=j.get(Y),E.init(F),S.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),w!==Y&&w.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),Ln=this.localClippingEnabled,Qt=J.init(this.clippingPlanes,Ln),Qt===!0&&J.setGlobalState(this.clippingPlanes,F),U!==null&&ce.render(E.state.shadowsArray,Y,F);let G=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ve=W.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let xe=ve[Ce];D0(xe,Y,F,W),G.add(xe)}else D0(ve,Y,F,W),G.add(ve)}),E=S.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(w,F,Y=null){let G=this.compile(w,F,Y);return new Promise(W=>{function ve(){if(G.forEach(function(Ce){let Ee=Oe.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&G.delete(Ce)}),G.size===0){W(w);return}setTimeout(ve,10)}Dt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let nd=null;function Yy(w){nd&&nd(w)}function N0(){Xr.stop()}function U0(){Xr.start()}let Xr=new kx;Xr.setAnimationLoop(Yy),typeof self<"u"&&Xr.setContext(self),this.setAnimationLoop=function(w){nd=w,re.setAnimationLoop(w),w===null?Xr.stop():Xr.start()},re.addEventListener("sessionstart",N0),re.addEventListener("sessionend",U0),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(w,F);let Y=re.enabled===!0&&re.isPresenting===!0,G=P!==null&&(ne===null||Y)&&P.begin(C,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,F,ne),E=j.get(w,S.length),E.init(F),E.state.textureUnits=Ve.getTextureUnits(),S.push(E),Ot.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?hn.setFromArrayCamera(F):it.setFromProjectionMatrix(Ot,Bi,F.reversedDepth),Ln=this.localClippingEnabled,Qt=J.init(this.clippingPlanes,Ln),R=fe.get(w,y.length),R.init(),y.push(R),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&id(Ce,F,-1/0,C.sortObjects)}id(w,F,0,C.sortObjects),R.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&R.sort(He,It),Jn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Jn&&O.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&J.beginShadows();let W=E.state.shadowsArray;if(ce.render(W,w,F),Qt===!0&&J.endShadows(),(G&&P.hasRenderPass())===!1){let Ce=R.opaque,xe=R.transmissive;if(E.setupLights(),F.isArrayCamera){let Ee=F.cameras;if(xe.length>0)for(let De=0,Ze=Ee.length;De<Ze;De++){let ft=Ee[De];F0(Ce,xe,w,ft)}Jn&&O.render(w);for(let De=0,Ze=Ee.length;De<Ze;De++){let ft=Ee[De];O0(R,w,ft,ft.viewport)}}else xe.length>0&&F0(Ce,xe,w,F),Jn&&O.render(w),O0(R,w,F)}ne!==null&&X===0&&(Ve.updateMultisampleRenderTarget(ne),Ve.updateRenderTargetMipmap(ne)),G&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,F),pe.resetDefaultState(),q=-1,Q=null,S.pop(),S.length>0?(E=S[S.length-1],Ve.setTextureUnits(E.state.textureUnits),Qt===!0&&J.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,U!==null&&U.renderEnd()};function id(w,F,Y,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ce=F.isArrayCamera?hn:it;if(!w.frustumCulled||w.intersectsFrustum(Ce)){G&&ln.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ot);let xe=ie.update(w),Ee=w.material;Ee.visible&&R.push(w,xe,Ee,Y,ln.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ce=F.isArrayCamera?hn:it;if(!w.frustumCulled||w.intersectsFrustum(Ce)){let xe=ie.update(w),Ee=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ln.copy(w.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ln.copy(xe.boundingSphere.center)),ln.applyMatrix4(w.matrixWorld).applyMatrix4(Ot)),Array.isArray(Ee)){let De=xe.groups;for(let Ze=0,ft=De.length;Ze<ft;Ze++){let Pe=De[Ze],dt=Ee[Pe.materialIndex];dt&&dt.visible&&R.push(w,xe,dt,Y,ln.z,Pe,F)}}else Ee.visible&&R.push(w,xe,Ee,Y,ln.z,null,F)}}}let ve=w.children;for(let Ce=0,xe=ve.length;Ce<xe;Ce++)id(ve[Ce],F,Y,G)}function O0(w,F,Y,G){let{opaque:W,transmissive:ve,transparent:Ce}=w;E.setupLightsView(Y),Qt===!0&&J.setGlobalState(C.clippingPlanes,Y),G&&de.viewport(te.copy(G)),W.length>0&&eh(W,F,Y),ve.length>0&&eh(ve,F,Y),Ce.length>0&&eh(Ce,F,Y),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function F0(w,F,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Pe=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Bt(1,1,{generateMipmaps:!0,type:Pe?Pt:wn,minFilter:Ii,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let ve=E.state.transmissionRenderTarget[G.id],Ce=G.viewport||te;ve.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),Ee=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(Z),ye=C.getClearAlpha(),ye<1&&C.setClearColor(16777215,.5),C.clear(),Jn&&O.render(Y);let Ze=C.toneMapping;C.toneMapping=gs;let ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),Qt===!0&&J.setGlobalState(C.clippingPlanes,G),eh(w,Y,G),Ve.updateMultisampleRenderTarget(ve),Ve.updateRenderTargetMipmap(ve),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let dt=0,fn=F.length;dt<fn;dt++){let Ht=F[dt],{object:Ft,geometry:ei,material:Ie,group:ui}=Ht;if(Ie.side===gn&&Ft.layers.test(G.layers)){let Tt=Ie.side;Ie.side=En,Ie.needsUpdate=!0,B0(Ft,Y,G,ei,Ie,ui),Ie.side=Tt,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ve.updateMultisampleRenderTarget(ve),Ve.updateRenderTargetMipmap(ve))}C.setRenderTarget(xe,Ee,De),C.setClearColor(Z,ye),ft!==void 0&&(G.viewport=ft),C.toneMapping=Ze}function eh(w,F,Y){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ve=w.length;W<ve;W++){let Ce=w[W],{object:xe,geometry:Ee,group:De}=Ce,Ze=Ce.material;Ze.allowOverride===!0&&G!==null&&(Ze=G),xe.layers.test(Y.layers)&&B0(xe,F,Y,Ee,Ze,De)}}function B0(w,F,Y,G,W,ve){U!==null&&W.isNodeMaterial&&U.setObject(w,W),w.onBeforeRender(C,F,Y,G,W,ve),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(C,F,Y,G,w,ve),W.transparent===!0&&W.side===gn&&W.forceSinglePass===!1?(W.side=En,W.needsUpdate=!0,C.renderBufferDirect(Y,F,G,W,w,ve),W.side=ms,W.needsUpdate=!0,C.renderBufferDirect(Y,F,G,W,w,ve),W.side=gn):C.renderBufferDirect(Y,F,G,W,w,ve),w.onAfterRender(C,F,Y,G,W,ve)}function z0(w){let F=0;for(let Y of w)Y.texture!==null&&F++;return F}function Qo(w,F,Y){F.isScene!==!0&&(F=Zn);let G=Oe.get(w),W=E.state.lights,ve=E.state.shadowsArray,Ce=W.state.version,xe=ee.getParameters(w,W.state,ve,F,Y,E.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(xe),De=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=I.get(w.envMap||G.environment,Ze),G.envMapRotation=G.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",Lt),De=new Map,G.programs=De,G.programVariants=new Map);let ft=De.get(Ee);if(ft!==void 0){if(G.currentProgram===ft&&G.lightsStateVersion===Ce)return k0(w,xe),ft}else xe.uniforms=ee.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,Y,xe),w.onBeforeCompile(xe,C),ft=ee.acquireProgram(xe,Ee),De.set(Ee,ft),G.uniforms=xe.uniforms;let Pe=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=J.uniform),k0(w,xe),G.needsLights=Jy(w),G.lightsStateVersion=Ce,G.needsLights&&(Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.sunLights.value=W.state.sun,Pe.sunLightShadows.value=W.state.sunShadow,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.sunShadowMatrix.value=W.state.sunShadowMatrix,Pe.sunShadowCascade.value=W.state.sunShadowCascade,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=z0(E.state.lightProbeGridArray),G.currentProgram=ft,G.uniformsList=null,ft}function jy(w,F,Y,G,W){let ve=Oe.get(w),Ce=ve.currentProgram.id+","+G+","+W,xe=ve.programVariants.get(Ce);return xe===void 0?(xe=Qo(w,F,Y),ve.programVariants.set(Ce,xe)):(ve.currentProgram=xe,ve.uniformsList=null,ve.outputColorSpace=G,ve.toneMapping=W),xe}function H0(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Po.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function k0(w,F){let Y=Oe.get(w);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Ky(w,F,Y,G,W){F.isScene!==!0&&(F=Zn),Ve.resetTextureUnits();let ve=F.fog,Ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,xe=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:$e.workingColorSpace,Ee=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,De=I.get(G.envMap||Ce,Ee),Ze=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ft=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pe=!!Y.morphAttributes.position,dt=!!Y.morphAttributes.normal,fn=!!Y.morphAttributes.color,Ht=gs;G.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ht=C.toneMapping);let Ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ei=Ft!==void 0?Ft.length:0,Ie=Oe.get(G),ui=E.state.lights;if(Qt===!0&&(Ln===!0||w!==Q)){let $t=w===Q&&G.id===q;J.setState(G,w,$t)}let Tt=!1,qr=!1;G.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==ui.state.version||W.isBatchedMesh&&Ie.batching===!1||!W.isBatchedMesh&&Ie.batching===!0||W.isBatchedMesh&&Ie.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ie.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ie.instancing===!1||!W.isInstancedMesh&&Ie.instancing===!0||W.isSkinnedMesh&&Ie.skinning===!1||!W.isSkinnedMesh&&Ie.skinning===!0||W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null||Ie.envMap!==De||G.fog===!0&&Ie.fog!==ve||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==J.numPlanes||Ie.numIntersection!==J.numIntersection)||Ie.vertexAlphas!==Ze||Ie.vertexTangents!==ft||Ie.morphTargets!==Pe||Ie.morphNormals!==dt||Ie.morphColors!==fn||Ie.morphTargetsCount!==ei||Ie.numLightProbeGrids!==z0(E.state.lightProbeGridArray)?Tt=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==Ht)&&(qr=!0):(Tt=!0,Ie.__version=G.version);let ti=Ie.currentProgram;(Tt===!0||qr===!0)&&(ti=qr===!0?jy(G,F,W,xe,Ht):Qo(G,F,W),U&&G.isNodeMaterial&&U.onUpdateProgram(G,ti,Ie));let th=!1,fr=!1,Yr=!1,vt=ti.getUniforms(),kn=Ie.uniforms;if(de.useProgram(ti.program)&&(th=!0,fr=!0,Yr=!0),G.id!==q&&(q=G.id,fr=!0),th||Q!==w){de.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),vt.setValue(B,"projectionMatrix",w.projectionMatrix),vt.setValue(B,"viewMatrix",w.matrixWorldInverse);let Nn=vt.map.cameraPosition;Nn!==void 0&&Nn.setValue(B,_i.setFromMatrixPosition(w.matrixWorld)),Nt.logarithmicDepthBuffer&&vt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&vt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,fr=!0,Yr=!0)}if(Ie.needsLights&&(ui.state.sunShadowMap.length>0&&vt.setValue(B,"sunShadowMap",ui.state.sunShadowMap,Ve),ui.state.directionalShadowMap.length>0&&vt.setValue(B,"directionalShadowMap",ui.state.directionalShadowMap,Ve),ui.state.spotShadowMap.length>0&&vt.setValue(B,"spotShadowMap",ui.state.spotShadowMap,Ve),ui.state.pointShadowMap.length>0&&vt.setValue(B,"pointShadowMap",ui.state.pointShadowMap,Ve)),W.isSkinnedMesh){vt.setOptional(B,W,"bindMatrix"),vt.setOptional(B,W,"bindMatrixInverse");let $t=W.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),vt.setValue(B,"boneTexture",$t.boneTexture,Ve))}W.isBatchedMesh&&(vt.setOptional(B,W,"batchingTexture"),vt.setValue(B,"batchingTexture",W._matricesTexture,Ve),vt.setOptional(B,W,"batchingIdTexture"),vt.setValue(B,"batchingIdTexture",W._indirectTexture,Ve),vt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&vt.setValue(B,"batchingColorTexture",W._colorsTexture,Ve));let Yi=Y.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&$.update(W,Y,ti),(fr||Ie.receiveShadow!==W.receiveShadow)&&(Ie.receiveShadow=W.receiveShadow,vt.setValue(B,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(kn.envMapIntensity.value=F.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=Jb()),fr){if(vt.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&Zy(kn,Yr),ve&&G.fog===!0&&ae.refreshFogUniforms(kn,ve),ae.refreshMaterialUniforms(kn,G,ge,Le,E.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let $t=_,Nn=0;for(let Ps of E.state.lightProbeGridArray)Ps.texture!==null&&($t.textures[Nn]=Ps.texture,$t.min[Nn]=Ps.boundingBox.min,$t.max[Nn]=Ps.boundingBox.max,$t.resolution[Nn]=Ps.resolution,Nn++);for(let Ps in $t)$t[Ps].length=Nn;kn.probesSH.value=$t.textures,kn.probesMin.value=$t.min,kn.probesMax.value=$t.max,kn.probesResolution.value=$t.resolution}Po.upload(B,H0(Ie),kn,Ve)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Po.upload(B,H0(Ie),kn,Ve),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&vt.setValue(B,"center",W.center),vt.setValue(B,"modelViewMatrix",W.modelViewMatrix),vt.setValue(B,"normalMatrix",W.normalMatrix),vt.setValue(B,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let $t=G.uniformsGroups;for(let Nn=0,Ps=$t.length;Nn<Ps;Nn++){let G0=$t[Nn];Fe.update(G0,ti),Fe.bind(G0,ti)}}return ti}function Zy(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Jy(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,F,Y){let G=Oe.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Oe.get(w.texture).__webglTexture=F,Oe.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let Y=Oe.get(w);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,Y=0){ne=w,k=F,X=Y;let G=null,W=!1,ve=!1;if(w){let xe=Oe.get(w);if(xe.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(B.FRAMEBUFFER,xe.__webglFramebuffer),te.copy(w.viewport),Me.copy(w.scissor),Ne=w.scissorTest,de.viewport(te),de.scissor(Me),de.setScissorTest(Ne),q=-1;return}else if(xe.__webglFramebuffer===void 0)Ve.setupRenderTarget(w);else if(xe.__hasExternalTextures)Ve.rebindTextures(w,Oe.get(w.texture).__webglTexture,Oe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ze=w.depthTexture;if(xe.__boundDepthTexture!==Ze){if(Ze!==null&&Oe.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);let De=Oe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[F])?G=De[F][Y]:G=De[F],W=!0):w.samples>0&&Ve.useMultisampledRTT(w)===!1?G=Oe.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?G=De[Y]:G=De,te.copy(w.viewport),Me.copy(w.scissor),Ne=w.scissorTest}else te.copy(ke).multiplyScalar(ge).floor(),Me.copy(xt).multiplyScalar(ge).floor(),Ne=St;if(Y!==0&&(G=z),de.bindFramebuffer(B.FRAMEBUFFER,G)&&de.drawBuffers(w,G),de.viewport(te),de.scissor(Me),de.setScissorTest(Ne),W){let xe=Oe.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,Y)}else if(ve){let xe=F;for(let Ee=0;Ee<w.textures.length;Ee++){let De=Oe.get(w.textures[Ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ee,De.__webglTexture,Y,xe)}}else if(w!==null&&Y!==0){let xe=Oe.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xe.__webglTexture,Y)}q=-1};function V0(w){let F=Oe.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Nt.textureFormatReadable(w.format),F.__typeReadable=Nt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,Y,G,W,ve,Ce,xe=0){if(!(w&&w.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){de.bindFramebuffer(B.FRAMEBUFFER,Ee);try{let De=w.textures[xe],Ze=De.format,ft=De.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);let Pe=V0(De);if(Pe.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-G&&Y>=0&&Y<=w.height-W&&B.readPixels(F,Y,G,W,ue.convert(Ze),ue.convert(ft),ve)}finally{let De=ne!==null?Oe.get(ne).__webglFramebuffer:null;de.bindFramebuffer(B.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(w,F,Y,G,W,ve,Ce,xe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(F>=0&&F<=w.width-G&&Y>=0&&Y<=w.height-W){de.bindFramebuffer(B.FRAMEBUFFER,Ee);let De=w.textures[xe],Ze=De.format,ft=De.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);let Pe=V0(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(F,Y,G,W,ue.convert(Ze),ue.convert(ft),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let fn=ne!==null?Oe.get(ne).__webglFramebuffer:null;de.bindFramebuffer(B.FRAMEBUFFER,fn);let Ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await px(B,Ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(dt),B.deleteSync(Ht),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,Y=0){let G=Math.pow(2,-Y),W=Math.floor(w.image.width*G),ve=Math.floor(w.image.height*G),Ce=F!==null?F.x:0,xe=F!==null?F.y:0;Ve.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Ce,xe,W,ve),de.unbindTexture()},this.copyTextureToTexture=function(w,F,Y=null,G=null,W=0,ve=0){let Ce,xe,Ee,De,Ze,ft,Pe,dt,fn,Ht=w.isCompressedTexture?w.mipmaps[ve]:w.image;if(Y!==null)Ce=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,De=Y.min.x,Ze=Y.min.y,ft=Y.isBox3?Y.min.z:0;else{let vt=Math.pow(2,-W);Ce=Math.floor(Ht.width*vt),xe=Math.floor(Ht.height*vt),w.isDataArrayTexture?Ee=Ht.depth:w.isData3DTexture?Ee=Math.floor(Ht.depth*vt):Ee=1,De=0,Ze=0,ft=0}G!==null?(Pe=G.x,dt=G.y,fn=G.z):(Pe=0,dt=0,fn=0);let Ft=ue.convert(F.format),ei=ue.convert(F.type),Ie;F.isData3DTexture?(Ve.setTexture3D(F,0),Ie=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ve.setTexture2DArray(F,0),Ie=B.TEXTURE_2D_ARRAY):(Ve.setTexture2D(F,0),Ie=B.TEXTURE_2D),de.activeTexture(B.TEXTURE0),de.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),de.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),de.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let ui=de.getParameter(B.UNPACK_ROW_LENGTH),Tt=de.getParameter(B.UNPACK_IMAGE_HEIGHT),qr=de.getParameter(B.UNPACK_SKIP_PIXELS),ti=de.getParameter(B.UNPACK_SKIP_ROWS),th=de.getParameter(B.UNPACK_SKIP_IMAGES);de.pixelStorei(B.UNPACK_ROW_LENGTH,Ht.width),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ht.height),de.pixelStorei(B.UNPACK_SKIP_PIXELS,De),de.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),de.pixelStorei(B.UNPACK_SKIP_IMAGES,ft);let fr=w.isDataArrayTexture||w.isData3DTexture,Yr=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let vt=Oe.get(w),kn=Oe.get(F),Yi=Oe.get(vt.__renderTarget),$t=Oe.get(kn.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,Yi.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Nn=0;Nn<Ee;Nn++)fr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(w).__webglTexture,W,ft+Nn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(F).__webglTexture,ve,fn+Nn)),B.blitFramebuffer(De,Ze,De+Ce,Ze+xe,Pe,dt,Pe+Ce,dt+xe,B.DEPTH_BUFFER_BIT,B.NEAREST);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Oe.has(w)){let vt=Oe.get(w),kn=Oe.get(F);de.bindFramebuffer(B.READ_FRAMEBUFFER,D),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let Yi=0;Yi<Ee;Yi++)fr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.__webglTexture,W,ft+Yi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,W),Yr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kn.__webglTexture,ve,fn+Yi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,kn.__webglTexture,ve),W!==0?B.blitFramebuffer(De,Ze,De+Ce,Ze+xe,Pe,dt,Pe+Ce,dt+xe,B.COLOR_BUFFER_BIT,B.NEAREST):Yr?B.copyTexSubImage3D(Ie,ve,Pe,dt,fn+Yi,De,Ze,Ce,xe):B.copyTexSubImage2D(Ie,ve,Pe,dt,De,Ze,Ce,xe);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Yr?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ie,ve,Pe,dt,fn,Ce,xe,Ee,Ft,ei,Ht.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,ve,Pe,dt,fn,Ce,xe,Ee,Ft,Ht.data):B.texSubImage3D(Ie,ve,Pe,dt,fn,Ce,xe,Ee,Ft,ei,Ht):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,Pe,dt,Ce,xe,Ft,ei,Ht.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,Pe,dt,Ht.width,Ht.height,Ft,Ht.data):B.texSubImage2D(B.TEXTURE_2D,ve,Pe,dt,Ce,xe,Ft,ei,Ht);de.pixelStorei(B.UNPACK_ROW_LENGTH,ui),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tt),de.pixelStorei(B.UNPACK_SKIP_PIXELS,qr),de.pixelStorei(B.UNPACK_SKIP_ROWS,ti),de.pixelStorei(B.UNPACK_SKIP_IMAGES,th),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ie),de.unbindTexture()},this.initRenderTarget=function(w){Oe.get(w).__webglFramebuffer===void 0&&Ve.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ve.setTextureCube(w,0):w.isData3DTexture?Ve.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ve.setTexture2DArray(w,0):Ve.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){k=0,X=0,ne=null,de.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};function Cp(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Qx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let p=Qx(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Qx(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Xt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let v=h.getComponent(f,p);o.setComponent(f+u,p,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Pp(n,e){if(e===ep)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ro||e===nc){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Ro)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function ya(n){let e=new Map,t=new Map,i=n.clone();return $x(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function $x(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)$x(n.children[i],e.children[i],t)}var $u=class extends ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fp(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new zp(t)}),this.register(function(t){return new jp(t)}),this.register(function(t){return new Kp(t)}),this.register(function(t){return new Zp(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new qp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new ef(t,ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ef(t,ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Jp(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Zs.extractUrlBase(e);a=Zs.resolveURL(c,this.path)}else a=Zs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ha(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sv){try{a[ot.KHR_BINARY_GLTF]=new Qp(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new rm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:a[u]=new Up;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[u]=new $p(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[u]=new em;break;case ot.KHR_MESH_QUANTIZATION:a[u]=new tm;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function eE(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function tn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Np=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Tn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new br(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new is(h),c.distance=u;break;case"spot":c=new Fl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ms(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Up=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,i){let s=[];e.color=new oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}},Op=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Fp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(r,r)}return Promise.all(s)}},Bp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},zp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Hp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},kp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new oe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Wt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Vp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Gp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new oe().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},Wp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Xp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new oe().setRGB(r[0],r[1],r[2],Tn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Wt)),Promise.all(s)}},qp=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Yp=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},jp=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Kp=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Zp=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},ef=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Jp=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==ki.TRIANGLES&&c.mode!==ki.TRIANGLE_STRIP&&c.mode!==ki.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let v=new Ae,m=new A,g=new gt,M=new A(1,1,1),b=new pi(p.geometry,p.material,f);for(let R=0;R<f;R++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,R),l.SCALE&&M.fromBufferAttribute(l.SCALE,R),b.setMatrixAt(R,v.compose(m,g,M));let _=null;for(let R in l)if(R==="_COLOR_0"){let E=l[R];b.instanceColor=new Gs(E.array,E.itemSize,E.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(_===null){let y=b.geometry;_=new Mt,_.name=y.name;for(let S in y.attributes)_.setAttribute(S,y.attributes[S]);for(let S in y.morphAttributes)_.morphAttributes[S]=y.morphAttributes[S];y.index!==null&&_.setIndex(y.index),_.morphTargetsRelative=y.morphTargetsRelative;for(let S of y.groups)_.addGroup(S.start,S.count,S.materialIndex);y.boundingBox!==null&&(_.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(_.boundingSphere=y.boundingSphere.clone()),_.drawRange.start=y.drawRange.start,_.drawRange.count=y.drawRange.count,_.userData=Object.assign({},y.userData),b.geometry=_}let E=l[R];_.setAttribute(R,new Gs(E.array,E.itemSize,E.normalized))}Rt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},sv="glTF",oc=12,ev={JSON:1313821514,BIN:5130562},Qp=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sv)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-oc,r=new DataView(e,oc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===ev.JSON){let c=new Uint8Array(e,oc+a,o);this.content=i.decode(c)}else if(l===ev.BIN){let c=oc+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$p=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=im[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=im[h]||h.toLowerCase();if(a[h]!==void 0){let f=i.accessors[e.attributes[h]],d=Lo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let v=d.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}u(d)},o,c,Tn,f)})})}},em=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},tm=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},tf=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,p=e*c,v=p-c,m=-2*d+3*f,g=d-f,M=1-m,b=g-f+u;for(let _=0;_!==o;_++){let R=a[v+_+o],E=a[v+_+l]*h,y=a[p+_+o],S=a[p+_]*h;r[_]=M*R+b*E+m*y+g*S}return r}},tE=new gt,nm=class extends tf{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return tE.fromArray(r).normalize().toArray(r),r}},ki={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tv={9728:At,9729:wt,9984:lu,9985:Eo,9986:xa,9987:Ii},nv={33071:ri,33648:oo,10497:Sn},Ip={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},im={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nE={CUBICSPLINE:void 0,LINEAR:ia,STEP:na},Lp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iE(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new _e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ms})),n.DefaultMaterial}function Ma(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ms(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sE(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function rE(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function aE(n){let e,t=n.extensions&&n.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dp(t.attributes):e=n.indices+":"+Dp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Dp(n.targets[i]);return e}function Dp(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function sm(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oE(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lE=new Ae,rm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ha(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Ma(r,o,s),Ms(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Zs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ip[s.type],o=Lo[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Xt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ip[s.type],c=Lo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,v,m;if(d&&d!==u){let g=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,b=t.cache.get(M);b||(v=new c(o,g*d,s.count*d/h),b=new Vs(v,d/h),t.cache.add(M,b)),m=new $i(b,l,f%d/h,p)}else o===null?v=new c(s.count*l):v=new c(o,f,s.count*l),m=new Xt(v,l,p);if(s.sparse!==void 0){let g=Ip.SCALAR,M=Lo[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,R=new M(a[1],b,s.sparse.count*g),E=new c(a[2],_,s.sparse.count*l);o!==null&&(m=new Xt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,S=R.length;y<S;y++){let P=R[y];if(m.setX(P,E[y*l]),l>=2&&m.setY(P,E[y*l+1]),l>=3&&m.setZ(P,E[y*l+2]),l>=4&&m.setW(P,E[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=tv[f.magFilter]||wt,h.minFilter=tv[f.minFilter]||Ii,h.wrapS=nv[f.wrapS]||Sn,h.wrapT=nv[f.wrapT]||Sn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==At&&h.minFilter!==wt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){let g=new en(m);g.needsUpdate=!0,d(g)}),t.load(Zs.resolveURL(f,r.path),v,void 0,p)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Ms(f,a),f.userData.mimeType=a.mimeType||oE(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Mr,Gn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new po,Gn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return _e}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let u=s[ot.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new oe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Tn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Wt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=gn);let h=r.alphaMode||Lp.OPAQUE;if(h===Lp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Lp.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Kt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Kt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Kt){let u=r.emissiveFactor;o.emissive=new oe().setRGB(u[0],u[1],u[2],Tn)}return r.emissiveTexture!==void 0&&a!==Kt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ms(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ma(s,u,r),u})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return iv(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=aE(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=iv(new Mt,c,t),c.mode===ki.TRIANGLE_STRIP?f=f.then(d=>Pp(d,nc)):c.mode===ki.TRIANGLE_FAN&&(f=f.then(d=>Pp(d,Ro))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?iE(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let v=h[d],m=a[d],g,M=c[d];if(m.mode===ki.TRIANGLES||m.mode===ki.TRIANGLE_STRIP||m.mode===ki.TRIANGLE_FAN||m.mode===void 0){let b=r.isSkinnedMesh===!0,_=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");b&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=b&&_?new _l(v,M):new se(v,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ki.LINES)g=new El(v,M);else if(m.mode===ki.LINE_STRIP)g=new oa(v,M);else if(m.mode===ki.LINE_LOOP)g=new wl(v,M);else if(m.mode===ki.POINTS)g=new la(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&rE(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ms(g,r),m.extensions&&Ma(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ma(s,u[0],r),u[0];let f=new bt;r.extensions&&Ma(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new pn(Yu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Ks(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ms(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Ae;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Sl(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],v=d.target,m=v.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let b=0,_=f.length;b<_;b++){let R=f[b],E=d[b],y=p[b],S=v[b],P=m[b];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let C=i._createAnimationTracks(R,E,y,S,P);if(C)for(let L=0;L<C.length;L++)g.push(C[L])}let M=new ca(r,void 0,g);return Ms(M,s),M})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,lE)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new A().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new fo:c.length>1?h=new bt:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ms(h,r),r.extensions&&Ma(i,h,r),r.matrix!==void 0){let u=new Ae;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new bt;i.name&&(r.name=s.createUniqueName(i.name)),Ms(r,i),i.extensions&&Ma(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(ya(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Gn||f instanceof en)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Rr[r.path]===Rr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Rr[r.path]){case Rr.weights:h=qs;break;case Rr.rotation:h=Ys;break;case Rr.translation:case Rr.scale:h=Tr;break;default:i.itemSize===1?h=qs:h=Tr;break}let u=s.interpolation!==void 0?nE[s.interpolation]:ia,f=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let v=new h(l[d]+"."+Rr[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=sm(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Ys?nm:tf;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cE(n,e,t){let i=e.attributes,s=new _n;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),o.normalized){let h=sm(Lo[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new A,l=new A;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let v=sm(Lo[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new mn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function iv(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=im[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return $e.workingColorSpace!==Tn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Ms(n,e),cE(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?sE(n,e.targets,t):n})}var _s={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},hE=new Ks(-1,1,1,-1,0,1),am=class extends Mt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},uE=new am,Vi=class{constructor(e){this._mesh=new se(uE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Do=class extends Wn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=un.clone(e.uniforms),this.material=new Ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Vi(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lc=class extends Wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nf=class extends Wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var sf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new he);this._width=i.width,this._height=i.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Do(_s),this.copyPass.material.blending=Bn,this.timer=new zl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lc!==void 0&&(a instanceof lc?i=!0:a instanceof nf&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cc=class extends Wn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new oe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var rv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new oe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var No=class n extends Wn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,a,{type:Pt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Bt(r,a,{type:Pt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Bt(r,a,{type:Pt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=rv;this.highPassUniforms=un.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ct({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new he(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=un.clone(_s.uniforms),this.blendMaterial=new Ct({uniforms:this.copyUniforms,vertexShader:_s.vertexShader,fragmentShader:_s.fragmentShader,premultipliedAlpha:!0,blending:xn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new oe,this._oldClearAlpha=1,this._basic=new Kt,this._fsQuad=new Vi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ct({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ct({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};No.BlurDirectionX=new he(1,0);No.BlurDirectionY=new he(0,1);var hc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var rf=class extends Wn{constructor(){super(),this.isOutputPass=!0,this.uniforms=un.clone(hc.uniforms),this.material=new ds({name:hc.name,uniforms:this.uniforms,vertexShader:hc.vertexShader,fragmentShader:hc.fragmentShader}),this._fsQuad=new Vi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ql&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var af=class extends ks{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new mt;e.deleteAttribute("uv");let t=new _e({side:En}),i=new _e,s=new is(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new se(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new pi(e,i,6),o=new Rt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new se(e,Uo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new se(e,Uo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new se(e,Uo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new se(e,Uo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new se(e,Uo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new se(e,Uo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Uo(n){return new Ll({color:0,emissive:16777215,emissiveIntensity:n})}var uc=class n extends se{constructor(){let e=n.SkyShader,t=new Ct({name:e.name,uniforms:un.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:En,depthWrite:!1});super(new mt(1,1,1),t),this.isSky=!0}};uc.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new A},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var fc={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new he},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ae},cameraProjectionMatrixInverse:{value:new Ae},cameraWorldMatrix:{value:new Ae},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new A(-1,-1,-1)},sceneBoxMax:{value:new A(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},dc={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},of={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function av(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=fE(e),i=t.length,s=new Uint8Array(i*4);for(let a=0;a<i;++a){let o=t[a],l=2*Math.PI*o/i,c=new A(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new Vn(s,e,e);return r.wrapS=Sn,r.wrapT=Sn,r.needsUpdate=!0,r}function fE(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=a++;r++,s--}return i}var pc={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:om(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new he},cameraProjectionMatrixInverse:{value:new Ae},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function om(n,e,t){let i=dE(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let a=i[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<n-1?",":")"}`}return s}function dE(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,a=Math.pow(s/(n-1),t);i.push(new A(Math.cos(r),Math.sin(r),a))}return i}var lf=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,p=e-f,v=t-d,m,g;p>v?(m=1,g=0):(m=0,g=1);let M=p-m+h,b=v-g+h,_=p-1+2*h,R=v-1+2*h,E=l&255,y=c&255,S=this.perm[E+this.perm[y]]%12,P=this.perm[E+m+this.perm[y+g]]%12,C=this.perm[E+1+this.perm[y+1]]%12,L=.5-p*p-v*v;L<0?i=0:(L*=L,i=L*L*this._dot(this.grad3[S],p,v));let U=.5-M*M-b*b;U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[P],M,b));let z=.5-_*_-R*R;return z<0?r=0:(z*=z,r=z*z*this._dot(this.grad3[C],_,R)),70*(i+s+r)}noise3d(e,t,i){let s,r,a,o,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(i+c),d=1/6,p=(h+u+f)*d,v=h-p,m=u-p,g=f-p,M=e-v,b=t-m,_=i-g,R,E,y,S,P,C;M>=b?b>=_?(R=1,E=0,y=0,S=1,P=1,C=0):M>=_?(R=1,E=0,y=0,S=1,P=0,C=1):(R=0,E=0,y=1,S=1,P=0,C=1):b<_?(R=0,E=0,y=1,S=0,P=1,C=1):M<_?(R=0,E=1,y=0,S=0,P=1,C=1):(R=0,E=1,y=0,S=1,P=1,C=0);let L=M-R+d,U=b-E+d,z=_-y+d,D=M-S+2*d,H=b-P+2*d,k=_-C+2*d,X=M-1+3*d,ne=b-1+3*d,q=_-1+3*d,Q=h&255,te=u&255,Me=f&255,Ne=this.perm[Q+this.perm[te+this.perm[Me]]]%12,Z=this.perm[Q+R+this.perm[te+E+this.perm[Me+y]]]%12,ye=this.perm[Q+S+this.perm[te+P+this.perm[Me+C]]]%12,we=this.perm[Q+1+this.perm[te+1+this.perm[Me+1]]]%12,Le=.6-M*M-b*b-_*_;Le<0?s=0:(Le*=Le,s=Le*Le*this._dot3(this.grad3[Ne],M,b,_));let ge=.6-L*L-U*U-z*z;ge<0?r=0:(ge*=ge,r=ge*ge*this._dot3(this.grad3[Z],L,U,z));let He=.6-D*D-H*H-k*k;He<0?a=0:(He*=He,a=He*He*this._dot3(this.grad3[ye],D,H,k));let It=.6-X*X-ne*ne-q*q;return It<0?o=0:(It*=It,o=It*It*this._dot3(this.grad3[we],X,ne,q)),32*(s+r+a+o)}noise4d(e,t,i,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,f,d,p,v=(e+t+i+s)*l,m=Math.floor(e+v),g=Math.floor(t+v),M=Math.floor(i+v),b=Math.floor(s+v),_=(m+g+M+b)*c,R=m-_,E=g-_,y=M-_,S=b-_,P=e-R,C=t-E,L=i-y,U=s-S,z=P>C?32:0,D=P>L?16:0,H=C>L?8:0,k=P>U?4:0,X=C>U?2:0,ne=L>U?1:0,q=z+D+H+k+X+ne,Q=a[q][0]>=3?1:0,te=a[q][1]>=3?1:0,Me=a[q][2]>=3?1:0,Ne=a[q][3]>=3?1:0,Z=a[q][0]>=2?1:0,ye=a[q][1]>=2?1:0,we=a[q][2]>=2?1:0,Le=a[q][3]>=2?1:0,ge=a[q][0]>=1?1:0,He=a[q][1]>=1?1:0,It=a[q][2]>=1?1:0,ke=a[q][3]>=1?1:0,xt=P-Q+c,St=C-te+c,it=L-Me+c,hn=U-Ne+c,Qt=P-Z+2*c,Ln=C-ye+2*c,Ot=L-we+2*c,_i=U-Le+2*c,ln=P-ge+3*c,Zn=C-He+3*c,Jn=L-It+3*c,Qn=U-ke+3*c,B=P-1+4*c,$n=C-1+4*c,Dt=L-1+4*c,Nt=U-1+4*c,de=m&255,Gt=g&255,Oe=M&255,Ve=b&255,I=o[de+o[Gt+o[Oe+o[Ve]]]]%32,T=o[de+Q+o[Gt+te+o[Oe+Me+o[Ve+Ne]]]]%32,V=o[de+Z+o[Gt+ye+o[Oe+we+o[Ve+Le]]]]%32,ie=o[de+ge+o[Gt+He+o[Oe+It+o[Ve+ke]]]]%32,ee=o[de+1+o[Gt+1+o[Oe+1+o[Ve+1]]]]%32,ae=.6-P*P-C*C-L*L-U*U;ae<0?h=0:(ae*=ae,h=ae*ae*this._dot4(r[I],P,C,L,U));let fe=.6-xt*xt-St*St-it*it-hn*hn;fe<0?u=0:(fe*=fe,u=fe*fe*this._dot4(r[T],xt,St,it,hn));let j=.6-Qt*Qt-Ln*Ln-Ot*Ot-_i*_i;j<0?f=0:(j*=j,f=j*j*this._dot4(r[V],Qt,Ln,Ot,_i));let J=.6-ln*ln-Zn*Zn-Jn*Jn-Qn*Qn;J<0?d=0:(J*=J,d=J*J*this._dot4(r[ie],ln,Zn,Jn,Qn));let ce=.6-B*B-$n*$n-Dt*Dt-Nt*Nt;return ce<0?p=0:(ce*=ce,p=ce*ce*this._dot4(r[ee],B,$n,Dt,Nt)),27*(h+u+f+d+p)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}};var mc=class n extends Wn{constructor(e,t,i=512,s=512,r,a,o){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=av(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Bt(this.width,this.height,{type:Pt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ct({defines:Object.assign({},fc.defines),uniforms:un.clone(fc.uniforms),vertexShader:fc.vertexShader,fragmentShader:fc.fragmentShader,blending:Bn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Il,this.normalMaterial.blending=Bn,this.pdMaterial=new Ct({defines:Object.assign({},pc.defines),uniforms:un.clone(pc.uniforms),vertexShader:pc.vertexShader,fragmentShader:pc.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ct({defines:Object.assign({},dc.defines),uniforms:un.clone(dc.uniforms),vertexShader:dc.vertexShader,fragmentShader:dc.fragmentShader,blending:Bn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ct({uniforms:un.clone(_s.uniforms),vertexShader:_s.vertexShader,fragmentShader:_s.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Vl,blendDst:pa,blendEquation:zi,blendSrcAlpha:kl,blendDstAlpha:pa,blendEquationAlpha:zi}),this.blendMaterial=new Ct({uniforms:un.clone(of.uniforms),vertexShader:of.vertexShader,fragmentShader:of.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ru,blendSrc:Vl,blendDst:pa,blendEquation:zi,blendSrcAlpha:kl,blendDstAlpha:pa,blendEquationAlpha:zi}),this._fsQuad=new Vi(null),this._originalClearColor=new oe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new ts;s.format=ss,s.type=Js,this.normalRenderTarget=new Bt(this.width,this.height,{minFilter:At,magFilter:At,type:Pt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=om(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Bn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Bn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Bn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Bn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Bn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new lf,i=e*e*4,s=new Uint8Array(i);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;s[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Vn(s,e,e,Fn,wn);return r.wrapS=Sn,r.wrapT=Sn,r.needsUpdate=!0,r}};mc.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var gc={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new he(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},xc={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new he(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},cf={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new he(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var hf=class extends Wn{constructor(){super(),this._edgesRT=new Bt(1,1,{depthBuffer:!1,type:Pt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Bt(1,1,{depthBuffer:!1,type:Pt}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new en,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=wt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let i=new Image;i.src=this._getSearchTexture(),i.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new en,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=i,this._searchTexture.magFilter=At,this._searchTexture.minFilter=At,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=un.clone(gc.uniforms),this._materialEdges=new Ct({defines:Object.assign({},gc.defines),uniforms:this._uniformsEdges,vertexShader:gc.vertexShader,fragmentShader:gc.fragmentShader}),this._uniformsWeights=un.clone(xc.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Ct({defines:Object.assign({},xc.defines),uniforms:this._uniformsWeights,vertexShader:xc.vertexShader,fragmentShader:xc.fragmentShader}),this._uniformsBlend=un.clone(cf.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Ct({uniforms:this._uniformsBlend,vertexShader:cf.vertexShader,fragmentShader:cf.fragmentShader}),this._fsQuad=new Vi(null)}render(e,t,i){this._uniformsEdges.tDiffuse.value=i.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=i.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAIwCAIAAACOVPcQAACBeklEQVR42u39W4xlWXrnh/3WWvuciIzMrKxrV8/0rWbY0+SQFKcb4owIkSIFCjY9AC1BT/LYBozRi+EX+cV+8IMsYAaCwRcBwjzMiw2jAWtgwC8WR5Q8mDFHZLNHTarZGrLJJllt1W2qKrsumZWZcTvn7L3W54e1vrXX3vuciLPPORFR1XE2EomorB0nVuz//r71re/y/1eMvb4Cb3N11xV/PP/2v4UBAwJG/7H8urx6/25/Gf8O5hypMQ0EEEQwAqLfoN/Z+97f/SW+/NvcgQk4sGBJK6H7N4PFVL+K+e0N11yNfkKvwUdwdlUAXPHHL38oa15f/i/46Ih6SuMSPmLAYAwyRKn7dfMGH97jaMFBYCJUgotIC2YAdu+LyW9vvubxAP8kAL8H/koAuOKP3+q6+xGnd5kdYCeECnGIJViwGJMAkQKfDvB3WZxjLKGh8VSCCzhwEWBpMc5/kBbjawT4HnwJfhr+pPBIu7uu+OOTo9vsmtQcniMBGkKFd4jDWMSCRUpLjJYNJkM+IRzQ+PQvIeAMTrBS2LEiaiR9b/5PuT6Ap/AcfAFO4Y3dA3DFH7/VS+M8k4baEAQfMI4QfbVDDGIRg7GKaIY52qAjTAgTvGBAPGIIghOCYAUrGFNgzA7Q3QhgCwfwAnwe5vDejgG44o/fbm1C5ZlYQvQDARPAIQGxCWBM+wWl37ZQESb4gImexGMDouhGLx1Cst0Saa4b4AqO4Hk4gxo+3DHAV/nx27p3JziPM2pVgoiia5MdEzCGULprIN7gEEeQ5IQxEBBBQnxhsDb5auGmAAYcHMA9eAAz8PBol8/xij9+C4Djlim4gJjWcwZBhCBgMIIYxGAVIkH3ZtcBuLdtRFMWsPGoY9rN+HoBji9VBYdwD2ZQg4cnO7OSq/z4rU5KKdwVbFAjNojCQzTlCLPFSxtamwh2jMUcEgg2Wm/6XgErIBhBckQtGN3CzbVacERgCnfgLswhnvqf7QyAq/z4rRZm1YglYE3affGITaZsdIe2FmMIpnOCap25I6jt2kCwCW0D1uAD9sZctNGXcQIHCkINDQgc78aCr+zjtw3BU/ijdpw3zhCwcaONwBvdeS2YZKkJNJsMPf2JKEvC28RXxxI0ASJyzQCjCEQrO4Q7sFArEzjZhaFc4cdv+/JFdKULM4px0DfUBI2hIsy06BqLhGTQEVdbfAIZXYMPesq6VoCHICzUyjwInO4Y411//LYLs6TDa9wvg2CC2rElgAnpTBziThxaL22MYhzfkghz6GAs2VHbbdM91VZu1MEEpupMMwKyVTb5ij9+u4VJG/5EgEMMmFF01cFai3isRbKbzb+YaU/MQbAm2XSMoUPAmvZzbuKYRIFApbtlrfFuUGd6vq2hXNnH78ZLh/iFhsQG3T4D1ib7k5CC6vY0DCbtrohgLEIClXiGtl10zc0CnEGIhhatLBva7NP58Tvw0qE8yWhARLQ8h4+AhQSP+I4F5xoU+VilGRJs6wnS7ruti/4KvAY/CfdgqjsMy4pf8fodQO8/gnuX3f/3xi3om1/h7THr+co3x93PP9+FBUfbNUjcjEmhcrkT+8K7ml7V10Jo05mpIEFy1NmCJWx9SIKKt+EjAL4Ez8EBVOB6havuT/rByPvHXK+9zUcfcbb254+9fydJknYnRr1oGfdaiAgpxu1Rx/Rek8KISftx3L+DfsLWAANn8Hvw0/AFeAGO9DFV3c6D+CcWbL8Dj9e7f+T1k8AZv/d7+PXWM/Z+VvdCrIvuAKO09RpEEQJM0Ci6+B4xhTWr4cZNOvhktabw0ta0rSJmqz3Yw5/AKXwenod7cAhTmBSPKf6JBdvH8IP17h95pXqw50/+BFnj88fev4NchyaK47OPhhtI8RFSvAfDSNh0Ck0p2gLxGkib5NJj/JWCr90EWQJvwBzO4AHcgztwAFN1evHPUVGwfXON+0debT1YeGON9Yy9/63X+OguiwmhIhQhD7l4sMqlG3D86Suc3qWZ4rWjI1X7u0Ytw6x3rIMeIOPDprfe2XzNgyj6PahhBjO4C3e6puDgXrdg+/5l948vF3bqwZetZ+z9Rx9zdIY5pInPK4Nk0t+l52xdK2B45Qd87nM8fsD5EfUhIcJcERw4RdqqH7Yde5V7m1vhNmtedkz6EDzUMF/2jJYWbC+4fzzA/Y+/8PPH3j9dcBAPIRP8JLXd5BpAu03aziOL3VVHZzz3CXWDPWd+SH2AnxIqQoTZpo9Ckc6HIrFbAbzNmlcg8Ag8NFDDAhbJvTBZXbC94P7t68EXfv6o+21gUtPETU7bbkLxvNKRFG2+KXzvtObonPP4rBvsgmaKj404DlshFole1Glfh02fE7bYR7dZ82oTewIBGn1Md6CG6YUF26X376oevOLzx95vhUmgblI6LBZwTCDY7vMq0op5WVXgsObOXJ+1x3qaBl9j1FeLxbhU9w1F+Wiba6s1X/TBz1LnUfuYDi4r2C69f1f14BWfP+p+W2GFKuC9phcELMYRRLur9DEZTUdEH+iEqWdaM7X4WOoPGI+ZYD2+wcQ+y+ioHUZ9dTDbArzxmi/bJI9BND0Ynd6lBdve/butBw8+f/T9D3ABa3AG8W3VPX4hBin+bj8dMMmSpp5pg7fJ6xrBFE2WQQEWnV8Qg3FbAWzYfM1rREEnmvkN2o1+acG2d/9u68GDzx91v3mAjb1zkpqT21OipPKO0b9TO5W0nTdOmAQm0TObts3aBKgwARtoPDiCT0gHgwnbArzxmtcLc08HgF1asN0C4Ms/fvD5I+7PhfqyXE/b7RbbrGyRQRT9ARZcwAUmgdoz0ehJ9Fn7QAhUjhDAQSw0bV3T3WbNa59jzmiP6GsWbGXDX2ytjy8+f9T97fiBPq9YeLdBmyuizZHaqXITnXiMUEEVcJ7K4j3BFPurtB4bixW8wTpweL8DC95szWMOqucFYGsWbGU7p3TxxxefP+r+oTVktxY0v5hbq3KiOKYnY8ddJVSBxuMMVffNbxwIOERShst73HZ78DZrHpmJmH3K6sGz0fe3UUj0eyRrSCGTTc+rjVNoGzNSv05srAxUBh8IhqChiQgVNIIBH3AVPnrsnXQZbLTm8ammv8eVXn/vWpaTem5IXRlt+U/LA21zhSb9cye6jcOfCnOwhIAYXAMVTUNV0QhVha9xjgA27ODJbLbmitt3tRN80lqG6N/khgot4ZVlOyO4WNg3OIMzhIZQpUEHieg2im6F91hB3I2tubql6BYNN9Hj5S7G0G2tahslBWKDnOiIvuAEDzakDQKDNFQT6gbn8E2y4BBubM230YIpBnDbMa+y3dx0n1S0BtuG62lCCXwcY0F72T1VRR3t2ONcsmDjbmzNt9RFs2LO2hQNyb022JisaI8rAWuw4HI3FuAIhZdOGIcdjLJvvObqlpqvWTJnnQbyi/1M9O8UxWhBs//H42I0q1Yb/XPGONzcmm+ri172mHKvZBpHkJaNJz6v9jxqiklDj3U4CA2ugpAaYMWqNXsdXbmJNd9egCnJEsphXNM+MnK3m0FCJ5S1kmJpa3DgPVbnQnPGWIDspW9ozbcO4K/9LkfaQO2KHuqlfFXSbdNzcEcwoqNEFE9zcIXu9/6n/ym/BC/C3aJLzEKPuYVlbFnfhZ8kcWxV3dbv4bKl28566wD+8C53aw49lTABp9PWbsB+knfc/Li3eVizf5vv/xmvnPKg5ihwKEwlrcHqucuVcVOxEv8aH37E3ZqpZypUulrHEtIWKUr+txHg+ojZDGlwnqmkGlzcVi1dLiNSJiHjfbRNOPwKpx9TVdTn3K05DBx4psIk4Ei8aCkJahRgffk4YnEXe07T4H2RR1u27E6wfQsBDofUgjFUFnwC2AiVtA+05J2zpiDK2Oa0c5fmAecN1iJzmpqFZxqYBCYhFTCsUNEmUnIcZ6aEA5rQVhEywG6w7HSW02XfOoBlQmjwulOFQAg66SvJblrTEX1YtJ3uG15T/BH1OfOQeuR8g/c0gdpT5fx2SKbs9EfHTKdM8A1GaJRHLVIwhcGyydZsbifAFVKl5EMKNU2Hryo+06BeTgqnxzYjThVySDikbtJPieco75lYfKAJOMEZBTjoITuWHXXZVhcUDIS2hpiXHV9Ku4u44bN5OYLDOkJo8w+xJSMbhBRHEdEs9JZUCkQrPMAvaHyLkxgkEHxiNkx/x2YB0mGsQ8EUWj/stW5YLhtS5SMu+/YBbNPDCkGTUybN8krRLBGPlZkVOA0j+a1+rkyQKWGaPHPLZOkJhioQYnVZ2hS3zVxMtgC46KuRwbJNd9nV2PHgb36F194ecf/Yeu2vAFe5nm/bRBFrnY4BauE8ERmZRFUn0k8hbftiVYSKMEme2dJCJSCGYAlNqh87bXOPdUkGy24P6d1ll21MBqqx48Fvv8ZHH8HZFY7j/uAq1xMJUFqCSUlJPmNbIiNsmwuMs/q9CMtsZsFO6SprzCS1Z7QL8xCQClEelpjTduDMsmWD8S1PT152BtvmIGvUeDA/yRn83u/x0/4qxoPHjx+PXY9pqX9bgMvh/Nz9kpP4pOe1/fYf3axUiMdHLlPpZCNjgtNFAhcHEDxTumNONhHrBduW+vOyY++70WWnPXj98eA4kOt/mj/5E05l9+O4o8ePx67HFqyC+qSSnyselqjZGaVK2TadbFLPWAQ4NBhHqDCCV7OTpo34AlSSylPtIdd2AJZlyzYQrDJ5lcWGNceD80CunPLGGzsfD+7wRb95NevJI5docQ3tgCyr5bGnyaPRlmwNsFELViOOx9loebGNq2moDOKpHLVP5al2cymWHbkfzGXL7kfRl44H9wZy33tvt+PB/Xnf93e+nh5ZlU18wCiRUa9m7kib9LYuOk+hudQNbxwm0AQqbfloimaB2lM5fChex+ylMwuTbfmXQtmWlenZljbdXTLuOxjI/fDDHY4Hjx8/Hrse0zXfPFxbUN1kKqSCCSk50m0Ajtx3ub9XHBKHXESb8iO6E+qGytF4nO0OG3SXzbJlhxBnKtKyl0NwybjvYCD30aMdjgePHz8eu56SVTBbgxJMliQ3Oauwg0QHxXE2Ez/EIReLdQj42Gzb4CLS0YJD9xUx7bsi0vJi5mUbW1QzL0h0PFk17rtiIPfJk52MB48fPx67npJJwyrBa2RCCQRTbGZSPCxTPOiND4G2pYyOQ4h4jINIJh5wFU1NFZt+IsZ59LSnDqBjZ2awbOku+yInunLcd8VA7rNnOxkPHj9+PGY9B0MWJJNozOJmlglvDMXDEozdhQWbgs/U6oBanGzLrdSNNnZFjOkmbi5bNt1lX7JLLhn3vXAg9/h4y/Hg8ePHI9dzQMEkWCgdRfYykYKnkP7D4rIujsujaKPBsB54vE2TS00ccvFY/Tth7JXeq1hz+qgVy04sAJawTsvOknHfCwdyT062HA8eP348Zj0vdoXF4pilKa2BROed+9fyw9rWRXeTFXESMOanvDZfJuJaSXouQdMdDJZtekZcLLvEeK04d8m474UDuaenW44Hjx8/Xns9YYqZpszGWB3AN/4VHw+k7WSFtJ3Qicuqb/NlVmgXWsxh570xg2UwxUw3WfO6B5nOuO8aA7lnZxuPB48fPx6znm1i4bsfcbaptF3zNT78eFPtwi1OaCNOqp1x3zUGcs/PN++AGD1+fMXrSVm2baTtPhPahbPhA71wIHd2bXzRa69nG+3CraTtPivahV/55tXWg8fyRY/9AdsY8VbSdp8V7cKrrgdfM//z6ILQFtJ2nxHtwmuoB4/kf74+gLeRtvvMaBdeSz34+vifx0YG20jbfTa0C6+tHrwe//NmOG0L8EbSdp8R7cLrrQe/996O+ai3ujQOskpTNULa7jOjXXj99eCd8lHvoFiwsbTdZ0a78PrrwTvlo966pLuRtB2fFe3Cm6oHP9kNH/W2FryxtN1nTLvwRurBO+Kj3pWXHidtx2dFu/Bm68Fb81HvykuPlrb7LGkX3mw9eGs+6h1Y8MbSdjegXcguQLjmevDpTQLMxtJ2N6NdyBZu9AbrwVvwUW+LbteULUpCdqm0HTelXbhNPe8G68Gb8lFvVfYfSNuxvrTdTWoXbozAzdaDZzfkorOj1oxVxlIMlpSIlpLrt8D4hrQL17z+c3h6hU/wv4Q/utps4+bm+6P/hIcf0JwQ5oQGPBL0eKPTYEXTW+eL/2DKn73J9BTXYANG57hz1cEMviVf/4tf5b/6C5pTQkMIWoAq7hTpOJjtAM4pxKu5vg5vXeUrtI09/Mo/5H+4z+Mp5xULh7cEm2QbRP2tFIKR7WM3fPf/jZ3SWCqLM2l4NxID5zB72HQXv3jj/8mLR5xXNA5v8EbFQEz7PpRfl1+MB/hlAN65qgDn3wTgH13hK7T59bmP+NIx1SHHU84nLOITt3iVz8mNO+lPrjGAnBFqmioNn1mTyk1ta47R6d4MrX7tjrnjYUpdUbv2rVr6YpVfsGG58AG8Ah9eyUN8CX4WfgV+G8LVWPDGb+Zd4cU584CtqSbMKxauxTg+dyn/LkVgA+IR8KHtejeFKRtTmLLpxN6mYVLjYxwXf5x2VofiZcp/lwKk4wGOpYDnoIZPdg/AAbwMfx0+ge9dgZvYjuqKe4HnGnykYo5TvJbG0Vj12JagRhwKa44H95ShkZa5RyLGGdfYvG7aw1TsF6iapPAS29mNS3NmsTQZCmgTzFwgL3upCTgtBTRwvGMAKrgLn4evwin8+afJRcff+8izUGUM63GOOuAs3tJkw7J4kyoNreqrpO6cYLQeFUd7TTpr5YOTLc9RUUogUOVJQ1GYJaFLAW0oTmKyYS46ZooP4S4EON3xQ5zC8/CX4CnM4c1PE8ApexpoYuzqlP3d4S3OJP8ZDK7cKWNaTlqmgDiiHwl1YsE41w1zT4iRTm3DBqxvOUsbMKKDa/EHxagtnta072ejc3DOIh5ojvh8l3tk1JF/AV6FU6jh3U8HwEazLgdCLYSQ+MYiAI2ltomkzttUb0gGHdSUUgsIYjTzLG3mObX4FBRaYtpDVNZrih9TgTeYOBxsEnN1gOCTM8Bsw/ieMc75w9kuAT6A+/AiHGvN/+Gn4KRkiuzpNNDYhDGFndWRpE6SVfm8U5bxnSgVV2jrg6JCKmneqey8VMFgq2+AM/i4L4RUbfSi27lNXZ7R7W9RTcq/q9fk4Xw3AMQd4I5ifAZz8FcVtm9SAom/dyN4lczJQW/kC42ZrHgcCoIf1oVMKkVItmMBi9cOeNHGLqOZk+QqQmrbc5YmYgxELUUN35z2iohstgfLIFmcMV7s4CFmI74L9+EFmGsi+tGnAOD4Yk9gIpo01Y4cA43BWGygMdr4YZekG3OBIUXXNukvJS8tqa06e+lSDCtnqqMFu6hWHXCF+WaYt64m9QBmNxi7Ioy7D+fa1yHw+FMAcPt7SysFLtoG4PXAk7JOA3aAxBRqUiAdU9Yp5lK3HLSRFtOim0sa8euEt08xvKjYjzeJ2GU7YawexrnKI9tmobInjFXCewpwriY9+RR4aaezFhMhGCppKwom0ChrgFlKzyPKkGlTW1YQrE9HJqu8hKGgMc6hVi5QRq0PZxNfrYNgE64utmRv6KKHRpxf6VDUaOvNP5jCEx5q185My/7RKz69UQu2im5k4/eownpxZxNLwiZ1AZTO2ZjWjkU9uaB2HFn6Q3u0JcsSx/qV9hTEApRzeBLDJQXxYmTnq7bdLa3+uqFrxLJ5w1TehnNHx5ECvCh2g2c3hHH5YsfdaSKddztfjQ6imKFGSyFwlLzxEGPp6r5IevVjk1AMx3wMqi1NxDVjLBiPs9tbsCkIY5we5/ML22zrCScFxnNtzsr9Wcc3CnD+pYO+4VXXiDE0oc/vQQ/fDK3oPESJMYXNmJa/DuloJZkcTpcYE8lIH8Dz8DJMiynNC86Mb2lNaaqP/+L7f2fcE/yP7/Lde8xfgSOdMxvOixZf/9p3+M4hT1+F+zApxg9XfUvYjc8qX2lfOOpK2gNRtB4flpFu9FTKCp2XJRgXnX6olp1zyYjTKJSkGmLE2NjUr1bxFM4AeAAHBUFIeSLqXR+NvH/M9fOnfHzOD2vCSyQJKzfgsCh+yi/Mmc35F2fUrw7miW33W9hBD1vpuUojFphIyvg7aTeoymDkIkeW3XLHmguMzbIAJejN6B5MDrhipE2y6SoFRO/AK/AcHHZHNIfiWrEe/C6cr3f/yOvrQKB+zMM55/GQdLDsR+ifr5Fiuu+/y+M78LzOE5dsNuXC3PYvYWd8NXvphLSkJIasrlD2/HOqQ+RjcRdjKTGWYhhVUm4yxlyiGPuMsZR7sMCHUBeTuNWA7if+ifXgc/hovftHXs/DV+Fvwe+f8shzMiMcweFgBly3//vwJfg5AN4450fn1Hd1Rm1aBLu22Dy3y3H2+OqMemkbGZ4jozcDjJf6596xOLpC0eMTHbKnxLxH27uZ/bMTGs2jOaMOY4m87CfQwF0dw53oa1k80JRuz/XgS+8fX3N9Af4qPIMfzKgCp4H5TDGe9GGeFPzSsZz80SlPTxXjgwJmC45njzgt2vbQ4b4OAdUK4/vWhO8d8v6EE8fMUsfakXbPpFJeLs2ubM/qdm/la3WP91uWhxXHjoWhyRUq2iJ/+5mA73zwIIo+LoZ/SgvIRjAd1IMvvn98PfgOvAJfhhm8scAKVWDuaRaK8aQ9f7vuPDH6Bj47ZXau7rqYJ66mTDwEDU6lLbCjCK0qTXyl5mnDoeNRxanj3FJbaksTk0faXxHxLrssgPkWB9LnA/MFleXcJozzjwsUvUG0X/QCve51qkMDXp9mtcyOy3rwBfdvVJK7D6/ACSzg3RoruIq5UDeESfEmVclDxnniU82vxMLtceD0hGZWzBNPMM/jSPne2OVatiTKUpY5vY7gc0LdUAWeWM5tH+O2I66AOWw9xT2BuyRVLGdoDHUsVRXOo/c+ZdRXvFfnxWyIV4upFLCl9eAL7h8Zv0QH8Ry8pA2cHzQpGesctVA37ZtklBTgHjyvdSeKY/RZw/kJMk0Y25cSNRWSigQtlULPTw+kzuJPeYEkXjQRpoGZobYsLF79pyd1dMRHInbgFTZqNLhDqiIsTNpoex2WLcy0/X6rHcdMMQvFSd5dWA++4P7xv89deACnmr36uGlL69bRCL6BSZsS6c0TU2TKK5gtWCzgAOOwQcurqk9j8whvziZSMLcq5hbuwBEsYjopUBkqw1yYBGpLA97SRElEmx5MCInBY5vgLk94iKqSWmhIGmkJ4Bi9m4L645J68LyY4wsFYBfUg5feP/6gWWm58IEmKQM89hq7KsZNaKtP5TxxrUZZVkNmMJtjbKrGxLNEbHPJxhqy7lAmbC32ZqeF6lTaknRWcYaFpfLUBh/rwaQycCCJmW15Kstv6jRHyJFry2C1ahkkIW0LO75s61+owxK1y3XqweX9m5YLM2DPFeOjn/iiqCKJ+yKXF8t5Yl/kNsqaSCryxPq5xWTFIaP8KSW0RYxqupaUf0RcTNSSdJZGcKYdYA6kdtrtmyBckfKXwqk0pHpUHlwWaffjNRBYFPUDWa8e3Lt/o0R0CdisKDM89cX0pvRHEfM8ca4t0s2Xx4kgo91MPQJ/0c9MQYq0co8MBh7bz1fio0UUHLR4aAIOvOmoYO6kwlEVODSSTliWtOtH6sPkrtctF9ZtJ9GIerBskvhdVS5cFNv9s1BU0AbdUgdK4FG+dRnjFmDTzniRMdZO1QhzMK355vigbdkpz9P6qjUGE5J2qAcXmwJ20cZUiAD0z+pGMx6xkzJkmEf40Hr4qZfVg2XzF9YOyoV5BjzVkUJngKf8lgNYwKECEHrCNDrWZzMlflS3yBhr/InyoUgBc/lKT4pxVrrC6g1YwcceK3BmNxZcAtz3j5EIpqguh9H6wc011YN75cKDLpFDxuwkrPQmUwW4KTbj9mZTwBwLq4aQMUZbHm1rylJ46dzR0dua2n3RYCWZsiHROeywyJGR7mXKlpryyCiouY56sFkBWEnkEB/raeh/Sw4162KeuAxMQpEkzy5alMY5wamMsWKKrtW2WpEWNnReZWONKWjrdsKZarpFjqCslq773PLmEhM448Pc3+FKr1+94vv/rfw4tEcu+lKTBe4kZSdijBrykwv9vbCMPcLQTygBjzVckSLPRVGslqdunwJ4oegtFOYb4SwxNgWLCmD7T9kVjTv5YDgpo0XBmN34Z/rEHp0sgyz7lngsrm4lvMm2Mr1zNOJYJ5cuxuQxwMGJq/TP5emlb8fsQBZviK4t8hFL+zbhtlpwaRSxQRWfeETjuauPsdGxsBVdO7nmP4xvzSoT29pRl7kGqz+k26B3Oy0YNV+SXbbQas1ctC/GarskRdFpKczVAF1ZXnLcpaMuzVe6lZ2g/1ndcvOVgRG3sdUAY1bKD6achijMPdMxV4muKVorSpiDHituH7rSTs7n/4y5DhRXo4FVBN4vO/zbAcxhENzGbHCzU/98Mcx5e7a31kWjw9FCe/zNeYyQjZsWb1uc7U33pN4Mji6hCLhivqfa9Ss6xLg031AgfesA/l99m9fgvnaF9JoE6bYKmkGNK3aPbHB96w3+DnxFm4hs0drLsk7U8kf/N/CvwQNtllna0rjq61sH8L80HAuvwH1tvBy2ChqWSCaYTaGN19sTvlfzFD6n+iKTbvtayfrfe9ueWh6GJFoxLdr7V72a5ZpvHcCPDzma0wTO4EgbLyedxstO81n57LYBOBzyfsOhUKsW1J1BB5vr/tz8RyqOFylQP9Tvst2JALsC5lsH8PyQ40DV4ANzYa4dedNiKNR1s+x2wwbR7q4/4cTxqEk4LWDebfisuo36JXLiWFjOtLrlNWh3K1rRS4xvHcDNlFnNmWBBAl5SWaL3oPOfnvbr5pdjVnEaeBJSYjuLEkyLLsWhKccadmOphZkOPgVdalj2QpSmfOsADhMWE2ZBu4+EEJI4wKTAuCoC4xwQbWXBltpxbjkXJtKxxabo9e7tyhlgb6gNlSbUpMh+l/FaqzVwewGu8BW1Zx7pTpQDJUjb8tsUTW6+GDXbMn3mLbXlXJiGdggxFAoUrtPS3wE4Nk02UZG2OOzlk7fRs7i95QCLo3E0jtrjnM7SR3uS1p4qtS2nJ5OwtQVHgOvArLBFijZUV9QtSl8dAY5d0E0hM0w3HS2DpIeB6m/A1+HfhJcGUq4sOxH+x3f5+VO+Ds9rYNI7zPXOYWPrtf8bYMx6fuOAX5jzNR0PdsuON+X1f7EERxMJJoU6GkTEWBvVolVlb5lh3tKCg6Wx1IbaMDdJ+9sUCc5KC46hKGCk3IVOS4TCqdBNfUs7Kd4iXf2RjnT/LLysJy3XDcHLh/vde3x8DoGvwgsa67vBk91G5Pe/HbOe7xwym0NXbtiuuDkGO2IJDh9oQvJ4cY4vdoqLDuoH9Zl2F/ofsekn8lkuhIlhQcffUtSjytFyp++p6NiE7Rqx/lodgKVoceEp/CP4FfjrquZaTtj2AvH5K/ywpn7M34K/SsoYDAdIN448I1/0/wveW289T1/lX5xBzc8N5IaHr0XMOQdHsIkDuJFifj20pBm5jzwUv9e2FhwRsvhAbalCIuIw3bhJihY3p6nTFFIZgiSYjfTf3aXuOjmeGn4bPoGvwl+CFzTRczBIuHBEeImHc37/lGfwZR0cXzVDOvaKfNHvwe+suZ771K/y/XcBlsoN996JpBhoE2toYxOznNEOS5TJc6Id5GEXLjrWo+LEWGNpPDU4WAwsIRROu+1vM+0oW37z/MBN9kqHnSArwPfgFJ7Cq/Ai3Ie7g7ncmI09v8sjzw9mzOAEXoIHxURueaAce5V80f/DOuuZwHM8vsMb5wBzOFWM7wymTXPAEvm4vcFpZ2ut0VZRjkiP2MlmLd6DIpbGSiHOjdnUHN90hRYmhTnmvhzp1iKDNj+b7t5hi79lWGwQ+HN9RsfFMy0FXbEwhfuczKgCbyxYwBmcFhhvo/7a44v+i3XWcwDP86PzpGQYdWh7csP5dBvZ1jNzdxC8pBGuxqSW5vw40nBpj5JhMwvOzN0RWqERHMr4Lv1kWX84xLR830G3j6yqZ1a8UstTlW+qJPOZ+sZ7xZPKTJLhiNOAFd6tk+jrTH31ncLOxid8+nzRb128HhUcru/y0Wn6iT254YPC6FtVSIMoW2sk727AhvTtrWKZTvgsmckfXYZWeNRXx/3YQ2OUxLDrbHtN11IwrgXT6c8dATDwLniYwxzO4RzuQqTKSC5gAofMZ1QBK3zQ4JWobFbcvJm87FK+6JXrKahLn54m3p+McXzzYtP8VF/QpJuh1OwieElEoI1pRxPS09FBrkq2tWCU59+HdhNtTIqKm8EBrw2RTOEDpG3IKo2Y7mFdLm3ZeVjYwVw11o/oznceMve4CgMfNym/utA/d/ILMR7gpXzRy9eDsgLcgbs8O2Va1L0zzIdwGGemTBuwROHeoMShkUc7P+ISY3KH5ZZeWqO8mFTxQYeXTNuzvvK5FGPdQfuu00DwYFY9dyhctEt+OJDdnucfpmyhzUJzfsJjr29l8S0bXBfwRS9ZT26tmMIdZucch5ZboMz3Nio3nIOsYHCGoDT4kUA9MiXEp9Xsui1S8th/kbWIrMBxDGLodWUQIWcvnXy+9M23xPiSMOiRPqM+YMXkUN3gXFrZJwXGzUaMpJfyRS9ZT0lPe8TpScuRlbMHeUmlaKDoNuy62iWNTWNFYjoxFzuJs8oR+RhRx7O4SVNSXpa0ZJQ0K1LAHDQ+D9IepkMXpcsq5EVCvClBUIzDhDoyKwDw1Lc59GbTeORivugw1IcuaEOaGWdNm+Ps5fQ7/tm0DjMegq3yM3vb5j12qUId5UZD2oxDSEWOZMSqFl/W+5oynWDa/aI04tJRQ2eTXusg86SQVu/nwSYwpW6wLjlqIzwLuxGIvoAvul0PS+ZNz0/akp/pniO/8JDnGyaCkzbhl6YcqmK/69prxPqtpx2+Km9al9sjL+rwMgHw4jE/C8/HQ3m1vBuL1fldbzd8mOueVJ92syqdEY4KJjSCde3mcRw2TA6szxedn+zwhZMps0XrqEsiUjnC1hw0TELC2Ek7uAAdzcheXv1BYLagspxpzSAoZZUsIzIq35MnFQ9DOrlNB30jq3L4pkhccKUAA8/ocvN1Rzx9QyOtERs4CVsJRK/DF71kPYrxYsGsm6RMh4cps5g1DOmM54Ly1ii0Hd3Y/BMk8VWFgBVmhqrkJCPBHAolwZaWzLR9Vb7bcWdX9NyUYE+uB2BKfuaeBUcjDljbYVY4DdtsVWvzRZdWnyUzDpjNl1Du3aloAjVJTNDpcIOVVhrHFF66lLfJL1zJr9PQ2nFJSBaKoDe+sAvLufZVHVzYh7W0h/c6AAZ+7Tvj6q9j68G/cTCS/3n1vLKHZwNi+P+pS0WkZNMBMUl+LDLuiE4omZy71r3UFMwNJV+VJ/GC5ixVUkBStsT4gGKh0Gm4Oy3qvq7Lbmq24nPdDuDR9deR11XzP4vFu3TYzfnIyiSVmgizUYGqkIXNdKTY9pgb9D2Ix5t0+NHkVzCdU03suWkkVZAoCONCn0T35gAeW38de43mf97sMOpSvj4aa1KYUm58USI7Wxxes03bAZdRzk6UtbzMaCQ6IxO0dy7X+XsjoD16hpsBeGz9dfzHj+R/Hp8nCxZRqkEDTaCKCSywjiaoMJ1TITE9eg7Jqnq8HL6gDwiZb0u0V0Rr/rmvqjxKuaLCX7ZWXTvAY+uvm3z8CP7nzVpngqrJpZKwWnCUjIviYVlirlGOzPLI3SMVyp/elvBUjjDkNhrtufFFErQ8pmdSlbK16toBHlt/HV8uHMX/vEGALkV3RJREiSlopxwdMXOZPLZ+ix+kAHpMKIk8UtE1ygtquttwxNhphrIZ1IBzjGF3IIGxGcBj6q8bHJBG8T9vdsoWrTFEuebEZuVxhhClH6P5Zo89OG9fwHNjtNQTpD0TG9PJLEYqvEY6Rlxy+ZZGfL0Aj62/bnQCXp//eeM4KzfQVJbgMQbUjlMFIm6TpcfWlZje7NBSV6IsEVmumWIbjiloUzQX9OzYdo8L1wjw2PrrpimONfmfNyzKklrgnEkSzT5QWYQW40YShyzqsRmMXbvVxKtGuYyMKaU1ugenLDm5Ily4iT14fP11Mx+xJv+zZ3MvnfdFqxU3a1W/FTB4m3Qfsyc1XUcdVhDeUDZXSFHHLQj/Y5jtC7ZqM0CXGwB4bP11i3LhOvzPGygYtiUBiwQV/4wFO0majijGsafHyRLu0yG6q35cL1rOpVxr2s5cM2jJYMCdc10Aj6q/blRpWJ//+dmm5psMl0KA2+AFRx9jMe2WbC4jQxnikd4DU8TwUjRVacgdlhmr3bpddzuJ9zXqr2xnxJfzP29RexdtjDVZqzkqa6PyvcojGrfkXiJ8SEtml/nYskicv0ivlxbqjemwUjMw5evdg8fUX9nOiC/lf94Q2i7MURk9nW1MSj5j8eAyV6y5CN2S6qbnw3vdA1Iwq+XOSCl663udN3IzLnrt+us25cI1+Z83SXQUldqQq0b5XOT17bGpLd6ssN1VMPf8c+jG8L3NeCnMdF+Ra3fRa9dft39/LuZ/3vwHoHrqGmQFafmiQw6eyzMxS05K4bL9uA+SKUQzCnSDkqOGokXyJvbgJ/BHI+qvY69//4rl20NsmK2ou2dTsyIALv/91/8n3P2Aao71WFGi8KKv1fRC5+J67Q/507/E/SOshqN5TsmYIjVt+kcjAx98iz/4SaojbIV1rexE7/C29HcYD/DX4a0rBOF5VTu7omsb11L/AWcVlcVZHSsqGuXLLp9ha8I//w3Mv+T4Ew7nTBsmgapoCrNFObIcN4pf/Ob/mrvHTGqqgAupL8qWjWPS9m/31jAe4DjA+4+uCoQoT/zOzlrNd3qd4SdphFxsUvYwGWbTWtISc3wNOWH+kHBMfc6kpmpwPgHWwqaSUG2ZWWheYOGQGaHB+eQ/kn6b3pOgLV+ODSn94wDvr8Bvb70/LLuiPPEr8OGVWfDmr45PZyccEmsVXZGe1pRNX9SU5+AVQkNTIVPCHF/jGmyDC9j4R9LfWcQvfiETmgMMUCMN1uNCakkweZsowdYobiMSlnKA93u7NzTXlSfe+SVbfnPQXmg9LpYAQxpwEtONyEyaueWM4FPjjyjG3uOaFmBTWDNgBXGEiQpsaWhnAqIijB07Dlsy3fUGeP989xbWkyf+FF2SNEtT1E0f4DYYVlxFlbaSMPIRMk/3iMU5pME2SIWJvjckciebkQuIRRyhUvkHg/iUljG5kzVog5hV7vIlCuBrmlhvgPfNHQM8lCf+FEGsYbMIBC0qC9a0uuy2wLXVbLBaP5kjHokCRxapkQyzI4QEcwgYHRZBp+XEFTqXFuNVzMtjXLJgX4gAid24Hjwc4N3dtVSe+NNiwTrzH4WVUOlDobUqr1FuAgYllc8pmzoVrELRHSIW8ViPxNy4xwjBpyR55I6J220qQTZYR4guvUICJiSpr9gFFle4RcF/OMB7BRiX8sSfhpNSO3lvEZCQfLUVTKT78Ek1LRLhWN+yLyTnp8qWUZ46b6vxdRGXfHVqx3eI75YaLa4iNNiK4NOW7wPW6lhbSOF9/M9qw8e/aoB3d156qTzxp8pXx5BKAsYSTOIIiPkp68GmTq7sZtvyzBQaRLNxIZ+paozHWoLFeExIhRBrWitHCAHrCF7/thhD8JhYz84wg93QRV88wLuLY8zF8sQ36qF1J455bOlgnELfshKVxYOXKVuKx0jaj22sczTQqPqtV/XDgpswmGTWWMSDw3ssyUunLLrVPGjYRsH5ggHeHSWiV8kT33ycFSfMgkoOK8apCye0J6VW6GOYvffgU9RWsukEi2kUV2nl4dOYUzRik9p7bcA4ggdJ53LxKcEe17B1R8eqAd7dOepV8sTXf5lhejoL85hUdhDdknPtKHFhljOT+bdq0hxbm35p2nc8+Ja1Iw+tJykgp0EWuAAZYwMVwac5KzYMslhvgHdHRrxKnvhTYcfKsxTxtTETkjHO7rr3zjoV25lAQHrqpV7bTiy2aXMmUhTBnKS91jhtR3GEoF0oLnWhWNnYgtcc4N0FxlcgT7yz3TgNIKkscx9jtV1ZKpWW+Ub1tc1eOv5ucdgpx+FJy9pgbLE7xDyXb/f+hLHVGeitHOi6A7ybo3sF8sS7w7cgdk0nJaOn3hLj3uyD0Zp5pazFIUXUpuTTU18d1EPkDoX8SkmWTnVIozEdbTcZjoqxhNHf1JrSS/AcvHjZ/SMHhL/7i5z+POsTUh/8BvNfYMTA8n+yU/MlTZxSJDRStqvEuLQKWwDctMTQogUDyQRoTQG5Kc6oQRE1yV1jCA7ri7jdZyK0sYTRjCR0Hnnd+y7nHxNgTULqw+8wj0mQKxpYvhjm9uSUxg+TTy7s2GtLUGcywhXSKZN275GsqlclX90J6bRI1aouxmgL7Q0Nen5ziM80SqMIo8cSOo+8XplT/5DHNWsSUr/6lLN/QQ3rDyzLruEW5enpf7KqZoShEduuSFOV7DLX7Ye+GmXb6/hnNNqKsVXuMDFpb9Y9eH3C6NGEzuOuI3gpMH/I6e+zDiH1fXi15t3vA1czsLws0TGEtmPEJdiiFPwlwKbgLHAFk4P6ZyPdymYYHGE0dutsChQBl2JcBFlrEkY/N5bQeXQ18gjunuMfMfsBlxJSx3niO485fwO4fGD5T/+3fPQqkneWVdwnw/3bMPkW9Wbqg+iC765Zk+xcT98ibKZc2EdgHcLoF8cSOo/Oc8fS+OyEULF4g4sJqXVcmfMfsc7A8v1/yfGXmL9I6Fn5pRwZhsPv0TxFNlAfZCvG+Oohi82UC5f/2IsJo0cTOm9YrDoKhFPEUr/LBYTUNht9zelHXDqwfPCIw4owp3mOcIQcLttWXFe3VZ/j5H3cIc0G6oPbCR+6Y2xF2EC5cGUm6wKC5tGEzhsWqw5hNidUiKX5gFWE1GXh4/Qplw4sVzOmx9QxU78g3EF6wnZlEN4FzJ1QPSLEZz1KfXC7vd8ssGdIbNUYpVx4UapyFUHzJoTOo1McSkeNn1M5MDQfs4qQuhhX5vQZFw8suwWTcyYTgioISk2YdmkhehG4PkE7w51inyAGGaU+uCXADabGzJR1fn3lwkty0asIo8cROm9Vy1g0yDxxtPvHDAmpu+PKnM8Ix1wwsGw91YJqhteaWgjYBmmQiebmSpwKKzE19hx7jkzSWOm66oPbzZ8Yj6kxVSpYjVAuvLzYMCRo3oTQecOOjjgi3NQ4l9K5/hOGhNTdcWVOTrlgYNkEXINbpCkBRyqhp+LdRB3g0OU6rMfW2HPCFFMV9nSp+uB2woepdbLBuJQyaw/ZFysXrlXwHxI0b0LovEkiOpXGA1Ijagf+KUNC6rKNa9bQnLFqYNkEnMc1uJrg2u64ELPBHpkgWbmwKpJoDhMwNbbGzAp7Yg31wS2T5rGtzit59PrKhesWG550CZpHEzpv2NGRaxlNjbMqpmEIzygJqQfjypycs2pg2cS2RY9r8HUqkqdEgKTWtWTKoRvOBPDYBltja2SO0RGjy9UHtxwRjA11ujbKF+ti5cIR9eCnxUg6owidtyoU5tK4NLji5Q3HCtiyF2IqLGYsHViOXTXOYxucDqG0HyttqYAKqYo3KTY1ekyDXRAm2AWh9JmsVh/ccg9WJ2E8YjG201sPq5ULxxX8n3XLXuMInbft2mk80rRGjCGctJ8/GFdmEQ9Ug4FlE1ll1Y7jtiraqm5Fe04VV8lvSVBL8hiPrfFVd8+7QH3Qbu2ipTVi8cvSGivc9cj8yvH11YMHdNSERtuOslM97feYFOPKzGcsI4zW0YGAbTAOaxCnxdfiYUmVWslxiIblCeAYr9VYR1gM7GmoPrilunSxxeT3DN/2eBQ9H11+nk1adn6VK71+5+Jfct4/el10/7KBZfNryUunWSCPxPECk1rdOv1WVSrQmpC+Tl46YD3ikQYcpunSQgzVB2VHFhxHVGKDgMEY5GLlQnP7FMDzw7IacAWnO6sBr12u+XanW2AO0wQ8pknnFhsL7KYIqhkEPmEXFkwaN5KQphbkUmG72wgw7WSm9RiL9QT925hkjiVIIhphFS9HKI6/8QAjlpXqg9W2C0apyaVDwKQwrwLY3j6ADR13ZyUNByQXHQu6RY09Hu6zMqXRaNZGS/KEJs0cJEe9VH1QdvBSJv9h09eiRmy0V2uJcqHcShcdvbSNg5fxkenkVprXM9rDVnX24/y9MVtncvbKY706anNl3ASll9a43UiacVquXGhvq4s2FP62NGKfQLIQYu9q1WmdMfmUrDGt8eDS0cXozH/fjmUH6Jruvm50hBDSaEU/2Ru2LEN/dl006TSc/g7tfJERxGMsgDUEr104pfWH9lQaN+M4KWQjwZbVc2rZVNHsyHal23wZtIs2JJqtIc/WLXXRFCpJkfE9jvWlfFbsNQ9pP5ZBS0zKh4R0aMFj1IjTcTnvi0Zz2rt7NdvQb2mgbju1plsH8MmbnEk7KbK0b+wC2iy3aX3szW8xeZvDwET6hWZYwqTXSSG+wMETKum0Dq/q+x62gt2ua2ppAo309TRk9TPazfV3qL9H8z7uhGqGqxNVg/FKx0HBl9OVUORn8Q8Jx9gFttGQUDr3tzcXX9xGgN0EpzN9mdZ3GATtPhL+CjxFDmkeEU6x56kqZRusLzALXVqkCN7zMEcqwjmywDQ6OhyUe0Xao1Qpyncrg6wKp9XfWDsaZplElvQ/b3sdweeghorwBDlHzgk1JmMc/wiERICVy2VJFdMjFuLQSp3S0W3+sngt2njwNgLssFGVQdJ0tu0KH4ky1LW4yrbkuaA6Iy9oz/qEMMXMMDWyIHhsAyFZc2peV9hc7kiKvfULxCl9iddfRK1f8kk9qvbdOoBtOg7ZkOZ5MsGrSHsokgLXUp9y88smniwWyuFSIRVmjplga3yD8Uij5QS1ZiM4U3Qw5QlSm2bXjFe6jzzBFtpg+/YBbLAWG7OPynNjlCw65fukGNdkJRf7yM1fOxVzbxOJVocFoYIaGwH22mIQkrvu1E2nGuebxIgW9U9TSiukPGU+Lt++c3DJPKhyhEEbXCQLUpae2exiKy6tMPe9mDRBFCEMTWrtwxN8qvuGnt6MoihKWS5NSyBhbH8StXoAz8PLOrRgLtOT/+4vcu+7vDLnqNvztOq7fmd8sMmY9Xzn1zj8Dq8+XVdu2Nv0IIySgEdQo3xVHps3Q5i3fLFsV4aiqzAiBhbgMDEd1uh8qZZ+lwhjkgokkOIv4xNJmyncdfUUzgB4oFMBtiu71Xumpz/P+cfUP+SlwFExwWW62r7b+LSPxqxn/gvMZ5z9C16t15UbNlq+jbGJtco7p8wbYlL4alSyfWdeuu0j7JA3JFNuVAwtst7F7FhWBbPFNKIUORndWtLraFLmMu7KFVDDOzqkeaiN33YAW/r76wR4XDN/yN1z7hejPau06EddkS/6XThfcz1fI/4K736fO48vlxt2PXJYFaeUkFS8U15XE3428xdtn2kc8GQlf1vkIaNRRnOMvLTWrZbElEHeLWi1o0dlKPAh1MVgbbVquPJ5+Cr8LU5/H/+I2QlHIU2ClXM9G8v7Rr7oc/hozfUUgsPnb3D+I+7WF8kNO92GY0SNvuxiE+2Bt8prVJTkzE64sfOstxuwfxUUoyk8VjcTlsqe2qITSFoSj6Epd4KsT6BZOWmtgE3hBfir8IzZDwgV4ZTZvD8VvPHERo8v+vL1DASHTz/i9OlKueHDjK5Rnx/JB1Vb1ioXdBra16dmt7dgik10yA/FwJSVY6XjA3oy4SqM2frqDPPSRMex9qs3XQtoWxMj7/Er8GWYsXgjaVz4OYumP2+9kbxvny/6kvWsEBw+fcb5bInc8APdhpOSs01tEqIkoiZjbAqKMruLbJYddHuHFRIyJcbdEdbl2sVLaySygunutBg96Y2/JjKRCdyHV+AEFtTvIpbKIXOamknYSiB6KV/0JetZITgcjjk5ZdaskBtWO86UF0ap6ozGXJk2WNiRUlCPFir66lzdm/SLSuK7EUdPz8f1z29Skq6F1fXg8+5UVR6bszncP4Tn4KUkkdJ8UFCY1zR1i8RmL/qQL3rlei4THG7OODlnKko4oI01kd3CaM08Ia18kC3GNoVaO9iDh+hWxSyTXFABXoau7Q6q9OxYg/OVEMw6jdbtSrJ9cBcewGmaZmg+bvkUnUUaGr+ZfnMH45Ivevl61hMcXsxYLFTu1hTm2zViCp7u0o5l+2PSUh9bDj6FgYypufBDhqK2+oXkiuHFHR3zfj+9PtA8oR0xnqX8qn+sx3bFODSbbF0X8EUvWQ8jBIcjo5bRmLOljDNtcqNtOe756h3l0VhKa9hDd2l1eqmsnh0MNMT/Cqnx6BInumhLT8luljzQ53RiJeA/0dxe5NK0o2fA1+GLXr6eNQWHNUOJssQaTRlGpLHKL9fD+IrQzTOMZS9fNQD4AnRNVxvTdjC+fJdcDDWQcyB00B0t9BDwTxXgaAfzDZ/DBXzRnfWMFRwuNqocOmX6OKNkY63h5n/fFcB28McVHqnXZVI27K0i4rDLNE9lDKV/rT+udVbD8dFFu2GGZ8mOt0kAXcoX3ZkIWVtw+MNf5NjR2FbivROHmhV1/pj2egv/fMGIOWTIWrV3Av8N9imV9IWml36H6cUjqEWNv9aNc+veb2sH46PRaHSuMBxvtW+twxctq0z+QsHhux8Q7rCY4Ct8lqsx7c6Sy0dl5T89rIeEuZKoVctIk1hNpfavER6yyH1Vvm3MbsUHy4ab4hWr/OZPcsRBphnaV65/ZcdYPNNwsjN/djlf9NqCw9U5ExCPcdhKxUgLSmfROpLp4WSUr8ojdwbncbvCf+a/YzRaEc6QOvXcGO256TXc5Lab9POvB+AWY7PigWYjzhifbovuunzRawsO24ZqQQAqguBtmpmPB7ysXJfyDDaV/aPGillgz1MdQg4u5MYaEtBNNHFjkRlSpd65lp4hd2AVPTfbV7FGpyIOfmNc/XVsPfg7vzaS/3nkvLL593ANLvMuRMGpQIhiF7kUEW9QDpAUbTWYBcbp4WpacHHY1aacqQyjGZS9HI3yCBT9kUZJhVOD+zUDvEH9ddR11fzPcTDQ5TlgB0KwqdXSavk9BC0pKp0WmcuowSw07VXmXC5guzSa4p0UvRw2lbDiYUx0ExJJRzWzi6Gm8cnEkfXXsdcG/M/jAJa0+bmCgdmQ9CYlNlSYZOKixmRsgiFxkrmW4l3KdFKv1DM8tk6WxPYJZhUUzcd8Kdtgrw/gkfXXDT7+avmfVak32qhtkg6NVdUS5wgkru1YzIkSduTW1FDwVWV3JQVJVuieTc0y4iDpFwc7/BvSalvKdQM8sv662cevz/+8sQVnjVAT0W2wLllw1JiMhJRxgDjCjLQsOzSFSgZqx7lAW1JW0e03yAD3asC+GD3NbQhbe+mN5GXH1F83KDOM4n/e5JIuH4NpdQARrFPBVptUNcjj4cVMcFSRTE2NpR1LEYbYMmfWpXgP9KejaPsLUhuvLCsVXznAG9dfx9SR1ud/3hZdCLHb1GMdPqRJgqDmm76mHbvOXDtiO2QPUcKo/TWkQ0i2JFXpBoo7vij1i1Lp3ADAo+qvG3V0rM//vFnnTE4hxd5Ka/Cor5YEdsLVJyKtDgVoHgtW11pWSjolPNMnrlrVj9Fv2Qn60twMwKPqr+N/wvr8z5tZcDsDrv06tkqyzESM85Ycv6XBWA2birlNCXrI6VbD2lx2L0vQO0QVTVVLH4SE67fgsfVXv8n7sz7/85Z7cMtbE6f088wSaR4kCkCm10s6pKbJhfqiUNGLq+0gLWC6eUAZFPnLjwqtKd8EwGvWX59t7iPW4X/eAN1svgRVSY990YZg06BD1ohLMtyFTI4pKTJsS9xREq9EOaPWiO2gpms7397x6nQJkbh+Fz2q/rqRROX6/M8bJrqlVW4l6JEptKeUFuMYUbtCQ7CIttpGc6MY93x1r1vgAnRXvY5cvwWPqb9uWQm+lP95QxdNMeWhOq1x0Db55C7GcUv2ZUuN6n8iKzsvOxibC//Yfs9Na8r2Rlz02vXXDT57FP/zJi66/EJSmsJKa8QxnoqW3VLQ+jZVUtJwJ8PNX1NQCwfNgdhhHD9on7PdRdrdGPF28rJr1F+3LBdeyv+8yYfLoMYet1vX4upNAjVvwOUWnlNXJXlkzk5Il6kqeoiL0C07qno+/CYBXq/+utlnsz7/Mzvy0tmI4zm4ag23PRN3t/CWryoUVJGm+5+K8RJ0V8Hc88/XHUX/HfiAq7t+BH+x6v8t438enWmdJwFA6ZINriLGKv/95f8lT9/FnyA1NMVEvQyaXuu+gz36f/DD73E4pwqpLcvm/o0Vle78n//+L/NPvoefp1pTJye6e4A/D082FERa5/opeH9zpvh13cNm19/4v/LDe5xMWTi8I0Ta0qKlK27AS/v3/r+/x/2GO9K2c7kVMonDpq7//jc5PKCxeNPpFVzaRr01wF8C4Pu76hXuX18H4LduTr79guuFD3n5BHfI+ZRFhY8w29TYhbbLi/bvBdqKE4fUgg1pBKnV3FEaCWOWyA+m3WpORZr/j+9TKJtW8yBTF2/ZEODI9/QavHkVdGFp/Pjn4Q+u5hXapsP5sOH+OXXA1LiKuqJxiMNbhTkbdJTCy4llEt6NnqRT4dhg1V3nbdrm6dYMecA1yTOL4PWTE9L5VzPFlLBCvlG58AhehnN4uHsAYinyJ+AZ/NkVvELbfOBUuOO5syBIEtiqHU1k9XeISX5bsimrkUUhnGDxourN8SgUsCZVtKyGbyGzHXdjOhsAvOAswSRyIBddRdEZWP6GZhNK/yjwew9ehBo+3jEADu7Ay2n8mDc+TS7awUHg0OMzR0LABhqLD4hJEh/BEGyBdGlSJoXYXtr+3HS4ijzVpgi0paWXtdruGTknXBz+11qT1Q2inxaTzQCO46P3lfLpyS4fou2PH/PupwZgCxNhGlj4IvUuWEsTkqMWm6i4xCSMc9N1RDQoCVcuGItJ/MRWefais+3synowi/dESgJjkilnWnBTGvRWmaw8oR15257t7CHmCf8HOn7cwI8+NQBXMBEmAa8PMRemrNCEhLGEhDQKcGZWS319BX9PFBEwGTbRBhLbDcaV3drFcDqk5kCTd2JF1Wp0HraqBx8U0wwBTnbpCadwBA/gTH/CDrcCs93LV8E0YlmmcyQRQnjBa8JESmGUfIjK/7fkaDJpmD2QptFNVJU1bbtIAjjWQizepOKptRjbzR9Kag6xZmMLLjHOtcLT3Tx9o/0EcTT1XN3E45u24AiwEypDJXihKjQxjLprEwcmRKclaDNZCVqr/V8mYWyFADbusiY5hvgFoU2vio49RgJLn5OsReRFN6tabeetiiy0V7KFHT3HyZLx491u95sn4K1QQSPKM9hNT0wMVvAWbzDSVdrKw4zRjZMyJIHkfq1VAVCDl/bUhNKlGq0zGr05+YAceXVPCttVk0oqjVwMPt+BBefx4yPtGVkUsqY3CHDPiCM5ngupUwCdbkpd8kbPrCWHhkmtIKLEetF2499eS1jZlIPGYnlcPXeM2KD9vLS0bW3ktYNqUllpKLn5ZrsxlIzxvDu5eHxzGLctkZLEY4PgSOg2IUVVcUONzUDBEpRaMoXNmUc0tFZrTZquiLyKxrSm3DvIW9Fil+AkhXu5PhEPx9mUNwqypDvZWdKlhIJQY7vn2OsnmBeOWnYZ0m1iwbbw1U60by5om47iHRV6fOgzjMf/DAZrlP40Z7syxpLK0lJ0gqaAK1c2KQKu7tabTXkLFz0sCftuwX++MyNeNn68k5Buq23YQhUh0SNTJa1ioQ0p4nUG2y0XilF1JqODqdImloPS4Bp111DEWT0jJjVv95uX9BBV7eB3bUWcu0acSVM23YZdd8R8UbQUxJ9wdu3oMuhdt929ME+mh6JXJ8di2RxbTi6TbrDquqV4aUKR2iwT6aZbyOwEXN3DUsWr8Hn4EhwNyHuXHh7/pdaUjtR7vnDh/d8c9xD/s5f501eQ1+CuDiCvGhk1AN/4Tf74RfxPwD3toLarR0zNtsnPzmS64KIRk861dMWCU8ArasG9T9H0ZBpsDGnjtAOM2+/LuIb2iIUGXNgl5ZmKD/Tw8TlaAuihaFP5yrw18v4x1898zIdP+DDAX1bM3GAMvPgRP/cJn3zCW013nrhHkrITyvYuwOUkcHuKlRSW5C6rzIdY4ppnF7J8aAJbQepgbJYBjCY9usGXDKQxq7RZfh9eg5d1UHMVATRaD/4BHK93/1iAgYZ/+jqPn8Dn4UExmWrpa3+ZOK6MvM3bjwfzxNWA2dhs8+51XHSPJiaAhGSpWevEs5xHLXcEGFXYiCONySH3fPWq93JIsBiSWvWyc3CAN+EcXoT7rCSANloPPoa31rt/5PUA/gp8Q/jDD3hyrjzlR8VkanfOvB1XPubt17vzxAfdSVbD1pzAnfgyF3ycadOTOTXhpEUoLC1HZyNGW3dtmjeXgr2r56JNmRwdNNWaQVBddd6rh4MhviEB9EFRD/7RGvePvCbwAL4Mx/D6M541hHO4D3e7g6PafdcZVw689z7NGTwo5om7A8sPhccT6qKcl9NJl9aM/9kX+e59Hh1yPqGuCCZxuITcsmNaJ5F7d0q6J3H48TO1/+M57085q2icdu2U+W36Ldllz9Agiv4YGljoEN908EzvDOrBF98/vtJwCC/BF2AG75xxEmjmMIcjxbjoaxqOK3/4hPOZzhMPBpYPG44CM0dTVm1LjLtUWWVz1Bcf8tEx0zs8O2A2YVHRxKYOiy/aOVoAaMu0i7ubu43njjmd4ibMHU1sIDHaQNKrZND/FZYdk54oCXetjq7E7IVl9eAL7t+oHnwXXtLx44czzoRFHBztYVwtH1d+NOMkupZ5MTM+gUmq90X+Bh9zjRlmaQ+m7YMqUL/veemcecAtOJ0yq1JnVlN27di2E0+Klp1tAJ4KRw1eMI7aJjsO3R8kPSI3fUFXnIOfdQe86sIIVtWDL7h//Ok6vj8vwDk08NEcI8zz7OhBy+WwalzZeZ4+0XniRfst9pAJqQHDGLzVQ2pheZnnv1OWhwO43/AgcvAEXEVVpa4db9sGvNK8wjaENHkfFQ4Ci5i7dqnQlPoLQrHXZDvO3BIXZbJOBrOaEbML6sFL798I4FhKihjHMsPjBUZYCMFr6nvaArxqXPn4lCa+cHfSa2cP27g3Z3ziYTRrcbQNGLQmGF3F3cBdzzzX7AILx0IB9rbwn9kx2G1FW3Inic+ZLIsVvKR8Zwfj0l1fkqo8LWY1M3IX14OX3r9RKTIO+d9XzAI8qRPGPn/4NC2n6o4rN8XJ82TOIvuVA8zLKUHRFgBCetlDZlqR1gLKjS39xoE7Bt8UvA6BxuEDjU3tFsEijgA+615tmZkXKqiEENrh41iLDDZNq4pKTWR3LZfnos81LOuNa15cD956vLMsJd1rqYp51gDUQqMYm2XsxnUhD2jg1DM7SeuJxxgrmpfISSXVIJIS5qJJSvJPEQ49DQTVIbYWJ9QWa/E2+c/oPK1drmC7WSfJRNKBO5Yjvcp7Gc3dmmI/Xh1kDTEuiSnWqQf37h+fTMhGnDf6dsS8SQfQWlqqwXXGlc/PEZ/SC5mtzIV0nAshlQdM/LvUtYutrEZ/Y+EAFtq1k28zQhOwLr1AIeANzhF8t9qzTdZf2qRKO6MWE9ohBYwibbOmrFtNmg3mcS+tB28xv2uKd/agYCvOP+GkSc+0lr7RXzyufL7QbkUpjLjEWFLqOIkAGu2B0tNlO9Eau2W1qcOUvVRgKzypKIQZ5KI3q0MLzqTNRYqiZOqmtqloIRlmkBHVpHmRYV6/HixbO6UC47KOFJnoMrVyr7wYz+SlW6GUaghYbY1I6kkxA2W1fSJokUdSh2LQ1GAimRGm0MT+uu57H5l7QgOWxERpO9moLRPgTtquWCfFlGlIjQaRly9odmzMOWY+IBO5tB4sW/0+VWGUh32qYk79EidWKrjWuiLpiVNGFWFRJVktyeXWmbgBBzVl8anPuXyNJlBJOlKLTgAbi/EYHVHxWiDaVR06GnHQNpJcWcK2jJtiCfG2sEHLzuI66sGrMK47nPIInPnu799935aOK2cvmvubrE38ZzZjrELCmXM2hM7UcpXD2oC3+ECVp7xtIuxptJ0jUr3sBmBS47TVxlvJ1Sqb/E0uLdvLj0lLr29ypdd/eMX3f6lrxGlKwKQxEGvw0qHbkbwrF3uHKwVENbIV2wZ13kNEF6zD+x24aLNMfDTCbDPnEikZFyTNttxWBXDaBuM8KtI2rmaMdUY7cXcUPstqTGvBGSrFWIpNMfbdea990bvAOC1YX0qbc6smDS1mPxSJoW4fwEXvjMmhlijDRq6qale6aJEuFGoppYDoBELQzLBuh/mZNx7jkinv0EtnUp50lO9hbNK57lZaMAWuWR5Yo9/kYwcYI0t4gWM47Umnl3YmpeBPqSyNp3K7s2DSAS/39KRuEN2bS4xvowV3dFRMx/VFcp2Yp8w2nTO9hCXtHG1kF1L4KlrJr2wKfyq77R7MKpFKzWlY9UkhYxyHWW6nBWPaudvEAl3CGcNpSXPZ6R9BbBtIl6cHL3gIBi+42CYXqCx1gfGWe7Ap0h3luyXdt1MKy4YUT9xSF01G16YEdWsouW9mgDHd3veyA97H+Ya47ZmEbqMY72oPztCGvK0onL44AvgC49saZKkWRz4veWljE1FHjbRJaWv6ZKKtl875h4CziFCZhG5rx7tefsl0aRT1bMHZjm8dwL/6u7wCRysaQblQoG5yAQN5zpatMNY/+yf8z+GLcH/Qn0iX2W2oEfXP4GvwQHuIL9AYGnaO3zqAX6946nkgqZNnUhx43DIdQtMFeOPrgy/y3Yd85HlJWwjLFkU3kFwq28xPnuPhMWeS+tDLV9Otllq7pQCf3uXJDN9wFDiUTgefHaiYbdfi3b3u8+iY6TnzhgehI1LTe8lcd7s1wJSzKbahCRxKKztTLXstGAiu3a6rPuQs5pk9TWAan5f0BZmGf7Ylxzzk/A7PAs4QPPPAHeFQ2hbFHszlgZuKZsJcUmbDC40sEU403cEjczstOEypa+YxevL4QBC8oRYqWdK6b7sK25tfE+oDZgtOQ2Jg8T41HGcBE6fTWHn4JtHcu9S7uYgU5KSCkl/mcnq+5/YBXOEr6lCUCwOTOM1taOI8mSxx1NsCXBEmLKbMAg5MkwbLmpBaFOPrNSlO2HnLiEqW3tHEwd8AeiQLmn+2gxjC3k6AxREqvKcJbTEzlpLiw4rNZK6oJdidbMMGX9FULKr0AkW+2qDEPBNNm5QAt2Ik2nftNWHetubosHLo2nG4vQA7GkcVCgVCgaDixHqo9UUn1A6OshapaNR/LPRYFV8siT1cCtJE0k/3WtaNSuUZYKPnsVIW0xXWnMUxq5+En4Kvw/MqQmVXnAXj9Z+9zM98zM/Agy7F/qqj2Nh67b8HjFnPP3iBn/tkpdzwEJX/whIcQUXOaikeliCRGUk7tiwF0rItwMEhjkZ309hikFoRAmLTpEXWuHS6y+am/KB/fM50aLEhGnSMwkpxzOov4H0AvgovwJ1iGzDLtJn/9BU+fAINfwUe6FHSLhu83viV/+/HrOePX+STT2B9uWGbrMHHLldRBlhS/CJQmcRxJFqZica01XixAZsYiH1uolZxLrR/SgxVIJjkpQP4PE9sE59LKLr7kltSBogS5tyszzH8Fvw8/AS8rNOg0xUS9fIaHwb+6et8Q/gyvKRjf5OusOzGx8evA/BP4IP11uN/grca5O0lcsPLJ5YjwI4QkJBOHa0WdMZYGxPbh2W2nR9v3WxEWqgp/G3+6VZbRLSAAZ3BhdhAaUL33VUSw9yjEsvbaQ9u4A/gGXwZXoEHOuU1GSj2chf+Mo+f8IcfcAxfIKVmyunRbYQVnoevwgfw3TXXcw++xNuP4fhyueEUNttEduRVaDttddoP0eSxLe2LENk6itYxlrxBNBYrNNKSQmeaLcm9c8UsaB5WyO6675yyQIAWSDpBVoA/gxmcwEvwoDv0m58UE7gHn+fJOa8/Ywan8EKRfjsopF83eCglX/Sfr7OeaRoQfvt1CGvIDccH5BCvw1sWIzRGC/66t0VTcLZQZtm6PlAasbOJ9iwWtUo7biktTSIPxnR24jxP1ZKaqq+2RcXM9OrBAm/AAs7hDJ5bNmGb+KIfwCs8a3jnjBrOFeMjHSCdbKr+2uOLfnOd9eiA8Hvvwwq54VbP2OqwkB48Ytc4YEOiH2vTXqodabfWEOzso4qxdbqD5L6tbtNPECqbhnA708DZH4QOJUXqScmUlks7Ot6FBuZw3n2mEbaUX7kDzxHOOQk8nKWMzAzu6ZZ8sOFw4RK+6PcuXo9tB4SbMz58ApfKDXf3szjNIIbGpD5TKTRxGkEMLjLl+K3wlWXBsCUxIDU+jbOiysESqAy1MGUJpXgwbTWzNOVEziIXZrJ+VIztl1PUBxTSo0dwn2bOmfDRPD3TRTGlfbCJvO9KvuhL1hMHhB9wPuPRLGHcdOWG2xc0U+5bQtAJT0nRTewXL1pgk2+rZAdeWmz3jxAqfNQQdzTlbF8uJ5ecEIWvTkevAHpwz7w78QujlD/Lr491bD8/1vhM2yrUQRrWXNQY4fGilfctMWYjL72UL/qS9eiA8EmN88nbNdour+PBbbAjOjIa4iBhfFg6rxeKdEGcL6p3EWR1Qq2Qkhs2DrnkRnmN9tG2EAqmgPw6hoL7Oza7B+3SCrR9tRftko+Lsf2F/mkTndN2LmzuMcKTuj/mX2+4Va3ki16+nnJY+S7MefpkidxwnV+4wkXH8TKnX0tsYzYp29DOOoSW1nf7nTh2akYiWmcJOuTidSaqESrTYpwjJJNVGQr+rLI7WsqerHW6Kp/oM2pKuV7T1QY9gjqlZp41/WfKpl56FV/0kvXQFRyeQ83xaTu5E8p5dNP3dUF34ihyI3GSpeCsywSh22ZJdWto9winhqifb7VRvgktxp13vyjrS0EjvrRfZ62uyqddSWaWYlwTPAtJZ2oZ3j/Sgi/mi+6vpzesfAcWNA0n8xVyw90GVFGuZjTXEQy+6GfLGLMLL523f5E0OmxVjDoOuRiH91RKU+vtoCtH7TgmvBLvtFXWLW15H9GTdVw8ow4IlRLeHECN9ym1e9K0I+Cbnhgv4Yu+aD2HaQJ80XDqOzSGAV4+4yCqBxrsJAX6ZTIoX36QnvzhhzzMfFW2dZVLOJfo0zbce5OvwXMFaZ81mOnlTVXpDZsQNuoYWveketKb5+6JOOsgX+NTm7H49fUTlx+WLuWL7qxnOFh4BxpmJx0p2gDzA/BUARuS6phR+pUsY7MMboAHx5xNsSVfVZcYSwqCKrqon7zM+8ecCkeS4nm3rINuaWvVNnMRI1IRpxTqx8PZUZ0Br/UEduo3B3hNvmgZfs9gQPj8vIOxd2kndir3awvJ6BLvoUuOfFWNYB0LR1OQJoUySKb9IlOBx74q1+ADC2G6rOdmFdJcD8BkfualA+BdjOOzP9uUhGUEX/TwhZsUduwRr8wNuXKurCixLBgpQI0mDbJr9dIqUuV+92ngkJZ7xduCk2yZKbfWrH1VBiTg9VdzsgRjW3CVXCvAwDd+c1z9dWw9+B+8MJL/eY15ZQ/HqvTwVdsZn5WQsgRRnMaWaecu3jFvMBEmgg+FJFZsnSl0zjB9OqPYaBD7qmoVyImFvzi41usesV0julaAR9dfR15Xzv9sEruRDyk1nb+QaLU67T885GTls6YgcY+UiMa25M/pwGrbCfzkvR3e0jjtuaFtnwuagHTSb5y7boBH119HXhvwP487jJLsLJ4XnUkHX5sLbS61dpiAXRoZSCrFJ+EjpeU3puVfitngYNo6PJrAigKktmwjyQdZpfq30mmtulaAx9Zfx15Xzv+cyeuiBFUs9zq8Kq+XB9a4PVvph3GV4E3y8HENJrN55H1X2p8VyqSKwVusJDKzXOZzplWdzBUFK9e+B4+uv468xvI/b5xtSAkBHQaPvtqWzllVvEOxPbuiE6+j2pvjcKsbvI7txnRErgfH7LdXqjq0IokKzga14GzQ23SSbCQvO6r+Or7SMIr/efOkkqSdMnj9mBx2DRsiY29Uj6+qK9ZrssCKaptR6HKURdwUYeUWA2kPzVKQO8ku2nU3Anhs/XWkBx3F/7wJtCTTTIKftthue1ty9xvNYLY/zo5KSbIuKbXpbEdSyeRyYdAIwKY2neyoc3+k1XUaufYga3T9daMUx/r8z1s10ITknIO0kuoMt+TB8jK0lpayqqjsJ2qtXAYwBU932zinimgmd6mTRDnQfr88q36NAI+tv24E8Pr8zxtasBqx0+xHH9HhlrwsxxNUfKOHQaZBITNf0uccj8GXiVmXAuPEAKSdN/4GLHhs/XWj92dN/uetNuBMnVR+XWDc25JLjo5Mg5IZIq226tmCsip2zZliL213YrTlL2hcFjpCduyim3M7/eB16q/blQsv5X/esDRbtJeabLIosWy3ycavwLhtxdWzbMmHiBTiVjJo6lCLjXZsi7p9PEPnsq6X6wd4bP11i0rD5fzPm/0A6brrIsllenZs0lCJlU4abakR59enZKrKe3BZihbTxlyZ2zl1+g0wvgmA166/bhwDrcn/7Ddz0eWZuJvfSESug6NzZsox3Z04FIxz0mUjMwVOOVTq1CQ0AhdbBGVdjG/CgsfUX7esJl3K/7ytWHRv683praW/8iDOCqWLLhpljDY1ZpzK75QiaZoOTpLKl60auHS/97oBXrv+umU9+FL+5+NtLFgjqVLCdbmj7pY5zPCPLOHNCwXGOcLquOhi8CmCWvbcuO73XmMUPab+ug3A6/A/78Bwe0bcS2+tgHn4J5pyS2WbOck0F51Vq3LcjhLvZ67p1ABbaL2H67bg78BfjKi/jr3+T/ABV3ilLmNXTI2SpvxWBtt6/Z//D0z/FXaGbSBgylzlsEGp+5//xrd4/ae4d8DUUjlslfIYS3t06HZpvfQtvv0N7AHWqtjP2pW08QD/FLy//da38vo8PNlKHf5y37Dxdfe/oj4kVIgFq3koLReSR76W/bx//n9k8jonZxzWTANVwEniDsg87sOSd/z7//PvMp3jQiptGVWFX2caezzAXwfgtzYUvbr0iozs32c3Uge7varH+CNE6cvEYmzbPZ9hMaYDdjK4V2iecf6EcEbdUDVUARda2KzO/JtCuDbNQB/iTeL0EG1JSO1jbXS+nLxtPMDPw1fh5+EPrgSEKE/8Gry5A73ui87AmxwdatyMEBCPNOCSKUeRZ2P6Myb5MRvgCHmA9ywsMifU+AYXcB6Xa5GibUC5TSyerxyh0j6QgLVpdyhfArRTTLqQjwe4HOD9s92D4Ap54odXAPBWLAwB02igG5Kkc+piN4lvODIFGAZgT+EO4Si1s7fjSR7vcQETUkRm9O+MXyo9OYhfe4xt9STQ2pcZRLayCV90b4D3jR0DYAfyxJ+eywg2IL7NTMXna7S/RpQ63JhWEM8U41ZyQGjwsVS0QBrEKLu8xwZsbi4wLcCT+OGidPIOCe1PiSc9Qt+go+vYqB7cG+B9d8cAD+WJPz0Am2gxXgU9IneOqDpAAXOsOltVuMzpdakJXrdPCzXiNVUpCeOos5cxnpQT39G+XVLhs1osQVvJKPZyNq8HDwd4d7pNDuWJPxVX7MSzqUDU6gfadKiNlUFTzLeFHHDlzO4kpa7aiKhBPGKwOqxsBAmYkOIpipyXcQSPlRTf+Tii0U3EJGaZsDER2qoB3h2hu0qe+NNwUooYU8y5mILbJe6OuX+2FTKy7bieTDAemaQyQ0CPthljSWO+xmFDIYiESjM5xKd6Ik5lvLq5GrQ3aCMLvmCA9wowLuWJb9xF59hVVP6O0CrBi3ZjZSNOvRy+I6klNVRJYRBaEzdN+imiUXQ8iVF8fsp+W4JXw7WISW7fDh7lptWkCwZ4d7QTXyBPfJMYK7SijjFppGnlIVJBJBYj7eUwtiP1IBXGI1XCsjNpbjENVpSAJ2hq2LTywEly3hUYazt31J8w2+aiLx3g3fohXixPfOMYm6zCGs9LVo9MoW3MCJE7R5u/WsOIjrqBoHUO0bJE9vxBpbhsd3+Nb4/vtPCZ4oZYCitNeYuC/8UDvDvy0qvkiW/cgqNqRyzqSZa/s0mqNGjtKOoTm14zZpUauiQgVfqtQiZjq7Q27JNaSK5ExRcrGCXO1FJYh6jR6CFqK7bZdQZ4t8g0rSlPfP1RdBtqaa9diqtzJkQ9duSryi2brQXbxDwbRUpFMBHjRj8+Nt7GDKgvph9okW7LX47gu0SpGnnFQ1S1lYldOsC7hYteR574ZuKs7Ei1lBsfdz7IZoxzzCVmmVqaSySzQbBVAWDek+N4jh9E/4VqZrJjPwiv9BC1XcvOWgO8275CVyBPvAtTVlDJfZkaZGU7NpqBogAj/xEHkeAuJihWYCxGN6e8+9JtSegFXF1TrhhLGP1fak3pebgPz192/8gB4d/6WT7+GdYnpH7hH/DJzzFiYPn/vjW0SgNpTNuPIZoAEZv8tlGw4+RLxy+ZjnKa5NdFoC7UaW0aduoYse6+bXg1DLg6UfRYwmhGEjqPvF75U558SANrElK/+MdpXvmqBpaXOa/MTZaa1DOcSiLaw9j0NNNst3c+63c7EKTpkvKHzu6bPbP0RkuHAVcbRY8ijP46MIbQeeT1mhA+5PV/inyDdQipf8LTvMXbwvoDy7IruDNVZKTfV4CTSRUYdybUCnGU7KUTDxLgCknqUm5aAW6/1p6eMsOYsphLzsHrE0Y/P5bQedx1F/4yPHnMB3/IOoTU9+BL8PhtjuFKBpZXnYNJxTuv+2XqolKR2UQgHhS5novuxVySJhBNRF3SoKK1XZbbXjVwWNyOjlqWJjrWJIy+P5bQedyldNScP+HZ61xKSK3jyrz+NiHG1hcOLL/+P+PDF2gOkekKGiNWKgJ+8Z/x8Iv4DdQHzcpZyF4v19I27w9/yPGDFQvmEpKtqv/TLiWMfn4sofMm9eAH8Ao0zzh7h4sJqYtxZd5/D7hkYPneDzl5idlzNHcIB0jVlQ+8ULzw/nc5/ojzl2juE0apD7LRnJxe04dMz2iOCFNtGFpTuXA5AhcTRo8mdN4kz30nVjEC4YTZQy4gpC7GlTlrePKhGsKKgeXpCYeO0MAd/GH7yKQUlXPLOasOH3FnSphjHuDvEu4gB8g66oNbtr6eMbFIA4fIBJkgayoXriw2XEDQPJrQeROAlY6aeYOcMf+IVYTU3XFlZufMHinGywaW3YLpObVBAsbjF4QJMsVUSayjk4voPsHJOQfPWDhCgDnmDl6XIRerD24HsGtw86RMHOLvVSHrKBdeVE26gKB5NKHzaIwLOmrqBWJYZDLhASG16c0Tn+CdRhWDgWXnqRZUTnPIHuMJTfLVpkoYy5CzylHVTGZMTwkGAo2HBlkQplrJX6U+uF1wZz2uwS1SQ12IqWaPuO4baZaEFBdukksJmkcTOm+YJSvoqPFzxFA/YUhIvWxcmSdPWTWwbAKVp6rxTtPFUZfKIwpzm4IoMfaYQLWgmlG5FME2gdBgm+J7J+rtS/XBbaVLsR7bpPQnpMFlo2doWaVceHk9+MkyguZNCJ1He+kuHTWyQAzNM5YSUg/GlTk9ZunAsg1qELVOhUSAK0LABIJHLKbqaEbHZLL1VA3VgqoiOKXYiS+HRyaEKgsfIqX64HYWbLRXy/qWoylIV9gudL1OWBNgBgTNmxA6b4txDT4gi3Ri7xFSLxtXpmmYnzAcWDZgY8d503LFogz5sbonDgkKcxGsWsE1OI+rcQtlgBBCSOKD1mtqYpIU8cTvBmAT0yZe+zUzeY92fYjTtGipXLhuR0ePoHk0ofNWBX+lo8Z7pAZDk8mEw5L7dVyZZoE/pTewbI6SNbiAL5xeygW4xPRuLCGbhcO4RIeTMFYHEJkYyEO9HmJfXMDEj/LaH781wHHZEtqSQ/69UnGpzH7LKIAZEDSPJnTesJTUa+rwTepI9dLJEawYV+ZkRn9g+QirD8vF8Mq0jFQ29js6kCS3E1+jZIhgPNanHdHFqFvPJLHqFwQqbIA4jhDxcNsOCCQLDomaL/dr5lyJaJU6FxPFjO3JOh3kVMcROo8u+C+jo05GjMF3P3/FuDLn5x2M04xXULPwaS6hBYki+MrMdZJSgPHlcB7nCR5bJ9Kr5ACUn9jk5kivdd8tk95SOGrtqu9lr2IhK65ZtEl7ZKrp7DrqwZfRUSN1el7+7NJxZbywOC8neNKTch5vsTEMNsoCCqHBCqIPRjIPkm0BjvFODGtto99rCl+d3wmHkW0FPdpZtC7MMcVtGFQjJLX5bdQ2+x9ypdc313uj8xlsrfuLgWXz1cRhZvJYX0iNVBRcVcmCXZs6aEf3RQF2WI/TcCbKmGU3IOoDJGDdDub0+hYckt6PlGu2BcxmhbTdj/klhccLGJMcqRjMJP1jW2ETqLSWJ/29MAoORluJ+6LPffBZbi5gqi5h6catQpmOT7/OFf5UorRpLzCqcMltBLhwd1are3kztrSzXO0LUbXRQcdLh/RdSZ+swRm819REDrtqzC4es6Gw4JCKlSnjYVpo0xeq33PrADbFLL3RuCmObVmPN+24kfa+AojDuM4umKe2QwCf6EN906HwjujaitDs5o0s1y+k3lgbT2W2i7FJdnwbLXhJUBq/9liTctSmFC/0OqUinb0QddTWamtjbHRFuWJJ6NpqZ8vO3fZJ37Db+2GkaPYLGHs7XTTdiFQJ68SkVJFVmY6McR5UycflNCsccHFaV9FNbR4NttLxw4pQ7wJd066Z0ohVbzihaxHVExd/ay04oxUKWt+AsdiQ9OUyZ2krzN19IZIwafSTFgIBnMV73ADj7V/K8u1MaY2sJp2HWm0f41tqwajEvdHWOJs510MaAqN4aoSiPCXtN2KSi46dUxHdaMquar82O1x5jqhDGvqmoE9LfxcY3zqA7/x3HA67r9ZG4O6Cuxu12/+TP+eLP+I+HErqDDCDVmBDO4larujNe7x8om2rMug0MX0rL1+IWwdwfR+p1TNTyNmVJ85ljWzbWuGv8/C7HD/izjkHNZNYlhZcUOKVzKFUxsxxN/kax+8zPWPSFKw80rJr9Tizyj3o1gEsdwgWGoxPezDdZ1TSENE1dLdNvuKL+I84nxKesZgxXVA1VA1OcL49dFlpFV5yJMhzyCmNQ+a4BqusPJ2bB+xo8V9u3x48VVIEPS/mc3DvAbXyoYr6VgDfh5do5hhHOCXMqBZUPhWYbWZECwVJljLgMUWOCB4MUuMaxGNUQDVI50TQ+S3kFgIcu2qKkNSHVoM0SHsgoZxP2d5HH8B9woOk4x5bPkKtAHucZsdykjxuIpbUrSILgrT8G7G5oCW+K0990o7E3T6AdW4TilH5kDjds+H64kS0mz24grtwlzDHBJqI8YJQExotPvoC4JBq0lEjjQkyBZ8oH2LnRsQ4Hu1QsgDTJbO8fQDnllitkxuVskoiKbRF9VwzMDvxHAdwB7mD9yCplhHFEyUWHx3WtwCbSMMTCUCcEmSGlg4gTXkHpZXWQ7kpznK3EmCHiXInqndkQjunG5kxTKEeGye7jWz9cyMR2mGiFQ15ENRBTbCp+Gh86vAyASdgmJq2MC6hoADQ3GosP0QHbnMHjyBQvQqfhy/BUbeHd5WY/G/9LK/8Ka8Jd7UFeNWEZvzPb458Dn8DGLOe3/wGL/4xP+HXlRt+M1PE2iLhR8t+lfgxsuh7AfO2AOf+owWhSZRYQbd622hbpKWKuU+XuvNzP0OseRDa+mObgDHJUSc/pKx31QdKffQ5OIJpt8GWjlgTwMc/w5MPCR/yl1XC2a2Yut54SvOtMev55Of45BOat9aWG27p2ZVORRvnEk1hqWMVUmqa7S2YtvlIpspuF1pt0syuZS2NV14mUidCSfzQzg+KqvIYCMljIx2YK2AO34fX4GWdu5xcIAb8MzTw+j/lyWM+Dw/gjs4GD6ehNgA48kX/AI7XXM/XAN4WHr+9ntywqoCakCqmKP0rmQrJJEErG2Upg1JObr01lKQy4jskWalKYfJ/EDLMpjNSHFEUAde2fltaDgmrNaWQ9+AAb8I5vKjz3L1n1LriB/BXkG/wwR9y/oRX4LlioHA4LzP2inzRx/DWmutRweFjeP3tNeSGlaE1Fde0OS11yOpmbIp2u/jF1n2RRZviJM0yBT3IZl2HWImKjQOxIyeU325b/qWyU9Moj1o07tS0G7qJDoGHg5m8yeCxMoEH8GU45tnrNM84D2l297DQ9t1YP7jki/7RmutRweEA77/HWXOh3HCxkRgldDQkAjNTMl2Iloc1qN5JfJeeTlyTRzxURTdn1Ixv2uKjs12AbdEWlBtmVdk2k7FFwj07PCZ9XAwW3dG+8xKzNFr4EnwBZpy9Qzhh3jDXebBpYcpuo4fQ44u+fD1dweEnHzI7v0xuuOALRUV8rXpFyfSTQYkhd7IHm07jpyhlkCmI0ALYqPTpUxXS+z4jgDj1Pflvmz5ecuItpIBxyTHpSTGWd9g1ApfD/bvwUhL4nT1EzqgX7cxfCcNmb3mPL/qi9SwTHJ49oj5ZLjccbTG3pRmlYi6JCG0mQrAt1+i2UXTZ2dv9IlQpN5naMYtviaXlTrFpoMsl3bOAFEa8sqPj2WCMrx3Yjx99qFwO59Aw/wgx+HlqNz8oZvA3exRDvuhL1jMQHPaOJ0+XyA3fp1OfM3qObEVdhxjvynxNMXQV4+GJyvOEFqeQBaIbbO7i63rpxCltdZShPFxkjM2FPVkn3TG+Rp9pO3l2RzFegGfxGDHIAh8SteR0C4HopXzRF61nheDw6TFN05Ebvq8M3VKKpGjjO6r7nhudTEGMtYM92HTDaR1FDMXJ1eThsbKfywyoWwrzRSXkc51flG3vIid62h29bIcFbTGhfV+faaB+ohj7dPN0C2e2lC96+XouFByen9AsunLDJZ9z7NExiUc0OuoYW6UZkIyx2YUR2z6/TiRjyKMx5GbbjLHvHuf7YmtKghf34LJfx63Yg8vrvN2zC7lY0x0tvKezo4HmGYDU+Gab6dFL+KI761lDcNifcjLrrr9LWZJctG1FfU1uwhoQE22ObjdfkSzY63CbU5hzs21WeTddH2BaL11Gi7lVdlxP1nkxqhnKhVY6knS3EPgVGg1JpN5cP/hivujOelhXcPj8HC/LyI6MkteVjlolBdMmF3a3DbsuAYhL44dxzthWSN065xxUd55Lmf0wRbOYOqH09/o9WbO2VtFdaMb4qBgtFJoT1SqoN8wPXMoXLb3p1PUEhxfnnLzGzBI0Ku7FxrKsNJj/8bn/H8fPIVOd3rfrklUB/DOeO+nkghgSPzrlPxluCMtOnDL4Yml6dK1r3vsgMxgtPOrMFUZbEUbTdIzii5beq72G4PD0DKnwjmBULUVFmy8t+k7fZ3pKc0Q4UC6jpVRqS9Umv8bxw35flZVOU1X7qkjnhZlsMbk24qQ6Hz7QcuL6sDC0iHHki96Uh2UdvmgZnjIvExy2TeJdMDZNSbdZyAHe/Yd1xsQhHiKzjh7GxQ4yqMPaywPkjMamvqrYpmO7Knad+ZQC5msCuAPWUoxrxVhrGv7a+KLXFhyONdTMrZ7ke23qiO40ZJUyzgYyX5XyL0mV7NiUzEs9mjtbMN0dERqwyAJpigad0B3/zRV7s4PIfXSu6YV/MK7+OrYe/JvfGMn/PHJe2fyUdtnFrKRNpXV0Y2559aWPt/G4BlvjTMtXlVIWCnNyA3YQBDmYIodFz41PvXPSa6rq9lWZawZ4dP115HXV/M/tnFkkrBOdzg6aP4pID+MZnTJ1SuuB6iZlyiox4HT2y3YBtkUKWooacBQUDTpjwaDt5poBHl1/HXltwP887lKKXxNUEyPqpGTyA699UqY/lt9yGdlUKra0fFWS+36iylVWrAyd7Uw0CZM0z7xKTOduznLIjG2Hx8cDPLb+OvK6Bv7n1DYci4CxUuRxrjBc0bb4vD3rN5Zz36ntLb83eVJIB8LiIzCmn6SMPjlX+yNlTjvIGjs+QzHPf60Aj62/jrzG8j9vYMFtm1VoRWCJdmw7z9N0t+c8cxZpPeK4aTRicS25QhrVtUp7U578chk4q04Wx4YoQSjFryUlpcQ1AbxZ/XVMknIU//OGl7Q6z9Zpxi0+3yFhSkjUDpnCIUhLWVX23KQ+L9vKvFKI0ZWFQgkDLvBoylrHNVmaw10zwCPrr5tlodfnf94EWnQ0lFRWy8pW9LbkLsyUVDc2NSTHGDtnD1uMtchjbCeb1mpxFP0YbcClhzdLu6lfO8Bj6q+bdT2sz/+8SZCV7VIxtt0DUn9L7r4cLYWDSXnseEpOGFuty0qbOVlS7NNzs5FOGJUqQpl2Q64/yBpZf90sxbE+//PGdZ02HSipCbmD6NItmQ4Lk5XUrGpDMkhbMm2ZVheNYV+VbUWTcv99+2NyX1VoafSuC+AN6q9bFIMv5X/eagNWXZxEa9JjlMwNWb00akGUkSoepp1/yRuuqHGbUn3UdBSTxBU6SEVklzWRUkPndVvw2PrrpjvxOvzPmwHc0hpmq82npi7GRro8dXp0KXnUQmhZbRL7NEVp1uuZmO45vuzKsHrktS3GLWXODVjw+vXXLYx4Hf7njRPd0i3aoAGX6W29GnaV5YdyDj9TFkakje7GHYzDoObfddHtOSpoi2SmzJHrB3hM/XUDDEbxP2/oosszcRlehWXUvzHv4TpBVktHqwenFo8uLVmy4DKLa5d3RtLrmrM3aMFr1183E4sewf+85VWeg1c5ag276NZrM9IJVNcmLEvDNaV62aq+14IAOGFsBt973Ra8Xv11YzXwNfmft7Jg2oS+XOyoC8/cwzi66Dhmgk38kUmP1CUiYWOX1bpD2zWXt2FCp7uq8703APAa9dfNdscR/M/bZLIyouVxqJfeWvG9Je+JVckHQ9+CI9NWxz+blX/KYYvO5n2tAP/vrlZ7+8/h9y+9qeB/Hnt967e5mevX10rALDWK//FaAT5MXdBXdP0C/BAes792c40H+AiAp1e1oH8HgH94g/Lttx1gp63op1eyoM/Bvw5/G/7xFbqJPcCXnmBiwDPb/YKO4FX4OjyCb289db2/Noqicw4i7N6TVtoz8tNwDH+8x/i6Ae7lmaQVENzJFb3Di/BFeAwz+Is9SjeQySpPqbLFlNmyz47z5a/AF+AYFvDmHqibSXTEzoT4Gc3OALaqAP4KPFUJ6n+1x+rGAM6Zd78bgJ0a8QN4GU614vxwD9e1Amy6CcskNrczLx1JIp6HE5UZD/DBHrFr2oNlgG4Odv226BodoryjGJ9q2T/AR3vQrsOCS0ctXZi3ruLlhpFDJYl4HmYtjQCP9rhdn4suySLKDt6wLcC52h8xPlcjju1fn+yhuw4LZsAGUuo2b4Fx2UwQu77uqRHXGtg92aN3tQCbFexc0uk93vhTXbct6y7MulLycoUljx8ngDMBg1tvJjAazpEmOtxlzclvj1vQf1Tx7QlPDpGpqgtdSKz/d9/hdy1vTfFHSmC9dGDZbLiezz7Ac801HirGZsWjydfZyPvHXL/Y8Mjzg8BxTZiuwKz4Eb8sBE9zznszmjvFwHKPIWUnwhqfVRcd4Ck0K6ate48m1oOfrX3/yOtvAsJ8zsPAM89sjnddmuLuDPjX9Bu/L7x7xpMzFk6nWtyQfPg278Gn4Aekz2ZgOmU9eJ37R14vwE/BL8G3aibCiWMWWDQ0ZtkPMnlcGeAu/Ag+8ZyecU5BPuy2ILD+sQqyZhAKmn7XZd+jIMTN9eBL7x95xVLSX4On8EcNlXDqmBlqS13jG4LpmGbkF/0CnOi3H8ETOIXzmnmtb0a16Tzxj1sUvQCBiXZGDtmB3KAefPH94xcUa/6vwRn80GOFyjEXFpba4A1e8KQfFF+259tx5XS4egYn8fQsLGrqGrHbztr+uByTahWuL1NUGbDpsnrwBfePPwHHIf9X4RnM4Z2ABWdxUBlqQ2PwhuDxoS0vvqB1JzS0P4h2nA/QgTrsJFn+Y3AOjs9JFC07CGWX1oNX3T/yHOzgDjwPn1PM3g9Jk9lZrMEpxnlPmBbjyo2+KFXRU52TJM/2ALcY57RUzjObbjqxVw++4P6RAOf58pcVsw9Daje3htriYrpDOonre3CudSe6bfkTEgHBHuDiyu5MCsc7BHhYDx7ePxLjqigXZsw+ijMHFhuwBmtoTPtOxOrTvYJDnC75dnUbhfwu/ZW9AgYd+peL68HD+0emKquiXHhWjJg/UrkJYzuiaL3E9aI/ytrCvAd4GcYZMCkSQxfUg3v3j8c4e90j5ZTPdvmJJGHnOCI2nHS8081X013pHuBlV1gB2MX1YNmWLHqqGN/TWmG0y6clJWthxNUl48q38Bi8vtMKyzzpFdSDhxZ5WBA5ZLt8Jv3895DduBlgbPYAj8C4B8hO68FDkoh5lydC4FiWvBOVqjYdqjiLv92t8yPDjrDaiHdUD15qkSURSGmXJwOMSxWAXYwr3zaAufJ66l+94vv3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/wHuD9tQd4f+0B3l97gPfXHuD9tQd4f+0B3l97gG8LwP8G/AL8O/A5OCq0Ys2KIdv/qOIXG/4mvFAMF16gZD+2Xvu/B8as5+8bfllWyg0zaNO5bfXj6vfhhwD86/Aq3NfRS9t9WPnhfnvCIw/CT8GLcFTMnpntdF/z9V+PWc/vWoIH+FL3Znv57PitcdGP4R/C34avw5fgRVUInCwbsn1yyA8C8zm/BH8NXoXnVE6wVPjdeCI38kX/3+Ct9dbz1pTmHFRu+Hm4O9Ch3clr99negxfwj+ER/DR8EV6B5+DuQOnTgUw5rnkY+FbNU3gNXh0o/JYTuWOvyBf9FvzX663HH/HejO8LwAl8Hl5YLTd8q7sqA3wbjuExfAFegQdwfyDoSkWY8swzEf6o4Qyewefg+cHNbqMQruSL/u/WWc+E5g7vnnEXgDmcDeSGb/F4cBcCgT+GGRzDU3hZYburAt9TEtHgbM6JoxJ+6NMzzTcf6c2bycv2+KK/f+l6LBzw5IwfqZJhA3M472pWT/ajKxnjv4AFnMEpnBTPND6s2J7qHbPAqcMK74T2mZ4VGB9uJA465It+/eL1WKhYOD7xHOkr1ajK7d0C4+ke4Hy9qXZwpgLr+Znm/uNFw8xQOSy8H9IzjUrd9+BIfenYaylf9FsXr8fBAadnPIEDna8IBcwlxnuA0/Wv6GAWPd7dDIKjMdSWueAsBj4M7TOd06qBbwDwKr7oleuxMOEcTuEZTHWvDYUO7aHqAe0Bbq+HEFRzOz7WVoTDQkVds7A4sIIxfCQdCefFRoIOF/NFL1mPab/nvOakSL/Q1aFtNpUb/nFOVX6gzyg/1nISyDfUhsokIzaBR9Kxm80s5mK+6P56il1jXic7nhQxsxSm3OwBHl4fFdLqi64nDQZvqE2at7cWAp/IVvrN6/BFL1mPhYrGMBfOi4PyjuSGf6wBBh7p/FZTghCNWGgMzlBbrNJoPJX2mW5mwZfyRffXo7OFi5pZcS4qZUrlViptrXtw+GQoyhDPS+ANjcGBNRiLCQDPZPMHuiZfdFpPSTcQwwKYdRNqpkjm7AFeeT0pJzALgo7g8YYGrMHS0iocy+YTm2vyRUvvpXCIpQ5pe666TJrcygnScUf/p0NDs/iAI/nqDHC8TmQT8x3NF91l76oDdQGwu61Z6E0ABv7uO1dbf/37Zlv+Zw/Pbh8f1s4Avur6657/+YYBvur6657/+YYBvur6657/+YYBvur6657/+aYBvuL6657/+VMA8FXWX/f8zzcN8BXXX/f8zzcNMFdbf93zP38KLPiK6697/uebtuArrr/u+Z9vGmCusP6653/+1FjwVdZf9/zPN7oHX339dc//fNMu+irrr3v+50+Bi+Zq6697/uebA/jz8Pudf9ht/fWv517J/XUzAP8C/BAeX9WCDrUpZ3/dEMBxgPcfbtTVvsYV5Yn32u03B3Ac4P3b8I+vxNBKeeL9dRMAlwO83959qGO78sT769oB7g3w/vGVYFzKE++v6wV4OMD7F7tckFkmT7y/rhHgpQO8b+4Y46XyxPvrugBeNcB7BRiX8sT767oAvmCA9woAHsoT76+rBJjLBnh3txOvkifeX1dswZcO8G6N7sXyxPvr6i340gHe3TnqVfLE++uKAb50gHcXLnrX8sR7gNdPRqwzwLu7Y/FO5Yn3AK9jXCMGeHdgxDuVJ75VAI8ljP7PAb3/RfjcZfePHBB+79dpfpH1CanN30d+mT1h9GqAxxJGM5LQeeQ1+Tb+EQJrElLb38VHQ94TRq900aMIo8cSOo+8Dp8QfsB8zpqE1NO3OI9Zrj1h9EV78PqE0WMJnUdeU6E+Jjyk/hbrEFIfeWbvId8H9oTRFwdZaxJGvziW0Hn0gqYB/wyZ0PwRlxJST+BOw9m77Amj14ii1yGM/txYQudN0qDzGe4EqfA/5GJCagsHcPaEPWH0esekSwmjRxM6b5JEcZ4ww50ilvAOFxBSx4yLW+A/YU8YvfY5+ALC6NGEzhtmyZoFZoarwBLeZxUhtY4rc3bKnjB6TKJjFUHzJoTOozF2YBpsjcyxDgzhQ1YRUse8+J4wenwmaylB82hC5w0zoRXUNXaRBmSMQUqiWSWkLsaVqc/ZE0aPTFUuJWgeTei8SfLZQeMxNaZSIzbII4aE1Nmr13P2hNHjc9E9guYNCZ032YlNwESMLcZiLQHkE4aE1BFg0yAR4z1h9AiAGRA0jyZ03tyIxWMajMPWBIsxYJCnlITU5ShiHYdZ94TR4wCmSxg9jtB5KyPGYzymAYexWEMwAPIsAdYdV6aObmNPGD0aYLoEzaMJnTc0Ygs+YDw0GAtqxBjkuP38bMRWCHn73xNGjz75P73WenCEJnhwyVe3AEe8TtKdJcYhBl97wuhNAObK66lvD/9J9NS75v17wuitAN5fe4D31x7g/bUHeH/tAd5fe4D3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/w/toDvAd4f/24ABzZ8o+KLsSLS+Pv/TqTb3P4hKlQrTGh+fbIBT0Axqznnb+L/V2mb3HkN5Mb/nEHeK7d4IcDld6lmDW/iH9E+AH1MdOw/Jlu2T1xNmY98sv4wHnD7D3uNHu54WUuOsBTbQuvBsPT/UfzNxGYzwkP8c+Yz3C+r/i6DcyRL/rZ+utRwWH5PmfvcvYEt9jLDS/bg0/B64DWKrQM8AL8FPwS9beQCe6EMKNZYJol37jBMy35otdaz0Bw2H/C2Smc7+WGB0HWDELBmOByA3r5QONo4V+DpzR/hFS4U8wMW1PXNB4TOqYz9urxRV++ntWCw/U59Ty9ebdWbrgfRS9AYKKN63ZokZVygr8GZ/gfIhZXIXPsAlNjPOLBby5c1eOLvmQ9lwkOy5x6QV1j5TYqpS05JtUgUHUp5toHGsVfn4NX4RnMCe+AxTpwmApTYxqMxwfCeJGjpXzRF61nbcHhUBPqWze9svwcHJ+S6NPscKrEjug78Dx8Lj3T8D4YxGIdxmJcwhi34fzZUr7olevZCw5vkOhoClq5zBPZAnygD/Tl9EzDh6kl3VhsHYcDEb+hCtJSvuiV69kLDm+WycrOTArHmB5/VYyP6jOVjwgGawk2zQOaTcc1L+aLXrKeveDwZqlKrw8U9Y1p66uK8dEzdYwBeUQAY7DbyYNezBfdWQ97weEtAKYQg2xJIkuveAT3dYeLGH+ShrWNwZgN0b2YL7qznr3g8JYAo5bQBziPjx7BPZ0d9RCQp4UZbnFdzBddor4XHN4KYMrB2qHFRIzzcLAHQZ5the5ovui94PCWAPefaYnxIdzRwdHCbuR4B+tbiy96Lzi8E4D7z7S0mEPd+eqO3cT53Z0Y8SV80XvB4Z0ADJi/f7X113f+7p7/+UYBvur6657/+YYBvur6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+VMA8FXWX/f8z58OgK+y/rrnf75RgLna+uue//lTA/CV1V/3/M837aKvvv6653++UQvmauuve/7nTwfAV1N/3fM/fzr24Cuuv+75nz8FFnxl9dc9//MOr/8/glixwRuUfM4AAAAASUVORK5CYII="}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var vc=class n extends se{constructor(){super(n.Geometry,new Kt({opacity:0,transparent:!0})),this.isLensflare=!0,this.type="Lensflare",this.frustumCulled=!1,this.renderOrder=1/0;let e=new A,t=new A,i=new mo(16,16),s=new mo(16,16),r=wn,a=n.Geometry,o=new ds({uniforms:{scale:{value:null},screenPosition:{value:null}},vertexShader:`

				precision highp float;

				uniform vec3 screenPosition;
				uniform vec2 scale;

				attribute vec3 position;

				void main() {

					gl_Position = vec4( position.xy * scale + screenPosition.xy, screenPosition.z, 1.0 );

				}`,fragmentShader:`

				precision highp float;

				void main() {

					gl_FragColor = vec4( 1.0, 0.0, 1.0, 1.0 );

				}`,depthTest:!0,depthWrite:!1,transparent:!1}),l=new ds({uniforms:{map:{value:i},scale:{value:null},screenPosition:{value:null}},vertexShader:`

				precision highp float;

				uniform vec3 screenPosition;
				uniform vec2 scale;

				attribute vec3 position;
				attribute vec2 uv;

				varying vec2 vUV;

				void main() {

					vUV = uv;

					gl_Position = vec4( position.xy * scale + screenPosition.xy, screenPosition.z, 1.0 );

				}`,fragmentShader:`

				precision highp float;

				uniform sampler2D map;

				varying vec2 vUV;

				void main() {

					gl_FragColor = texture2D( map, vUV );

				}`,depthTest:!1,depthWrite:!1,transparent:!1}),c=new se(a,o),h=[],u=Ss.Shader,f=new ds({name:u.name,uniforms:{map:{value:null},occlusionMap:{value:s},color:{value:new oe(16777215)},scale:{value:new he},screenPosition:{value:new A}},vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:xn,transparent:!0,depthWrite:!1}),d=new se(a,f);this.addElement=function(M){h.push(M)};let p=new he,v=new he,m=new Hl,g=new Et;this.onBeforeRender=function(M,b,_){M.getCurrentViewport(g);let R=M.getRenderTarget(),E=R!==null?R.texture.type:wn;r!==E&&(i.dispose(),s.dispose(),i.type=s.type=E,r=E);let y=g.w/g.z,S=g.z/2,P=g.w/2,C=16/g.w;if(p.set(C*y,C),m.min.set(g.x,g.y),m.max.set(g.x+(g.z-16),g.y+(g.w-16)),t.setFromMatrixPosition(this.matrixWorld),t.applyMatrix4(_.matrixWorldInverse),!(t.z>0)&&(e.copy(t).applyMatrix4(_.projectionMatrix),v.x=g.x+e.x*S+S-8,v.y=g.y+e.y*P+P-8,m.containsPoint(v))){M.copyFramebufferToTexture(i,v);let L=o.uniforms;L.scale.value=p,L.screenPosition.value=e,M.renderBufferDirect(_,null,a,o,c,null),M.copyFramebufferToTexture(s,v),L=l.uniforms,L.scale.value=p,L.screenPosition.value=e,M.renderBufferDirect(_,null,a,l,c,null);let U=-e.x*2,z=-e.y*2;for(let D=0,H=h.length;D<H;D++){let k=h[D],X=f.uniforms;X.color.value.copy(k.color),X.map.value=k.texture,X.screenPosition.value.x=e.x+U*k.distance,X.screenPosition.value.y=e.y+z*k.distance,C=k.size/g.w;let ne=g.w/g.z;X.scale.value.set(C*ne,C),f.uniformsNeedUpdate=!0,M.renderBufferDirect(_,null,a,f,d,null)}}},this.dispose=function(){o.dispose(),l.dispose(),f.dispose(),i.dispose(),s.dispose();for(let M=0,b=h.length;M<b;M++)h[M].texture.dispose()}}},Ss=class{constructor(e,t=1,i=0,s=new oe(16777215)){this.texture=e,this.size=t,this.distance=i,this.color=s}};Ss.Shader={name:"LensflareElementShader",uniforms:{map:{value:null},occlusionMap:{value:null},color:{value:null},scale:{value:null},screenPosition:{value:null}},vertexShader:`

		precision highp float;

		uniform vec3 screenPosition;
		uniform vec2 scale;

		uniform sampler2D occlusionMap;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUV;
		varying float vVisibility;

		void main() {

			vUV = uv;

			vec2 pos = position.xy;

			vec4 visibility = texture2D( occlusionMap, vec2( 0.1, 0.1 ) );
			visibility += texture2D( occlusionMap, vec2( 0.5, 0.1 ) );
			visibility += texture2D( occlusionMap, vec2( 0.9, 0.1 ) );
			visibility += texture2D( occlusionMap, vec2( 0.9, 0.5 ) );
			visibility += texture2D( occlusionMap, vec2( 0.9, 0.9 ) );
			visibility += texture2D( occlusionMap, vec2( 0.5, 0.9 ) );
			visibility += texture2D( occlusionMap, vec2( 0.1, 0.9 ) );
			visibility += texture2D( occlusionMap, vec2( 0.1, 0.5 ) );
			visibility += texture2D( occlusionMap, vec2( 0.5, 0.5 ) );

			vVisibility =        visibility.r / 9.0;
			vVisibility *= 1.0 - visibility.g / 9.0;
			vVisibility *=       visibility.b / 9.0;

			gl_Position = vec4( ( pos * scale + screenPosition.xy ).xy, screenPosition.z, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D map;
		uniform vec3 color;

		varying vec2 vUV;
		varying float vVisibility;

		void main() {

			vec4 texture = texture2D( map, vUV );
			texture.a *= vVisibility;
			gl_FragColor = texture;
			gl_FragColor.rgb *= color;

		}`};vc.Geometry=(function(){let n=new Mt,e=new Float32Array([-1,-1,0,0,0,1,-1,0,1,0,1,1,0,1,1,-1,1,0,0,1]),t=new Vs(e,5);return n.setIndex([0,1,2,0,2,3]),n.setAttribute("position",new $i(t,3,0,!1)),n.setAttribute("uv",new $i(t,2,3,!1)),n})();var uf=class extends Ul{constructor(e){super(e),this.type=Pt}parse(e){let a=function(S,P){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(P||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(P||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(P||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(P||""))}},u=function(S,P,C){P=P||1024;let U=S.pos,z=-1,D=0,H="",k=String.fromCharCode.apply(null,new Uint16Array(S.subarray(U,U+128)));for(;0>(z=k.indexOf(`
`))&&D<P&&U<S.byteLength;)H+=k,D+=k.length,U+=128,k=String.fromCharCode.apply(null,new Uint16Array(S.subarray(U,U+128)));return-1<z?(C!==!1&&(S.pos+=D+z+1),H+k.slice(0,z)):!1},f=function(S){let P=/^#\?(\S+)/,C=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,z=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},H,k;for((S.pos>=S.byteLength||!(H=u(S)))&&a(1,"no header found"),(k=H.match(P))||a(3,"bad initial token"),D.valid|=1,D.programtype=k[1],D.string+=H+`
`;H=u(S),H!==!1;){if(D.string+=H+`
`,H.charAt(0)==="#"){D.comments+=H+`
`;continue}if((k=H.match(C))&&(D.gamma=parseFloat(k[1])),(k=H.match(L))&&(D.exposure=parseFloat(k[1])),(k=H.match(U))&&(D.valid|=2,D.format=k[1]),(k=H.match(z))&&(D.valid|=4,D.height=parseInt(k[1],10),D.width=parseInt(k[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||a(3,"missing format specifier"),D.valid&4||a(3,"missing image size specifier"),D},d=function(S,P,C){let L=P;if(L<8||L>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);L!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");let U=new Uint8Array(4*P*C);U.length||a(4,"unable to allocate buffer space");let z=0,D=0,H=4*L,k=new Uint8Array(4),X=new Uint8Array(H),ne=C;for(;ne>0&&D<S.byteLength;){D+4>S.byteLength&&a(1),k[0]=S[D++],k[1]=S[D++],k[2]=S[D++],k[3]=S[D++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=L)&&a(3,"bad rgbe scanline format");let q=0,Q;for(;q<H&&D<S.byteLength;){Q=S[D++];let Me=Q>128;if(Me&&(Q-=128),(Q===0||q+Q>H)&&a(3,"bad scanline data"),Me){let Ne=S[D++];for(let Z=0;Z<Q;Z++)X[q++]=Ne}else X.set(S.subarray(D,D+Q),q),q+=Q,D+=Q}let te=L;for(let Me=0;Me<te;Me++){let Ne=0;U[z]=X[Me+Ne],Ne+=L,U[z+1]=X[Me+Ne],Ne+=L,U[z+2]=X[Me+Ne],Ne+=L,U[z+3]=X[Me+Ne],z+=4}ne--}return U},p=function(S,P,C,L){let U=S[P+3],z=Math.pow(2,U-128)/255;C[L+0]=S[P+0]*z,C[L+1]=S[P+1]*z,C[L+2]=S[P+2]*z,C[L+3]=1},v=function(S,P,C,L){let U=S[P+3],z=Math.pow(2,U-128)/255;C[L+0]=yr.toHalfFloat(Math.min(S[P+0]*z,65504)),C[L+1]=yr.toHalfFloat(Math.min(S[P+1]*z,65504)),C[L+2]=yr.toHalfFloat(Math.min(S[P+2]*z,65504)),C[L+3]=yr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let g=f(m),M=g.width,b=g.height,_=d(m.subarray(m.pos),M,b),R,E,y;switch(this.type){case On:y=_.length/4;let S=new Float32Array(y*4);for(let C=0;C<y;C++)p(_,C*4,S,C*4);R=S,E=On;break;case Pt:y=_.length/4;let P=new Uint16Array(y*4);for(let C=0;C<y;C++)v(_,C*4,P,C*4);R=P,E=Pt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:b,data:R,header:g.string,gamma:g.gamma,exposure:g.exposure,type:E,colorSpace:Tn,minFilter:wt,magFilter:wt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var ff=class extends uf{constructor(e){console.warn("RGBELoader has been deprecated. Please use HDRLoader instead."),super(e)}};var nt=72,jt=!0,jf=1.62,rs=.35,Pf=100,r0=18,pE=1,Xv=.45,mE=7,qv=7,Cm=1.05,gE=22,xE=5,Gi={x:33,z:68},Be=(n,e,t)=>n<e?e:n>t?t:n,N=(n,e)=>n+Math.random()*(e-n),ct=(n,e,t)=>n+(e-n)*t,le=n=>document.getElementById(n);function zt(n,e,t){let i=Math.imul(n|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,982451653);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295}function a0(n){let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t.buffer}function Or(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}var Mn={1:{name:"PISTOL",fps:"fps_pistol",auto:!1,rate:.22,dmg:22,pellets:1,spread:.008,mag:13,reload:1.1,start:52,max:130,recoil:.018,sound:"pistol",range:120},2:{name:"ACR RIFLE",fps:"fps_rifle",auto:!0,rate:.09,dmg:16,pellets:1,spread:.012,mag:30,reload:1.7,start:180,max:330,recoil:.011,adsFov:48,sound:"rifle",range:160},3:{name:"R870 SHOTGUN",fps:"fps_shotgun",auto:!1,rate:.75,dmg:11,pellets:9,spread:.06,mag:6,reload:2.2,start:0,max:48,recoil:.05,sound:"shotgun",range:40},4:{name:"RPG-7",model:"RPG7",auto:!1,rate:1,dmg:160,pellets:1,spread:0,mag:1,reload:1.6,start:0,max:30,recoil:.06,scale:.55,muzzle:[-.62,0,0],hold:[.2,-.09,-.34],offset:[0,0,-.12],noHands:!0,sound:"rocket",range:200,rocket:!0}},Pm={c:{name:"Chimp",model:"Chimp",chimp:!0,scale:.56,tint:15917780,hp:45,walk:1.1,run:5.6,radius:.56,height:1,reach:1.8,dmg:[5,8],score:100},t:{name:"Rock Thrower",model:"Chimp",chimp:!0,thrower:!0,scale:.52,tint:13811888,hp:40,walk:1.1,run:5,radius:.54,height:.94,reach:1.7,dmg:[4,7],rockDmg:[4,7],range:20,keep:12,score:130},b:{name:"Big Male",model:"Chimp",chimp:!0,brute:!0,scale:.72,tint:11836554,hp:110,walk:1,run:5,radius:.7,height:1.28,reach:2.2,dmg:[10,14],score:220},A:{name:"SUBJECT ZERO",model:"Chimp",chimp:!0,boss:!0,scale:1.3,tint:9336936,hp:700,armor:.6,walk:1.2,run:5.2,radius:1.3,height:2.3,reach:3.3,dmg:[14,20],rockDmg:[12,16],score:5e3}};for(let n in Pm)Pm[n].key=n;var Lr=new Set(["Militant","GasMask","Ranger"]),vE={idle:"Idle",aim:"Idle_Shoot",run:"Run_Gun",walkShoot:"Walk_Shoot",walk:"Walk",hit:"HitReact",death:"Death",duck:"Duck",punch:"Punch"},Yv=["AK","GrenadeLauncher","Knife_1","Knife_2","Pistol","Revolver","Revolver_Small","RocketLauncher","ShortCannon","Shotgun","Shovel","SMG","Sniper","Sniper_2"],ls=le("view"),Mi=new Zu({canvas:ls,antialias:!1,powerPreference:"high-performance"});Mi.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25));Mi.outputColorSpace=Wt;Mi.toneMapping=ma;Mi.toneMappingExposure=.9;Mi.shadowMap.enabled=!0;Mi.shadowMap.type=da;var Jt=new ks,yE=new oe(6977379);Jt.fog=new vl(yE,.017);var _t=new pn(75,16/9,.06,400);_t.rotation.order="YXZ";Jt.add(_t);var ME=new vo(14084303,3819046,.42);Jt.add(ME);var hi=new br(16773330,2.5);hi.castShadow=!0;hi.shadow.mapSize.set(4096,4096);var Vr=hi.shadow.camera;Vr.left=-30;Vr.right=30;Vr.top=30;Vr.bottom=-30;Vr.near=1;Vr.far=150;hi.shadow.bias=-25e-5;hi.shadow.normalBias=.025;hi.shadow.radius=2.5;Jt.add(hi);Jt.add(hi.target);var Kf=new A(-.42,.8,.42).normalize();function jv(n){let e=new uc;e.scale.setScalar(380),e.material.uniforms.skyGain={value:n},e.material.fragmentShader=`uniform float skyGain;
`+e.material.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","vec3 skc = texColor * skyGain; float skl = dot(skc, vec3(0.2126, 0.7152, 0.0722)); skc *= mix(1.0, 0.55 / max(skl, 0.001), smoothstep(0.35, 1.6, skl)); gl_FragColor = vec4( skc, 1.0 );");let t=e.material.uniforms;return t.turbidity.value=2.4,t.rayleigh.value=1.6,t.mieCoefficient.value=.0012,t.mieDirectionalG.value=.62,t.cloudCoverage.value=.38,t.cloudDensity.value=.45,t.cloudScale.value=25e-5,t.sunPosition.value.copy(Kf).multiplyScalar(400),e}var Zf=jv(.27);Zf.visible=!1;var _P=Zf.material.uniforms;{let n=new Ar(Mi),e=new ks,t=jv(.27);t.material.uniforms.showSunDisc.value=0,t.material.uniforms.cloudCoverage.value=0,e.add(t),Jt.environment=n.fromScene(e,0,.1,1e3).texture,Jt.environmentIntensity=.5}function _E(){let n=window.ASSETS.hdr;if(!n)return;let e=new ff;e.setDataType(Pt);let t=e.parse(a0(n)),i=new Vn(t.data,t.width,t.height,Fn,t.type);i.colorSpace=Tn,i.mapping=bo,i.minFilter=wt,i.magFilter=wt,i.generateMipmaps=!1,i.flipY=!0,i.needsUpdate=!0,Jt.background=i,Jt.backgroundIntensity=jt?.55:.13,Jt.backgroundBlurriness=jt?0:.07;let s=new Ar(Mi).fromEquirectangular(i).texture;Jt.environment=s,Jt.environmentIntensity=.8,Ai.environment=s,Ai.environmentIntensity=.75}var Dc=new A,Mf=new A;Dc.crossVectors(new A(0,1,0),Kf).normalize();Mf.crossVectors(Kf,Dc).normalize();function o0(n,e){let t=(Vr.right-Vr.left)/hi.shadow.mapSize.x,i=new A(n,0,e),s=Math.round(i.dot(Dc)/t)*t-i.dot(Dc),r=Math.round(i.dot(Mf)/t)*t-i.dot(Mf);i.addScaledVector(Dc,s).addScaledVector(Mf,r),hi.target.position.copy(i),hi.position.copy(i).addScaledVector(Kf,75),Zf.position.copy(_t.position),f0.value=pt}var Fa=new vc,Ai=new ks,Im=new pn(62,16/9,.01,10);Ai.add(new vo(14674175,6967360,1.6));Ai.environment=new Ar(Mi).fromScene(new af,.04).texture;Ai.environmentIntensity=.7;var Kv=new br(16769720,1.8);Kv.position.set(-.6,1,.5);Ai.add(Kv);var Rs=new sf(Mi,new Bt(960,540,{type:Pt}));Rs.addPass(new cc(Jt,_t));var ir=new mc(Jt,_t,960,540);ir.updateGtaoMaterial({radius:.9,distanceExponent:1.4,thickness:1.2,scale:1,samples:12});ir.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});ir.blendIntensity=.85;{let n=ir.render.bind(ir),e=[];ir.render=(...t)=>{Jt.traverseVisible(i=>{(i.isSprite||i.isPoints||i.isLine||i.material&&!Array.isArray(i.material)&&(i.material.transparent||i.material.alphaTest>0))&&e.push(i)});for(let i of e)i.visible=!1;n(...t);for(let i of e)i.visible=!0;e.length=0}}Rs.addPass(ir);var l0=new cc(Ai,Im);l0.clear=!1;l0.clearDepth=!0;Rs.addPass(l0);var c0=new No(new he(960,540),.22,.35,.985);Rs.addPass(c0);Rs.addPass(new rf);var SE={uniforms:{tDiffuse:{value:null},uTime:{value:0},uLow:{value:0},uGrain:{value:.035},uRes:{value:new he(960,540)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime, uLow, uGrain; uniform vec2 uRes; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 d = vUv - 0.5; float r2 = dot(d, d);
      vec2 off = d * r2 * 0.012;                                   // chromatic fringe, edges only
      vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.06 - uLow * 0.85);                     // saturation (drains when you're hurt)
      c = (c - 0.5) * 1.07 + 0.5;                                  // contrast
      c += vec3(0.014, 0.008, -0.012) * smoothstep(0.4, 1.0, l);   // warm sunlit highlights
      c += vec3(-0.012, 0.006, 0.004) * (1.0 - smoothstep(0.0, 0.35, l)); // deep green-teal shade
      float vig = smoothstep(0.85, 0.2, r2 * 2.2);
      c *= mix(0.62, 1.0, vig);
      c = mix(c, c * vec3(1.0, 0.35, 0.3), uLow * (1.0 - vig) * 0.8);   // red edges at low health
      c += (h(vUv * uRes + fract(uTime) * 91.7) - 0.5) * uGrain;    // grain
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`},Fr=new Do(SE);Rs.addPass(Fr);var h0=new hf(960,540);Rs.addPass(h0);function u0(){let n=window.innerWidth,e=window.innerHeight;Mi.setSize(n,e,!1),ls.style.width=n+"px",ls.style.height=e+"px",Rs.setSize(n,e);let t=Mi.getPixelRatio();Fr.uniforms.uRes.value.set(n*t,e*t),_t.aspect=n/e,_t.updateProjectionMatrix(),Im.aspect=n/e,Im.updateProjectionMatrix()}window.addEventListener("resize",u0);function yi(n,e,t){let i=document.createElement("canvas");i.width=i.height=n,e(i.getContext("2d"),n);let s=new _r(i);return s.colorSpace=Wt,s.anisotropy=4,t&&(s.wrapS=s.wrapT=Sn),s}var Cs=yi(64,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),Lm=yi(64,(n,e)=>{n.translate(e/2,e/2);for(let i=0;i<7;i++)n.rotate(Math.PI*2/7),n.fillStyle="rgba(255,220,120,0.9)",n.beginPath(),n.moveTo(0,-4),n.lineTo(28,0),n.lineTo(0,4),n.fill();let t=n.createRadialGradient(0,0,0,0,0,16);t.addColorStop(0,"#fff"),t.addColorStop(1,"rgba(255,180,60,0)"),n.fillStyle=t,n.beginPath(),n.arc(0,0,16,0,Math.PI*2),n.fill()}),Zv=yi(64,(n,e)=>{n.strokeStyle="rgba(255,255,255,0.5)",n.lineWidth=3,n.beginPath(),n.arc(e/2,e/2,e/2-4,0,Math.PI*2),n.stroke()});Fa.addElement(new Ss(Cs,130,0,new oe(9075816)));Fa.addElement(new Ss(Cs,60,.35,new oe(8413248)));Fa.addElement(new Ss(Zv,90,.6,new oe(4214896)));Fa.addElement(new Ss(Cs,40,.8,new oe(4218960)));Fa.addElement(new Ss(Zv,140,1,new oe(7362624)));Fa.visible=!1;var Dr=null;function Jv(){if(Dr)return;let n=420,e=new Float32Array(n*3);for(let i=0;i<n;i++)e[i*3]=N(-14,14),e[i*3+1]=N(.2,6),e[i*3+2]=N(-14,14);let t=new Mt;t.setAttribute("position",new Xt(e,3)),Dr=new la(t,new Mr({map:Cs,color:16773336,size:.05,transparent:!0,opacity:.55,depthWrite:!1,blending:xn})),Dr.frustumCulled=!1,Jt.add(Dr)}function TE(n){if(!Dr||!x)return;let e=Dr.geometry.attributes.position,t=e.array,i=pt;for(let s=0;s<t.length;s+=3){t[s]+=Math.sin(i*.3+s)*.05*n+.12*n,t[s+1]+=Math.sin(i*.5+s*1.3)*.04*n,t[s+2]+=Math.cos(i*.25+s)*.05*n;let r=t[s]-x.x,a=t[s+2]-x.z;r>14?t[s]-=28:r<-14&&(t[s]+=28),a>14?t[s+2]-=28:a<-14&&(t[s+2]+=28)}e.needsUpdate=!0}var Qv=yi(64,(n,e)=>{for(let t=0;t<6;t++){let i=e/2+N(-10,10),s=e/2+N(-10,10),r=N(10,20),a=n.createRadialGradient(i,s,0,i,s,r);a.addColorStop(0,"rgba(200,200,200,0.6)"),a.addColorStop(1,"rgba(200,200,200,0)"),n.fillStyle=a,n.fillRect(0,0,e,e)}}),SP=yi(512,(n,e)=>{n.fillStyle="#a58a66",n.fillRect(0,0,e,e);for(let t=0;t<9e3;t++){let i=Math.random();n.fillStyle=i<.33?"rgba(120,98,70,0.35)":i<.66?"rgba(190,165,128,0.3)":"rgba(90,110,60,0.18)";let s=N(1,4);n.fillRect(Math.random()*e,Math.random()*e,s,s)}for(let t=0;t<40;t++)n.fillStyle="rgba(96,120,60,0.25)",n.beginPath(),n.arc(Math.random()*e,Math.random()*e,N(8,30),0,Math.PI*2),n.fill();n.strokeStyle="rgba(80,62,40,0.25)",n.lineWidth=3;for(let t=0;t<14;t++){n.beginPath();let i=Math.random()*e;n.moveTo(0,i);for(let s=0;s<=e;s+=32)n.lineTo(s,i+Math.sin(s*.05+t)*6);n.stroke()}},!0);function $v(n,e,t){let i=new Float32Array(n*n);for(let l=0;l<n;l++)for(let c=0;c<n;c++)i[l*n+c]=e(c,l);let s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d"),a=r.createImageData(n,n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){let h=i[l*n+(c-1+n)%n],u=i[l*n+(c+1)%n],f=i[(l-1+n)%n*n+c],d=i[(l+1)%n*n+c],p=(h-u)*t,v=(f-d)*t,m=1,g=Math.hypot(p,v,m);p/=g,v/=g,m/=g;let M=(l*n+c)*4;a.data[M]=(p*.5+.5)*255,a.data[M+1]=(v*.5+.5)*255,a.data[M+2]=m*255,a.data[M+3]=255}r.putImageData(a,0,0);let o=new _r(s);return o.wrapS=o.wrapT=Sn,o.anisotropy=4,o}function Nc(n,e,t,i){let s=n*t/512,r=e*t/512,a=Math.floor(s),o=Math.floor(r),l=s-a,c=r-o,h=d=>d*d*(3-2*d),u=t|0,f=(d,p)=>zt((d%u+u)%u,(p%u+u)%u,i);return ct(ct(f(a,o),f(a+1,o),h(l)),ct(f(a,o+1),f(a+1,o+1),h(l)),h(c))}var Dm=[];for(let n=0;n<260;n++)Dm.push([Math.random()*512,Math.random()*512,N(1.5,5)]);var TP=$v(512,(n,e)=>{let t=Nc(n,e,8,1)*.6+Nc(n,e,32,2)*.3+Nc(n,e,128,3)*.12;t+=Math.sin(e*.0491+Math.sin(n*.012)*2)*.05;for(let i=0;i<Dm.length;i+=4){let s=Dm[i],r=Math.hypot(n-s[0],e-s[1]);r<s[2]&&(t+=Math.sqrt(1-(r/s[2])**2)*.35)}return t},7),bP=yi(256,(n,e)=>{n.fillStyle="#b9b3a8",n.fillRect(0,0,e,e);for(let t=0;t<6e3;t++)n.fillStyle=Math.random()<.5?"rgba(90,86,80,0.18)":"rgba(230,226,218,0.2)",n.fillRect(Math.random()*e,Math.random()*e,2,2);n.fillStyle="rgba(70,66,60,0.55)",n.fillRect(0,0,4,e),n.fillRect(e-2,0,2,e),n.fillStyle="rgba(60,56,50,0.25)",n.fillRect(0,e*.82,e,3);for(let t=0;t<5;t++)n.fillStyle="rgba(110,80,50,0.12)",n.fillRect(N(10,e-20),e*.5,N(4,10),e*.5);n.fillStyle="#d9b02a";for(let t=0;t<e;t+=40)n.save(),n.translate(t,e*.9),n.transform(1,0,-.8,1,0,0),n.fillRect(0,0,18,e*.1),n.restore();n.fillStyle="rgba(30,30,30,0.85)";for(let t=20;t<e;t+=40)n.save(),n.translate(t,e*.9),n.transform(1,0,-.8,1,0,0),n.fillRect(0,0,18,e*.1),n.restore()},!0),EP=yi(512,(n,e)=>{let t=n.createLinearGradient(0,0,0,e);t.addColorStop(0,"#2f6fb8"),t.addColorStop(.45,"#7fb6e6"),t.addColorStop(.62,"#f2d3a6"),t.addColorStop(.7,"#e8c9a0"),t.addColorStop(1,"#b89a74"),n.fillStyle=t,n.fillRect(0,0,e,e)}),rn={},Ba={},er={};function bE(n){return new Promise((e,t)=>new $u().parse(a0(window.ASSETS.glb[n]),"",e,t))}var EE=new ua,lm={},cm={};function wi(n,e=1,t=e){let i=n+"|"+e+"|"+t;if(lm[i])return lm[i];let s=window.ASSETS.tex||{},r=(a,o)=>{let l=n+"_"+a;if(!s[l])return null;if(!cm[l]){let h=EE.load("data:image/webp;base64,"+s[l]);h.wrapS=h.wrapT=Sn,h.anisotropy=8,o&&(h.colorSpace=Wt),cm[l]=h}let c=cm[l].clone();return c.repeat.set(e,t),c};return lm[i]={map:r("diff",!0),normalMap:r("nor_gl"),roughnessMap:r("rough")}}var wE={corrugated:{tex:"rusty_corrugated_iron",mean:.0397,scale:.55,mix:.1,mod:.8,ns:1.9,rough:.75,minR:.6,sat:.85},painted:{tex:"rusty_painted_metal",mean:.0696,scale:.42,mix:.05,mod:.75,ns:1.4,rough:.7,minR:.55,sat:.85},sandbag:{tex:"concrete_floor_worn_001",mean:.0941,scale:1.1,mix:0,mod:.6,ns:1.6,rough:.6,minR:.95,sat:1},planks:{tex:"weathered_planks",mean:.0623,scale:.75,mix:.55,mod:.8,ns:1.3,rough:.8,minR:.8,sat:.9},concrete:{tex:"concrete_floor_worn_001",mean:.0941,scale:.6,mix:.25,mod:.7,ns:1.2,rough:.8,minR:.9,sat:.9},grime:{tex:"rusty_metal_02",mean:.3047,scale:.42,mix:.08,mod:.45,ns:.5,rough:.4,minR:.6,sat:.85}};function ey(n){return/Container|TrashContainer|Structure|Shed|Garage/i.test(n)?"corrugated":/Vehicle|Tank|Truck|Pickup|Car|WaterTower|WaterTank|GasTank|Pipe|StreetLight|Fence|Generator|Debris_BrokenCar|Barrel/i.test(n)?"painted":/Crate|Pallet|Wood|Plank/i.test(n)?"planks":/Sack|Sandbag/i.test(n)?"sandbag":/Barrier|Concrete|Block|Wall/i.test(n)?"concrete":"grime"}var hm={},um=new Map;function AE(n){if(hm[n])return hm[n];let e=wE[n],t=wi(e.tex);return t.map?hm[n]={detMap:{value:t.map},detNor:{value:t.normalMap},detRough:{value:t.roughnessMap},detScale:{value:e.scale},detMean:{value:e.mean},detMix:{value:e.mix},detMod:{value:e.mod},detNS:{value:e.ns},detRoughK:{value:e.rough},detMinR:{value:e.minR},detSat:{value:e.sat}}:null}function ov(n,e="grime"){if(!n||n.transparent||!n.isMeshStandardMaterial)return n;let t=n.uuid+e;if(um.has(t))return um.get(t);let i=AE(e);if(!i)return n;let s=n.clone();return um.set(t,s),s.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGWP; varying vec3 vGWN;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 gwp = vec4(transformed, 1.0); vec3 gwn = objectNormal;
        #ifdef USE_INSTANCING
          gwp = instanceMatrix * gwp; gwn = mat3(instanceMatrix) * gwn;
        #endif
        vGWP = (modelMatrix * gwp).xyz; vGWN = normalize(mat3(modelMatrix) * gwn);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D detMap, detNor, detRough; uniform float detScale, detMean, detMix, detMod, detNS, detRoughK, detMinR, detSat;
        varying vec3 vGWP; varying vec3 vGWN; vec3 gBW; vec3 gP; float gRough;
        vec3 tri(sampler2D t) { return texture2D(t, gP.zy).rgb * gBW.x + texture2D(t, gP.xz).rgb * gBW.y + texture2D(t, gP.xy).rgb * gBW.z; }`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          vec3 nw = normalize(vGWN);
          gBW = pow(abs(nw), vec3(5.0)); gBW /= (gBW.x + gBW.y + gBW.z + 1e-4);
          gP = vGWP * detScale;
          vec3 d = tri(detMap);
          float dl = dot(d, vec3(0.2126, 0.7152, 0.0722));
          float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          vec3 base = mix(vec3(lum), diffuseColor.rgb, detSat);                       // mute the cartoon colours
          vec3 painted = base * mix(1.0, clamp(dl / detMean, 0.35, 1.7), detMod);        // surface detail in the paint
          diffuseColor.rgb = mix(painted, d / detMean * max(lum, 0.05) * 0.85, detMix);   // bare material (rust, wood) showing through
          float low = 1.0 - smoothstep(0.0, 2.2, vGWP.y);
          diffuseColor.rgb *= 1.0 - low * 0.16;                                         // dust/dirt at the base
          gRough = dot(tri(detRough), vec3(0.333));
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = clamp(max(roughnessFactor, detMinR) * mix(1.0, 0.8 + 0.4 * gRough, detRoughK), detMinR, 1.0);   // detail, but no glossy sheen`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          vec3 nw = normalize(vGWN);
          vec3 nx = texture2D(detNor, gP.zy).xyz * 2.0 - 1.0, ny = texture2D(detNor, gP.xz).xyz * 2.0 - 1.0, nz = texture2D(detNor, gP.xy).xyz * 2.0 - 1.0;
          nx.xy *= detNS; ny.xy *= detNS; nz.xy *= detNS;
          vec3 bX = vec3(nx.xy + nw.zy, abs(nx.z) * nw.x).zyx;                          // whiteout-blended triplanar normals
          vec3 bY = vec3(ny.xy + nw.xz, abs(ny.z) * nw.y).xzy;
          vec3 bZ = vec3(nz.xy + nw.xy, abs(nz.z) * nw.z);
          vec3 nb = normalize(bX * gBW.x + bY * gBW.y + bZ * gBW.z);
          normal = normalize((viewMatrix * vec4(nb, 0.0)).xyz);
        }`)},s.customProgramCacheKey=()=>"surf2",s}function RE(n){n.scenes.forEach(e=>{e.updateMatrixWorld(!0);let t=[],i=ey(e.name);e.traverse(s=>{s.isMesh&&(n.__weather&&(s.material=Array.isArray(s.material)?s.material.map(r=>ov(r,i)):ov(s.material,i)),t.push({geo:s.geometry,mat:s.material,matrix:s.matrixWorld.clone()}))}),rn[e.name]={scene:e,parts:t,box:new _n().setFromObject(e)}})}var f0={value:0},lv=new Set;function ty(n,e){!n||lv.has(n)||(lv.add(n),(n.alphaTest>0||n.transparent)&&(n.transparent=!1,n.alphaTest=.5,n.side=gn,n.depthWrite=!0),/mousse/i.test(n.name)&&n.color.multiply(new oe(.52,.6,.42)),/Leaves|needles|Palm|Fern|Monstera|Banana|alpha|Tree_[1-4]|Broadleaf/i.test(n.name)&&n.color.multiply(new oe(.86,.92,.8)),n.envMapIntensity=.7,e&&(n.onBeforeCompile=t=>{t.uniforms.uFT=f0,t.uniforms.uAmp={value:e},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uFT, uAmp;`).replace("#include <project_vertex>",`
      vec4 swp = vec4(transformed, 1.0);
      #ifdef USE_BATCHING
        swp = batchingMatrix * swp;
      #endif
      #ifdef USE_INSTANCING
        swp = instanceMatrix * swp;
      #endif
      swp = modelMatrix * swp;
      float sAmp = uAmp * clamp(swp.y / 6.0, 0.0, 1.2);
      swp.x += (sin(uFT * 1.3 + swp.x * 0.35 + swp.z * 0.21) + 0.3 * sin(uFT * 3.7 + swp.y * 2.1 + swp.x)) * sAmp;
      swp.z += (cos(uFT * 1.1 + swp.z * 0.31 + swp.x * 0.17) + 0.3 * cos(uFT * 3.3 + swp.y * 1.9)) * sAmp * 0.7;
      vec4 mvPosition = viewMatrix * swp;
      gl_Position = projectionMatrix * mvPosition;`)},n.customProgramCacheKey=()=>"foliage"+e))}function CE(){for(let[n,e]of Object.entries(rn)){let t=0,i=0,s=!0;if(/^(Broadleaf|Fern2|Calathea|Anthurium)/.test(n))t=.05,i=34,s=!1;else if(/^(Fern_|Monstera|Banana_)/.test(n))t=.06,i=58,s=!1;else if(/^(BananaTree|CurlyPalm)/.test(n))t=.08,i=60;else if(/^(Palm|Coconut)/.test(n))t=.1,i=82;else if(/^Bamboo/.test(n))t=.16,i=75;else if(/^JungleTree/.test(n))t=.07;else if(/^(Rock|Stump)/.test(n))i=70;else continue;e.cull=i,e.shadow=s,e.jungle=!0;for(let r of e.parts)ty(r.mat,/^(Rock|Stump)/.test(n)?0:t)}}async function PE(n){let e=Object.keys(window.ASSETS.glb),t=0;for(let i of e){let s=await bE(i);["compound","guns","town","scifi","jungle","gear","nyc"].includes(i)?(s.__weather=!["guns","jungle","gear","nyc"].includes(i),RE(s)):Ba[i]=s,n(++t/(e.length+2))}CE(),_E(),n((e.length+1)/(e.length+2)),await IE(),n(1)}var nn={difficulty:1,sens:1,fov:75,master:.8,music:.5,sfx:1,quality:2,invertY:!1};try{Object.assign(nn,JSON.parse(localStorage.getItem("rambo3d_settings")||"{}"))}catch{}try{let n=parseFloat(localStorage.getItem("rambo3d_sens"));n>=.2&&n<=3&&!localStorage.getItem("rambo3d_settings")&&(nn.sens=n)}catch{}function Ec(){try{localStorage.setItem("rambo3d_settings",JSON.stringify(nn))}catch{}}var cv=[{name:"RECRUIT",dmg:.6,acc:.82,notice:.7,nade:.6},{name:"SOLDIER",dmg:1,acc:1,notice:1,nade:1},{name:"VETERAN",dmg:1.35,acc:1.12,notice:1.3,nade:1.4}],Da=()=>cv[nn.difficulty]||cv[1],Ei=null,zn=null,qi=!1,wc=null,Na=null;function d0(){Ei&&(wc.gain.value=qi?0:nn.master,zn.gain.value=.7*nn.sfx,Na.gain.value=.55*nn.music)}function Oi(){if(!Ei)try{Ei=new(window.AudioContext||window.webkitAudioContext),wc=Ei.createGain(),wc.connect(Ei.destination),zn=Ei.createGain(),zn.connect(wc),Na=Ei.createGain(),Na.connect(wc),d0()}catch{Ei=null}return Ei&&Ei.state==="suspended"&&Ei.resume(),Ei}async function IE(){let n=Oi();if(n){for(let[e,t]of Object.entries(window.ASSETS.snd||{}))try{er[e]=await n.decodeAudioData(a0(t))}catch{}try{await DE()}catch(e){console.warn("gun sounds",e)}}}var Nr={},LE={pistol:{crack:.75,bodyF:4200,bodyDur:.11,body:.8,thumpF:150,thump:.55,mech:.35,tail:.9,wet:.32,echo:.21},rifle:{crack:1,bodyF:5600,bodyDur:.09,body:.75,thumpF:115,thump:.6,mech:.3,tail:1.1,wet:.36,echo:.24},shotgun:{crack:.8,bodyF:3e3,bodyDur:.26,body:1,thumpF:72,thump:.95,mech:.2,tail:1.4,wet:.4,echo:.26},sniper:{crack:1,bodyF:6500,bodyDur:.14,body:.9,thumpF:95,thump:.8,mech:.25,tail:1.6,wet:.45,echo:.3},boom:{crack:.3,bodyF:1800,bodyDur:.9,body:1,thumpF:55,thump:1,mech:0,tail:2.4,wet:.5,echo:.34,long:!0}};async function DE(){for(let[e,t]of Object.entries(LE)){Nr[e]=[];for(let i=0;i<3;i++){let s=Math.ceil(44100*(t.tail+.3)),r=new OfflineAudioContext(1,s,44100),a=r.createBuffer(1,44100*2,44100),o=a.getChannelData(0);for(let E=0;E<o.length;E++)o[E]=Math.random()*2-1;let l=r.createBuffer(1,Math.ceil(44100*t.tail),44100),c=l.getChannelData(0),h=0;for(let E=0;E<c.length;E++){let y=E/44100;h+=(Math.random()*2-1-h)*.18,c[E]=h*Math.exp(-y*(4.2/t.tail))*.6}for(let[E,y]of[[t.echo,.45],[t.echo*2.1,.2]]){let S=Math.floor(E*44100);for(let P=0;P<44100*.05&&S+P<c.length;P++)c[S+P]+=(Math.random()*2-1)*y*Math.exp(-P/(44100*.012))}let u=r.createConvolver();u.normalize=!0,u.buffer=l;let f=r.createGain();f.gain.value=t.wet;let d=r.createBiquadFilter();d.type="lowpass",d.frequency.value=2600;let p=r.createGain();p.gain.value=1,p.connect(r.destination),p.connect(u),u.connect(d).connect(f).connect(r.destination);let v=(E,y,S,P,C,L,U,z=.001)=>{let D=r.createBufferSource();D.buffer=a;let H=r.createBiquadFilter();H.type=S,H.Q.value=L,H.frequency.setValueAtTime(P,E),C&&H.frequency.exponentialRampToValueAtTime(C,E+y);let k=r.createGain();k.gain.setValueAtTime(1e-4,E),k.gain.exponentialRampToValueAtTime(U,E+z),k.gain.exponentialRampToValueAtTime(1e-4,E+y),D.connect(H).connect(k).connect(p),D.start(E,Math.random()*1.5),D.stop(E+y+.02)},m=1+(i-1)*.06;v(0,.028,"highpass",2200*m,0,.7,t.crack),v(0,t.bodyDur*(t.long?1.6:1),"lowpass",t.bodyF*m,160,.8,t.body,.002),t.long&&v(.05,1.6,"lowpass",600,60,.6,.7,.03);let g=r.createOscillator(),M=r.createGain();g.type="sine",g.frequency.setValueAtTime(t.thumpF*m,0),g.frequency.exponentialRampToValueAtTime(32,t.long?.6:.14),M.gain.setValueAtTime(t.thump,0),M.gain.exponentialRampToValueAtTime(1e-4,t.long?.9:.2),g.connect(M).connect(p),g.start(0),g.stop(1),t.mech&&(v(0,.012,"bandpass",3400,0,5,t.mech),v(.055,.014,"bandpass",2600,0,5,t.mech*.6));let b=await r.startRendering(),_=b.getChannelData(0),R=0;for(let E=0;E<_.length;E++)R=Math.max(R,Math.abs(_[E]));if(R>0)for(let E=0;E<_.length;E++)_[E]*=.92/R;Nr[e].push(b)}}}function _a(n,e,t,i){let s=Oi();if(!s||qi||!Nr[n]||!Nr[n].length)return!1;let r=s.createBufferSource();r.buffer=Nr[n][Math.floor(Math.random()*Nr[n].length)],r.playbackRate.value=N(.95,1.05);let a=s.createGain();a.gain.value=e*(t?Be(1-t/85,.07,1):1);let o=r;if(t){let l=s.createBiquadFilter();l.type="lowpass",l.frequency.value=Be(16e3*Math.exp(-t/20),700,16e3),o=o.connect(l)}if(o=o.connect(a),i&&s.createStereoPanner){let l=s.createStereoPanner(),c=Math.atan2(i.x-x.x,i.z-x.z);l.pan.value=Be(-Math.sin(c-x.yaw-Math.PI)*.75,-.75,.75),o=o.connect(l)}return o.connect(zn),r.start(s.currentTime+(t?t/343:0)),!0}var Ye=null,Cr=0;function NE(){let n=Oi();if(!n||Ye)return;let e=n.createBuffer(1,n.sampleRate*4,n.sampleRate),t=e.getChannelData(0),i=0;for(let y=0;y<t.length;y++)i=i*.985+(Math.random()*2-1)*.15,t[y]=i;let s=n.createBuffer(1,n.sampleRate*3,n.sampleRate),r=s.getChannelData(0);for(let y=0;y<r.length;y++)r[y]=Math.random()*2-1;let a=y=>{let S=n.createBufferSource();return S.buffer=y,S.loop=!0,S.start(0,Math.random()*2),S},o=n.createGain();o.gain.value=0,o.connect(zn);for(let[y,S]of[["amb_jungle",.5],["amb_cicada",.22]]){if(!er[y])continue;let P=n.createBufferSource();P.buffer=er[y],P.loop=!0;let C=n.createGain();C.gain.value=S,P.connect(C).connect(o),P.start(0,Math.random()*er[y].duration)}let l=!!er.amb_jungle;if(!l)for(let[y,S,P,C]of[[4700,31,.061,.016],[6300,23,.043,.011]]){let L=n.createBiquadFilter();L.type="bandpass",L.frequency.value=y,L.Q.value=5;let U=n.createGain();U.gain.value=C*.5;let z=n.createOscillator(),D=n.createGain();z.type="square",z.frequency.value=S,D.gain.value=C*.35,z.connect(D).connect(U.gain),z.start();let H=n.createOscillator(),k=n.createGain();H.frequency.value=P,k.gain.value=C*.45,H.connect(k).connect(U.gain),H.start(),a(s).connect(L).connect(U).connect(zn)}let c=n.createBiquadFilter();c.type="bandpass",c.frequency.value=2400,c.Q.value=.4;let h=n.createGain();h.gain.value=.006;let u=n.createOscillator(),f=n.createGain();u.frequency.value=.13,f.gain.value=.004,u.connect(f).connect(h.gain),u.start(),a(s).connect(c).connect(h).connect(zn);let d=n.createOscillator();d.type="sawtooth",d.frequency.value=680;let p=n.createOscillator(),v=n.createGain();p.frequency.value=.45,v.gain.value=170,p.connect(v).connect(d.frequency),p.start();let m=n.createBiquadFilter();m.type="lowpass",m.frequency.value=1500;let g=n.createGain();g.gain.value=0,d.connect(m).connect(g).connect(zn),d.start();let M=n.createGain();M.gain.value=0,M.connect(Na);let b=n.createBiquadFilter();b.type="lowpass",b.frequency.value=520,b.connect(M);for(let[y,S]of[[73.42,-6],[73.42,7],[110,3],[174.61,-4]]){let P=n.createOscillator();P.type="sawtooth",P.frequency.value=y,P.detune.value=S;let C=n.createGain();C.gain.value=.05,P.connect(C).connect(b),P.start()}let _=n.createOscillator(),R=n.createGain();_.frequency.value=.05,R.gain.value=260,_.connect(R).connect(b.frequency),_.start();let E=n.createGain();E.gain.value=0,E.connect(Na),Ye={pad:M,drums:E,nb:e,siren:g,bed:o,haveBed:l,next:n.currentTime+.1,step:0,birdT:1,gibbonT:N(8,16),crickT:2,hootT:N(10,20)}}function UE(n,e){let t=Oi();if(!t||qi)return;let i=t.currentTime,s=t.createStereoPanner?t.createStereoPanner():null;s&&(s.pan.value=N(-.9,.9),s.connect(zn));let r=s||zn,a=(o,l,c,h,u,f="sine")=>{let d=t.createOscillator(),p=t.createGain();d.type=f,d.frequency.setValueAtTime(l,o),d.frequency.exponentialRampToValueAtTime(c,o+h),p.gain.setValueAtTime(1e-4,o),p.gain.exponentialRampToValueAtTime(u,o+h*.2),p.gain.exponentialRampToValueAtTime(1e-4,o+h),d.connect(p).connect(r),d.start(o),d.stop(o+h+.02)};if(n===0){let o=3+(Math.random()*5|0),l=N(2600,4200);for(let c=0;c<o;c++)a(i+c*N(.07,.11),l*N(.9,1.1),l*N(1.2,1.6),.06,e)}else if(n===1){let o=N(650,900);for(let l=0;l<3;l++)a(i+l*.7,o,o*1.06,.18,e*.8),a(i+l*.7+.24,o*1.32,o*1.5,.3,e*.8)}else if(n===2){let o=N(1800,2400);a(i,o*1.4,o*.7,.5,e*.7,"triangle"),a(i+.6,o*1.4,o*.7,.5,e*.6,"triangle")}else for(let o=0;o<10;o++)a(i+o*.045,5200,5e3,.025,e*.5)}function OE(n){let e=Oi();if(!e||qi)return;let t=e.currentTime,i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=1800,i.connect(zn);let s=6+(Math.random()*5|0);for(let r=0;r<s;r++){let a=t+r*(.55-r*.025),o=480+r*45,l=o*1.9,c=.42,h=e.createOscillator(),u=e.createGain();h.type="sine",h.frequency.setValueAtTime(o,a),h.frequency.exponentialRampToValueAtTime(l,a+c*.6),h.frequency.exponentialRampToValueAtTime(o*1.2,a+c),u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(n*(.5+r/s),a+.08),u.gain.exponentialRampToValueAtTime(1e-4,a+c),h.connect(u).connect(i),h.start(a),h.stop(a+c+.05)}}var FE=[36.71,36.71,0,36.71,43.65,0,36.71,41.2,36.71,36.71,0,36.71,48.99,0,43.65,41.2];function BE(n){let e=Ei;if(!e||!Ye)return;let t=0;if(ut==="playing"){for(let r of et)if(r.state!=="idle"&&r.state!=="dead"&&Math.hypot(r.x-x.x,r.z-x.z)<45&&(r.unseenT||0)<8){t=1;break}Wr&&et.some(r=>r.T.boss&&r.state!=="dead")&&(t=1)}Cr=ct(Cr,t,Math.min(1,n*(t>Cr?1.5:.25)));let i=ut==="playing"||ut==="paused";Ye.pad.gain.setTargetAtTime(i?.5*(1-Cr*.55):.15,e.currentTime,.5),Ye.drums.gain.setTargetAtTime(i?Cr:0,e.currentTime,.3);let s=60/124/4;for(;Ye.next<e.currentTime+.15;){let r=Ye.next,a=Ye.step%16;if(Cr>.02){if(a%4===0){let l=e.createOscillator(),c=e.createGain();l.frequency.setValueAtTime(110,r),l.frequency.exponentialRampToValueAtTime(42,r+.12),c.gain.setValueAtTime(.5,r),c.gain.exponentialRampToValueAtTime(.001,r+.25),l.connect(c).connect(Ye.drums),l.start(r),l.stop(r+.3)}if(a===4||a===12){let l=e.createBufferSource();l.buffer=Ye.nb;let c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=1800;let h=e.createGain();h.gain.setValueAtTime(.35,r),h.gain.exponentialRampToValueAtTime(.001,r+.16),l.connect(c).connect(h).connect(Ye.drums),l.start(r,Math.random()),l.stop(r+.2)}if(a%2===1){let l=e.createBufferSource();l.buffer=Ye.nb;let c=e.createBiquadFilter();c.type="highpass",c.frequency.value=7e3;let h=e.createGain();h.gain.setValueAtTime(.09,r),h.gain.exponentialRampToValueAtTime(.001,r+.04),l.connect(c).connect(h).connect(Ye.drums),l.start(r,Math.random()),l.stop(r+.06)}let o=FE[a];if(o){let l=e.createOscillator(),c=e.createBiquadFilter(),h=e.createGain();l.type="sawtooth",l.frequency.value=o*2,c.type="lowpass",c.frequency.setValueAtTime(900,r),c.frequency.exponentialRampToValueAtTime(160,r+s*1.6),h.gain.setValueAtTime(.2,r),h.gain.exponentialRampToValueAtTime(.001,r+s*1.8),l.connect(c).connect(h).connect(Ye.drums),l.start(r),l.stop(r+s*2)}}Ye.next+=s,Ye.step++}if(!Ye.city&&(ut==="playing"||ut==="title")){let r=1-Cr*.7;if(Ye.bed.gain.setTargetAtTime(ut==="playing"?.55*(1-Cr*.45):.3,e.currentTime,.8),Ye.birdT-=n,Ye.birdT<=0&&(Ye.birdT=Ye.haveBed?N(6,14):N(.8,3.2),UE(Ye.haveBed?1:Math.floor(Math.random()*4),.016*r)),Ye.gibbonT-=n,Ye.gibbonT<=0){Ye.gibbonT=N(35,70);let a=N(0,6.28);Ts("amb_gibbon",60,{x:x.x+Math.sin(a)*60,z:x.z+Math.cos(a)*60},.55*r)||OE(.03*r)}if(!Ye.haveBed&&(Ye.crickT-=n,Ye.crickT<=0)){Ye.crickT=N(1.5,4);for(let a=0;a<4;a++)qe(N(4300,4500),.03,"sine",.006*r,null,a*.06)}if(ut==="playing"){if(Ye.hootT-=n,Ye.hootT<=0&&(Ye.hootT=N(18,34),et.some(o=>o.chimp&&o.state==="idle"))){let o=N(0,6.28),l=N(45,70);Cn.hoot(l,1,{x:x.x+Math.sin(o)*l,z:x.z+Math.cos(o)*l})}let a=Math.hypot(x.x-36,x.z-8);Ye.siren.gain.setTargetAtTime(et.some(o=>o.T.boss&&o.state!=="dead")?Be(1-a/70,0,1)*.02:0,e.currentTime,.5)}}}function zE(n){qe(N(5200,6800),.035,"triangle",.018,null,n),qe(N(4200,5600),.03,"triangle",.012,null,n+N(.06,.12))}function Ts(n,e,t,i=1,s=1,r=0){let a=Oi();if(!a||qi||!er[n])return!1;let o=a.createBufferSource();o.buffer=er[n],o.playbackRate.value=s;let l=a.createGain();l.gain.value=i*Be(1-e/80,.04,1)*Be(6/Math.max(e,6),.25,1);let c=a.createBiquadFilter();c.type="lowpass",c.frequency.value=Be(18e3*Math.exp(-e/28),900,18e3);let h=o.connect(c).connect(l);if(t&&a.createStereoPanner){let u=a.createStereoPanner(),f=Math.atan2(t.x-x.x,t.z-x.z);u.pan.value=Be(-Math.sin(f-x.yaw-Math.PI)*.8,-.8,.8),h=h.connect(u)}return h.connect(zn),o.start(a.currentTime+e/343,r),!0}function hv(n,e=1,t=1){let i=Oi();if(!i||qi||!er[n])return;let s=i.createBufferSource();s.buffer=er[n],s.playbackRate.value=t;let r=i.createGain();r.gain.value=e,s.connect(r).connect(zn),s.start()}function qe(n,e,t,i,s,r){let a=Oi();if(!a||qi)return;let o=a.currentTime+(r||0),l=a.createOscillator(),c=a.createGain();l.type=t||"square",l.frequency.setValueAtTime(n,o),s&&l.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(i||.1,o),c.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(c).connect(zn),l.start(o),l.stop(o+e+.02)}var ny=(()=>{let n=null;return e=>{if(n)return n;n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let t=n.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;return n}})();function vn(n,e,t,i,s,r){let a=Oi();if(!a||qi)return;let o=a.currentTime+(s||0),l=a.createBufferSource();l.buffer=ny(a);let c=a.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(Math.max(60,t*.15),o+n),c.Q.value=i||.7;let h=a.createGain(),u=e*(r?Be(1-r/70,.08,1):1);h.gain.setValueAtTime(u,o),h.gain.exponentialRampToValueAtTime(.001,o+n),l.connect(c).connect(h).connect(zn),l.start(o,Math.random()),l.stop(o+n+.05)}var We={pistol:()=>{_a("pistol",.85)||(vn(.18,.55,5200),qe(150,.08,"square",.12,60))},rifle:()=>{_a("rifle",.8)||(vn(.14,.5,4200),qe(110,.07,"square",.14,50))},shotgun:()=>{_a("shotgun",1)||(vn(.45,.9,2600),qe(70,.25,"sawtooth",.2,35))},rocket:()=>{vn(.7,.45,900,2),qe(300,.5,"sawtooth",.06,80)},rifleE:(n,e)=>{_a("rifle",.6,Math.max(n,1),e)||vn(.12,.38,3600,.7,0,n)},shotgunE:(n,e)=>{_a("shotgun",.7,Math.max(n,1),e)||vn(.35,.6,2200,.7,0,n)},sniper:(n,e)=>{_a("sniper",.9,Math.max(n,1),e)||vn(.5,.7,6e3,.7,0,n)},laser:n=>{qe(1400,.12,"sawtooth",.06*Be(1-n/60,.1,1),400)},cannon:n=>{vn(.9,1,1200,.7,0,n),qe(55,.6,"sawtooth",.2,30)},boom:(n,e)=>{_a("boom",1,Math.max(n,1),e)||(vn(1.3,1.1,1800,.6,0,n),qe(48,.9,"sine",.35,28))},kill:()=>{qe(190,.1,"square",.07,110),qe(1300,.05,"square",.045,null,.03)},pin:()=>{qe(3100,.03,"square",.04),qe(2200,.05,"triangle",.04,null,.05)},whoosh:()=>vn(.25,.12,1400,1.5),nadeBeep:n=>qe(1900,.05,"square",.05*Be(1-n/20,.15,1)),bounce:n=>qe(N(500,800),.04,"triangle",.05*Be(1-n/20,.1,1)),shout:n=>{qe(N(220,280),.12,"sawtooth",.035*Be(1-n/30,.1,1),180),qe(N(300,340),.15,"sawtooth",.03*Be(1-n/30,.1,1),220,.12)},click:()=>qe(1800,.03,"square",.05),reload:()=>{qe(500,.05,"square",.06),qe(320,.06,"square",.06,null,.25),qe(900,.05,"square",.07,null,.55)},pump:()=>{vn(.08,.2,2500,3),vn(.08,.2,1800,3,.15)},hitmark:()=>qe(2400,.04,"square",.05),head:()=>{qe(2600,.05,"square",.06),qe(3400,.06,"square",.05,null,.04)},hurt:()=>{qe(160,.22,"sawtooth",.12,70),vn(.15,.25,900)},ric:()=>qe(N(2400,4200),.07,"triangle",.03,N(800,1500)),pickup:()=>{qe(660,.07,"square",.06),qe(990,.1,"square",.06,null,.06)},card:()=>[523,659,784,1047].forEach((n,e)=>qe(n,.12,"square",.07,null,e*.08)),gate:()=>{vn(1.6,.25,400),qe(70,1.4,"sawtooth",.05,55)},denied:()=>{qe(220,.12,"square",.08),qe(160,.18,"square",.08,null,.12)},alert:()=>qe(500,.15,"square",.04,700),step:()=>{if(x.wade>.3){We.splash(.35);return}vn(.07,.09,N(2600,4200),.5),vn(.05,.06,N(900,1400),1.2,.03)},splash:(n=.5)=>{vn(.28,.22*n,N(1100,1600),.8),vn(.12,.12*n,500,1.5,.05)},thud:(n,e)=>{vn(e?.5:.18,e?.6:.3,e?500:1400,.8,0,n),qe(e?60:120,.15,"sine",e?.25:.1,40)},punch:()=>{vn(.12,.5,900,1),qe(90,.12,"sine",.3,45)},swap:()=>hv("weapon_change",.45),droneDie:()=>hv("enemy_destroy",.6),win:()=>[523,659,784,1047,1319].forEach((n,e)=>qe(n,.22,"square",.09,null,e*.16))},Ac=32,If=[],Nm=[],fm=0;function HE(n){return(n.index?"i":"n")+Object.keys(n.attributes).sort().map(e=>{let t=n.attributes[e];return e+t.itemSize+(t.normalized?"n":"")+t.array.constructor.name}).join(",")}var Lf=class{constructor(){this.groups=new Map,this.veg=new Map}add(e,t,i,s,r){let a=rn[e];if(!a){console.warn("missing",e);return}let o=new Ae().compose(t,new gt().setFromAxisAngle(new A(0,1,0),i),new A(s,s,s));if(r&&o.multiply(new Ae().makeTranslation(r.x,r.y,r.z)),a.jungle){for(let h of a.parts){let u=h.mat.uuid+"|"+HE(h.geo);this.veg.has(u)||this.veg.set(u,{mat:h.mat,geos:new Map,list:[],shadow:a.shadow!==!1});let f=this.veg.get(u);f.geos.set(h.geo.uuid,h.geo),f.list.push({geo:h.geo,m:o.clone().multiply(h.matrix),x:t.x,z:t.z,cull:a.cull||0})}return}let l=Math.floor(t.x/Ac),c=Math.floor(t.z/Ac);for(let h of a.parts){let u=l+","+c+"|"+h.geo.uuid+"|"+h.mat.uuid;this.groups.has(u)||this.groups.set(u,{geo:h.geo,mat:h.mat,list:[],cx:(l+.5)*Ac,cz:(c+.5)*Ac,cull:a.cull||0,shadow:a.shadow!==!1}),this.groups.get(u).list.push(o.clone().multiply(h.matrix))}}build(e){If=[],Nm=[];for(let t of this.veg.values()){let i=0,s=0;for(let l of t.geos.values())i+=l.attributes.position.count,s+=l.index?l.index.count:0;let r=new bl(t.list.length,i,s,t.mat),a=new Map;for(let[l,c]of t.geos)a.set(l,r.addGeometry(c));let o=[];for(let l of t.list){let c=r.addInstance(a.get(l.geo.uuid));r.setMatrixAt(c,l.m),l.cull&&o.push([c,l.x,l.z,l.cull])}r.castShadow=t.shadow,r.receiveShadow=!0,r.perObjectFrustumCulled=!0,r.sortObjects=!0,e.add(r),o.length&&Nm.push({bm:r,cl:o})}for(let t of this.groups.values()){let i=new pi(t.geo,t.mat,t.list.length);t.list.forEach((s,r)=>i.setMatrixAt(r,s)),i.castShadow=t.shadow,i.receiveShadow=!0,i.computeBoundingSphere(),t.cull&&(i.userData.cull=t.cull,i.userData.cx=t.cx,i.userData.cz=t.cz,If.push(i)),e.add(i)}}},uv=new es,fv=new Ae,dm=new mn;function iy(n){let e=_t.position.x,t=_t.position.z;if(_t.updateMatrixWorld(),fv.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),uv.setFromProjectionMatrix(fv),et)for(let i of et){if(!i.chimp)continue;let s=i.sizeK,r=Math.hypot(i.x-e,i.z-t);dm.center.set(i.x,i.y+.6*s,i.z),dm.radius=1.6*s,i.obj.visible=r<9||r<85&&uv.intersectsSphere(dm)}for(let i of If)i.visible=Math.hypot(i.userData.cx-e,i.userData.cz-t)<i.userData.cull+Ac*.71;if(fm-=1,!(fm>0&&!n)){fm=8;for(let{bm:i,cl:s}of Nm)for(let[r,a,o,l]of s){let c=a-e,h=o-t;i.setVisibleAt(r,c*c+h*h<l*l)}}}var be,Kn,et,In,za,Ca,jn,sy,qt,wa,x,ut="loading",Um="Rambo",Yt=0,sr=0,Gr=0,p0=0,ry=0,kc=0,m0=0,Pa=0,pt=0,ws=0,ay="",Uc=0,Wr=!1,Br=0,pm=100,Om=0,_f=!1,df=0,mm=0,Ho=0,Oc=0,yn=0,Fc=0,Fm=!1,ko=0,Rc=0,Vc="normal",Sf=0,Bm=0,gm=0,Df=!1,at={};function an(n,e,t,i,s,r,a,o=0){let l={x0:n,x1:e,z0:t,z1:i,h:s,y0:o,kind:r||"solid",ref:a};return Kn.push(l),l}function Kc(n,e,t,i){let s=Be(n,i.x0,i.x1),r=Be(e,i.z0,i.z1),a=n-s,o=e-r;return a*a+o*o<t*t}function Hn(n,e,t,i){if(jt?Math.abs(n)>95-t:n<1+t||e<1+t||n>nt-1-t||e>nt-1-t)return!0;for(let s of Kn)if(!(s.open||s.walk||s.y0>1.5)&&!(i&&s.h<i-.4)&&Kc(n,e,t,s))return!0;return!1}function Zc(n,e,t,i){let s=t,r=null;if(e.y<-1e-4){let a=-n.y/e.y;a>0&&a<s&&(s=a,r={ground:!0})}for(let a of Kn){if(a.open||i&&a.h<1)continue;let o=0,l=s,c=[[n.x,e.x,a.x0,a.x1],[n.y,e.y,a.y0||0,a.h],[n.z,e.z,a.z0,a.z1]],h=!0;for(let[u,f,d,p]of c){if(Math.abs(f)<1e-9){if(u<d||u>p){h=!1;break}continue}let v=(d-u)/f,m=(p-u)/f;if(v>m){let g=v;v=m,m=g}if(v>o&&(o=v),m<l&&(l=m),o>l){h=!1;break}}h&&o<s&&o>0&&(s=o,r={box:a})}return r?{t:s,...r}:null}function Jo(n,e,t,i,s,r){let a=new A(n,e,t),o=new A(i-n,s-e,r-t),l=o.length();o.divideScalar(l);let c=Zc(a,o,l-.3);return!c||c.ground}function Ha(n){let e=rn[n].box;return new A(-(e.min.x+e.max.x)/2,-e.min.y,-(e.min.z+e.max.z)/2)}var qo;function Je(n,e,t,i=0,s=1,r={}){let a=rn[n];if(!a)return null;let o=Ha(n),l=i*Math.PI/180;if(qo.add(n,new A(e,r.y||0,t),l,s,o),r.solid===!1)return null;let c=a.box.getSize(new A).multiplyScalar(s),h=Math.round(i/90)%2!==0,u=(h?c.z:c.x)/2*(r.shrink||.95),f=(h?c.x:c.z)/2*(r.shrink||.95);return an(e-u,e+u,t-f,t+f,r.h||c.y,r.kind||(/Container/i.test(n)?"flat":void 0))}var g0=[[[33,75],[33.5,66],[37,58],[36.5,51],[36,46],[35,40],[31.5,34],[33,28],[36,24],[36,16]],[[34.5,62],[25,58],[15,52.5],[12,46],[10.5,39],[14,31],[22,27.5],[32,28.5]],[[37.5,57],[49,55],[57,50],[60,41],[54,33],[41,30.5]]],or=5.6;function lr(n){return 46.5+Math.sin(n*.085)*2.6+Math.sin(n*.23+1.3)*1.1}function Yo(n,e,t=0){return!jt&&Math.abs(e-lr(n))<or/2-t}var li={x:36,w:3.2};function oy(n,e){return!jt&&Math.abs(n-li.x)<li.w/2&&Math.abs(e-lr(li.x))<or/2+1.6}var ly=[[33,67,6],[19,33,8],[50,34,9],[36,47,4],[36,26,4]],cn=22,as={x0:46.2,x1:57.2,z0:46.8,z1:55};function cy(n,e,t=0){return n>as.x0-t&&n<as.x1+t&&e>as.z0-t&&e<as.z1+t}var Cc=null;function kE(){let e=512/nt,t=document.createElement("canvas");t.width=t.height=512;let i=t.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,512,512),i.lineCap="round",i.lineJoin="round";let s=(o,l,c,h)=>{i.save(),i.strokeStyle=c,i.lineWidth=l*e,i.filter=`blur(${h*e}px)`,i.beginPath(),o.forEach(([u,f],d)=>d?i.lineTo(u*e,f*e):i.moveTo(u*e,f*e)),i.stroke(),i.restore()},r=(o,l,c,h,u)=>{i.save(),i.fillStyle=h,i.filter=`blur(${u*e}px)`,i.beginPath(),i.arc(o*e,l*e,c*e,0,Math.PI*2),i.fill(),i.restore()};i.globalCompositeOperation="lighter";for(let o of g0)s(o,2.6,"rgb(255,0,0)",.6);for(let[o,l,c]of ly)l>30&&r(o,l,c*.8,"rgb(200,0,0)",2.2);r(19,33,7,"rgb(230,0,0)",2),r(50,34,8,"rgb(230,0,0)",2),i.save(),i.fillStyle="rgb(0,230,0)",i.filter=`blur(${.8*e}px)`,i.fillRect((as.x0-.6)*e,(as.z0-.6)*e,(as.x1-as.x0+1.2)*e,(as.z1-as.z0+1.2)*e),i.restore();let a=[];for(let o=-4;o<=nt+4;o+=2)a.push([o,lr(o)]);s(a,or+5.5,"rgb(0,200,0)",1.6),s(a,or-.3,"rgb(0,0,255)",.5);for(let o=0;o<26;o++){let l=zt(o,3,7)*nt,c=cn+4+zt(o,5,7)*(nt-cn-6);r(l,c,1+zt(o,9,7)*2.2,"rgb(0,110,0)",1.2)}return Cc=new _r(t),Cc.flipY=!1,Cc.wrapS=Cc.wrapT=ri,t}function VE(){let n=wi("leaves_forest_ground"),e=wi("red_laterite_soil_stones"),t=wi("mud_forest"),i=new _e({map:n.map,roughness:1,color:16777215,polygonOffset:!0,polygonOffsetFactor:4,polygonOffsetUnits:4}),s={uMask:{value:Cc},tLd:{value:n.map},tLn:{value:n.normalMap},tLr:{value:n.roughnessMap},tTd:{value:e.map},tTn:{value:e.normalMap},tTr:{value:e.roughnessMap},tMd:{value:t.map},tMn:{value:t.normalMap},tMr:{value:t.roughnessMap}};return i.onBeforeCompile=r=>{Object.assign(r.uniforms,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <project_vertex>",`#include <project_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vGW; uniform sampler2D uMask, tLd, tLn, tLr, tTd, tTn, tTr, tMd, tMn, tMr;
      vec3 gW; float gRough;
      vec3 samp3(sampler2D t, vec2 uv) { return mix(texture2D(t, uv).rgb, texture2D(t, uv * 0.21 + vec2(0.37, 0.71)).rgb, 0.3); }`).replace("#include <map_fragment>",`
        vec2 wuv = vGW.xz;
        vec3 msk = texture2D(uMask, wuv / ${nt.toFixed(1)}).rgb;
        float nz = texture2D(tTd, wuv * 0.043).g;
        float trail = smoothstep(0.3, 0.7, msk.r + (nz - 0.45) * 0.6);
        float mud = smoothstep(0.25, 0.75, msk.g + (nz - 0.45) * 0.5);
        float wet = smoothstep(0.2, 0.8, msk.b);
        vec2 uvL = wuv / 2.4, uvT = wuv / 2.2, uvM = wuv / 2.0;
        vec3 cL = samp3(tLd, uvL) * (0.8 + 0.4 * texture2D(tLd, wuv * 0.017).r);
        vec3 cT = samp3(tTd, uvT); cT = mix(vec3(dot(cT, vec3(0.3, 0.59, 0.11))), cT, 0.8) * vec3(0.86, 0.76, 0.66); vec3 cM = samp3(tMd, uvM);
        vec3 col = mix(cL, cT, trail); col = mix(col, cM * 0.85, mud); col = mix(col, cM * 0.38, wet);
        diffuseColor.rgb *= col;
        vec3 nL = texture2D(tLn, uvL).xyz * 2.0 - 1.0, nT = texture2D(tTn, uvT).xyz * 2.0 - 1.0, nM = texture2D(tMn, uvM).xyz * 2.0 - 1.0;
        vec3 tn = mix(mix(nL, nT, trail), nM, max(mud, wet)); tn.xy *= 1.25 * (1.0 - wet * 0.6);
        gW = normalize(vec3(tn.x, tn.z, tn.y));
        gRough = mix(mix(texture2D(tLr, uvL).r, texture2D(tTr, uvT).r, trail), texture2D(tMr, uvM).r * 0.7, mud);
        gRough = mix(gRough, 0.22, wet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(gRough, 0.15, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize((viewMatrix * vec4(gW, 0.0)).xyz);`)},i.customProgramCacheKey=()=>"jground1",i}var Aa=null,dv=$v(256,(n,e)=>Nc(n*2,e*2,16,11)*.7+Nc(n*2,e*2,48,12)*.3,3);function GE(){let n=[];for(let a=-30;a<=nt+30;a+=1.5)n.push(a);let e=[],t=[],i=[];n.forEach((a,o)=>{let l=lr(a);if(e.push(a,.06,l-or/2-.6,a,.06,l+or/2+.6),t.push(a/6,0,a/6,1),o){let c=(o-1)*2;i.push(c,c+1,c+2,c+1,c+3,c+2)}});let s=new Mt;s.setAttribute("position",new Qe(e,3)),s.setAttribute("uv",new Qe(t,2)),s.setIndex(i),s.computeVertexNormals(),dv.repeat.set(1,1);let r=new _e({color:3227692,roughness:.06,metalness:0,transparent:!0,opacity:.86,normalMap:dv,normalScale:new he(.22,.22),envMapIntensity:1.3,depthWrite:!1});r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying float vEdge;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vEdge = uv.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vEdge;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a *= smoothstep(0.0, 0.09, vEdge) * smoothstep(1.0, 0.91, vEdge);`)},Aa=new se(s,r),Aa.receiveShadow=!0,Aa.renderOrder=2,be.add(Aa)}var Nf=[],Pc=[];function Ui(n){return n.updateMatrixWorld(!0),Nf.push(n),n}function WE(){let n=new Map;for(let e of Nf){let t=e.material.uuid+(e.castShadow?"s":""),i=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();i.applyMatrix4(e.matrixWorld);for(let s of Object.keys(i.attributes))["position","normal","uv"].includes(s)||i.deleteAttribute(s);n.has(t)||n.set(t,{mat:e.material,shadow:e.castShadow,geos:[]}),n.get(t).geos.push(i)}for(let e of n.values()){let t=Cp(e.geos);if(!t)continue;let i=new se(t,e.mat);i.castShadow=e.shadow,i.receiveShadow=!0,be.add(i)}if(Pc.length){let e=new pi(new Zt(.022,.022,2.1,5),zr,Pc.length);Pc.forEach((t,i)=>e.setMatrixAt(i,t)),e.castShadow=!0,e.receiveShadow=!0,be.add(e)}Nf=[],Pc=[]}function XE(){let n=wi("weathered_planks",1,.25),e=lr(li.x),t=or+3.4,i=e-t/2,s=new _e({map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,roughness:1,color:12101776}),r=Math.floor(t/.32),a=new pi(new mt(li.w,.07,.28),s,r);for(let c=0;c<r;c++)a.setMatrixAt(c,new Ae().compose(new A(li.x+N(-.05,.05),.33+N(-.015,.015),i+.16+c*.32),new gt().setFromEuler(new Pi(N(-.02,.02),N(-.04,.04),N(-.02,.02))),new A(1,1,1)));a.castShadow=!0,a.receiveShadow=!0,be.add(a);let o=new _e({color:4864554,roughness:.95});for(let c of[-1,1]){let h=new se(new mt(.2,.25,t),o);h.position.set(li.x+c*(li.w/2-.15),.18,e),h.castShadow=!0,Ui(h);for(let f=0;f<=4;f++){let d=new se(new Zt(.07,.09,1.3,7),o);d.position.set(li.x+c*(li.w/2),.6,i+f*t/4),d.castShadow=!0,Ui(d)}let u=new se(new Zt(.025,.025,t,5),new _e({color:9075288,roughness:1}));u.rotation.x=Math.PI/2,u.position.set(li.x+c*(li.w/2),1.15,e),Ui(u)}let l=an(li.x-li.w/2,li.x+li.w/2,i,i+t,.36,"flat");l.walk=!0}function zm(n,e,t=15263452){let i=wi("concrete_moss",n,e);return new _e({map:i.map,normalMap:i.normalMap,normalScale:new he(1.3,1.3),roughnessMap:i.roughnessMap,roughness:1,color:t})}function yc(n,e,t,i,s=3.6){let r=Math.hypot(t-n,i-e),a=Math.abs(i-e)<.01,o=.6,l=zm(Math.max(1,Math.round(r/3)),s/3),c=new se(new mt(a?r:o,s,a?o:r),l);c.position.set((n+t)/2,s/2,(e+i)/2),c.castShadow=!0,c.receiveShadow=!0,be.add(c);let h=1.2,u=new se(new bn(a?r:o*0,h),Uf);if(a)u.position.set((n+t)/2,s+h/2,e),be.add(u);else{let v=new se(new bn(r,h),Uf);v.rotation.y=Math.PI/2,v.position.set(n,s+h/2,(e+i)/2),be.add(v)}let f=Math.floor(r/.6),d=new pi(new Sr(.2,.016,4,10),new _e({color:9080726,metalness:.8,roughness:.45}),f),p=new gt().setFromAxisAngle(new A(0,1,0),a?0:Math.PI/2);for(let v=0;v<f;v++){let m=(v+.5)/f;d.setMatrixAt(v,new Ae().compose(new A(ct(n,t,m),s+h+.15,ct(e,i,m)),p,new A(1,1,1)))}return be.add(d),an(Math.min(n,t)-(a?0:o/2),Math.max(n,t)+(a?0:o/2),Math.min(e,i)-(a?o/2:0),Math.max(e,i)+(a?o/2:0),s,"wall")}var Uf=new _e({alphaTest:.5,side:gn,metalness:.6,roughness:.5,color:10528426,map:yi(64,(n,e)=>{n.clearRect(0,0,e,e),n.strokeStyle="#fff",n.lineWidth=3,n.beginPath(),n.moveTo(0,0),n.lineTo(e,e),n.moveTo(e,0),n.lineTo(0,e),n.stroke(),n.strokeRect(0,0,e,e)},!0)});Uf.map.repeat.set(30,3);Uf.map.colorSpace=Wt;function pf(n,e="#e8e4d6",t="#1a1a1a",i=1024,s=256,r=!0){return yi(i,(a,o)=>{a.canvas.height=s,a.fillStyle=e,a.fillRect(0,0,i,s),a.fillStyle="rgba(60,70,40,0.25)";for(let l=0;l<400;l++)a.fillRect(Math.random()*i,Math.random()*s,N(2,14),N(2,10));if(r){a.fillStyle="#e0b020",a.fillRect(0,0,i,18),a.fillRect(0,s-18,i,18),a.fillStyle="#111";for(let l=-40;l<i;l+=40)a.beginPath(),a.moveTo(l,0),a.lineTo(l+20,0),a.lineTo(l+2,18),a.lineTo(l-18,18),a.fill(),a.beginPath(),a.moveTo(l,s-18),a.lineTo(l+20,s-18),a.lineTo(l+2,s),a.lineTo(l-18,s),a.fill()}a.fillStyle=t,a.textAlign="center",a.textBaseline="middle",n.forEach(([l,c,h],u)=>{a.fillStyle=h||t,a.font=`800 ${c}px Arial Black, Arial, sans-serif`,a.fillText(l,i/2,s*(n.length===1?.5:.32+u*.4/(n.length-1)*1))})})}function mf(n,e,t,i,s,r,a=0){let o=new se(new bn(s,r),new _e({map:n,roughness:.8}));return o.position.set(e,t,i),o.rotation.y=a,o.castShadow=!0,be.add(o),o}var Ra={glass:[],broken:[],sill:[]},qE=new _e({color:10131598,roughness:.9});function YE(){for(let[n,e,t]of[[Ra.glass,new bn(1.5,1.2),jE],[Ra.broken,new bn(1.5,1.2),hy],[Ra.sill,new mt(1.7,.1,.18),qE]]){if(!n.length)continue;let i=new pi(e,t,n.length);n.forEach((s,r)=>i.setMatrixAt(r,s)),i.receiveShadow=!0,be.add(i)}Ra={glass:[],broken:[],sill:[]}}var jE=new _e({color:1055252,roughness:.06,metalness:.7,emissive:662034,emissiveIntensity:.3,envMapIntensity:1.4}),hy=new _e({color:329221,roughness:1});function KE(n,e,t=12894904){let i=wi("concrete_wall_008",n,e);return new _e({map:i.map,normalMap:i.normalMap,normalScale:new he(1.5,1.5),roughnessMap:i.roughnessMap,roughness:1,color:t})}function xm(n,e,t,i,s,r={}){let a=t-n,o=i-e,l=(n+t)/2,c=(e+i)/2,h=KE(Math.max(1,Math.round(a/3.2)),s/3.2,r.tint),u=new se(new mt(a,s,o),h);u.position.set(l,s/2,c),u.castShadow=!0,u.receiveShadow=!0,be.add(u);let f=new se(new mt(a+.06,1.1,o+.06),zm(Math.max(1,Math.round(a/2.5)),.45,13158588));f.position.set(l,.55,c),f.receiveShadow=!0,be.add(f);for(let v=n+.6;v<t-.4;v+=1.3){if(r.door&&Math.abs(v-r.door)<1.6)continue;let m=zt(v*13,i,5);m<.55&&qn(["Fern2_b","Broadleaf_4","Fern2_a","Calathea_a","Broadleaf_2"][Math.floor(m*9)%5],v,i+.45+m*.4,m*9,1.3+m)}let d=new se(new mt(a+.3,.45,o+.3),zm(Math.round(a/3),.15,12105904));d.position.set(l,s+.1,c),d.castShadow=!0,be.add(d);let p=Math.max(1,Math.floor(s/3.1));for(let v=0;v<p;v++)for(let m=n+1.6;m<t-1.2;m+=2.6)r.door&&Math.abs(m-r.door)<1.8&&v===0||((zt(m*7,v,i)<.3?Ra.broken:Ra.glass).push(new Ae().makeTranslation(m,1.7+v*3.1,i+.02)),Ra.sill.push(new Ae().makeTranslation(m,1.05+v*3.1,i+.08)));if(r.door){let v=new se(new bn(2.2,2.6),hy);v.position.set(r.door,1.3,i+.02),be.add(v);let m=new se(new mt(1.1,.06,2.4),new _e({color:5922918,metalness:.7,roughness:.45}));m.position.set(r.door+.8,.05,i+1.5),m.rotation.y=.5,m.castShadow=!0,be.add(m);let g=new se(new mt(.3,.12,.12),new _e({color:16719888,emissive:16719888,emissiveIntensity:2}));g.position.set(r.door,2.9,i+.1),be.add(g),Jc.push(g)}for(let v=0;v<(r.ac||2);v++)Je("Prop_Crate",n+2+zt(v,n,1)*(a-4),e+1.2+zt(v,e,2)*(o-2.4),0,1.1,{y:s+.3,solid:!1});an(n,t,e,i,s,"wall")}var zr=new _e({color:8159880,metalness:.75,roughness:.42}),ZE=new _e({color:5593178,metalness:.4,roughness:.8});function JE(n,e,t=0,i=!1){let s=new bt,r=2.2,a=2,o=2.1,l=new se(new mt(r,.12,a),ZE);l.position.y=.06,s.add(l);let c=new se(new mt(r,.06,a),zr);c.position.y=o,s.add(c);let h=new Zt(.022,.022,o,5),u=[];for(let m=0;m<=10;m++){let g=m/10-.5;u.push([g*r,-a/2],[g*r,a/2,m>2&&m<8&&i])}for(let m=1;m<9;m++){let g=m/9-.5;u.push([-r/2,g*a],[r/2,g*a])}let f=new pi(h,zr,u.length);u.forEach(([m,g,M],b)=>{let _=M?new gt().setFromEuler(new Pi(N(.5,1.1),0,N(-.5,.5))):new gt,R=new A(m,o/2,g);M&&R.add(new A(N(-.2,.2),-.35,.45)),f.setMatrixAt(b,new Ae().compose(R,_,new A(1,1,1)))}),f.castShadow=!0,s.add(f);for(let m of[.7,1.4])for(let g of[-1,1]){let M=new se(new mt(r,.04,.04),zr);M.position.set(0,m,g*a/2),s.add(M)}s.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0)}),s.position.set(n,0,e),s.rotation.y=t*Math.PI/180,s.updateMatrixWorld(!0);for(let m of s.children)if(m.isInstancedMesh){let g=new Ae;for(let M=0;M<m.count;M++)m.getMatrixAt(M,g),Pc.push(s.matrixWorld.clone().multiply(g))}else m.isMesh&&Nf.push(m);let d=Math.round(t/90)%2!==0,p=(d?a:r)/2,v=(d?r:a)/2;return an(n-p,n+p,e-v,e+v,o+.05)}var Jc=[];function gf(n,e,t){let i=new se(new fs(.14,10,8),new _e({color:16719888,emissive:16719888,emissiveIntensity:3}));i.position.set(n,e,t),be.add(i),Jc.push(i)}function qn(n,e,t,i=0,s=1,r=0){rn[n]&&(qo.add(n,new A(e,0,t),i,s,null),r&&an(e-r,e+r,t-r,t+r,6,"tree"))}var Li=(n,e)=>n[Math.floor(e*n.length)%n.length];function Sa(n,e,t){for(let i of Kn)if(Kc(n,e,t,i))return!1;return!0}function pv(n,e,t){for(let i of g0)for(let s=1;s<i.length;s++){let[r,a]=i[s-1],[o,l]=i[s],c=o-r,h=l-a,u=c*c+h*h,f=Be(((n-r)*c+(e-a)*h)/u,0,1),d=r+c*f-n,p=a+h*f-e;if(d*d+p*p<t*t)return!0}return!1}function mv(n,e,t=0){return cy(n,e,1.2+t)||ly.some(([i,s,r])=>Math.hypot(n-i,e-s)<r+t)}function QE(){let n=["Palm_A","Palm_B","Palm_C","Coconut","CurlyPalm"],e=["Bamboo_A","Bamboo_B","Bamboo_C"],t=["Monstera_C","Monstera_D","Banana_A","Banana_B","BananaTree","Fern_B","Fern_C"],i=["Monstera_C","Monstera_D","Banana_A","Banana_B"],s=["Fern2_a","Fern2_b","Fern2_d","Calathea_a","Calathea_c","Anthurium_a","Anthurium_c","Broadleaf_1","Broadleaf_2","Broadleaf_4","Broadleaf_5"],r=(o,l,c=0)=>o>c&&l>c&&o<nt-c&&l<nt-c,a=[[8,60],[52,64],[22,42],[62,54],[44,40],[6,30]];for(let[o,l]of a)Sa(o,l,1.5)&&qn("JungleTree",o,l,zt(o,l,1)*6.28,.5+zt(o,l,2)*.15,.7);for(let o=0;o<7;o++){let l=(o+.3)/7*Math.PI*2,c=47+zt(o,1,3)*8;qn("JungleTree",nt/2+Math.cos(l)*c,nt/2+Math.sin(l)*c,zt(o,2,3)*6.28,.55+zt(o,3,3)*.2)}for(let o=-13;o<nt+13;o+=2.3)for(let l=-13;l<nt+13;l+=2.3){let c=zt(l*10,o*10,21),h=zt(l*10,o*10,22),u=zt(l*10,o*10,23),f=zt(l*10,o*10,24),d=l+(c-.5)*2,p=o+(h-.5)*2,v=u*6.28,m=!r(d,p),g=!r(d,p,3.5);if(m&&zt(l*10,o*10,25)<.45||Yo(d,p,-.4))continue;if(!m&&p<cn+1.2){(d<3||d>nt-3||p<2.5)&&f<.5&&qn(Li(s,u),d,p,v,1.4);continue}if(m&&Math.hypot(d-nt/2,p-nt/2)>62)continue;if(!m&&(pv(d,p,2)||mv(d,p)||!Sa(d,p,1.2))){!m&&!pv(d,p,1.3)&&!mv(d,p,-2)&&Sa(d,p,.6)&&f<.35&&qn(Li(s,c),d,p,v,1.2+h);continue}let M=Math.hypot(d-Gi.x,p-Gi.z)<7;if(m||g){f<.3?qn(Li(e,c),d,p,v,.25+h*.08):f<.52?qn(Li(n,c),d,p,v,1+h*.5):f<.9&&qn(Li(m?i:t,c),d,p,v,1.2+h*.5),g&&!m&&u<.5&&qn(Li(s,h),d+.8,p-.6,v,1.4);continue}if(!M){if(f<.06&&Sa(d,p,2)){qn(Li(n,c),d,p,v,.95+h*.45,.25);continue}if(f<.1&&Sa(d,p,2)){qn(Li(e,c),d,p,v,.22+h*.07,.35);continue}f<.4?qn(Li(t,c),d,p,v,.85+h*.5):f<.85&&qn(Li(s,c),d,p,v,1.1+h*1.1),u<.3&&qn(Li(s,f),d+.9,p+.7,v+1,1+c)}}for(let o=-14;o<nt+14;o+=1.6)for(let l of[-1,1]){let c=zt(o*9,l,31);if(c<.35||oy(o,lr(o))||Math.abs(o-12)<2.5)continue;let h=lr(o)+l*(or/2+.4+zt(o,l,32)*1.5);qn(c<.7?Li(["Fern_B","Fern_C","Fern2_b"],c*3):Li(["Banana_A","Monstera_C"],c),o,h,c*9,.8+c*.4)}[[28,60,1,1.2],[44,62,2,1],[16,56,3,1.4],[56,46,4,1],[40,50,5,.8],[14,44,6,1.1],[27,38,1,.9],[60,60,2,1.3],[8,50,4,1.2],[46,26,3,.9],[64,36,5,1.2],[30,52,6,.8]].forEach(([o,l,c,h])=>{Sa(o,l,1.5)&&(qn("Rock_"+c,o,l,zt(o,l,4)*6.28,h),an(o-.8*h,o+.8*h,l-.8*h,l+.8*h,.9*h))}),[[24,66],[42,56],[12,38],[58,58],[48,46]].forEach(([o,l])=>{Sa(o,l,1)&&(qn("Stump",o,l,zt(o,l,5)*6.28,1.3),an(o-.6,o+.6,l-.6,l+.6,.45))})}var Hm=null,uy=null,x0=null;function Jf(){if(Hm)return;let n=wi("weathered_planks",1,1);Hm=new _e({map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,roughness:1,color:11575432}),x0=new _e({map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,roughness:1,color:16773328}),uy=new _e({color:4864552,roughness:.95})}function Xn(n,e,t,i,s,r){Jf();let a=e-n,o=i-t,l=new se(new mt(a,.16,o),Hm);l.position.set((n+e)/2,s-.08,(t+i)/2),l.castShadow=!0,l.receiveShadow=!0,Ui(l);let c=r?zr:uy,h=Math.max(1,Math.round(a/3)),u=Math.max(1,Math.round(o/3));for(let f=0;f<=h;f++)for(let d=0;d<=u;d++){if(f>0&&f<h&&d>0&&d<u)continue;let p=ct(n+.12,e-.12,f/h),v=ct(t+.12,i-.12,d/u),m=new se(new Zt(r?.04:.08,r?.04:.1,s,6),c);m.position.set(p,s/2,v),m.castShadow=!0,Ui(m),an(p-.1,p+.1,v-.1,v+.1,s-.17,"post")}if(!r&&Math.max(a,o)>4)for(let f of[0,1]){let d=a>o,p=d?a:o,v=new se(new Zt(.02,.02,p,4),new _e({color:9075288,roughness:1}));d?(v.rotation.z=Math.PI/2,v.position.set((n+e)/2,s+.9,f?i:t)):(v.rotation.x=Math.PI/2,v.position.set(f?e:n,s+.9,(t+i)/2)),Ui(v)}return an(n,e,t,i,s,"deck",null,s-.2)}function bi(n,e,t,i,s){Jf();let r=Math.max(1,Math.round(s/1));for(let a=0;a<r;a++){let o=new se(new mt(e-n-a%2*.06,s/r-.02,i-t-a%2*.06),x0);o.position.set((n+e)/2,(a+.5)*s/r,(t+i)/2),o.rotation.y=a%2*.03,o.castShadow=!0,o.receiveShadow=!0,Ui(o)}return an(n,e,t,i,s,"crate")}function $E(){Xn(26.3,29.3,52.5,55.5,2.8),Xn(27.1,28.5,41.5,52.5,2.8),Xn(26.3,29.3,38.5,41.5,2.8),bi(29.4,30.5,53.2,54.4,1.8),bi(30.6,31.8,53.2,54.4,.9),bi(29.4,30.5,39.2,40.4,1.8),bi(30.6,31.8,39.2,40.4,.9),Xn(43.6,46.4,22.9,25.9,3.4),bi(46.5,47.6,22.9,24.1,2.3),bi(46.5,47.6,24.2,25.4,1.2),bi(57.6,58.7,37.4,38.6,1.2),bi(11.8,12.9,34.5,35.6,1.2),Xn(62.4,64,8.2,9.8,1.3,!0),Xn(60.9,62.4,8.2,9.8,2.6,!0),Xn(59.4,60.9,8.2,9.8,3.9,!0),Xn(57.9,59.4,8.2,9.8,5,!0),Xn(21.5,24.5,4.9,7.9,2.6,!0),bi(24.6,25.7,6,7.2,1.4),bi(58.6,59.8,55.6,56.8,1),Xn(59.9,61.2,54.8,57.6,2),Xn(61.3,64.3,54.8,56.4,3.4),Xn(62.8,64.4,51,54.7,4.8),Xn(59.4,62.7,50.6,52.4,6),bi(11,12.2,52,53.2,1.1),Xn(12.3,15.3,50.5,53.5,2.2),Xn(16.7,19.7,50.5,53.5,3),Xn(16.7,18.9,47.4,49.6,4.2),bi(40,41,63,64,.8),bi(41.6,42.6,61.4,62.4,1.6),bi(43.2,44.2,59.8,60.8,2.4),Xn(44.8,47.8,56,59.2,3.2),vm(48,49.2,2,3.4,5.4,6.6),vm(46.3,47.5,2,3.4,5.4,7.9),gv(43,46.3,2.1,3.3,7.9),gv(25.9,29,3,4.2,6.4),vm(27.9,29,3,4.2,6.4,7.8)}function vm(n,e,t,i,s,r,a){if(Jf(),!a){let o=new se(new mt(e-n,r-s-.02,i-t),x0);o.position.set((n+e)/2,(s+r)/2,(t+i)/2),o.castShadow=!0,o.receiveShadow=!0,Ui(o)}return an(n,e,t,i,r,"deck",null,s)}function gv(n,e,t,i,s){Jf();let r=new se(new mt(e-n,.1,i-t),zr);r.position.set((n+e)/2,s-.05,(t+i)/2),r.castShadow=!0,r.receiveShadow=!0,Ui(r);for(let a of[t+.04,i-.04]){let o=new se(new mt(e-n,.05,.05),zr);o.position.set((n+e)/2,s+.95,a),Ui(o);for(let l=n+.1;l<e;l+=1.1){let c=new se(new mt(.05,.95,.05),zr);c.position.set(l,s+.47,a),Ui(c)}}return an(n,e,t,i,s,"deck",null,s-.12)}function fy(){if(jt){ew();return}if(be&&Jt.remove(be),be=new bt,Jt.add(be),Kn=[],et=[],In=[],za=[],Ca=[],jn=[],sy=[],Jc=[],Ia=[],bs)for(let s of bs)be&&be.remove(s.obj);bs=[],Vo=[],Gf=0,Wf=-99,os.length=0,le("killfeed")&&(le("killfeed").innerHTML="");for(let s of As)Ai.remove(s.m);As.length=0,x={x:Gi.x,y:0,z:Gi.z,vy:0,yaw:0,pitch:0,hp:Pf,armor:0,weapon:2,has:{1:!0,2:!0,3:!1,4:!1},mag:{},ammo:{},card:!1,reloading:0,lastShot:-9,onGround:!0,aim:0,recoilP:0,recoilY:0,bob:0,stepT:0,swapT:0,kick:0,triggerHeld:!1,crouch:!1,eye:jf,nades:2,throwT:0,vx:0,vz:0,roll:0,swayX:0,swayY:0,turnV:0,wade:0};for(let s in Mn)x.mag[s]=Mn[s].mag,x.ammo[s]=Mn[s].start;x.mag[3]=0,x.mag[4]=0,qo=new Lf,Jv(),kE();let n=new se(new bn(400,400),VE());n.rotation.x=-Math.PI/2,n.position.set(nt/2,-.03,nt/2),n.receiveShadow=!0,be.add(n),GE(),XE(),yc(0,cn,32.6,cn),yc(39.4,cn,nt,cn),yc(.4,0,.4,cn),yc(nt-.4,0,nt-.4,cn),yc(0,.4,nt,.4),qt=null,Je("SackTrench_Small",31.4,cn+1.4,0),Je("SackTrench_Small",40.6,cn+1.4,0),mf(pf([["KINABALU PRIMATE RESEARCH INSTITUTE",50],["\u26A0 RESTRICTED \xB7 BIOHAZARD LEVEL 3 \u26A0",42,"#a01810"]]),36,4.3,cn+.36,6.4,1.6);let e=wi("concrete_floor_worn_001",24,8),t=new se(new bn(nt-2,cn-1.5),new _e({map:e.map,normalMap:e.normalMap,roughnessMap:e.roughnessMap,roughness:1,color:11842216}));t.material.polygonOffset=!0,t.material.polygonOffsetFactor=-1,t.rotation.x=-Math.PI/2,t.position.set(nt/2,.01,cn/2+.3),t.receiveShadow=!0,be.add(t);let i=new se(new Ws(5.2,40),new _e({map:yi(512,(s,r)=>{s.clearRect(0,0,r,r),s.strokeStyle="rgba(235,225,200,0.85)",s.lineWidth=22,s.beginPath(),s.arc(r/2,r/2,r/2-20,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(235,225,200,0.85)",s.font="900 300px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText("H",r/2,r/2+10)}),transparent:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-3}));i.rotation.x=-Math.PI/2,i.position.set(36,.02,13),be.add(i),xm(8,1,26,8,6.4,{door:17,ac:3}),xm(29,.8,43,6.5,9.2,{door:36,ac:2,tint:13684422}),xm(46,1,64,8,5.4,{door:55,ac:3}),mf(pf([["PRIMATE HOLDING",64],["SUBJECTS: PAN TROGLODYTES",40,"#333"]],"#dcd8ca","#1a1a1a",1024,256,!1),17,3.7,8.03,4.2,1.05),mf(pf([["\u2623 GENETICS LAB \u2623",72,"#a01810"]],"#dcd8ca","#1a1a1a",1024,256,!0),36,4.6,6.53,4.6,1.15);for(let[s,r,a,o]of[[10,13,0,!0],[12.5,13,0,!1],[15,13,0,!0],[10,16.5,0,!0],[12.5,16.5,0,!0],[57,13,0,!0],[59.5,13,0,!1],[62,13,0,!0],[59.5,16.5,0,!0]])JE(s,r,a,o);Je("Container_Small",4,11,90),Je("Container_Long",68,12,90),Je("Prop_Crate_Tarp_Large",22,15,20),Je("Prop_Crate",24,18,0),Je("Prop_Crate",24.9,18.6,30),Je("Prop_Locker",27,9.3,180),Je("Prop_Locker",27.9,9.3,180),Je("Prop_Desk_L",48,15,210),Je("Prop_Shelves_WideTall",44.5,9.5,180),Je("Prop_SatelliteDish",66,4.5,200),Je("GasTank",5,4.5,0),Je("WaterTank_Platform",68,19,0),Je("TrashContainer_Open",45,19,90),Je("Vehicle_Truck_Armored",51,18.5,80),["Debris_Papers_1","Debris_Papers_2","Debris_Papers_3","Debris_Papers_1"].forEach((s,r)=>Je(s,20+r*8,11+r%2*5,r*50,1,{solid:!1})),Je("StreetLight",30,18,0,1,{solid:!1}),Je("StreetLight",42,18,0,1,{solid:!1}),gf(30,5.3,18),gf(42,5.3,18),gf(32.6,4.5,cn-.2),gf(39.4,4.5,cn-.2),Je("Structure_1",14,29,90),Je("Container_Green",9,35,0),Je("Container_Red",25,25.5,0),Je("Structure_3",26,37,0),Je("Prop_Crate",18,36,0),Je("Prop_Crate",18.9,36.7,30),Je("Pallet",21,31,0,1,{solid:!1}),Je("Debris_Tires",11,40,0),Je("Debris_BrokenCar",7,27,120),Je("Prop_Crate_Tarp_Large",22,30,0),Je("Structure_2",57,29,0),Je("Structure_4",49,41,180),Je("Vehicle_Pickup",43,33,200),Je("SackTrench",40,37.5,90),Je("SackTrench_Small",46,28,0),Je("WaterTank_Floor",65,31,90),Je("Container_Red",61.5,38,0),Je("Prop_Shelves_WideTall",53.5,32,90),Je("Prop_Locker",61.5,31,270),Je("Prop_Desk_L",52,36,90),mf(pf([["FIELD STATION \xB7 SECURITY",60],["AUTHORISED PERSONNEL ONLY",40,"#333"]],"#e8e4d6","#1a1a1a",1024,256,!0),54.2,2.4,33,2.8,.7,Math.PI/2),Je("Vehicle_Pickup_Armored",27,70,80),Je("SackTrench_Small",39,64,20),Je("Prop_Crate",29.5,66,10),Je("Prop_Crate_Tarp_Large",38,70,0),$E(),YE(),WE(),QE(),[[6.5,6.5],[7.3,7.1],[3.5,18],[64.5,21],[44.5,36],[20,26],[60,41],[24,13]].forEach(([s,r])=>tw(s,r)),[[30,64,"health"],[35,66,"ammo"],[12,34,"health"],[20,39,"ammo"],[24,31,"shotgun"],[44,46.5,"armor"],[60,34,"ammo"],[42,52,"nades"],[16,49,"health"],[58,52,"ammo"],[33,31,"nades"],[48.6,25.2,"ammo"],[28,18.8,"rockets"],[43,15,"rocketammo"],[6,14,"rocketammo"],[66,15,"rocketammo"],[20,19,"health"],[52,11,"health"],[35,20,"armor"],[10,9.5,"ammo"],[62,8.5,"ammo"],[36,18.5,"rocketammo"]].forEach(([s,r,a])=>ed(a,s,r)),[["c",41,58],["c",23,55],["c",12,41],["c",17,33],["c",21,35.5],["t",9,35,2.6],["c",22,33.5],["c",51,36],["c",56,39],["b",47,31],["t",61.5,38,2],["c",61,45],["c",14,19],["c",58,18],["t",12.5,13,2.2],["t",59.5,16.5,2.2],["b",26,13],["c",46,12],["c",33,9.5],["A",36,12]].forEach(([s,r,a,o])=>{let l=Qf(s,r,a,o);Math.hypot(r-Gi.x,a-Gi.z)<30&&(l.yaw=Math.atan2(r-Gi.x,a-Gi.z)+N(-.4,.4),l.baseYaw=l.yaw,l.obj.rotation.y=l.yaw)}),Vt=[],Tf=!1,Vf=0,bf=45;for(let[s,r,a,o,l]of[[34.2,40.4,Math.PI,"river",1],[37.9,40.1,Math.PI+.3,"river",0],[36,38.6,Math.PI-.2,"river",1],[48.6,49.2,.4,"paddy",1],[52.2,51.6,-.8,"paddy",1],[55,48.6,2.4,"paddy",1],[50.4,53.6,1.6,"paddy",1]]){let c=vy(s,r,a,l);c&&(c.squad=o)}Rw(),qo.build(be),v0(),by(),Gr=et.length,ry=In.length}function ew(){be&&Jt.remove(be),be=new bt,Jt.add(be),hr=new Map,Kn=[],et=[],In=[],za=[],Ca=[],jn=[],sy=[],Jc=[],Ia=[],bs=[],Vo=[],Gf=0,Wf=-99,os.length=0,le("killfeed")&&(le("killfeed").innerHTML="");for(let n of As)Ai.remove(n.m);As.length=0,x={x:0,y:0,z:0,vy:0,yaw:0,pitch:0,hp:Pf,armor:0,weapon:2,has:{1:!0,2:!0,3:!1,4:!1},mag:{},ammo:{},card:!1,reloading:0,lastShot:-9,onGround:!0,aim:0,recoilP:0,recoilY:0,bob:0,stepT:0,swapT:0,kick:0,triggerHeld:!1,crouch:!1,eye:jf,nades:2,throwT:0,vx:0,vz:0,roll:0,swayX:0,swayY:0,turnV:0,wade:0};for(let n in Mn)x.mag[n]=Mn[n].mag,x.ammo[n]=Mn[n].start;x.mag[3]=0,x.mag[4]=0,qo=new Lf,Jv(),Ea=new se(new bn(600,600),new _e({color:2763306,roughness:1})),Ea.rotation.x=-Math.PI/2,Ea.position.y=-.04,Ea.receiveShadow=!0,be.add(Ea),qt=null,Aa=null,Xc=[],oA(),qo.build(be),Gr=0,ry=0}var Ea=null;function tw(n,e){let t=rn.ExplodingBarrel.scene.clone(!0),i=Ha("ExplodingBarrel");t.position.set(n+i.x,i.y,e+i.z),t.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),be.add(t);let s={x:n,z:e,hp:18,obj:t,dead:!1};s.box=an(n-.39,n+.39,e-.39,e+.39,1.02,"barrel",s),za.push(s)}function v0(){let n=nt;wa={N:n,blocked:new Uint8Array(n*n)};for(let e=0;e<n;e++)for(let t=0;t<n;t++){let i=t+.5,s=e+.5;wa.blocked[e*n+t]=Hn(i,s,.45)?1:0}}function Ur(n,e){return n<0||e<0||n>=wa.N||e>=wa.N||wa.blocked[e*wa.N+n]}function jo(n,e,t,i){if(jt)return[[t,i]];let s=wa.N,r=[Math.floor(n),Math.floor(e)],a=[Math.floor(t),Math.floor(i)];if(Ur(a[0],a[1]))return null;let o=[[0,r[0],r[1]]],l=new Map,c=new Map,h=(f,d)=>d*s+f;c.set(h(r[0],r[1]),0);let u=0;for(;o.length&&u++<3500;){let f=0;for(let m=1;m<o.length;m++)o[m][0]<o[f][0]&&(f=m);let[,d,p]=o.splice(f,1)[0];if(d===a[0]&&p===a[1]){let m=[],g=h(d,p);for(;l.has(g);)m.push([g%s+.5,Math.floor(g/s)+.5]),g=l.get(g);return m.reverse()}let v=c.get(h(d,p));for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++){if(!g&&!m)continue;let M=d+g,b=p+m;if(Ur(M,b)||g&&m&&(Ur(d+g,p)||Ur(d,p+m)))continue;let _=v+(g&&m?1.414:1),R=h(M,b);(!c.has(R)||_<c.get(R))&&(c.set(R,_),l.set(R,h(d,p)),o.push([_+Math.hypot(a[0]-M,a[1]-b),M,b]))}}return null}function Qf(n,e,t,i){let s=Pm[n];if(s.chimp){let c=fw(s,e,t,i);return c.circ=Math.random()<.5?-1:1,et.push(c),c}let r,a=null,o={};if(s.model==="Tank"){r=new bt;let c=rn.Tank.scene.clone(!0),h=Ha("Tank");c.position.copy(h),c.traverse(f=>{f.isMesh&&(f.material=f.material.clone(),f.castShadow=!0,f.receiveShadow=!0)});let u=new bt;u.add(c),u.scale.setScalar(s.scale),r.add(u)}else{let c=Ba[s.model];r=ya(c.scene),r.scale.setScalar(s.scale),r.traverse(u=>{u.isMesh&&(u.material=u.material.clone(),u.castShadow=!0,u.frustumCulled=!1,s.tint!==void 0&&!/eyelash/i.test(u.material.name)&&u.material.color.multiply(new oe(s.tint))),Yv.includes(u.name)&&(u.visible=u.name===s.gun)}),s.model==="Militant"&&sw(r,s),a=new Er(r);let h=s.fly?{idle:"Idle",aim:"Attack",run:"Look",hit:"Hit",death:"Hit"}:vE;for(let[u,f]of Object.entries(h)){let d=c.animations.find(v=>v.name===f);if(!d)continue;let p=a.clipAction(d);(u==="death"||u==="hit"||u==="punch"||u==="duck"&&!Lr.has(s.model))&&(p.setLoop(Ao),p.clampWhenFinished=!0),u==="punch"&&Lr.has(s.model)&&(p.timeScale=1.5),u==="hit"&&Lr.has(s.model)&&(p.timeScale=1.6),o[u]=p}}r.position.set(e,s.fly||0,t),be.add(r);let l={type:n,T:s,obj:r,mixer:a,actions:o,cur:null,x:e,z:t,y:s.fly||0,yaw:N(0,Math.PI*2),hp:s.hp,maxHp:s.hp,state:"idle",cool:N(.5,1.5),shots:0,shotTimer:0,pain:0,path:null,pathT:0,lastX:e,lastZ:t,seeT:0,sees:!1,strafe:N(-1,1),aimT:0,flash:0,alertT:0};return Lr.has(s.model)&&aw(l),a&&(je(l,"idle"),a.update(N(0,2))),et.push(l),l}function ci(n,e){return n.getObjectByName("mixamorig"+e)||n.getObjectByName("mixamorig:"+e)}var nw=[new fs(1,26,14,0,Math.PI*2,0,1.47),new fs(1,26,12,0,Math.PI*2,1.68,1.2)],iw=new Sr(.075,.034,8,18),xv={};function vv(n){return xv[n]||(xv[n]=new _e({color:n,roughness:.95}))}function Gc(n,e,t,i,s,r){e.updateMatrixWorld(!0);let a=new Ae().compose(t,i,s);n.matrixWorld.clone().invert().multiply(a).decompose(r.position,r.quaternion,r.scale),n.add(r)}function sw(n,e){let t=ci(n,"Head"),i=ci(n,"HeadTop_End"),s=ci(n,"Neck");if(!t||!i)return;n.updateMatrixWorld(!0);let r=t.getWorldPosition(new A),a=i.getWorldPosition(new A),o=r.distanceTo(a),l=e.scale||1,c=r.clone().lerp(a,.42).add(new A(0,0,.012*l)),h=n.getWorldQuaternion(new gt),u=new bt;for(let f of nw){let d=new se(f,vv(e.mask));d.castShadow=!0,u.add(d)}if(Gc(t,n,c,h,new A(.53,.64,.6).multiplyScalar(o),u),s){let f=s.getWorldPosition(new A).lerp(r,.35),d=new se(iw,vv(e.scarf));d.castShadow=!0,Gc(s,n,f,h.clone().multiply(new gt().setFromAxisAngle(new A(1,0,0),Math.PI/2-.25)),new A(l,l,l*.8),d)}}var ym=new Map;function rw(n){if(ym.has(n))return ym.get(n);let e=n.color?n.color.clone():new oe(4473924),t={};e.getHSL(t);let i=new _e({map:n.map||null,roughness:.55,metalness:.55});return t.l>.6||t.s>.45?i.color.setHSL(.12,.18,.16+t.l*.12):i.color.setHSL(t.h,Math.min(.15,t.s),.07+t.l*.25),ym.set(n,i),i}function aw(n){let e=n.T,t=rn[e.gun];if(!t)return;let i=t.box.getSize(new A),s=e.gunLen*(e.scale||1),r=t.scene.clone(!0);r.position.copy(Ha(e.gun)).add(new A(0,-i.y/2,0)),r.traverse(l=>{l.isMesh&&(l.castShadow=!0,/_/.test(e.gun)||(l.material=rw(l.material)))});let a=new bt;a.add(r),a.scale.setScalar(s/i.x);let o=new bt;o.add(a),be.add(o),n.gunObj=o,n.gunLen=s,n.rh=ci(n.obj,"RightHand"),n.lh=ci(n.obj,"LeftHand"),n.rf=ci(n.obj,"RightForeArm"),n.lf=ci(n.obj,"LeftForeArm"),n.ra=ci(n.obj,"RightArm"),n.la=ci(n.obj,"LeftArm"),n.chest=ci(n.obj,"Spine2"),(!n.ra||!n.la||!n.chest)&&(n.rh=null),n.barrel=new A(0,0,1)}var xi=new A(0,1,0),Of=new Ae,yv=new gt,Mv=new gt,_v=new gt,Mm=new A,wP=new A,AP=new A;function Sv(n,e,t){n.getWorldPosition(Mm);let i=e.clone().sub(Mm).normalize(),s=t.clone().sub(Mm).normalize();yv.setFromUnitVectors(i,s),n.getWorldQuaternion(Mv),n.parent.getWorldQuaternion(_v),n.quaternion.copy(_v.invert().multiply(yv.multiply(Mv))),n.updateMatrixWorld(!0)}function Tv(n,e,t,i,s){let r=n.getWorldPosition(new A),a=e.getWorldPosition(new A),o=t.getWorldPosition(new A),l=r.distanceTo(a),c=a.distanceTo(o),h=i.clone().sub(r),u=h.length()||1e-4,f=Be(u,Math.abs(l-c)+.01,l+c-.003),d=h.divideScalar(u),p=(l*l-c*c+f*f)/(2*f),v=Math.sqrt(Math.max(0,l*l-p*p)),m=s.clone().sub(r);m.addScaledVector(d,-m.dot(d)),m.lengthSq()<1e-6&&m.set(0,-1,0),m.normalize();let g=r.clone().addScaledVector(d,p).addScaledVector(m,v);Sv(n,a,g),Sv(e,t.getWorldPosition(new A),r.clone().addScaledVector(d,f))}function bv(n){n.obj.updateMatrixWorld(!0);let e=n.rh.getWorldPosition(new A),t=n.lh.getWorldPosition(new A),i=new A(Math.sin(n.yaw),0,Math.cos(n.yaw)),s=t.clone().sub(e),r=s.length();r>.12&&r<.75&&s.dot(i)/r>-.2?s.divideScalar(r):s=e.clone().sub(n.rf.getWorldPosition(new A)).normalize(),n.barrel.lerp(s,.5).normalize();let a=n.barrel.clone().negate(),o=new A().crossVectors(a,xi).normalize(),l=new A().crossVectors(o,a).normalize();Of.makeBasis(a,l,o),n.gunObj.quaternion.setFromRotationMatrix(Of),n.gunObj.position.copy(e).addScaledVector(n.barrel,n.gunLen*.1).addScaledVector(xi,-.02)}function dy(n){if(!n.gunObj||!n.rh)return;let e=n.gunObj;if(n.state==="dead"){n.gunDropped||(n.gunDropped=!0,e.position.set(n.x+N(-.5,.5),.05,n.z+N(-.5,.5)),e.rotation.set(0,N(0,6.3),Math.PI/2*0));return}if(n.throwT>0&&!n.T.rocket){bv(n);return}if(n.obj.updateMatrixWorld(!0),!n.T.rocket&&Lr.has(n.T.model)){bv(n);return}let t=n.T,i=n.yaw,s=t.scale||1,r=new A(Math.sin(i),0,Math.cos(i)),a=new A(-Math.cos(i),0,Math.sin(i)),o=n.chest.getWorldPosition(new A),l=n.state!=="idle"||n.suspicion>.5;n.ready=ct(n.ready||0,l?1:0,.15);let c=0;if(l){let R=x.y+x.eye*.8-o.y,E=Math.hypot(x.x-n.x,x.z-n.z)||1;c=Be(Math.atan2(R,E),-.6,.6)}let h=r.clone().multiplyScalar(Math.cos(c)).add(new A(0,Math.sin(c),0)),f=r.clone().addScaledVector(xi,-.6).addScaledVector(a,-.35).normalize().clone().lerp(h,n.ready).normalize(),d,p;if(t.rocket)p=o.clone().addScaledVector(a,.17*s).addScaledVector(xi,.26*s).addScaledVector(r,.02),d=p.clone().addScaledVector(xi,-.12*s).addScaledVector(f,.05);else{let R=o.clone().addScaledVector(a,.1*s).addScaledVector(r,.3*s).addScaledVector(xi,.04*s);d=o.clone().addScaledVector(a,.14*s).addScaledVector(r,.22*s).addScaledVector(xi,-.2*s).lerp(R,n.ready),p=d.clone().addScaledVector(f,n.gunLen*.14).addScaledVector(xi,.03*s)}let v=d.clone().addScaledVector(f,n.gunLen*(t.rocket?.28:.36)).addScaledVector(a,-.02).addScaledVector(xi,-.02),m=n.ra.getWorldPosition(new A),g=n.la.getWorldPosition(new A);Tv(n.ra,n.rf,n.rh,d,m.clone().addScaledVector(xi,-1).addScaledVector(a,.7)),Tv(n.la,n.lf,n.lh,v,g.clone().addScaledVector(xi,-1).addScaledVector(a,-.7)),n.barrel.copy(f);let M=f.clone().negate(),b=new A().crossVectors(M,xi).normalize(),_=new A().crossVectors(b,M).normalize();Of.makeBasis(M,_,b),e.quaternion.setFromRotationMatrix(Of),e.position.copy(p)}function je(n,e,t=.18){e!=="duck"&&(n.ducked=!1);let i=n.actions[e];!i||n.cur===i||(i.reset().setEffectiveWeight(1).play(),n.cur&&n.cur.crossFadeTo(i,t,!1),n.cur=i)}function Ff(n,e){if(n.chimp){Wc(n);return}if(n.state==="idle"){if(n.state="hunt",n.cool=N(.9,1.6),n.lastX=x.x,n.lastZ=x.z,n.T.boss&&!Wr)Wr=!0,on("THE WAR TANK is rolling out! Hit it with ROCKETS!",4),We.cannon(10);else if(!e){We.alert(),We.shout(Math.hypot(n.x-x.x,n.z-x.z));for(let t of et){if(t===n||t.state!=="idle"||t.T.boss||t.pendingAlert>0)continue;let i=Math.hypot(t.x-n.x,t.z-n.z);i<15&&Jo(n.x,1.5,n.z,t.x,1.5,t.z)&&(t.pendingAlert=N(.7,1.3)+i*.04)}}n.T.flank&&(Gf++,Gf%3===2&&(n.flank={t:11}))}}function km(n){if(n.gunObj&&n.barrel)return n.gunObj.position.clone().addScaledVector(n.barrel,n.gunLen*.55);let e=new A(Math.sin(n.yaw),0,Math.cos(n.yaw));return n.T.boss?new A(n.x,3.3,n.z).addScaledVector(e,3.6):n.T.fly?new A(n.x,n.y+.3,n.z).addScaledVector(e,.5):new A(n.x,n.T.height*.78,n.z).addScaledVector(e,.7).add(new A(Math.cos(n.yaw)*-.15,0,-Math.sin(n.yaw)*-.15))}function py(n,e,t,i,s){if(n.state!=="dead"){if(n.T.armor&&!s&&(e*=n.T.armor),i&&!n.T.boss&&!n.T.fly?(e*=2.2,Pa++):i&&n.chimp&&(e*=1.4,Pa++),n.lastHitHead=!!i,n.hp-=e,n.flash=.1,!n.T.boss&&!n.T.fly){let r=n.x-(t?x.x:n.x),a=n.z-(t?x.z:n.z),o=Math.hypot(r,a)||1,l=s?3.2:i?1.6:Be(e/14,.4,1.6);n.kx=(n.kx||0)+r/o*l,n.kz=(n.kz||0)+a/o*l}if(i&&t&&!n.T.boss&&!n.T.fly&&(rr(t,13643818,12,5),Yc(t,9051160,3,2)),n.chimp){if(t&&(rr(t,10098704,7,3.5),Math.random()<.5&&Yc(t,5901320,2,1.5)),n.hp<=0){Ev(n);return}Yw(n,e,i);return}if(Ff(n,!0),n.lastX=x.x,n.lastZ=x.z,n.seeT=3,t&&rr(t,n.T.fly||n.T.boss?16765562:13647914,6),n.hp<=0){Ev(n);return}!n.T.boss&&n.mixer&&(i||e>20||Math.random()<.5)&&(n.pain=i?.45:.3,je(n,"hit",.05),n.ducked&&y0(n)),n.T.boss&&!n.enraged&&n.hp<n.maxHp/2&&(n.enraged=!0,on("THE WAR TANK is badly damaged... and ANGRY!",3))}}function Ev(n){n.state="dead",sr++;let e=n.T.score;if(kf||(jt?e=pA(n):Yt+=n.T.score,b0("grin",1.2)),n.laser&&(n.laser.visible=!1),n.cover&&(n.cover.taken=null,n.cover=null),kf?qm(`Ranger \u25B8 <b>${Or(n.T.name)}</b> \u2716`):(Rc=.35,We.kill(),qm(`<b>${Or(n.T.name)}</b> \u2716 ${n.lastHitHead?"<i>HEADSHOT</i> ":""}<span>+${e}</span>`)),n.chimp){jw(n);return}if(n.T.fly)We.droneDie(),qc(new A(n.x,n.y,n.z),1.6,0,!1),n.fall=0;else if(n.T.boss){for(let t=0;t<5;t++)setTimeout(()=>qc(new A(n.x+N(-2,2),N(1,3),n.z+N(-2,2)),4,0,!1),t*260);n.obj.traverse(t=>{t.isMesh&&t.material.color.multiplyScalar(.25)}),on("THE WAR TANK IS DESTROYED!",4),Br=3,m2(n.x,n.z)}else je(n,"death",.08),Math.random()<.55&&ed(Math.random()<.65?"ammo":"health",n.x+N(-.4,.4),n.z+N(-.4,.4),!0)}function ow(n,e){if(n.chimp){qw(n,e);return}let t=n.T;if(n.mixer&&n.mixer.update(e),n.gunObj&&Math.hypot(n.x-x.x,n.z-x.z)<70&&dy(n),n.ducked&&n.actions.duck&&n.actions.duck.time>.42&&!Lr.has(t.model)&&(n.actions.duck.paused=!0),n.flash>0){n.flash-=e;let l=Math.max(0,n.flash)*8;n.obj.traverse(c=>{c.isMesh&&c.material.emissive&&c.material.emissive.setRGB(l,l*.5,l*.3)})}if((n.kx||n.kz)&&!t.fly&&!t.boss){let l=Math.exp(-e*7),c=n.kx*e,h=n.kz*e;Hn(n.x+c,n.z,t.radius*.8)||(n.x+=c),Hn(n.x,n.z+h,t.radius*.8)||(n.z+=h),n.kx*=l,n.kz*=l,Math.abs(n.kx)+Math.abs(n.kz)<.05&&(n.kx=0,n.kz=0),n.obj.position.x=n.x,n.obj.position.z=n.z}if(n.state==="dead"){t.fly&&n.fall!==void 0&&n.y>.3&&(n.fall+=e*9,n.y=Math.max(.3,n.y-n.fall*e),n.obj.position.y=n.y,n.obj.rotation.z+=e*4);return}if(t.fly&&(n.obj.position.y=n.y+Math.sin(pt*2.4+n.x)*.15),n.pain>0){n.pain-=e;return}let i=new A(n.x,n.y+t.height*(n.ducked?.6:.85),n.z),s=x.x-n.x,r=x.z-n.z,a=Math.hypot(s,r);if(n.seeTimer=(n.seeTimer||0)-e,n.seeTimer<=0&&(n.seeTimer=.2+Math.random()*.1,n.sees=a<75&&Jo(i.x,i.y,i.z,x.x,x.y+x.eye-.1,x.z),n.sees&&(n.lastX=x.x,n.lastZ=x.z)),n.state==="idle"){if(n.pendingAlert>0&&(n.pendingAlert-=e,n.pendingAlert<=0)){n.lastX=x.x,n.lastZ=x.z,Ff(n,!0);return}n.baseYaw===void 0&&(n.baseYaw=n.yaw),t.boss||(n.yaw=n.baseYaw+Math.sin(pt*.35+n.x*1.7)*.5),(n.mixer||t.boss)&&(n.obj.rotation.y=n.yaw);let l=n.sees&&ws>qv&&Cy(n,s,r,a);n.suspicion=Be((n.suspicion||0)+(l?e*(a<12?2.2:1.1)*(x.crouch?.55:1)*Da().notice:-e*.5),0,1),n.suspicion>=1&&Ff(n);return}let o=Math.atan2(s,r);if(!t.fly&&!t.boss&&!t.laser&&i2(n,e,s,r,a)){n.obj.position.x=n.x,n.obj.position.z=n.z;return}if(n.sees&&a<t.range){my(n,e,a,o);let l=0,c=0;if(a>t.keep+2?(l=s/a,c=r/a):a<t.keep-2&&!t.boss&&(l=-s/a,c=-r/a),!t.boss){let u=-r/a,f=s/a;l+=u*n.strafe*.6,c+=f*n.strafe*.6,Math.random()<e*.4&&(n.strafe=N(-1,1))}let h=l||c;h&&vi(n,l,c,t.speed*(t.boss?1:.55)*e),n.mixer&&je(n,h?t.fly?"aim":"walkShoot":"aim")}else{n.laser&&(n.laser.visible=!1),n.aimT=0,n.pathT-=e,!t.fly&&(n.pathT<=0||!n.path)&&(n.path=jo(n.x,n.z,n.lastX,n.lastZ),n.pathT=N(.6,1));let l=n.lastX,c=n.lastZ;if(!t.fly&&n.path&&n.path.length){for(;n.path.length&&Math.hypot(n.path[0][0]-n.x,n.path[0][1]-n.z)<.6;)n.path.shift();n.path.length&&(l=n.path[0][0],c=n.path[0][1])}let h=l-n.x,u=c-n.z,f=Math.hypot(h,u);f>.4?(vi(n,h/f,u/f,t.speed*(n.enraged?1.3:1)*e),Pn(n,Math.atan2(h,u),e*(t.boss?.8:8)),n.mixer&&je(n,(t.fly,"run"))):n.mixer&&je(n,"idle")}n.obj.position.x=n.x,n.obj.position.z=n.z}function my(n,e,t,i){let s=n.T;Pn(n,i,e*(s.boss?.9:6)),n.cool-=e*(n.enraged?1.5:1),s.laser&&u2(n,t),n.shots>0?(n.shotTimer-=e,n.shotTimer<=0&&(f2(n,t),n.shots--,n.shotTimer=s.burstGap,n.shots===0&&(n.cool=N(s.rest[0],s.rest[1])))):n.cool<=0&&(s.laser&&n.aimT<1.1?n.aimT+=e:(n.shots=Math.round(N(s.burst[0],s.burst[1])),n.shotTimer=0,n.aimT=0))}var lw={idle:"01_Idle",walk:"02_KnuckleWalk",run:"03_Gallop",biped:"04_BipedalWalk",display:"05_PantHoot_Display"},cw={alert:[6.6,10.1],throw:[7.55,9.55],slam:[7,10],hoot:[.4,4.4]},hw=.56;function Oo(n,e){let t=null;return n.traverse(i=>{!t&&i.isBone&&e.test(i.name)&&(t=i)}),t}var gy=new _e({color:2764080,roughness:.55,metalness:.4,vertexColors:!0}),xy={value:1};gy.onBeforeCompile=n=>{n.uniforms.uBlink=xy,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uBlink;`).replace("#include <color_fragment>",`#include <color_fragment>
#ifdef USE_COLOR
 diffuseColor.rgb = diffuse * min(vColor.rgb, vec3(1.0));
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
 totalEmissiveRadiance += max(vColor.rgb - 1.0, vec3(0.0)) * 0.5 * uBlink;
#endif`)};var uw=new Kt({color:3803142,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});function Bf(n,e,t){if(!Hn(n,e,t))return[n,e];for(let i=.5;i<8;i+=.5)for(let s=0;s<6.28;s+=.4){let r=n+Math.cos(s)*i,a=e+Math.sin(s)*i;if(!Hn(r,a,t)&&!Yo(r,a))return[r,a]}return[n,e]}function fw(n,e,t,i){let s=Ba.Chimp;i||([e,t]=Bf(e,t,n.radius+.1));let r=ya(s.scene);r.scale.setScalar(n.scale),r.rotation.order="YXZ";let a=[],o=new oe(n.tint).offsetHSL(N(-.01,.01),0,N(-.05,.05));r.traverse(f=>{if(!f.isMesh)return;f.material=f.material.clone(),f.castShadow=!0,f.frustumCulled=!1;let d=f.material.name;/Body|Head/.test(d)&&(f.material.color.copy(o),a.push(f.material)),/Eye/.test(d)&&(f.material.emissive=new oe(n.boss?16718344:7998982),f.material.emissiveIntensity=n.boss?2.2:.9),/Eye|Mouth|Tongue/.test(d)&&(f.castShadow=!1),/Tongue/.test(d)&&(f.visible=!1)});let l=new Er(r),c={};for(let[f,d]of Object.entries(lw)){let p=s.animations.find(v=>v.name===d);p&&(c[f]=l.clipAction(p))}if(i){let f=0;for(let d of Kn)e>d.x0&&e<d.x1&&t>d.z0&&t<d.z1&&(f=Math.max(f,d.h));f>.5&&(i=f)}let h={type:n.key,T:n,obj:r,mixer:l,actions:c,cur:null,x:e,z:t,y:i||0,yaw:N(0,Math.PI*2),hp:n.hp,maxHp:n.hp,state:"idle",chimp:!0,cool:0,pain:0,path:null,pathT:0,lastX:e,lastZ:t,seeT:0,sees:!1,flash:0,seeTimer:N(0,.3),sizeK:n.scale/hw,flashMats:a,perch:i||0,home:{x:e,z:t},wanderT:N(1,6),phase:N(0,6.28),rockCool:N(.5,1.5),slamCool:3,atk:!1,hop:0,noPathT:0,hootT:N(6,20)};h.head=Oo(r,/^DEF-head/),h.spine=Oo(r,/^DEF-spine0?4/)||Oo(r,/^DEF-spine/),h.pelvis=Oo(r,/^DEF-pelvis/),h.neckB=Oo(r,/^DEF-neck0?1/);let u=Oo(r,/^DEF-neck0?1/);if(u){let f=new Sr(.068,.013,6,18),d=new Float32Array(f.attributes.position.count*3),p=f.attributes.position;for(let m=0;m<p.count;m++){let g=p.getY(m)>.05&&Math.abs(p.getX(m))<.02;d.set(g?[8,.4,.2]:[1,1,1],m*3)}f.setAttribute("color",new Xt(d,3));let v=new se(f,gy);v.rotation.x=Math.PI/2,v.position.y=.035,u.add(v)}return r.position.set(e,h.y,t),be.add(r),je(h,"idle"),l.update(N(0,9)),h}function dw(){return[.85,1,1.12][nn.difficulty]||1}function Ic(n,e,t){let i=n.actions.display;if(!i)return;let[s,r]=cw[e];i.reset(),i.time=s,i.timeScale=t,i.setEffectiveWeight(1).play(),n.cur&&n.cur!==i&&n.cur.crossFadeTo(i,.12,!1),n.cur=i,n.seg={name:e,end:r}}function wv(n){return n.actions.display?n.actions.display.time:0}var Vm=0;function $f(n,e){return n<cn==e<cn}function Wc(n,e){if(n.state!=="idle"||n.state==="dead")return;let t=n.T,i=Math.hypot(x.x-n.x,x.z-n.z);if(n.lastX=x.x,n.lastZ=x.z,n.suspicion=1,t.boss&&!Wr&&(Wr=!0,on("\u2623 SUBJECT ZERO is awake! Rockets hurt it most \u2014 JUMP to dodge its ground slam!",5.5),Cn.roar(i,n)),e||i<6&&!t.boss?(n.state=t.thrower&&!n.melee?"throw":n.perch?"leap":"chase",Cn.scream(i,n.sizeK,n)):(n.state="display",Ic(n,"alert",t.boss?1.35:1.9),t.boss?Cn.roar(i,n):Cn.display(i,n.sizeK,n)),!n.noChain)for(let s of et){if(s===n||s.state!=="idle"||s.pendingAlert>0||s.T.boss&&i>22)continue;let r=Math.hypot(s.x-n.x,s.z-n.z);r<17&&$f(s.z,n.z)&&(s.pendingAlert=N(.4,1.1)+r*.035)}}function pw(n,e){let t=e?e.x:x.x,i=e?e.z:x.z;for(let s of et){if(!s.chimp||s.state!=="idle"||s.pendingAlert>0)continue;let r=Math.hypot(s.x-t,s.z-i);r<n&&($f(s.z,i)||r<12)&&!(s.T.boss&&r>24)&&(s.pendingAlert=N(.5,1.2)+r*.03,e&&(s.forceTg=e,s.tgT=0))}}var mw={name:"Farmer",model:"Ranger",scale:1,height:1.7,radius:.4},gw={idle:["F_Idle","Idle"],work:["F_Work","Idle"],walk:["F_Walk","Walk"],run:["F_Run","Run_Gun"],scared:["F_Scared","Idle"],hit:["F_Hit","HitReact"],death:["F_Death","Death"]},zf=[2761760,5913124,14209212,2896708,7031342,1842206],Hf=[1447188,1841688,2762274];var RP=new Sr(1,.32,8,22),CP=new bn(1,1,1,4),xw=new fs(.0105,8,5),Av=new _e({color:1709586,roughness:.5}),vw=new _e({color:15261900,roughness:.4}),yw=new Zt(1,1.06,1,14,1,!0);function Mw(n,e,t){n.updateMatrixWorld(!0);let i=n.getWorldQuaternion(new gt),s=ci(n,"Neck"),r=ci(n,"Spine2");if(s&&r){let a=ci(n,"Spine1"),o=r.getWorldPosition(new A),l=(a||r).getWorldPosition(new A);for(let c=0;c<5;c++){let h=new se(xw,zf[e%zf.length]===14209212?Av:vw),u=o.y-.1-c*.07;Gc(c<2?r:a||r,n,new A(o.x+.004,u,o.z+.118-Math.max(0,c-1)*.008),i,new A(1,1,1),h)}}for(let a of["Left","Right"]){let o=ci(n,a+"Leg"),l=ci(n,a+"Foot");if(!o||!l)continue;let c=o.getWorldPosition(new A),h=l.getWorldPosition(new A),u=c.clone().lerp(h,.62),f=new se(yw,Av.clone());f.material.color.setHex(Hf[e%Hf.length]).multiplyScalar(1.6),f.material.side=gn;let d=h.clone().sub(c).normalize(),p=new gt().setFromUnitVectors(new A(0,1,0),d);Gc(o,n,u,p,new A(.07,.07,.075),f)}}var xf=null;function _w(){if(xf)return xf;let n=document.createElement("canvas");n.width=256,n.height=256;let e=n.getContext("2d");e.fillStyle="#d6c08a",e.fillRect(0,0,256,256);for(let i=0;i<2600;i++){let s=150+Math.random()*70|0;e.fillStyle=`rgba(${s},${s*.86|0},${s*.55|0},0.35)`,e.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*7,1)}for(let i=0;i<256;i+=18)e.fillStyle="rgba(110,85,40,0.55)",e.fillRect(0,i,256,2),e.fillStyle="rgba(255,240,200,0.25)",e.fillRect(0,i+2,256,1);for(let i=0;i<256;i+=8)e.fillStyle="rgba(120,95,50,0.18)",e.fillRect(i,0,1,256);let t=new _r(n);return t.colorSpace=Wt,t.wrapS=Sn,t.repeat.set(3,1),t.anisotropy=4,xf=new _e({map:t,roughness:.9,side:gn}),xf}var Sw=new go(1,1,40,1,!0),_m=new Map;function Tw(n){if(_m.has(n))return _m.get(n);let e=.25;try{let t=n.image,i=document.createElement("canvas");i.width=i.height=32;let s=i.getContext("2d");s.drawImage(t,0,0,32,32);let r=s.getImageData(0,0,32,32).data,a=0;for(let o=0;o<r.length;o+=4)a+=(.3*r[o]+.59*r[o+1]+.11*r[o+2])/255;e=Math.max(.03,a/1024)}catch{}return _m.set(n,e),e}function Rv(n,e){let t=n.clone();if(t.color.setHex(e),t.roughness=.95,t.metalness=0,!t.map)return t;let i=1/Tw(t.map);return t.onBeforeCompile=s=>{s.uniforms.dyeK={value:i},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float dyeK;`).replace("#include <map_fragment>","vec4 sampledDiffuseColor = texture2D( map, vMapUv ); float dl = dot(sampledDiffuseColor.rgb, vec3(0.3, 0.59, 0.11)) * dyeK; diffuseColor.rgb *= clamp(0.72 + 0.28 * dl, 0.6, 1.15);")},t.customProgramCacheKey=()=>"dye",t}var bw=.095;function Ew(n){let e=ci(n,"Head");if(!e)return;n.updateMatrixWorld(!0);let t=null;if(n.traverse(l=>{if(l.isSkinnedMesh&&/hair/i.test((l.material&&l.material.name)+l.name)){l.computeBoundingBox();let c=l.boundingBox.clone().applyMatrix4(l.matrixWorld);t=t?t.union(c):c}}),!t)return;let i=t.getCenter(new A),s=.17,r=.27,a=new se(Sw,_w());a.castShadow=!0;let o=n.getWorldQuaternion(new gt).multiply(new gt().setFromAxisAngle(new A(1,0,0),-.06));Gc(e,n,new A(i.x,t.max.y-bw+s/2,i.z-.005),o,new A(r,s,r),a)}var Vt=[],kf=null,Tf=!1,Vf=0,PP=new fs(1,22,10,0,Math.PI*2,0,1.4),IP=new _e({color:4016682,roughness:.8}),LP=new Zt(1.25,1.25,.05,22,1,!0);var DP=new _e({color:6713418,roughness:.95,side:gn}),NP=new Zt(1,1.55,.32,24,1,!0);var UP={cA:{value:new oe(4872752)},cB:{value:new oe(2897952)},cC:{value:new oe(6969914)},cD:{value:new oe(1711636)}};var OP=new _e({color:3818536,roughness:.85}),FP=new mt(1,1,1),ww=0;function vy(n,e,t,i){let s=Ba.Ranger;if(!s)return null;[n,e]=Bf(n,e,.5);let r=ya(s.scene),a=ww++;r.traverse(h=>{if(h.isMesh){h.castShadow=!0,h.frustumCulled=!1;let u=h.name+" "+(h.parent?h.parent.name:"");h.material=h.material.clone(),/Collar/.test(u)?h.visible=!1:/Sweater/.test(u)?h.material=Rv(h.material,zf[a%zf.length]):/Pants/.test(u)?h.material=Rv(h.material,Hf[a%Hf.length]):/Shoes/.test(u)&&(h.material.map=null,h.material.color.setHex(11039834),h.material.roughness=.75)}Yv.includes(h.name)&&(h.visible=!1)}),Ew(r),Mw(r,a);let o=new Er(r),l={};for(let[h,u]of Object.entries(gw)){let f=u.map(p=>s.animations.find(v=>v.name===p)).find(Boolean);if(!f)continue;let d=o.clipAction(f);(h==="death"||h==="hit")&&(d.setLoop(Ao),d.clampWhenFinished=!0),h==="hit"&&(d.timeScale=1.4),l[h]=d}r.position.set(n,0,e),r.rotation.y=t,be.add(r);let c={ally:!0,T:mw,obj:r,mixer:o,actions:l,cur:null,x:n,z:e,y:0,yaw:t,baseYaw:t,hp:100,maxHp:100,state:"idle",dead:!1,home:{x:n,z:e},work:!!i,seeT:N(0,.3),pain:0,fleeT:0,calmT:0,cowerT:0};return je(c,i?"work":"idle"),o.update(N(0,4)),Vt.push(c),c}function yy(n,e){Ua(n,e,"player"),Yt=Math.max(0,Yt-100),n.dead||(on("Don't shoot the farmers! (-100)",1.8),n.calmT=0,n.fleeFrom=x,n.fleeT=2.5)}function Ua(n,e,t){n.dead||(n.hp-=e,n.hp<=0?(n.dead=!0,n.state="dead",je(n,"death",.08),Vf++,qm(t==="player"?"<b>Farmer</b> \u2716 <i>you shot a civilian</i>":"<b>Farmer</b> killed \u2716"),qe(1400,.06,"sine",.03),qe(1400,.06,"sine",.03,null,.12),t==="player"?(Yt=Math.max(0,Yt-250),on("You killed a farmer! (-250)",2.5)):Math.hypot(n.x-x.x,n.z-x.z)<45&&on(Vf===1?"The chimps killed a farmer! Protect the villagers!":"Another farmer killed!",2.5)):(Math.random()<.5&&(n.pain=.35,je(n,"hit",.05)),t&&t!=="player"&&t.x!==void 0&&(n.fleeFrom=t,n.fleeT=Math.max(n.fleeT,3)),Math.random()<.3&&Gm(n)))}var Cv=new _e({vertexColors:!0,roughness:.8,side:gn,name:"Rice"});function Aw(){let n=[],e=[],t=new oe(3103260),i=new oe(10271818);for(let r=0;r<7;r++){let a=r/7*Math.PI*2+Math.random()*.5,o=.12+Math.random()*.14,l=.42+Math.random()*.22,c=.018,h=Math.cos(a)*.03,u=Math.sin(a)*.03,f=Math.cos(a)*o,d=Math.sin(a)*o,p=-Math.sin(a)*c,v=Math.cos(a)*c;n.push(h-p,0,u-v,h+p,0,u+v,f,l,d),e.push(t.r,t.g,t.b,t.r,t.g,t.b,i.r,i.g,i.b)}let s=new Mt;return s.setAttribute("position",new Qe(n,3)),s.setAttribute("color",new Qe(e,3)),s.computeVertexNormals(),s}function Rw(){let n=as,e=(n.x0+n.x1)/2,t=new _e({color:3422758,roughness:.1,metalness:.1,envMapIntensity:1.1}),i=new _e({color:5916210,roughness:1});for(let[f,d]of[[n.x0,e-.25],[e+.25,n.x1]]){let p=new se(new bn(d-f,n.z1-n.z0),t);p.rotation.x=-Math.PI/2,p.position.set((f+d)/2,.07,(n.z0+n.z1)/2),p.receiveShadow=!0,Ui(p)}let s=(f,d,p,v)=>{let m=new se(new mt(d-f,.2,v-p),i);m.position.set((f+d)/2,.1,(p+v)/2),m.receiveShadow=!0,m.castShadow=!0,Ui(m)};s(n.x0-.5,n.x1+.5,n.z0-.5,n.z0),s(n.x0-.5,n.x1+.5,n.z1,n.z1+.5),s(n.x0-.5,n.x0,n.z0,n.z1),s(n.x1,n.x1+.5,n.z0,n.z1),s(e-.25,e+.25,n.z0,n.z1),ty(Cv,.7);let r=Aw(),a=new Ae,o=new gt,l=new A,c=new A,h=[];for(let f=n.z0+.3;f<n.z1-.2;f+=.4)for(let d=n.x0+.3;d<n.x1-.2;d+=.36)Math.abs(d-e)<.45||zt(d*7,f*7,41)<.08||Vt.some(p=>p.squad==="paddy"&&Math.abs(p.x-d)<1.3&&p.z-f>-.6&&p.z-f<2.2)||h.push([d+(zt(d,f,42)-.5)*.08,f+(zt(d,f,43)-.5)*.05,zt(d,f,44)]);let u=new pi(r,Cv,h.length);h.forEach(([f,d,p],v)=>{o.setFromAxisAngle(xi,p*6.28),l.setScalar(.8+p*.45),c.set(f,.04,d),u.setMatrixAt(v,a.compose(c,o,l))}),u.receiveShadow=!0,be.add(u)}function Gm(n){if(!Ei||(n.cryT||0)>pt)return;n.cryT=pt+N(1.5,3);let e=Math.hypot(n.x-x.x,n.z-x.z);if(e>45)return;let t=Be(1-e/45,0,1)*.5,i=N(380,520)*(n.hp>50?1:1.15);qe(i,.28,"sawtooth",.04*t,i*1.35),qe(i*1.5,.2,"triangle",.03*t,i*1.1,.05)}function Cw(n){let e=null,t=1e9;for(let i of et){if(i.state==="dead"||i.state==="idle"||i.state==="display")continue;let s=Math.hypot(i.x-n.x,i.z-n.z),r=i.tg===n?15:7;s<r&&s<t&&(t=s,e=i)}return e}function Pw(n,e){if(Math.hypot(n.x-x.x,n.z-x.z)<90&&n.mixer.update(e),n.dead)return;if(n.pain>0){n.pain-=e,n.obj.position.set(n.x,0,n.z);return}if(n.seeT-=e,n.seeT<=0){n.seeT=N(.2,.35);let s=Cw(n);s&&(n.fleeFrom=s,n.fleeT=Math.max(n.fleeT,1.2))}n.fleeT-=e;let i=n.fleeFrom&&n.fleeT>0&&!n.fleeFrom.dead&&n.fleeFrom.state!=="dead"?n.fleeFrom:null;if(i){n.calmT=0;let s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r)||1;if(n.cowerT>0)n.cowerT-=e,je(n,"scared",.2),Pn(n,Math.atan2(-s,-r),e*5),n.cowerT<=0&&(n.runT=0);else if(n.runT=(n.runT||0)+e,n.runT>N(3.5,6)&&a<2.6)n.cowerT=N(1.2,2),Gm(n);else{let o=s/a,l=r/a,c=x.x-n.x,h=x.z-n.z,u=Math.hypot(c,h)||1;i!==x&&u>2&&(c*-s+h*-r)/(u*a)<.3&&(o+=c/u*.7,l+=h/u*.7);let f=Math.atan2(o,l),d=!1;for(let p of[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6]){let v=f+p,m=n.x+Math.sin(v)*.9,g=n.z+Math.cos(v)*.9;if(!Hn(m,g,.4)&&!Yo(m,g,-.2)&&(!jt||Math.abs(m)<12.3)){f=v,d=!0;break}}if(d){let p=4.1*(cy(n.x,n.z)?.75:1)*e,v=n.x+Math.sin(f)*p,m=n.z+Math.cos(f)*p;Hn(v,m,.38)||(n.x=v,n.z=m),Pn(n,f,e*9),je(n,"run",.15)}else n.cowerT=N(1,1.6);Math.random()<e*.6&&Gm(n)}}else{if(n.runT=0,n.cowerT=0,n.calmT+=e,jt&&n.walkDir){n.calmT>2.5?cA(n,e):je(n,"scared",.3),n.obj.rotation.y=n.yaw,n.obj.position.set(n.x,0,n.z);return}let s=n.home.x-n.x,r=n.home.z-n.z,a=Math.hypot(s,r);if(n.calmT>3&&a>.6){let o=1.3*e,l=Math.atan2(s,r),c=n.x+Math.sin(l)*o,h=n.z+Math.cos(l)*o;Hn(c,h,.38)?n.home={x:n.x,z:n.z}:(n.x=c,n.z=h),Pn(n,l,e*4),je(n,"walk",.3)}else(a<=.6||n.calmT<=3)&&(n.calmT<=3?je(n,"scared",.3):(je(n,n.work?"work":"idle",.4),Pn(n,n.baseYaw,e*2)))}n.obj.rotation.y=n.yaw,n.obj.position.set(n.x,0,n.z)}function Iw(){if(Tf)return;let n=Vt.filter(t=>t.squad==="river"&&!t.dead);if(!n.length){Tf=!0;return}!(Math.hypot(x.x-36,x.z-43)<17)&&ws<55||(Tf=!0,[["c",47,37],["c",49,39.5],["t",46,34],["c",26,38]].forEach(([t,i,s],r)=>{let a=Qf(t,i,s);a.forceTg=n[r%n.length],a.pendingAlert=.3+r*.4,a.noChain=!0,Gr++}),on("Screams from the river crossing: the chimps are going for the farmers! Protect them!",4),qe(1400,.06,"sine",.03),qe(1400,.06,"sine",.03,null,2.2))}var Ia=[],Lw=new Pl(1,0),Dw=new _e({color:6971468,roughness:.95,flatShading:!0});function Nw(n,e,t=x){let i=n.sizeK,s=new A(Math.sin(n.yaw),0,Math.cos(n.yaw)),r=new A(n.x,n.y+n.T.height*1.25,n.z).addScaledVector(s,.35*i),a=Math.hypot(t.x-r.x,t.z-r.z),o=Be(a/15,.45,1.5),l=(1.15-Da().acc)*2.4+(e?.7:.5)+a*.05,c=o*.55,h=new A(t.x+(t.vx||0)*c+N(-l,l),(t.y||0)+1,t.z+(t.vz||0)*c+N(-l,l)),u=14,f=new A((h.x-r.x)/o,(h.y-r.y+.5*u*o*o)/o,(h.z-r.z)/o),d=e?.42:.14,p=new se(Lw,Dw);p.scale.set(d,d*.8,d*.9),p.castShadow=!0,p.position.copy(r),be.add(p);let v=e?n.T.rockDmg:n.T.rockDmg||[4,6];Ia.push({obj:p,pos:r,vel:f,r:d,dmg:Math.round(N(v[0],v[1])),big:e,life:4,spin:new A(N(-9,9),N(-9,9),N(-9,9))}),Cn.grunt(a,n.sizeK,n),We.whoosh()}function Uw(n){for(let e=Ia.length-1;e>=0;e--){let t=Ia[e];t.life-=n,t.vel.y-=14*n;let i=t.vel.clone().multiplyScalar(n),s=i.length(),r=i.clone().divideScalar(s||1),a=!1,o=t.pos.clone().add(i);if(Math.hypot(o.x-x.x,o.z-x.z)<.45+t.r&&o.y>x.y-.1&&o.y<x.y+x.eye+.25&&(sn="rock",cr(t.dmg,t.pos.x-t.vel.x,t.pos.z-t.vel.z),sn="other",yn=Math.max(yn,t.big?.8:.35),a=!0),!a){for(let c of Vt)if(!c.dead&&Math.hypot(o.x-c.x,o.z-c.z)<.45+t.r&&o.y<1.9){Ua(c,t.dmg),a=!0;break}}let l=!a&&Zc(t.pos,r,s);if((l||o.y<t.r*.6||t.life<=0)&&(a=!0),a){let c=l?t.pos.clone().addScaledVector(r,l.t):o;if(Ko(c,8022608),Yc(c,6971468,t.big?10:4,3),We.thud(Math.hypot(c.x-x.x,c.z-x.z),t.big),t.big){let h=Math.hypot(c.x-x.x,c.z-x.z);h<2.2&&h>.6&&(sn="rock",cr(Math.round(t.dmg*.5*(1-h/2.2)),c.x,c.z),sn="other")}l&&l.box&&l.box.kind==="barrel"&&M0(l.box.ref,20),be.remove(t.obj),Ia.splice(e,1);continue}t.pos.copy(o),t.obj.position.copy(o),t.obj.rotation.x+=t.spin.x*n,t.obj.rotation.y+=t.spin.y*n,t.obj.rotation.z+=t.spin.z*n}}var My=new Kt({color:13154456,transparent:!0,opacity:.6,depthWrite:!1,side:gn});function Ow(n){let t=Math.hypot(x.x-n.x,x.z-n.z),i=new se(new xo(.8,1.2,40),My.clone());i.rotation.x=-Math.PI/2,i.position.set(n.x,.15,n.z),be.add(i),jn.push({obj:i,life:.6,max:.6,kind:"ring",grow:6.5});for(let s=0;s<16;s++){let r=s/16*Math.PI*2;Ko(new A(n.x+Math.cos(r)*2.2,.3,n.z+Math.sin(r)*2.2),9075296)}if(We.boom(t,new A(n.x,0,n.z)),yn=Math.max(yn,Be(1.4-t/14,.2,1)),t<6.5&&x.y<.35){sn="slam",cr(Math.round(ct(26,8,t/6.5)),n.x,n.z),sn="other";let s=9*(1-t/6.5)/(t||1);x.vx+=(x.x-n.x)*s,x.vz+=(x.z-n.z)*s}else t<6.5&&on("Nice jump!",1.2);for(let s of Vt){let r=Math.hypot(s.x-n.x,s.z-n.z);!s.dead&&r<6.5&&Ua(s,Math.round(ct(30,10,r/6.5)),n)}}function Fw(n,e,t){let i=new se(new Ws(.5*t,14),uw);i.rotation.x=-Math.PI/2,i.position.set(n,.025,e),i.scale.setScalar(.2),be.add(i),jn.push({obj:i,life:1e9,max:1e9,kind:"pool",grow:1,t:0})}function Bw(n){let e=x.x-n.x,t=x.z-n.z,i=Math.hypot(e,t)||1;for(let s of[0,.5,-.5,1,-1,1.6,-1.6,3.14]){let r=Math.cos(s),a=Math.sin(s),o=(e*r-t*a)/i,l=(e*a+t*r)/i;for(let c=1;c<7;c+=.5){let h=n.x+o*c,u=n.z+l*c;if(!Hn(h,u,n.T.radius+.1))return[h+o*.6,u+l*.6]}}return[n.x+2,n.z+2]}function zw(n,e){if(n.state==="idle"||!Vt.length)return x;if(n.tgT=(n.tgT||0)-e,n.tgT<=0||!n.tg||n.tg.dead){n.tgT=N(.8,1.4);let t=x,i=Math.hypot(x.x-n.x,x.z-n.z)*.85;for(let s of Vt)if(!s.dead){let r=_y(s)-(n.tg===s?1:0);if(r>=3||jt&&Math.hypot(s.x-x.x,s.z-x.z)>45)continue;let a=Math.hypot(s.x-n.x,s.z-n.z)-Math.min(2,r)*3;a<i&&(i=a,t=s)}n.forceTg&&!n.forceTg.dead&&Math.hypot(n.forceTg.x-n.x,n.forceTg.z-n.z)<i+8&&(t=n.forceTg),t!==n.tg&&(n.path=null,n.pathT=0,t!==x&&t.ally&&kw(n,t)),n.tg=t}return n.tg}function Sm(n,e){let t=e.slots||(e.slots=new Set);for(let i of t)(i.tg!==e||i.state==="dead"||i.state==="idle")&&t.delete(i);return n.T.boss?(t.add(n),!0):t.has(n)?t.size<=3?!0:(t.delete(n),!1):t.size<3?(t.add(n),!0):!1}function Pv(n,e,t,i,s,r){n.atk=!1,n.holding=!0;let a=10,o=-s/t*n.circ,l=i/t*n.circ,c=t<a-1.5?-1:t>a+2.5?1:0;if(c>0&&!n.sees&&(n.pathT-=r,(n.pathT<=0||!n.path)&&(n.path=jo(n.x,n.z,e.x,e.z),n.pathT=.8),n.path&&n.path.length)){for(;n.path.length&&Math.hypot(n.path[0][0]-n.x,n.path[0][1]-n.z)<.6;)n.path.shift();if(n.path.length){let h=n.path[0][0]-n.x,u=n.path[0][1]-n.z,f=Math.hypot(h,u)||1;vi(n,h/f,u/f,n.T.run*.6*r),Pn(n,Math.atan2(h,u),r*6),je(n,"run",.2),n.actions.run.timeScale=.8;return}}vi(n,o*.6+i/t*c,l*.6+s/t*c,1.6*r),Pn(n,Math.atan2(i,s),r*5),je(n,"walk",.25),n.actions.walk.timeScale=.8,n.hootT-=r,n.hootT<=0&&(n.hootT=N(5,9),Cn.hoot(Math.hypot(x.x-n.x,x.z-n.z),n.sizeK,n))}function _y(n){let e=0;for(let t of et)t.tg===n&&t.state!=="dead"&&t.state!=="idle"&&e++;return e}function Hw(n){let e=0;for(let t of et)t.atk&&t.tg===n&&t.state!=="dead"&&e++;return e}function kw(n,e){if(n.rallyT>pt)return;n.rallyT=pt+6;let t=0,i=0;for(let s of et)s===n||s.state==="dead"||s.T.boss||s.perch||t>=2||s.state==="idle"&&i>=1||Math.hypot(s.x-n.x,s.z-n.z)>16||!$f(s.z,n.z)||s.tg&&s.tg!==x&&!s.tg.dead&&s.tg!==e||(s.forceTg=e,s.tgT=0,t++,s.state==="idle"&&!(s.pendingAlert>0)&&(s.pendingAlert=N(.3,.9),s.noChain=!0,i++));t&&Cn.scream(Math.hypot(x.x-n.x,x.z-n.z),n.sizeK,n)}var bf=45;function Vw(n){if(bf-=n,bf>0)return;bf=N(38,55);let e=Vt.filter(s=>!s.dead&&!s.hostile&&Math.hypot(s.x-x.x,s.z-x.z)<60);if(!e.length)return;let t=e[Math.floor(Math.random()*e.length)],i=et.filter(s=>s.state==="idle"&&!s.T.boss&&!s.perch&&!s.T.thrower&&$f(s.z,t.z)&&Math.hypot(s.x-t.x,s.z-t.z)<45).sort((s,r)=>Math.hypot(s.x-t.x,s.z-t.z)-Math.hypot(r.x-t.x,r.z-t.z)).slice(0,3);if(!(i.length<2))for(let s of i)s.forceTg=t,s.tgT=0,s.pendingAlert=N(.2,1),s.noChain=!0}function Gw(n,e){let t=Math.hypot(x.x-n.x,x.z-n.z),i=n.sizeK;if(Sy(n,n.x,n.z,e,!0),t<e&&Math.abs(x.y-n.y)<.35){sn="chimp",cr(Math.round(ct(n.T.dmg[1]*1.1,n.T.dmg[0],t/e)),n.x,n.z),sn="other";let s=5*(1-t/e)/(t||1);x.vx+=(x.x-n.x)*s,x.vz+=(x.z-n.z)*s,x.vy=Math.max(x.vy,2.2)}for(let s of Vt){let r=Math.hypot(s.x-n.x,s.z-n.z);!s.dead&&r<e&&(Ua(s,Math.round(ct(n.T.dmg[1],n.T.dmg[0]*.7,r/e)),n),Ty(s,(s.x-n.x)/(r||1),(s.z-n.z)/(r||1),1.8*(1-r/e)+.4),s.dead||(s.pain=.7,je(s,"hit",.05)))}}var Tm=null;function Ww(){return Tm||(Tm=yi(256,(n,e)=>{n.clearRect(0,0,e,e),n.strokeStyle="rgba(20,18,16,0.85)",n.lineCap="round";for(let i=0;i<9;i++){let s=e/2,r=e/2,a=i/9*Math.PI*2+Math.random()*.4;n.lineWidth=5,n.beginPath(),n.moveTo(s,r);for(let o=0;o<7;o++){a+=(Math.random()-.5)*.9;let l=8+Math.random()*14;s+=Math.cos(a)*l,r+=Math.sin(a)*l,n.lineWidth=Math.max(1,5-o*.7),n.lineTo(s,r)}n.stroke()}let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,40);t.addColorStop(0,"rgba(25,22,18,0.6)"),t.addColorStop(1,"rgba(25,22,18,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}))}function Sy(n,e,t,i,s){let r=Math.hypot(x.x-e,x.z-t),a=n.sizeK;for(let[h,u,f,d]of s?[[.3,.55,.55,i*2.4],[.5,.62,.8,i*1.6]]:[[.25,.45,.4,i*1.8]]){let p=new se(new xo(h,u,40),My.clone());p.rotation.x=-Math.PI/2,p.position.set(e,.08,t),be.add(p),jn.push({obj:p,life:f,max:f,kind:"ring",grow:d})}let o=new se(new bn(1,1),new Kt({map:Ww(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.random()*6.28,o.position.set(e,.02,t),o.scale.setScalar((s?2.6:1.5)*a),be.add(o),jn.push({obj:o,life:7,max:7,kind:"fade"});let l=s?12:6;for(let h=0;h<l;h++){let u=h/l*Math.PI*2;Ko(new A(e+Math.cos(u)*(s?1.1:.6)*a,.25,t+Math.sin(u)*(s?1.1:.6)*a),10130054)}rr(new A(e,.15,t),9077880,s?18:10,s?6:4.5),We.thud(r,!0),Cn.attack(r,a,n);let c=Be(1-r/40,0,1);c>0&&(qe(48,s?.5:.3,"sine",.35*c,30),qe(90,.18,"triangle",.15*c,50)),yn=Math.max(yn,Be((s?1.1:.7)-r/16,0,s?.9:.6))}function Ty(n,e,t,i){for(let s=0;s<6;s++){let r=n.x+e*i/6,a=n.z+t*i/6;if(Hn(r,a,.38))break;n.x=r,n.z=a}n.obj.position.set(n.x,0,n.z)}function Iv(n,e){if(Math.hypot(n.x-x.x,n.z-x.z)>35)return;let t=document.createElement("div");t.className="callout"+(e==="STOMP!"?" stomp":""),t.textContent=e,le("hud").appendChild(t),Ef.push({el:t,e:n,t:.9})}var Ef=[],vf=new A;function Xw(n){for(let e=Ef.length-1;e>=0;e--){let t=Ef[e];t.t-=n,vf.set(t.e.x,(t.e.y||0)+t.e.T.height*1.15+(.9-t.t)*.6,t.e.z).project(_t);let i=vf.z<1&&t.t>0;t.el.style.display=i?"block":"none",i&&(t.el.style.left=(vf.x+1)/2*innerWidth+"px",t.el.style.top=(1-vf.y)/2*innerHeight+"px",t.el.style.opacity=Math.min(1,t.t*3)),t.t<=0&&(t.el.remove(),Ef.splice(e,1))}}function qw(n,e){let t=n.T,i=n.sizeK,s=zw(n,e),r=s===x,a=s.x-n.x,o=s.z-n.z,l=Math.hypot(a,o);if(n.mixer&&(l<80||n.state!=="idle")&&n.mixer.update(e),n.seg&&n.actions.display.time>=n.seg.end&&(n.segDone=n.seg.name,n.seg=null),n.flash>0){n.flash-=e;let u=Math.max(0,n.flash)*6;for(let f of n.flashMats)f.emissive.setRGB(u,u*.15,u*.1)}if((n.kx||n.kz)&&!t.boss&&n.state!=="dead"){let u=Math.exp(-e*7),f=n.kx*e,d=n.kz*e;Hn(n.x+f,n.z,t.radius*.8)||(n.x+=f),Hn(n.x,n.z+d,t.radius*.8)||(n.z+=d),n.kx*=u,n.kz*=u,Math.abs(n.kx)+Math.abs(n.kz)<.05&&(n.kx=0,n.kz=0)}if(n.state==="dead"){if(n.deadT<1.5){n.deadT+=e;let u=Math.min(1,n.deadT/.5),f=1-Math.pow(1-u,3),d=Math.max(0,n.deadT-.5);n.obj.rotation.z=n.rollDir*(1.42*f+Math.sin(d*16)*.07*Math.exp(-d*7)),n.obj.rotation.x=ct(n.obj.rotation.x,0,Math.min(1,e*8)),n.obj.position.set(n.x,n.y+.18*i*f,n.z),n.mixer.timeScale=Math.max(0,1-Math.max(0,n.deadT-.25)*4),n.deadT>.45&&!n.pooled&&(n.pooled=!0,Fw(n.x,n.z,i))}return}if(n.pain>0){n.pain-=e,n.spine&&n.spine.rotateX(-Math.sin(Be(n.pain/.22,0,1)*Math.PI)*.45),n.obj.position.set(n.x,n.y,n.z);return}n.seeTimer-=e,n.seeTimer<=0&&(n.seeTimer=.18+Math.random()*.1,n.sees=l<70&&Jo(n.x,n.y+t.height*.9,n.z,s.x,r?x.y+x.eye-.1:1.45,s.z),n.sees&&(n.lastX=s.x,n.lastZ=s.z));let c=dw()*(n.enraged?1.22:1)*(Yo(n.x,n.z,.4)?.55:1),h=u=>Pn(n,Math.atan2(a,o),e*u);switch((n.state==="lunge"||n.state==="recover"||n.state==="bash"||n.state==="stomp"||n.state==="throw"&&n.throwing)&&!Sm(n,s)&&(n.state="chase",n.throwing=!1,n.seg=null,n.obj.rotation.x=0,n.hop=0),n.state){case"idle":{if(n.pendingAlert>0&&(n.pendingAlert-=e,n.pendingAlert<=0)){Wc(n);break}if(!n.perch&&!t.boss){if(n.wanderT-=e,n.wanderT<=0){n.wanderT=N(5,11);for(let f=0;f<5;f++){let d=N(0,6.28),p=N(1.5,5),v=n.home.x+Math.cos(d)*p,m=n.home.z+Math.sin(d)*p;if(!Hn(v,m,t.radius)&&!Yo(v,m)){n.wtx=v,n.wtz=m;break}}}if(n.wtx!==void 0){let f=n.wtx-n.x,d=n.wtz-n.z,p=Math.hypot(f,d);p>.35?(vi(n,f/p,d/p,t.walk*e),Pn(n,Math.atan2(f,d),e*2.5),je(n,"walk",.3),n.actions.walk.timeScale=.9):(n.wtx=void 0,je(n,"idle",.4))}else je(n,"idle",.4)}else je(n,"idle",.4);n.baseYaw===void 0&&(n.baseYaw=n.yaw),n.hootT-=e,n.hootT<=0&&(n.hootT=N(14,30),l<40&&Cn.hoot(l,i,n));let u=n.sees&&ws>qv&&Cy(n,a,o,l);n.suspicion=Be((n.suspicion||0)+(u?e*(l<12?2:1)*(x.crouch?.55:1)*Da().notice:-e*.4),0,1),n.suspicion>=1&&Wc(n);break}case"display":h(4),(n.segDone==="alert"||!n.actions.display)&&(n.segDone=null,n.state=t.thrower&&!n.melee?"throw":n.perch?"leap":"chase",n.rockCool=N(.2,.7));break;case"leap":{if(!n.leap){let[d,p]=Bw(n);n.leap={x0:n.x,z0:n.z,y0:n.y,x1:d,z1:p,t:0,T:.75},je(n,"run",.1),Cn.scream(l,i,n),n.yaw=Math.atan2(d-n.x,p-n.z)}let u=n.leap;u.t+=e;let f=Math.min(1,u.t/u.T);n.x=ct(u.x0,u.x1,f),n.z=ct(u.z0,u.z1,f),n.y=u.y0*(1-f)+Math.sin(Math.PI*f)*1.1*i,n.obj.rotation.x=ct(-.3,.3,f),f>=1&&(n.y=0,n.perch=0,n.leap=null,n.obj.rotation.x=0,Ko(new A(n.x,.1,n.z),8022608),We.thud(l,!1),n.state="chase",t.thrower&&(n.melee=!0));break}case"chase":{if(!Sm(n,s)){Pv(n,s,l||1,a,o,e);break}if(n.holding=!1,t.thrower&&!n.melee&&l>7){n.state="throw";break}if(r&&x.y>1.3&&l<22&&!t.boss){n.state="throw",n.upThrow=!0;break}if(t.boss&&n.sees&&l>10&&n.rockCool<=0){n.state="throw";break}n.rockCool-=e,n.slamCool-=e;let u=s.x,f=s.z,d=n.sees&&l<14;if(!d){if(n.pathT-=e,(n.pathT<=0||!n.path)&&(n.path=jo(n.x,n.z,s.x,s.z),n.pathT=N(.45,.8)),n.path&&n.path.length){for(;n.path.length&&Math.hypot(n.path[0][0]-n.x,n.path[0][1]-n.z)<.6;)n.path.shift();n.path.length&&(u=n.path[0][0],f=n.path[0][1]),n.noPathT=0}else if(!n.path){n.noPathT+=e,je(n,"idle",.3),h(3),n.noPathT>3&&(n.state="idle",n.suspicion=.5,n.home={x:n.x,z:n.z},n.atk=!1,n.noPathT=0);break}}l<4.8&&!n.atk&&(t.boss||Hw(s)<(r?2:3))&&(n.atk=!0,Vm++),l>8&&n.atk&&(n.atk=!1);let p=t.run*c;if(l<4.8&&!n.atk){let v=-o/l*n.circ,m=a/l*n.circ,g=l<3.6?-.6:l>4.4?.5:0;vi(n,v+a/l*g,m+o/l*g,p*.5*e),h(6),je(n,"run",.2),n.actions.run.timeScale=.75}else{if(!r&&d&&l<7){let M=n.phase*2.4;u=s.x+Math.sin(M)*1.1,f=s.z+Math.cos(M)*1.1}let v=u-n.x,m=f-n.z,g=Math.hypot(v,m)||1;if(v/=g,m/=g,d&&l>5){let M=Math.sin(pt*2.6+n.phase)*.5;v+=-m*M,m+=v*M;let b=Math.hypot(v,m);v/=b,m/=b}vi(n,v,m,p*e),Pn(n,Math.atan2(v,m),e*8),je(n,"run",.15),n.actions.run.timeScale=Be(p/5.2,.75,1.35)}if(n.atk&&n.sees){if(t.boss&&l<5&&n.slamCool<=0){n.state="slam",n.slammed=!1,Ic(n,"slam",1.45),Cn.roar(l,n),n.slamCool=N(6,9);break}if(l<t.reach+.35){let v=t.boss?0:Math.random();v<.22?(n.state="lunge",n.lungeT=0,n.lungeHit=!1,n.ldx=a/l,n.ldz=o/l,Cn.attack(l,i,n)):v<.62?(n.state="bash",n.bashT=0,n.bashHit=!1,Ic(n,"throw",2.2),Cn.attack(l,i,n),Iv(n,"BASH!")):(n.state="stomp",n.bashT=0,n.bashHit=!1,Ic(n,"slam",2.2),Cn.scream(l,i,n),Iv(n,"STOMP!"))}}break}case"lunge":{let u=t.boss?.62:.42;n.lungeT+=e;let f=Math.min(1,n.lungeT/u);if(l>t.radius+rs+.15&&vi(n,n.ldx,n.ldz,(t.boss?6.5:7.5)*(1-f*.6)*e),Pn(n,Math.atan2(a,o),e*6),n.hop=Math.sin(Math.PI*f)*.3*i,n.obj.rotation.x=ct(-.35,.28,f),je(n,"run",.06),n.actions.run.timeScale=1.8,!n.lungeHit&&f>.55)if(n.lungeHit=!0,!r&&l<t.reach+.7)Ua(s,Math.round(N(t.dmg[0],t.dmg[1])),n),We.punch();else if(r&&l<t.reach+.7&&Math.abs(x.y-n.y)<1.4){sn=t.boss?"boss":"chimp",cr(Math.round(N(t.dmg[0],t.dmg[1])),n.x,n.z),sn="other";let d=(t.boss?6:2.5)/(l||1);x.vx+=a*d,x.vz+=o*d,yn=Math.max(yn,t.boss?.8:.35),We.punch()}else We.whoosh();f>=1&&(n.obj.rotation.x=0,n.hop=0,n.state="recover",n.recT=N(.7,1.2)*(t.boss?1.2:1));break}case"bash":{if(n.bashT+=e,h(4),n.bashT<.3&&l>t.radius+rs+.2&&vi(n,a/l,o/l,3.2*e),n.obj.rotation.x=n.bashT<.38?ct(0,-.5,n.bashT/.38):n.bashT<.5?ct(-.5,.55,(n.bashT-.38)/.12):ct(.55,0,Math.min(1,(n.bashT-.5)/.35)),n.lift=n.bashT<.38?Math.sin(n.bashT/.38*Math.PI/2)*.28*i:Math.max(0,.28*i*(1-(n.bashT-.38)/.1)),!n.bashHit&&n.bashT>.48)if(n.bashHit=!0,Sy(n,n.x+a/l*.8*i,n.z+o/l*.8*i,1.6*i,!1),!r&&l<t.reach+.8)Ua(s,Math.round(N(t.dmg[0],t.dmg[1])*1.2),n),Ty(s,a/l,o/l,1.4),s.dead||(s.pain=.6,je(s,"hit",.05));else if(r&&l<t.reach+.8&&Math.abs(x.y-n.y)<1.4){sn="chimp",cr(Math.round(N(t.dmg[0],t.dmg[1])*1.2),n.x,n.z),sn="other";let u=3.6/(l||1);x.vx+=a*u,x.vz+=o*u,yn=Math.max(yn,.5),We.punch()}else We.whoosh();(n.segDone==="throw"||n.bashT>1)&&(n.segDone=null,n.seg=null,n.obj.rotation.x=0,n.lift=0,n.state="recover",n.recT=N(.5,.9));break}case"stomp":{n.bashT+=e,h(2);let u=wv(n),f=u<9.3?Be((u-7.4)/1.6,0,1):Math.max(0,1-(u-9.3)/.12);n.lift=f*.45*i,n.obj.rotation.x=-f*.35,!n.bashHit&&u>=9.3&&(n.bashHit=!0,n.lift=0,n.obj.rotation.x=0,Gw(n,3*i)),(n.segDone==="slam"||n.bashT>1.7)&&(n.segDone=null,n.seg=null,n.lift=0,n.obj.rotation.x=0,n.state="recover",n.recT=N(.4,.8));break}case"recover":{n.recT-=e,h(5),l<4.5&&vi(n,-a/l,-o/l,2.4*c*e),je(n,"walk",.15),n.actions.walk.timeScale=-1.5,n.recT<=0&&(n.state="chase",n.atk&&(n.atk=!1));break}case"slam":{h(1.5),!n.slammed&&wv(n)>=9.35&&(n.slammed=!0,Ow(n)),n.segDone==="slam"&&(n.segDone=null,n.state="recover",n.recT=.6);break}case"throw":{if(!n.throwing&&!Sm(n,s)){Pv(n,s,l||1,a,o,e);break}if(n.holding=!1,n.rockCool-=e,n.throwing)h(5),n.throwT+=e,!n.relDone&&n.throwT>(t.boss?.65:.5)&&(n.relDone=!0,Nw(n,!!t.boss,s)),n.segDone==="throw"&&(n.segDone=null,n.throwing=!1,n.rockCool=t.boss?N(4.5,6.5):N(3,4.6)/Da().acc,t.boss&&(n.state="chase"));else{if(n.upThrow){if(!(r&&x.y>1)){n.upThrow=!1,n.state="chase";break}l<5?(vi(n,-a/l,-o/l,2.6*e),je(n,"walk",.2),n.actions.walk.timeScale=-1.3):je(n,"idle",.25)}else if(!n.perch&&!t.boss){if(l<6.5){n.melee=!0,n.state="chase";break}if(l>t.range||!n.sees){n.pathT-=e,(n.pathT<=0||!n.path)&&(n.path=jo(n.x,n.z,s.x,s.z),n.pathT=.7);let u=s.x,f=s.z;if(n.path&&n.path.length){for(;n.path.length&&Math.hypot(n.path[0][0]-n.x,n.path[0][1]-n.z)<.6;)n.path.shift();n.path.length&&(u=n.path[0][0],f=n.path[0][1])}let d=u-n.x,p=f-n.z,v=Math.hypot(d,p)||1;vi(n,d/v,p/v,t.run*.8*c*e),Pn(n,Math.atan2(d,p),e*8),je(n,"run",.2),n.actions.run.timeScale=.9;break}l<t.keep-3?(vi(n,-a/l,-o/l,2.2*e),je(n,"walk",.2),n.actions.walk.timeScale=-1.3):je(n,"idle",.25)}else if(n.perch&&l<4){n.state="leap";break}else if(t.boss&&(l<8||!n.sees)){n.state="chase";break}else je(n,"idle",.25);h(5),n.rockCool<=0&&n.sees&&(n.throwing=!0,n.relDone=!1,n.throwT=0,Ic(n,"throw",t.boss?1.6:2))}break}}!n.perch&&n.state!=="leap"&&(n.y=oy(n.x,n.z)?.34:0),n.state!=="bash"&&n.state!=="stomp"&&(n.lift=0),n.obj.position.set(n.x,n.y+n.hop+(n.lift||0),n.z),n.obj.rotation.y=n.yaw}function Yw(n,e,t){let i=n.T;if(kf&&(n.forceTg=kf,n.tgT=0),n.state==="idle"&&Wc(n,Math.hypot(x.x-n.x,x.z-n.z)<9),!i.boss&&!["lunge","leap","bash","stomp"].includes(n.state)&&(t||e>14||Math.random()<.35)&&(n.pain=.22,Cn.hurt(Math.hypot(x.x-n.x,x.z-n.z),n.sizeK,n)),i.boss&&!n.enraged&&n.hp<n.maxHp/2){n.enraged=!0,on("SUBJECT ZERO is enraged \u2014 and calling for help!",3.5),Cn.roar(Math.hypot(x.x-n.x,x.z-n.z),n);for(let[s,r]of[[17,9.5],[55,9.5]]){let a=Qf("c",s,r);a.pendingAlert=.6,Gr++}}}function jw(n){n.deadT=0,n.rollDir=Math.random()<.5?-1:1,n.hop=0,n.atk&&(n.atk=!1),n.seg&&(n.seg=null),Cn.die(Math.hypot(x.x-n.x,x.z-n.z),n.sizeK,n),n.T.boss?jt?on("SUBJECT ZERO IS DOWN!",3):(on("SUBJECT ZERO IS DOWN! The outbreak is contained.",4.5),Br=3.5):Math.random()<.55&&ed(Math.random()<.62?"ammo":"health",n.x+N(-.4,.4),n.z+N(-.4,.4),!0)}var Lv=new A,Kw=new A,Fo=new A,Mc=new A,bm=new A;function Em(n,e,t,i,s){Fo.subVectors(i,t),Mc.subVectors(n,t);let r=e.dot(Fo),a=Fo.dot(Fo),o=e.dot(Mc),l=Fo.dot(Mc),c=a-r*r,h=c>1e-8?(l-r*o)/c:0;h=a>1e-8?Be(h,0,1):0,bm.copy(t).addScaledVector(Fo,h);let u=Math.max(0,Mc.subVectors(bm,n).dot(e)),f=Mc.copy(n).addScaledVector(e,u).distanceTo(bm);return f>s?-1:Math.max(.01,u-Math.sqrt(s*s-f*f))}var BP=new A,_c=new A,Sc=new A,Zw=new A;function Jw(n,e,t){let i=n.sizeK,s=null,r=Qw(n,e,t);if(r>0&&(s={t:r,head:!0}),n.pelvis&&n.neckB){n.pelvis.getWorldPosition(_c),n.neckB.getWorldPosition(Sc);let a=[[_c,Sc,.3*i],[Sc,Zw.set(Sc.x,n.y+.05,Sc.z),.17*i]];for(let[l,c,h]of a){let u=Em(e,t,l,c,h);u>0&&(!s||u<s.t)&&(s={t:u,head:!1})}let o=Em(e,t,_c,Lv.set(_c.x,n.y+.05,_c.z),.17*i);o>0&&(!s||o<s.t)&&(s={t:o,head:!1})}else{let a=Em(e,t,Lv.set(n.x,n.y+.2,n.z),Kw.set(n.x,n.y+n.T.height,n.z),n.T.radius);a>0&&(!s||a<s.t)&&(s={t:a,head:!1})}return s}var Tc=new A;function Qw(n,e,t){if(!n.head)return-1;n.head.getWorldPosition(Tc),Tc.y+=.02*n.sizeK;let i=.15*n.sizeK,s=e.x-Tc.x,r=e.y-Tc.y,a=e.z-Tc.z,o=s*t.x+r*t.y+a*t.z,l=s*s+r*r+a*a-i*i,c=o*o-l;if(c<0)return-1;let h=-o-Math.sqrt(c);return h>0?h:-1}function Di(n,e,t,i,s,r,a,o){let l=Oi();if(!l||qi)return;let c=o?Be(1-o/75,.05,1):1,h=l.currentTime+n+(o?o/343:0),u=l.createOscillator(),f=l.createOscillator();u.type="sawtooth",f.type="square",u.frequency.setValueAtTime(e,h),u.frequency.exponentialRampToValueAtTime(t,h+i*.6),u.frequency.exponentialRampToValueAtTime(t*.82,h+i),f.frequency.setValueAtTime(e*1.007,h),f.frequency.exponentialRampToValueAtTime(t*1.01,h+i*.6),f.frequency.exponentialRampToValueAtTime(t*.8,h+i);let d=l.createOscillator(),p=l.createGain();d.frequency.value=N(24,34),p.gain.value=t*.04*a,d.connect(p),p.connect(u.frequency),p.connect(f.frequency);let v=l.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(r,h),v.Q.value=1.6;let m=l.createBiquadFilter();m.type="lowpass",m.frequency.value=o?Be(9e3*Math.exp(-o/30),900,9e3):9e3;let g=l.createGain();g.gain.setValueAtTime(1e-4,h),g.gain.exponentialRampToValueAtTime(s*c,h+.025),g.gain.setValueAtTime(s*c,h+i*.7),g.gain.exponentialRampToValueAtTime(1e-4,h+i);let M=l.createGain();M.gain.value=.35,u.connect(v),f.connect(M).connect(v),v.connect(m).connect(g).connect(zn);let b=l.createBufferSource();b.buffer=ny(l);let _=l.createBiquadFilter();_.type="bandpass",_.frequency.value=r*1.4,_.Q.value=.8;let R=l.createGain();R.gain.setValueAtTime(1e-4,h),R.gain.exponentialRampToValueAtTime(s*c*.5*a,h+.02),R.gain.exponentialRampToValueAtTime(1e-4,h+i),b.connect(_).connect(R).connect(m);for(let E of[u,f,d])E.start(h),E.stop(h+i+.05);b.start(h,Math.random()),b.stop(h+i+.05)}var bc=(n,e)=>n+(1+Math.floor(Math.random()*e)),Pr={scream:(n,e=1)=>{let t=1/Math.sqrt(e);for(let i=0;i<3;i++)Di(i*.2,N(900,1100)*t,N(1500,1800)*t,N(.22,.32),.12,1700*t,1,n)},display:(n,e=1)=>{let t=1/Math.sqrt(e);for(let i=0;i<6;i++)Di(i*.16,(260+i*40)*t,(330+i*55)*t,.12,.06+i*.01,700*t,.4,n);for(let i=0;i<3;i++)Di(1+i*.22,950*t,1700*t,.3,.13,1800*t,1,n)},hoot:(n,e=1)=>{let t=1/Math.sqrt(e);for(let i=0;i<7;i++)Di(i*.14,(240+i*30)*t,(300+i*45)*t,.1,.05,650*t,.3,n);Di(1.05,900*t,1450*t,.4,.08,1500*t,.9,n)},attack:(n,e=1)=>{let t=1/Math.sqrt(e);Di(0,1100*t,1900*t,.25,.15,2e3*t,1.2,n)},hurt:(n,e=1)=>{let t=1/Math.sqrt(e);Di(0,1400*t,1e3*t,.16,.12,1800*t,1.4,n)},grunt:(n,e=1)=>{let t=1/Math.sqrt(e);Di(0,180*t,150*t,.14,.12,420*t,.6,n)},die:(n,e=1)=>{let t=1/Math.sqrt(e);Di(0,1500*t,600*t,.55,.13,1500*t,1.2,n),Di(.5,300*t,200*t,.3,.06,500*t,.5,n)},roar:n=>{for(let e=0;e<3;e++)Di(e*.28,320,620,.5,.22,900,1.5,n);Di(0,90,70,1.2,.2,300,1.8,n)}},Cn={scream:(n,e=1,t)=>Ts(bc("ape_scream",4),n,t,.9,N(.95,1.1)/Math.sqrt(e))||Pr.scream(n,e),display:(n,e=1,t)=>Ts("ape_panthoot",n,t,.95,N(.97,1.05)/Math.sqrt(e),4.1)||Pr.display(n,e),hoot:(n,e=1,t)=>Ts("ape_panthoot",n,t,.75,N(.94,1.06)/Math.sqrt(e))||Pr.hoot(n,e),attack:(n,e=1,t)=>Ts(bc("ape_scream",4),n,t,1,N(1,1.15)/Math.sqrt(e))||Pr.attack(n,e),hurt:(n,e=1,t)=>Ts(bc("ape_bark",2),n,t,.8,N(1.05,1.25)/Math.sqrt(e))||Pr.hurt(n,e),grunt:(n,e=1,t)=>Ts("ape_bark3",n,t,.9,N(.8,.95)/Math.sqrt(e))||Pr.grunt(n,e),die:(n,e=1,t)=>Ts(bc("ape_scream",4),n,t,.85,N(.78,.86)/Math.sqrt(e))||Pr.die(n,e),roar:(n,e)=>{if(!Ts(bc("ape_scream",4),n,e,1,.58))return Pr.roar(n);Ts("ape_drum",n,e,.9,.85),Di(0,90,70,1.2,.16,300,1.8,n)}};function $w(n){let e=Math.sin(pt*6)>0;for(let t of Jc)t.material.emissiveIntensity=e?3.2:.15;xy.value=Math.sin(pt*4.4)>.6?1:.03,Aa&&Aa.material.normalMap.offset.set(pt*.035,pt*.012)}var Xc=[],Gf=0;function by(){Xc=[];for(let n of Kn){if(n.open||n.kind==="barrel"||n.kind==="gate"||n.h<.95||n.y0>0||n.x0<2.5||n.z0<2.5||n.x1>nt-2.5||n.z1>nt-2.5)continue;let e=[[n.x0,n.z0,n.x1,n.z0,0,-1],[n.x0,n.z1,n.x1,n.z1,0,1],[n.x0,n.z0,n.x0,n.z1,-1,0],[n.x1,n.z0,n.x1,n.z1,1,0]];for(let[t,i,s,r,a,o]of e){let l=Math.hypot(s-t,r-i),c=Math.max(1,Math.floor(l/1.6));for(let h=0;h<c;h++){let u=(h+.5)/c,f=ct(t,s,u)+a*.75,d=ct(i,r,u)+o*.75;Hn(f,d,.42)||Ur(Math.floor(f),Math.floor(d))||Xc.push({x:f,z:d,nx:a,nz:o,low:n.h<1.6,taken:null})}}}}function Ey(n){return!Jo(x.x,x.y+x.eye,x.z,n.x,n.low?.95:1.4,n.z)}function e2(n){let e=[];for(let t of Xc){if(t.taken&&t.taken!==n)continue;let i=Math.hypot(t.x-n.x,t.z-n.z);if(i>12)continue;let s=Math.hypot(t.x-x.x,t.z-x.z);s<6||s>n.T.range-3||e.push([i+Math.abs(s-n.T.keep)*.35+N(0,1.5),t])}e.sort((t,i)=>t[0]-i[0]);for(let t=0;t<Math.min(10,e.length);t++)if(Ey(e[t][1]))return e[t][1];return null}function Ir(n){n.cover&&(n.cover.taken=null,n.cover=null),n.coverPhase=null,y0(n)}function t2(n){n.ducked||!n.actions.duck||(je(n,"duck",.15),n.ducked=!0)}function y0(n){n.ducked&&(n.ducked=!1,n.actions.duck&&(n.actions.duck.paused=!1),n.mixer&&je(n,"aim",.2))}function n2(n){let e=-n.nz,t=n.nx;for(let i of[1.3,-1.3,2.1,-2.1]){let s=n.x+e*i,r=n.z+t*i;if(!Hn(s,r,.42)&&Jo(s,1.5,r,x.x,x.y+x.eye,x.z))return[s,r]}return null}function Bc(n,e,t,i,s,r){if(Math.hypot(e-n.x,t-n.z)<.45)return!0;n.pathT-=s,(!n.path||n.goalX!==e||n.goalZ!==t||n.pathT<=0)&&(n.path=jo(n.x,n.z,e,t),n.goalX=e,n.goalZ=t,n.pathT=N(1.2,1.8));let a=e,o=t;if(n.path&&n.path.length){for(;n.path.length&&Math.hypot(n.path[0][0]-n.x,n.path[0][1]-n.z)<.6;)n.path.shift();n.path.length&&(a=n.path[0][0],o=n.path[0][1])}let l=a-n.x,c=o-n.z,h=Math.hypot(l,c),u=n.x,f=n.z;return h>.01&&(vi(n,l/h,c/h,i*s),Pn(n,Math.atan2(l,c),s*8)),n.mixer&&je(n,r),n.stuckT=Math.hypot(n.x-u,n.z-f)<i*s*.2?(n.stuckT||0)+s:0,n.stuckT>1.5?(n.stuckT=0,!0):!1}function i2(n,e,t,i,s){let r=n.T;if(n.unseenT=n.sees?0:(n.unseenT||0)+e,n.nadeCD===void 0&&(n.nadeCD=N(3,7)),n.nadeCD-=e,n.fleeT>0){n.fleeT-=e;let a=n.x-n.fleeX,o=n.z-n.fleeZ,l=Math.hypot(a,o)||1;return vi(n,a/l,o/l,r.speed*1.35*e),Pn(n,Math.atan2(a,o),e*10),n.mixer&&je(n,"run"),!0}if(n.throwT>0)return n.throwT-=e,Pn(n,Math.atan2(n.nadeX-n.x,n.nadeZ-n.z),e*8),!n.thrown&&n.throwT<(n.throwRel||.35)&&(n.thrown=!0,o2(n)),!0;if(r.nades&&n.nadeCD<=0&&ws>15&&pt-Wf>9/Da().nade&&n.unseenT>1&&n.unseenT<7){let a=Math.hypot(n.lastX-n.x,n.lastZ-n.z);if(a>6&&a<22&&Math.random()<.55)return Ir(n),n.throwT=Lr.has(r.model)?2.1:.75,n.throwRel=Lr.has(r.model)?.9:.35,n.thrown=!1,n.nadeX=n.lastX+N(-1.2,1.2),n.nadeZ=n.lastZ+N(-1.2,1.2),n.mixer&&je(n,"punch",.1),n.nadeCD=N(12,18),Wf=pt,!0;n.nadeCD=N(2,4)}if(n.sees&&(n.search=null),!n.sees&&n.unseenT>5)return r2(n,e);if(n.flank){let a=n.flank;if(a.t-=e,!a.x){let o=(n.x-x.x)*Math.cos(x.yaw)-(n.z-x.z)*Math.sin(x.yaw)>0?1:-1,l=Math.atan2(n.x-x.x,n.z-x.z)+o*1.35,c=Be(x.x+Math.sin(l)*9,2,nt-2),h=Be(x.z+Math.cos(l)*9,2,nt-2);for(let u=0;u<4&&Ur(Math.floor(c),Math.floor(h));u++)c=ct(c,x.x,.25),h=ct(h,x.z,.25);a.x=c,a.z=h}if(a.t<=0||n.sees&&s<8||Bc(n,a.x,a.z,r.speed*1.1,e,"run"))n.flank=null,n.path=null;else return!0}return r.cover?s2(n,e,s):!1}function s2(n,e,t){let i=n.T;if(!n.sees&&!n.cover)return!1;if(t<5)return n.cover&&Ir(n),!1;if(n.coverCheck=(n.coverCheck||0)-e,n.coverCheck<=0&&(n.coverCheck=N(.9,1.4),n.cover&&n.coverPhase!=="move"&&!Ey(n.cover)&&Ir(n),!n.cover&&(n.coverCD||0)<=pt)){let a=e2(n);a?(n.cover=a,a.taken=n,n.coverPhase="move",n.phaseT=7,n.cycles=0,n.maxCycles=2+Math.floor(Math.random()*3)):n.coverCD=pt+2}let s=n.cover;if(!s)return!1;let r=Math.atan2(x.x-n.x,x.z-n.z);switch(n.coverPhase){case"move":if(n.phaseT-=e,Bc(n,s.x,s.z,i.speed*1.2,e,"run"))n.coverPhase="hide",n.phaseT=N(.8,1.6);else if(n.phaseT<=0)return Ir(n),n.coverCD=pt+3,!1;return!0;case"hide":if(Pn(n,r,e*5),s.low?t2(n):n.mixer&&je(n,"idle"),n.phaseT-=e,n.phaseT<=0){if(s.low)y0(n),n.coverPhase="peek",n.phaseT=N(1.6,2.6),n.cool=Math.max(n.cool,N(.35,.6));else{let a=n2(s);a?(n.peek=a,n.coverPhase="step",n.phaseT=3):(n.phaseT=N(.8,1.4),n.cycles++)}if(n.cycles>n.maxCycles+2)return Ir(n),n.coverCD=pt+4,!1}return!0;case"step":return n.phaseT-=e,(Bc(n,n.peek[0],n.peek[1],i.speed*.8,e,"walkShoot")||n.phaseT<=0)&&(n.coverPhase="peek",n.phaseT=N(1.6,2.6),n.cool=Math.max(n.cool,N(.35,.6))),!0;case"peek":if(n.sees&&t<i.range?my(n,e,t,r):Pn(n,Math.atan2(n.lastX-n.x,n.lastZ-n.z),e*5),n.mixer&&je(n,"aim"),n.phaseT-=e,n.phaseT<=0&&n.shots===0){if(n.cycles++,n.cycles>=n.maxCycles)return Ir(n),n.coverCD=pt+N(2.5,4),!1;n.coverPhase=s.low?"hide":"back",n.phaseT=N(1,2)}return!0;case"back":return Bc(n,s.x,s.z,i.speed*.9,e,"walkShoot")&&(n.coverPhase="hide",n.phaseT=N(1,2)),!0}return!1}function r2(n,e){n.cover&&Ir(n),n.search||(n.search={t:N(12,18),x:n.lastX,z:n.lastZ,wait:0,first:!0});let t=n.search;if(t.t-=e,t.t<=0)return n.search=null,n.state="idle",n.baseYaw=n.yaw,n.suspicion=.35,n.unseenT=0,n.flank=null,n.path=null,n.mixer&&je(n,"idle"),!0;if(t.wait>0)return t.wait-=e,n.yaw+=Math.sin(pt*1.6+n.x)*e*1.4,n.obj.rotation.y=n.yaw,n.mixer&&je(n,"aim"),!0;if(Bc(n,t.x,t.z,n.T.speed*(t.first?.85:.5),e,t.first?"run":"walk")){t.first=!1,t.wait=N(1,2.2);for(let i=0;i<8;i++){let s=N(0,Math.PI*2),r=N(3,8),a=n.lastX+Math.sin(s)*r,o=n.lastZ+Math.cos(s)*r;if(a>2&&o>2&&a<nt-2&&o<nt-2&&!Ur(Math.floor(a),Math.floor(o))){t.x=a,t.z=o;break}}}return!0}var bs=[],Wf=-99,sn="other",Wm={},wy=2.4;function a2(){let n=new bt;if(rn.Grenade){let t=rn.Grenade.scene.clone(!0),i=rn.Grenade.box.getSize(new A);t.position.copy(Ha("Grenade")).add(new A(0,-i.y/2,0));let s=new bt;s.add(t),s.scale.setScalar(.13/Math.max(i.x,i.y,i.z)),n.add(s)}else n.add(new se(new fs(.05,10,8),new _e({color:3951146})));let e=new di(new ai({map:Cs,color:16719904,blending:xn,depthWrite:!1}));return e.scale.setScalar(.22),e.position.y=.06,n.add(e),n.userData.led=e,n}function Ay(n,e,t,i){let s=a2();s.position.copy(n),be.add(s),bs.push({obj:s,pos:n.clone(),vel:e,fuse:t,enemy:i,blinkT:0,warned:new Set,spin:N(6,12)})}function o2(n){let e=new A(n.x,1.7,n.z).add(new A(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(.4)),t=n.nadeX,i=n.nadeZ,s=Math.hypot(t-e.x,i-e.z),r=Be(s/11,.75,1.5),a=new A((t-e.x)/r,(.1-e.y+.5*r0*r*r)/r,(i-e.z)/r);Ay(e,a,r+1.5,!0),We.whoosh(),on("GRENADE!",1.5)}function l2(){let n=new A(0,0,-1).applyQuaternion(_t.quaternion),e=new A(1,0,0).applyQuaternion(_t.quaternion),t=_t.getWorldPosition(new A).addScaledVector(n,.45).addScaledVector(e,.18).add(new A(0,-.15,0)),i=n.clone().multiplyScalar(15).add(new A(x.vx,3.4,x.vz));Ay(t,i,wy,!1),We.whoosh()}function Ry(){if(!(ut!=="playing"||x.throwT>0)){if(x.nades<=0){We.click(),on("No grenades left - ammo boxes carry them",1.6);return}x.nades--,x.throwT=.55,x.reloading=0,We.pin()}}function c2(n){for(let e of Kn)if(!e.open&&n.x>e.x0-.05&&n.x<e.x1+.05&&n.z>e.z0-.05&&n.z<e.z1+.05&&n.y<e.h+.06)return e;return null}function h2(n){for(let s=bs.length-1;s>=0;s--){let r=bs[s];r.fuse-=n;let a=Math.hypot(r.pos.x-x.x,r.pos.z-x.z);for(let l=0;l<3;l++){let c=n/3;r.vel.y-=r0*c;let h=r.pos.clone().addScaledVector(r.vel,c),u=r.vel.length();h.y<.06&&(h.y=.06,r.vel.y<-1.5&&We.bounce(a),r.vel.y=Math.abs(r.vel.y)*.32,r.vel.x*=.62,r.vel.z*=.62,r.vel.y<.6&&(r.vel.y=0));let f=c2(h);if(f){let d=r.pos.x>f.x0-.05&&r.pos.x<f.x1+.05,p=r.pos.z>f.z0-.05&&r.pos.z<f.z1+.05;r.pos.y>=f.h+.04?(h.y=f.h+.06,r.vel.y=Math.abs(r.vel.y)*.3,r.vel.x*=.6,r.vel.z*=.6,r.vel.y<.6&&(r.vel.y=0)):d?p?(h.x=r.pos.x,h.z=r.pos.z,r.vel.x*=-.4,r.vel.z*=-.4):(h.z=r.pos.z,r.vel.z*=-.45):(h.x=r.pos.x,r.vel.x*=-.45),u>2.5&&We.bounce(a)}r.pos.copy(h)}if(r.vel.y===0){let l=Math.exp(-n*3.5);r.vel.x*=l,r.vel.z*=l}r.obj.position.copy(r.pos);let o=Math.hypot(r.vel.x,r.vel.z);if(r.obj.rotation.x+=o*n*6,r.obj.rotation.z+=o*n*3,r.blinkT-=n,r.blinkT<=0&&(r.blinkT=r.fuse<.8?.12:.35,r.obj.userData.led.visible=!r.obj.userData.led.visible,r.obj.userData.led.visible&&We.nadeBeep(a)),!r.enemy&&r.fuse<wy-.4)for(let l of et)l.state==="dead"||l.T.boss||l.T.fly||r.warned.has(l)||Math.hypot(l.x-r.pos.x,l.z-r.pos.z)<5.5&&(r.warned.add(l),Math.random()<.7&&(l.state==="idle"&&Ff(l,!0),Ir(l),l.fleeT=N(1.1,1.6),l.fleeX=r.pos.x,l.fleeZ=r.pos.z,l.throwT=0));r.fuse<=0&&(sn=r.enemy?"grenade":"self",qc(r.pos.clone().setY(Math.max(.3,r.pos.y)),r.enemy?4.5:5.5,r.enemy?45:130,r.enemy),sn="other",be.remove(r.obj),bs.splice(s,1))}let e=null,t=9;for(let s of bs)if(s.enemy){let r=Math.hypot(s.pos.x-x.x,s.pos.z-x.z);r<t&&(t=r,e=s)}let i=le("nadeWarn");if(e){let s=Math.atan2(e.pos.x-x.x,e.pos.z-x.z)-x.yaw-Math.PI;i.style.display="block",i.style.transform=`translate(-50%,-50%) rotate(${-s}rad)`,i.firstElementChild.style.transform=`rotate(${s}rad)`}else i.style.display="none"}function Cy(n,e,t,i){if(i<xE)return!0;if(i>(n.T.boss?40:gE*(x.crouch?.6:1)))return!1;let s=Math.atan2(Math.sin(Math.atan2(e,t)-n.yaw),Math.cos(Math.atan2(e,t)-n.yaw));return Math.abs(s)<Cm}function vi(n,e,t,i){let s=n.x+e*i,r=n.z+t*i,a=n.T.radius,o=n.T.fly;if(!Hn(s,n.z,a,o)&&!Dv(n,s,n.z)&&(n.x=s),!Hn(n.x,r,a,o)&&!Dv(n,n.x,r)&&(n.z=r),n.T.boss)for(let l of za)!l.dead&&Math.hypot(l.x-n.x,l.z-n.z)<a+.6&&_0(l)}function Dv(n,e,t){if(Math.hypot(x.x-e,x.z-t)<n.T.radius+rs)return!0;for(let i of et)if(i!==n&&i.state!=="dead"&&!!i.T.fly==!!n.T.fly&&Math.hypot(i.x-e,i.z-t)<(i.T.radius+n.T.radius)*.85)return!0;return!1}function Pn(n,e,t){let i=Math.atan2(Math.sin(e-n.yaw),Math.cos(e-n.yaw));n.yaw+=Be(i,-t,t),n.obj.rotation.y=n.yaw}function u2(n,e){n.laser||(n.laser=new se(new Zt(.012,.012,1,4,1,!0),new Kt({color:16719904,transparent:!0,opacity:.7,blending:xn,depthWrite:!1})),be.add(n.laser));let t=km(n),i=new A(x.x,x.y+x.eye-.3,x.z),s=t.distanceTo(i);n.laser.visible=n.shots===0&&n.aimT>0,n.laser.scale.set(1,s,1),n.laser.position.copy(t).lerp(i,.5),n.laser.quaternion.setFromUnitVectors(new A(0,1,0),i.clone().sub(t).normalize()),n.laser.material.opacity=.3+n.aimT*.5}function f2(n,e){let t=n.T,i=km(n),s=new A(x.x,x.y+x.eye-.35,x.z);if(Ov(i,t.boss?3:1),We[t.sound](e,n),t.rocket||t.boss){Xm(i,s.clone().add(new A(N(-.6,.6),t.boss?-.6:0,N(-.6,.6))),t.boss?17:14,Math.round(N(t.dmg[0],t.dmg[1])),!0,t.boss?4.2:3.2),t.boss&&n.enraged&&setTimeout(()=>{if(n.state!=="dead"&&ut==="playing"){let o=km(n);Ov(o,3),We.cannon(e),Xm(o,new A(x.x+N(-2,2),1,x.z+N(-2,2)),17,Math.round(N(t.dmg[0],t.dmg[1])),!0,4.2)}},600);return}if(t.laserBolt){d2(i,s);return}let r=at.w||at.a||at.s||at.d?at.shift?.25:.14:0,a=(t.gun==="Shotgun",1);for(let o=0;o<a;o++){let l=t.acc*Da().acc-e*(t.laser?.002:.012)-r-(x.crouch?.1:0);t.gun==="Shotgun"&&(l=e<5?.9:e<10?.55:.2);let c=Math.random()<Be(l,.08,.95),h=c?s.clone().add(new A(N(-.2,.2),N(-.3,.2),N(-.2,.2))):s.clone().add(new A(N(-1.4,1.4),N(-.8,1.2),N(-1.4,1.4))),u=h.clone().sub(i).normalize(),f=Zc(i,u,i.distanceTo(h)+(c?0:30)),d=f&&f.t<i.distanceTo(s)-.5,p=f?i.clone().addScaledVector(u,f.t):i.clone().addScaledVector(u,40);Iy(i,c&&!d?s:p,t.laser?16736352:16765056,t.laser?.9:.5),c&&!d?(sn=n.type+(n.coverPhase==="peek"?"-peek":""),cr(Math.round(N(t.dmg[0],t.dmg[1])),n.x,n.z),sn="other"):(f&&(!f.ground&&f.box.kind==="barrel"?M0(f.box.ref,6):Py(p,f,u)),Math.random()<.4&&We.ric())}}function Xm(n,e,t,i,s,r){let a=e.clone().sub(n).normalize(),o=new bt,l=new se(new Zt(.06,.08,.6,8),new _e({color:4873523}));l.rotation.x=Math.PI/2,o.add(l);let c=new se(new go(.08,.2,8),new _e({color:12986408}));c.rotation.x=Math.PI/2,c.position.z=.4,o.add(c);let h=new di(new ai({map:Cs,color:16747040,blending:xn,depthWrite:!1}));h.scale.setScalar(.7),h.position.z=-.45,o.add(h),o.position.copy(n),o.lookAt(n.clone().add(a)),be.add(o),Ca.push({obj:o,pos:n.clone(),vel:a.multiplyScalar(t),dmg:i,enemy:s,radius:r,life:6,rocket:!0,smokeT:0})}function d2(n,e){let t=e.clone().sub(n).normalize(),i=new bt,s=new se(new Zt(.04,.04,.8,6),new Kt({color:8446207}));s.rotation.x=Math.PI/2,i.add(s);let r=new di(new ai({map:Cs,color:4243711,blending:xn,depthWrite:!1}));r.scale.setScalar(.8),i.add(r),i.position.copy(n),i.lookAt(n.clone().add(t)),be.add(i),Ca.push({obj:i,pos:n.clone(),vel:t.multiplyScalar(22),dmg:[5,7],enemy:!0,life:4,bolt:!0})}function p2(n){for(let e=Ca.length-1;e>=0;e--){let t=Ca[e];t.life-=n;let i=t.vel.clone().multiplyScalar(n),s=i.length(),r=i.clone().divideScalar(s),a=null,o=Zc(t.pos,r,s);if(o&&(a=t.pos.clone().addScaledVector(r,o.t)),t.enemy){let l=t.pos.clone().addScaledVector(r,s*.5);Math.hypot(l.x-x.x,l.z-x.z)<.6&&l.y>x.y-.1&&l.y<x.y+x.eye+.3&&(a=a||l)}else for(let l of et){if(l.state==="dead")continue;let c=t.pos.clone().addScaledVector(r,s*.5);if(Math.hypot(c.x-l.x,c.z-l.z)<l.T.radius+.2&&c.y>l.y-.2&&c.y<l.y+l.T.height+.2){a=a||c;break}}if(a||t.life<=0){let l=a||t.pos;t.rocket?(sn="rocket",qc(l,t.radius,t.dmg,t.enemy),sn="other"):(rr(l,8446207,8),sn="drone",t.enemy&&Math.hypot(l.x-x.x,l.z-x.z)<.9&&cr(Math.round(N(t.dmg[0],t.dmg[1])),t.pos.x-t.vel.x,t.pos.z-t.vel.z),sn="other"),be.remove(t.obj),Ca.splice(e,1);continue}t.pos.add(i),t.obj.position.copy(t.pos),t.rocket&&(t.smokeT-=n,t.smokeT<=0&&(t.smokeT=.03,S0(t.pos.clone().addScaledVector(r,-.5),.35,.9)))}}function qc(n,e,t,i){let s=Math.hypot(n.x-x.x,n.z-x.z);We.boom(s,n),yn=Math.max(yn,Be(1.2-s/25,0,1));let r=new di(new ai({map:Cs,color:16752704,blending:xn,depthWrite:!1}));r.position.copy(n),r.scale.setScalar(.5),be.add(r),jn.push({obj:r,life:.45,max:.45,grow:e*2.6,kind:"fireball"});let a=new is(16752704,60,e*6,2);a.position.copy(n).add(new A(0,.5,0)),be.add(a),jn.push({obj:a,life:.35,max:.35,kind:"light",base:60});for(let o=0;o<10;o++)S0(n.clone().add(new A(N(-1,1),N(0,1),N(-1,1)).multiplyScalar(e*.4)),N(1,2),N(1.5,2.6));rr(n,16760928,22,9),t||(t=80);for(let o of et){if(o.state==="dead")continue;let l=Math.hypot(o.x-n.x,o.z-n.z)-o.T.radius*.6;l<e&&py(o,(i?t*.5:t)*Be(1-l/e,.25,1),null,!1,!0)}s<e+.4&&cr(Math.round((i?t:t*.45)*Be(1-s/(e+.4),.2,1)),n.x,n.z);for(let o of Vt){let l=Math.hypot(o.x-n.x,o.z-n.z);if(!o.dead&&l<e+.4){let c=t*Be(1-l/(e+.4),.2,1);i?Ua(o,c):yy(o,c)}}for(let o of za)!o.dead&&Math.hypot(o.x-n.x,o.z-n.z)<e+.5&&setTimeout(()=>_0(o),N(80,220))}function M0(n,e){n.dead||(n.hp-=e,rr(new A(n.x,.7,n.z),16765024,5),n.hp<=0&&_0(n))}function _0(n){if(n.dead)return;n.dead=!0,be.remove(n.obj),n.box.open=!0,qc(new A(n.x,.6,n.z),4.2,95,!1);let e=new se(new Ws(1.6,16),new Kt({color:1709072,transparent:!0,opacity:.65,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.set(n.x,.02,n.z),be.add(e)}function m2(n,e){let t=setInterval(()=>{if(ut!=="playing"&&ut!=="win"){clearInterval(t);return}S0(new A(n+N(-1,1),3,e+N(-1,1)),2.5,4)},120)}var g2=new Ws(.045,10),x2=new Kt({color:1709586,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),v2=new Kt({color:5919304,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),y2=new Ws(.09,10),Vo=[];function M2(n,e){let t=[[Math.abs(n.x-e.x0),-1,0,0],[Math.abs(n.x-e.x1),1,0,0],[Math.abs(n.z-e.z0),0,0,-1],[Math.abs(n.z-e.z1),0,0,1],[Math.abs(n.y-e.h),0,1,0]];return t.sort((i,s)=>i[0]-s[0]),new A(t[0][1],t[0][2],t[0][3])}function Nv(n,e){let t=new bt,i=new se(y2,v2),s=new se(g2,x2);s.position.z=.002,t.add(i,s),t.scale.setScalar(N(.8,1.25)),t.position.copy(n).addScaledVector(e,.012),t.lookAt(n.clone().add(e)),t.rotateZ(N(0,6)),be.add(t),Vo.push(t),Vo.length>70&&be.remove(Vo.shift())}function Py(n,e,t){if(e.ground){for(let s=0;s<4;s++)Ko(n.clone().add(new A(N(-.08,.08),.05,N(-.08,.08))),11901554);Yc(n,9074264,5,2.6),Nv(n,new A(0,1,0));return}let i=M2(n,e.box);rr(n.clone().addScaledVector(i,.05),16769184,4,3),Ko(n.clone().addScaledVector(i,.1),e.box.kind==="wall"?12104358:10130832),Yc(n.clone().addScaledVector(i,.05),e.box.kind==="wall"?10130570:7368816,4,3,i),(e.box.kind==="wall"||e.box.kind==="flat"||e.box.kind==="gate")&&Nv(n,i)}function Ko(n,e){let t=new di(new ai({map:Qv,color:e,transparent:!0,opacity:.55,depthWrite:!1}));t.position.copy(n),t.scale.setScalar(.15),be.add(t),jn.push({obj:t,life:.7,max:.7,kind:"smoke",grow:N(.45,.7),vel:new A(N(-.3,.3),N(.3,.8),N(-.3,.3))})}var _2=new mt(.03,.03,.03),wm=new Map;function Yc(n,e,t,i,s){wm.has(e)||wm.set(e,new _e({color:e,roughness:1}));let r=wm.get(e);for(let a=0;a<t;a++){let o=new se(_2,r);o.position.copy(n),o.scale.setScalar(N(.6,1.6)),be.add(o);let l=new A(N(-1,1),N(.5,1.6),N(-1,1)).normalize();s&&l.addScaledVector(s,1.2).normalize(),jn.push({obj:o,life:N(.5,.9),max:.9,kind:"chip",vel:l.multiplyScalar(N(.5,1)*i),spin:N(-12,12)})}}var S2=new Zt(.0065,.0065,.028,7),T2=new _e({color:14198336,metalness:.9,roughness:.3}),b2=new _e({color:11542560,roughness:.5}),As=[];function Uv(n,e){n.g.updateMatrixWorld();let t=n.fps?n.fps.port.getWorldPosition(new A):n.g.localToWorld(new A(.025,.035,n.eject||-.12)),i=new se(S2,e?b2:T2);if(e&&i.scale.set(2.4,1.9,2.4),i.position.copy(t),i.rotation.set(N(0,3),0,Math.PI/2),Ai.add(i),As.push({m:i,v:new A(N(1.3,2),N(1.2,1.9),N(-.2,.4)),life:.55,spin:N(14,24)}),As.length>24){let s=As.shift();Ai.remove(s.m)}}function E2(n){for(let e=As.length-1;e>=0;e--){let t=As[e];t.life-=n,t.v.y-=9.8*n,t.m.position.addScaledVector(t.v,n),t.m.rotation.x+=t.spin*n,t.m.rotation.y+=t.spin*.6*n,t.life<=0&&(Ai.remove(t.m),As.splice(e,1))}}var os=[];function qm(n){os.unshift({html:n,t:4}),os.length>5&&os.pop(),le("killfeed").innerHTML=os.map(e=>`<div>${e.html}</div>`).join("")}function w2(n){let e=!1;for(let t=os.length-1;t>=0;t--)os[t].t-=n,os[t].t<=0&&(os.splice(t,1),e=!0);e&&(le("killfeed").innerHTML=os.map(t=>`<div>${t.html}</div>`).join(""))}function Iy(n,e,t,i){let s=n.distanceTo(e);if(s<.5)return;let r=new se(new Zt(.012*i,.012*i,s,4,1,!0),new Kt({color:t,transparent:!0,opacity:.9,blending:xn,depthWrite:!1}));r.position.copy(n).lerp(e,.5),r.quaternion.setFromUnitVectors(new A(0,1,0),e.clone().sub(n).normalize()),be.add(r),jn.push({obj:r,life:.06,max:.06,kind:"fade"})}function rr(n,e,t,i=4){for(let s=0;s<t;s++){let r=new di(new ai({map:Cs,color:e,blending:xn,depthWrite:!1}));r.scale.setScalar(N(.05,.12)),r.position.copy(n),be.add(r),jn.push({obj:r,life:N(.15,.4),max:.4,kind:"spark",vel:new A(N(-1,1),N(0,1.5),N(-1,1)).normalize().multiplyScalar(N(.4,1)*i)})}}function S0(n,e,t){let i=new di(new ai({map:Qv,color:9078144,transparent:!0,opacity:.5,depthWrite:!1}));i.position.copy(n),i.scale.setScalar(e*.5),be.add(i),jn.push({obj:i,life:t,max:t,kind:"smoke",grow:e,vel:new A(N(-.3,.3),N(.4,1),N(-.3,.3))})}function Ov(n,e){let t=new di(new ai({map:Lm,color:16769184,blending:xn,depthWrite:!1,rotation:N(0,6)}));t.position.copy(n),t.scale.setScalar(.5*e),be.add(t),jn.push({obj:t,life:.05,max:.05,kind:"fade"})}function Ly(n){for(let e=jn.length-1;e>=0;e--){let t=jn[e];t.life-=n;let i=Math.max(0,t.life/t.max);t.kind==="spark"?(t.obj.position.addScaledVector(t.vel,n),t.vel.y-=9*n,t.obj.material.opacity=i):t.kind==="smoke"?(t.obj.position.addScaledVector(t.vel,n),t.obj.scale.setScalar(t.grow*(.5+(1-i)*.9)),t.obj.material.opacity=.5*i):t.kind==="fireball"?(t.obj.scale.setScalar(t.grow*(.4+(1-i)*.8)),t.obj.material.opacity=i):t.kind==="light"?t.obj.intensity=t.base*i:t.kind==="ring"?(t.obj.scale.setScalar(1+(1-i)*t.grow),t.obj.material.opacity=.6*i):t.kind==="pool"?(t.t+=n,t.obj.scale.setScalar(Math.min(1,.2+t.t*.5))):t.kind==="chip"?(t.vel.y-=12*n,t.obj.position.addScaledVector(t.vel,n),t.obj.position.y<.015&&(t.obj.position.y=.015,t.vel.multiplyScalar(.3),t.vel.y=Math.abs(t.vel.y)*.3),t.obj.rotation.x+=t.spin*n,t.obj.rotation.z+=t.spin*n,t.life<.15&&t.obj.scale.multiplyScalar(.85)):t.obj.material&&(t.obj.material.opacity=i),t.life<=0&&(be.remove(t.obj),t.obj.material&&t.kind!=="chip"&&t.obj.material.dispose(),t.obj.geometry&&t.kind==="fade"&&t.obj.geometry.dispose(),jn.splice(e,1))}}var Ym={health:{model:"Health",scale:.7,color:4259680},armor:{model:"Prop_HealthPack",scale:1.4,color:4235519},ammo:{model:"Prop_Ammo",scale:1.3,color:16764992},rocketammo:{model:"Prop_Ammo_Small",scale:1.5,color:16736304},card:{model:"Prop_KeyCard",scale:1.8,color:16724016,float:.9},shotgun:{model:"Shotgun_870",scale:1.1,color:16764992,float:.8,gun:!0},rockets:{model:"RPG7",scale:1,color:16736304,float:.8,gun:!0},nades:{model:"Grenade",scale:1.4,color:10157920,float:.45}};function ed(n,e,t,i){let s=Ym[n],r=new bt,a=rn[s.model].scene.clone(!0),o=Ha(s.model);a.position.copy(o),a.traverse(h=>{h.isMesh&&(h.castShadow=!0)});let l=new bt;l.add(a),l.scale.setScalar(s.scale),r.add(l);let c=new di(new ai({map:Cs,color:s.color,blending:xn,depthWrite:!1,opacity:.35}));c.scale.setScalar(1.3),c.position.y=.4,r.add(c),r.position.set(e,s.float||.05,t),be.add(r),In.push({type:n,x:e,z:t,obj:r,inner:l,baseY:s.float||.05,dropped:i,phase:N(0,6)})}function A2(n){for(let e=In.length-1;e>=0;e--){let t=In[e];if(t.inner.rotation.y+=n*1.5,Ym[t.type].float&&(t.obj.position.y=t.baseY+Math.sin(pt*2.5+t.phase)*.1),Math.hypot(t.x-x.x,t.z-x.z)>1.1)continue;let i=!0,s="";switch(t.type){case"health":x.hp>=Pf?i=!1:(x.hp=Math.min(Pf,x.hp+30),s="Medkit (+30 health)");break;case"armor":x.armor>=100?i=!1:(x.armor=Math.min(100,x.armor+50),s="Body armor (+50)");break;case"ammo":x.ammo[1]=Math.min(Mn[1].max,x.ammo[1]+24),x.ammo[2]=Math.min(Mn[2].max,x.ammo[2]+60),x.nades<4&&Math.random()<.5&&(x.nades++,s="Ammo box + grenade"),x.has[3]&&(x.ammo[3]=Math.min(Mn[3].max,x.ammo[3]+8)),s=s||"Ammo box";break;case"nades":if(x.nades>=4){i=!1;break}x.nades=Math.min(4,x.nades+2),s="+2 GRENADES (press G to throw)";break;case"rocketammo":x.ammo[4]=Math.min(Mn[4].max,x.ammo[4]+6),s="+6 rockets";break;case"card":x.card=!0,s="LAB KEYCARD! Open the lab gate in the north wall.",We.card();break;case"shotgun":x.has[3]=!0,x.ammo[3]+=18,x.mag[3]=6,jc(3),s="SHOTGUN! (press 3)";break;case"rockets":x.has[4]=!0,x.ammo[4]+=10,x.mag[4]=1,jc(4),s="ROCKET LAUNCHER! (press 4) \u2014 save it for SUBJECT ZERO";break}i&&(t.type!=="card"&&We.pickup(),on(s,t.type==="card"||Ym[t.type].gun?3.5:2),be.remove(t.obj),In.splice(e,1),t.dropped||p0++,Yt+=25,Oc=.25,b0("grin",.8))}}function R2(n){if(!qt)return;let e=Math.hypot(x.x-qt.x,x.z-qt.z);!qt.opening&&e<4.2&&(x.card?(qt.opening=!0,We.gate(),on("Gate opening... something big is moving in the lab yard.",3),qt.lamp.material.color.setHex(2162496),qt.lamp.material.emissive.setHex(2162496)):Uc<=0&&(on("ACCESS DENIED. The lab keycard is somewhere in the field camp.",2.8),We.denied())),qt.opening&&qt.open<1&&(qt.open=Math.min(1,qt.open+n*.35),qt.leaf.position.x=qt.open*6.6,qt.open>.85&&(qt.box.open=!0),qt.open>=1&&!qt.navDone&&(qt.navDone=!0,v0(),by(),Oy()))}var Xf=new bt;Ai.add(Xf);var Xi={},C2={fps_rifle:{anim:{idle:"Anim_Idle",walk:"Anim_Walk",run:"Anim_Run",fire:"Anim_Shoot",reload:"Reload_Fast",draw:"Anim_Draw"},hip:[.035,-.03,.02],ads:[-.043,-.006,.03],gun:/^(Rifle|Silencer)$/,bone:"ACRRifle_058"},fps_pistol:{anim:{idle:"Pistol_Idle",walk:"Pistol_Walk",fire:"Pistol_Fire",reload:"Reload_easy"},hip:[.03,-.02,.03],ads:[-.027,.071,.05],gun:/^xd_frame\.001/,bone:"Rif_059"},fps_shotgun:{anim:{idle:"SG_FPS_Idle",walk:"SG_FPS_Walk",fire:"SG_FPS_Shot",reload:"SG_FPS_Reload"},hip:[.075,-.075,.06],ads:[.03,-.045,.06],gun:/^remington$/,bone:"Body_058"}};function P2(n,e){let t=C2[n.fps],i=Ba[n.fps];if(!i)return null;let s=ya(i.scene);s.rotation.y=Math.PI,s.position.y=-.22;let r=new bt;r.add(s),e.add(r);let a=new Er(s),o={};for(let[d,p]of Object.entries(t.anim)){let v=i.animations.find(g=>g.name.includes(p));if(!v)continue;let m=a.clipAction(v);(d==="fire"||d==="reload"||d==="draw")&&(m.setLoop(Ao),m.clampWhenFinished=!1),o[d]=m}s.traverse(d=>{d.isMesh&&(d.frustumCulled=!1,d.castShadow=!1,d.material.transparent&&(d.renderOrder=2))}),o.idle.play(),a.update(.01),e.updateMatrixWorld(!0);let l=s.getObjectByName(t.bone)||s,c=[],h=new A;s.traverse(d=>{if(d.isSkinnedMesh&&t.gun.test(d.material.name)){let p=d.geometry.attributes.position;for(let v=0;v<p.count;v+=2)d.getVertexPosition(v,h),d.localToWorld(h),c.push(h.clone())}});let u=new Rt,f=new Rt;if(c.length){let d=1e9,p=-1e9,v=-1e9;for(let b of c)d=Math.min(d,b.z),p=Math.max(p,b.z);let m=c.filter(b=>b.z<d+.012),g=new A;m.forEach(b=>g.add(b)),g.divideScalar(m.length||1);let M=c.filter(b=>Math.abs(b.z-(d+(p-d)*.62))<.02);for(let b of M)v=Math.max(v,b.y);l.add(u),u.position.copy(l.worldToLocal(g.clone())),l.add(f),f.position.copy(l.worldToLocal(new A(g.x+.02,(M.length?v:g.y)-.01,d+(p-d)*.62)))}return{rig:s,holder:r,mixer:a,act:o,muzzle:u,port:f,R:t,base:"idle"}}var Go,Wo;function I2(){let n=new _e({color:14262374,roughness:.8}),e=new _e({color:2829099,roughness:.9}),t=new _e({color:5139246,roughness:.95});for(let i in Mn){let s=Mn[i],r=new bt;if(s.fps){let c=P2(s,r);if(c){let h=new di(new ai({map:Lm,color:16769184,blending:xn,depthWrite:!1}));c.muzzle.add(h),r.updateMatrixWorld(!0),h.scale.setScalar((i==="3"?.3:.2)/c.muzzle.getWorldScale(new A).x),h.visible=!1,r.traverse(u=>{u.material&&(u.material=u.material.clone(),u.material.fog=!1)}),r.visible=!1,Xf.add(r),Xi[i]={g:r,flash:h,fps:c};continue}}let a=(rn[s.model]?rn[s.model].scene:Ba[s.model].scene).clone(!0);if(a.scale.setScalar(s.scale),s.thick&&(a.scale.z*=s.thick),a.rotation.y=-Math.PI/2,s.offset&&a.position.set(s.offset[0],s.offset[1],s.offset[2]),r.add(a),!s.noHands){let c=new se(new mt(.09,.1,.12),e);c.position.set(0,-.06,.04),r.add(c);let h=new se(new Zt(.05,.065,.42,10),t);h.rotation.x=Math.PI/2-.35,h.position.set(.04,-.14,.24),r.add(h);let u=new se(new Zt(.042,.045,.05,10),n);if(u.rotation.x=Math.PI/2-.35,u.position.set(.02,-.08,.06),r.add(u),i!=="1"){let f=new se(new mt(.09,.09,.12),e);f.position.set(-.03,-.03,s.hand2||-.24*(s.scale/.42)),r.add(f);let d=new se(new Zt(.05,.065,.5,10),t);d.rotation.set(Math.PI/2-.5,0,.5),d.position.set(-.16,-.16,-.04),r.add(d)}}let o=new A(s.muzzle[0],s.muzzle[1],s.muzzle[2]).multiplyScalar(s.scale).applyAxisAngle(new A(0,1,0),-Math.PI/2);s.offset&&o.add(new A(s.offset[0],s.offset[1],s.offset[2]));let l=new di(new ai({map:Lm,color:16769184,blending:xn,depthWrite:!1,depthTest:!1}));l.position.copy(o),l.scale.setScalar(i==="3"?.5:.32),l.visible=!1,l.material.depthTest=!0,r.add(l),r.traverse(c=>{c.material&&(c.material=c.material.clone(),c.material.fog=!1),c.castShadow=!1}),r.position.set(s.hold[0],s.hold[1],s.hold[2]),r.visible=!1,Xf.add(r),Xi[i]={g:r,flash:l,muzzle:o}}Go=new is(16760944,0,3,2),Ai.add(Go),Go.position.set(.15,-.1,-.8),Wo=new is(16760944,0,12,2),_t.add(Wo),Wo.position.set(.2,-.1,-1)}function T0(n,e,t){let i=n.act[e];i&&(n.one&&n.one!==i&&n.one.fadeOut(.05),i.reset(),i.timeScale=t,i.setEffectiveWeight(1).fadeIn(e==="fire"?.02:.1).play(),n.one=i,n.oneT=i.getClip().duration/t)}function L2(n,e,t,i){n.one&&(n.oneT-=e,n.oneT<=.08&&(n.one.fadeOut(.12),n.one=null));let s=i&&n.act.run?"run":t&&n.act.walk?"walk":"idle";if(s!==n.base){let r=n.act[s],a=n.act[n.base];r.reset().setEffectiveWeight(1).play(),a.crossFadeTo(r,.25,!1),n.base=s}n.act.walk&&(n.act.walk.timeScale=i&&!n.act.run?1.5:1),n.mixer.update(e)}function jc(n){if(!x.has[n]||x.weapon===n)return;x.weapon=n,x.reloading=0,x.swapT=.35,We.swap();let e=Xi[n];e&&e.fps&&(e.fps.act.draw?T0(e.fps,"draw",1.3):e.fps.oneT=0)}function zc(){let n=Mn[x.weapon],e=x.weapon;if(x.reloading>0||x.mag[e]>=n.mag||x.ammo[e]<=0)return;let t=Math.min(n.mag-x.mag[e],x.ammo[e]);x.mag[e]+=t,x.ammo[e]-=t,x.reloading=0,x.kick=.4,We.reload(),e===3&&We.pump();let i=Xi[e];i&&i.fps&&i.fps.act.reload&&T0(i.fps,"reload",e===3?3.2:1.6)}function Dy(){let n=x.weapon,e=Mn[n];if(x.mag[n]<=0&&x.ammo[n]>0&&zc(),x.reloading>0||x.swapT>0||pt-x.lastShot<e.rate)return;if(x.mag[n]<=0){x.ammo[n]>0?zc():(We.click(),x.lastShot=pt);return}x.lastShot=pt,x.mag[n]--,kc++,We[e.sound]();let t=Xi[n];t.flash.visible=!0,t.flash.material.rotation=N(0,6),t.flashT=.045,Go.intensity=6,Wo.intensity=30,t.fps&&t.fps.act.fire&&T0(t.fps,"fire",e.auto?1.6:1.3),x.kick=1,e.pellets>1?setTimeout(()=>{Xi[n]&&x.weapon===n&&Uv(Xi[n],!0)},380):e.rocket||(Uv(t),(!e.auto||kc%3===0)&&zE(N(.35,.5))),x.recoilP+=e.recoil*(x.aim>.5?.6:1)*(x.crouch?.7:1),x.recoilY+=N(-1,1)*e.recoil*.3;let i=new A(0,0,-1).applyQuaternion(_t.quaternion),s=_t.getWorldPosition(new A);_t.updateMatrixWorld(),t.g.updateMatrixWorld();let r=_t.localToWorld(t.flash.getWorldPosition(new A));if(e.rocket){let a=s.clone().addScaledVector(i,60);Xm(r.clone().addScaledVector(i,.3),a,30,e.dmg,!1,4)}else{let a=!1,o=at.w||at.a||at.s||at.d,l=(e.spread*(x.aim>.5?.4:1)+ko*(e.auto?1:.5)+(o?.01:0)+(x.onGround?0:.03))*(x.crouch?.6:1);for(let c=0;c<e.pellets;c++){let h=i.clone().add(new A(N(-l,l),N(-l,l),N(-l,l))).normalize();D2(s,h,e,r)&&(a=!0)}a&&m0++,ko=Math.min(.05,ko+(e.auto?.006:.012))}pw(e.rocket?36:n===1?20:27),x.mag[n]===0&&x.ammo[n]>0&&setTimeout(()=>{x.weapon===n&&zc()},250)}function D2(n,e,t,i){let s=Zc(n,e,t.range),r=s?s.t:t.range,a=null,o=!1,l=null;for(let h of et){if(h.state==="dead")continue;if(h.chimp){let E=Jw(h,n,e);E&&E.t<r&&(r=E.t,a=h,o=E.head);continue}let u=n.x-h.x,f=n.z-h.z,d=e.x*e.x+e.z*e.z,p=2*(u*e.x+f*e.z),v=u*u+f*f-h.T.radius*h.T.radius,m=p*p-4*d*v;if(m<0)continue;let g=(-p-Math.sqrt(m))/(2*d);if(g<=0||g>=r)continue;let M=n.y+e.y*g,b=h.T.height*(h.ducked?.66:1),_=h.y-(h.T.fly?.4:0),R=h.y+b;M<_||M>R||(r=g,a=h,o=!h.chimp&&!h.T.fly&&!h.T.boss&&M>h.y+b*.8)}for(let h of Vt){if(h.dead)continue;let u=n.x-h.x,f=n.z-h.z,d=e.x*e.x+e.z*e.z,p=2*(u*e.x+f*e.z),v=u*u+f*f-.34*.34,m=p*p-4*d*v;if(m<0)continue;let g=(-p-Math.sqrt(m))/(2*d);if(g<=0||g>=r)continue;let M=n.y+e.y*g;M<0||M>1.82||(r=g,l=h,a=null,o=M>1.5)}let c=n.clone().addScaledVector(e,r);if(Iy(i,c,16773296,.7),l)return rr(c,13647914,6),yy(l,t.dmg*(o?2:1)*(t.pellets>1?Be(1.25-r/25,.3,1.25):1)),Fc=.18,Fm=o,We.hitmark(),!0;if(a)return py(a,t.dmg*(t.pellets>1?Be(1.25-r/25,.3,1.25):1),c,o,!1),Fc=.18,Fm=o,o?We.head():We.hitmark(),!0;if(s){if(s.box&&s.box.kind==="barrel")return M0(s.box.ref,t.dmg),!0;Py(c,s,e),Math.random()<.3&&We.ric()}return!1}function cr(n,e,t){if(ut!=="playing"||!isFinite(n)||n<=0)return;if(x.armor>0){let r=Math.min(x.armor,Math.round(n*.6));x.armor-=r,n-=r}sn!=="self"&&(n=Math.max(1,Math.round(n*Da().dmg))),Wm[sn]=(Wm[sn]||0)+n,Om=.5,x.hp-=n,Ho=Math.min(.7,Ho+.35),yn=Math.max(yn,.25),We.hurt();let i=Math.atan2(e-x.x,t-x.z),s=Math.atan2(Math.sin(i-(x.yaw+Math.PI)),Math.cos(i-(x.yaw+Math.PI)));b0(Math.abs(s)<.5?"ouch":s>0?"hitLeft":"hitRight",.6),N2(i),x.hp<=0&&(x.hp=0,Hy(!1))}var wf=0;function N2(n){let e=n-x.yaw-Math.PI,t=le("dmgDir");t.style.transform=`translate(-50%,-50%) rotate(${-e}rad)`,t.style.opacity=1,wf=.8}function U2(n){let e=Mn[x.weapon];x.aim=Be(x.aim+(at.mouseAim&&x.reloading<=0?n:-n)*7,0,1),x.fovKick=ct(x.fovKick||0,Math.hypot(x.vx,x.vz)>6.5?7:0,Math.min(1,n*6)),_t.fov=ct(nn.fov+x.fovKick,e.scope||e.adsFov||(e.rocket?60:52),x.aim),_t.updateProjectionMatrix();let t=!!e.scope&&x.aim>.9;le("scope").style.display=t?"block":"none";let i=0,s=0;(at.w||at.arrowup)&&(i+=1),(at.s||at.arrowdown)&&(i-=1),at.a&&(s-=1),at.d&&(s+=1);let r=(at.arrowleft?1:0)-(at.arrowright?1:0);x.turnV=ct(x.turnV,r*2.6,Math.min(1,n*10)),x.yaw+=x.turnV*n,x.crouch=!!at.c&&x.onGround,x.crouch&&at.shift&&(x.crouch=!1);let a=at.shift&&i>0&&x.aim<.3&&!x.crouch,o=Math.sin(x.yaw),l=Math.cos(x.yaw),c=0,h=0;if(i||s){let C=Math.hypot(i,s),L=(a?8.2:x.crouch?2.6:x.aim>.5?3:5.2)*(1-x.wade*.42)/C;c=(-o*i+l*s)*L,h=(-l*i-o*s)*L}let u=x.onGround?i||s?11:13:i||s?7:1.2,f=1-Math.exp(-u*n);x.vx+=(c-x.vx)*f,x.vz+=(h-x.vz)*f,Math.abs(x.vx)<.02&&!c&&(x.vx=0),Math.abs(x.vz)<.02&&!h&&(x.vz=0);let d=x.vx*n,p=x.vz*n;d&&(jm(x.x+d,x.z)?Fv(x.x+d,x.z)?x.x+=d:x.onGround&&(x.vx=0):x.x+=d),p&&(jm(x.x,x.z+p)?Fv(x.x,x.z+p)?x.z+=p:x.onGround&&(x.vz=0):x.z+=p);let v=Math.hypot(x.vx,x.vz),m=x.vx*l-x.vz*o;x.roll=ct(x.roll,-m*.0042,Math.min(1,n*8));let g=v>.6;if(g&&(x.bob+=n*(a?13:9)*Math.min(1,v/5),x.stepT-=n,x.stepT<=0&&x.onGround&&(x.stepT=a?.3:x.crouch?.6:.42,x.crouch||We.step())),at[" "]&&!x.jumpHeld&&(x.jumpBuf=.16),x.jumpHeld=!!at[" "],x.jumpBuf=Math.max(0,(x.jumpBuf||0)-n),x.coyote=x.onGround?.13:Math.max(0,(x.coyote||0)-n),x.jumpBuf>0&&(x.onGround||x.coyote>0)&&x.vy<=.01&&(x.vy=mE,x.onGround=!1,x.coyote=0,x.jumpBuf=0,x.jumpAt=pt,i||s)){let C=Math.hypot(c,h),L=Math.hypot(x.vx,x.vz);if(L<C*.9){let U=C*.9/(L||1);L>.3?(x.vx*=U,x.vz*=U):(x.vx=c*.9,x.vz=h*.9)}}let M=O2(x.x,x.z);if(x.onGround&&x.y>M+.05&&(x.onGround=!1),x.onGround)x.y=M;else{if(x.vy-=r0*n,x.y+=x.vy*n,x.vy>0){let C=Ny(x.x,x.z);x.y+1.8>C&&(x.y=C-1.8,x.vy=0)}x.y<=M&&(x.vy<-5&&We.step(),x.y=M,x.vy=0,x.onGround=!0)}x.wade=ct(x.wade||0,Yo(x.x,x.z,.5)&&x.y<.1?1:0,Math.min(1,n*4)),x.eye=ct(x.eye,(x.crouch?pE:jf)-x.wade*.3,Math.min(1,n*12)),x.pitch+=x.recoilP*n*22,x.yaw+=x.recoilY*n*22,x.recoilP*=Math.pow(5e-4,n),x.recoilY*=Math.pow(5e-4,n),ko=Math.max(0,ko-n*.08),x.pitch=Be(x.pitch,-1.35,1.35);let b=g&&x.onGround?Math.sin(x.bob*2)*(a?.06:.035)*(1-x.aim*.8):0;if(yn=Math.max(0,yn-n*2.2),_t.position.set(x.x+N(-1,1)*yn*.08,x.y+x.eye+b+N(-1,1)*yn*.08,x.z+N(-1,1)*yn*.08),_t.rotation.set(x.pitch,x.yaw,x.roll),o0(x.x,x.z),x.swapT>0&&(x.swapT-=n),x.reloading>0&&(x.reloading-=n,x.reloading<=0)){let C=x.weapon,L=Mn[C].mag-x.mag[C],U=Math.min(L,x.ammo[C]);x.mag[C]+=U,x.ammo[C]-=U,C===3&&We.pump()}if(x.throwT>0){let C=x.throwT;x.throwT-=n,C>.37&&x.throwT<=.37&&l2()}x.throwT>0?x.triggerHeld=!0:at.mouseFire||at.f?((e.auto||!x.triggerHeld)&&Dy(),x.triggerHeld=!0):x.triggerHeld=!1;for(let C in Xi)Xi[C].g.visible=+C===x.weapon&&!(e.scope&&x.aim>.9);let _=Xi[x.weapon];_.flashT>0&&(_.flashT-=n,_.flashT<=0&&(_.flash.visible=!1)),Go.intensity=Math.max(0,Go.intensity-n*120),Wo.intensity=Math.max(0,Wo.intensity-n*600),x.kick=Math.max(0,(x.kick||0)-n*9);let R=Math.min(1,n*9);x.swayX=ct(x.swayX,Be(-m*.004+Qm*35e-5,-.04,.04),R),x.swayY=ct(x.swayY,Be($m*35e-5+(x.onGround?0:x.vy*.003),-.04,.04),R),Qm=0,$m=0;let E=(g?Math.sin(x.bob)*.012:0)+x.swayX*(1-x.aim*.85),y=(g?-Math.abs(Math.cos(x.bob))*.012:0)+x.swayY*(1-x.aim*.85),S=(x.reloading>0?Math.sin(Math.PI*(1-x.reloading/e.reload))*.22:0)+(x.throwT>0?Math.sin(Math.PI*(1-x.throwT/.55))*.3:0),P=x.swapT>0?x.swapT*.8:0;if(_.fps){let C=_.fps,L=C.R,U=x.aim;L2(C,n,g&&x.onGround,a);let z=ct(L.hip[0],L.ads[0],U),D=ct(L.hip[1],L.ads[1],U),H=ct(L.hip[2],L.ads[2],U);_.g.position.set(z+E*(1-U),D+y*(1-U*.7)-(x.throwT>0?Math.sin(Math.PI*(1-x.throwT/.55))*.3:0)-P,H+x.kick*.03),_.g.rotation.set(x.kick*.04,x.swayX*1.2*(1-U),-x.roll*2*(1-U))}else{let C=ct(e.hold[0],0,x.aim),L=ct(e.hold[1],-.17,x.aim);_.g.position.set(C+E*(1-x.aim),L+y-S-P+(a?-.05:0),e.hold[2]+x.kick*.05),_.g.rotation.set(x.kick*.12+S*1.2,(a?.5:0)+x.swayX*1.5,S*.8+(a?.2:0)-x.roll*2)}}function Fv(n,e){if(x.onGround||x.mantleT>pt||pt-(x.jumpAt||-9)>.9||x.vy<-4)return!1;let t=x.y;for(let i of[.2,.4,.6,.8])if(x.y=t+i,!jm(n,e)&&Ny(n,e)>x.y+1.8)return x.y=t+i*.5,x.vy=Math.max(x.vy,3.2),x.mantleT=pt+.08,!0;return x.y=t,!1}function jm(n,e){if(jt?Math.abs(n)>60||e>Math.min(Zo+6,kr+32):n<1+rs||e<1+rs||n>nt-1-rs||e>nt-1-rs)return!0;for(let t of Kn)if(!t.open&&t.h>x.y+Xv&&(t.y0||0)<x.y+1.75&&Kc(n,e,rs,t))return!0;for(let t of et)if(t.state!=="dead"&&!t.T.fly&&Math.hypot(t.x-n,t.z-e)<t.T.radius+rs-.1)return!0;return!1}function O2(n,e){let t=0;for(let i of Kn)!i.open&&i.h<=x.y+Xv&&i.h>t&&Kc(n,e,rs*.8,i)&&(t=i.h);return t}function Ny(n,e){let t=1e9;for(let i of Kn)!i.open&&i.y0>0&&i.y0>=x.y+.5&&i.y0<t&&Kc(n,e,rs*.8,i)&&(t=i.y0);return t}function on(n,e){ay=n,Uc=e||2.5}function b0(n,e){Vc=n,Sf=e}var Km="";function Uy(n){let e=le("msg");Uc>0?(Uc-=n,e.textContent=ay,e.style.opacity=Math.min(1,Uc*2)):e.style.opacity=0,Ho=Math.max(0,Ho-n),Oc=Math.max(0,Oc-n),le("dmg").style.opacity=Math.min(.7,Ho),le("flash").style.opacity=Oc*.8,wf=Math.max(0,wf-n),le("dmgDir").style.opacity=Math.min(1,wf*1.5),Fc=Math.max(0,Fc-n),Rc=Math.max(0,Rc-n);let t=le("hitmark");t.style.opacity=Fc>0||Rc>0?1:0,t.classList.toggle("head",Fm),t.classList.toggle("kill",Rc>0),w2(n),pm=Math.max(Math.min(100,x.hp),pm-n*(Om>0?0:40)),Om-=n,le("hpGhost").style.width=Be(pm,0,100)+"%",H2(),_f&&(df+=n,mm++,df>.5&&(le("fps").textContent=Math.round(mm/df)+" FPS \xB7 "+["LOW","MEDIUM","HIGH"][Oa],df=0,mm=0));let s=6+(Mn[x.weapon].spread+ko)*260*(1-x.aim*.6)+(at.w||at.a||at.s||at.d?6:0);le("crosshair").style.setProperty("--gap",s.toFixed(1)+"px"),le("crosshair").style.opacity=x.aim>.8?Mn[x.weapon].scope?0:.35:1;let r=et.find(c=>c.T.boss);r&&Wr&&r.state!=="dead"?(le("boss").style.display="block",le("bossFill").style.width=100*r.hp/r.maxHp+"%"):le("boss").style.display="none",le("reloadTip").style.opacity=x.reloading>0||x.mag[x.weapon]===0&&x.ammo[x.weapon]>0?1:0,le("reloadTip").textContent=x.reloading>0?"RELOADING...":"PRESS R TO RELOAD",Sf>0&&(Sf-=n,Sf<=0&&(Vc="normal")),gm-=n,gm<=0&&(Bm=[0,0,-1,1][Math.floor(Math.random()*4)],gm=N(.8,2));let a=x.weapon,o=[x.crouch,Math.ceil(x.hp),x.armor,x.mag[a],x.ammo[a],a,x.has[3],x.has[4],x.card,x.nades,sr,Gr,p0,Yt,Vc,Bm,ut].join("|");if(o!==Km){Km=o;let c=Mn[a];le("ammoNum").textContent=x.mag[a],le("ammoNum").classList.toggle("low",x.mag[a]<=Math.ceil(c.mag*.25)),le("ammoRes").textContent="/ "+x.ammo[a],le("wName").textContent=c.name,le("stance").textContent=x.crouch?"CROUCHED":"";let h=Math.max(0,Math.ceil(x.hp));le("hpNum").textContent=h,le("hpFill").style.width=Math.min(100,h)+"%",le("hpFill").classList.toggle("low",h<=30),le("armorNum").textContent=x.armor,le("armorFill").style.width=Math.min(100,x.armor)+"%",[1,2,3,4].forEach(u=>{le("arm"+u).className=x.weapon===u?"sel":x.has[u]?"":"none"}),le("keySlot")&&le("keySlot").classList.toggle("has",x.card),le("nadeNum").innerHTML="<i></i>".repeat(x.nades)+'<i class="e"></i>'.repeat(Math.max(0,4-x.nades)),le("stats").innerHTML=`<div class="sc">${Yt.toLocaleString()}</div><div class="sm">${jt?sr:sr+" / "+Gr} KILLS \xB7 ${Pa} HS</div>`,jt||G2()}let l=le("minimap");l.style.display=Df?"block":"none",Df&&V2(l),jt?(gA(),s0(n)):k2(),Xw(n),F2()}var gi=4,Ta=document.createElement("canvas");function Oy(){Ta.width=Ta.height=nt*gi;let n=Ta.getContext("2d");n.fillStyle="#2c3d22",n.fillRect(0,0,Ta.width,Ta.height),n.fillStyle="#4a4a46",n.fillRect(0,0,Ta.width,cn*gi),n.lineCap="round",n.lineJoin="round",n.strokeStyle="#7a4a2c",n.lineWidth=2.6*gi;for(let e of g0)n.beginPath(),e.forEach(([t,i],s)=>s?n.lineTo(t*gi,i*gi):n.moveTo(t*gi,i*gi)),n.stroke();n.strokeStyle="#2f5a6a",n.lineWidth=or*gi,n.beginPath();for(let e=0;e<=nt;e+=2)e?n.lineTo(e*gi,lr(e)*gi):n.moveTo(0,lr(0)*gi);n.stroke();for(let e of Kn)e.open||e.kind==="barrel"||e.kind==="gate"||e.kind==="tree"||(n.fillStyle=e.walk?"#8a6a44":e.h>3.5?"#c9c4b8":e.h>1.3?"#a6a090":"#6d6a4c",n.fillRect(e.x0*gi,e.z0*gi,(e.x1-e.x0)*gi,(e.z1-e.z0)*gi))}var yf=[];function F2(){let n=0,e=new A;for(let t of et){if(t.state!=="idle"||!(t.suspicion>.05)||(e.set(t.x,t.y+t.T.height+.5,t.z).project(_t),e.z>1||Math.abs(e.x)>1.1||Math.abs(e.y)>1.1))continue;let i=yf[n];i||(i=document.createElement("div"),i.className="suspect",le("hud").appendChild(i),yf.push(i)),i.style.display="block",i.style.left=(e.x+1)/2*100+"%",i.style.top=(1-e.y)/2*100+"%",i.textContent=t.suspicion>.7?"!":"?",i.style.opacity=.4+t.suspicion*.6,i.style.color=t.suspicion>.7?"#ff4030":"#ffd040",n++}for(let t=n;t<yf.length;t++)yf[t].style.display="none"}var Am=()=>et.filter(n=>n.state!=="dead"&&!n.T.boss&&n.z>cn+.5&&n.z<44),B2=[{name:"PRIMATE OUTBREAK",place:"Kinabalu Primate Research Institute, Borneo",intro:"The lab's test chimps are loose and attacking the local rice farmers. Reach the farmers, clear the field camp, breach the lab and stop SUBJECT ZERO.",objectives:[{text:"Reach the rice farmers at the river crossing",label:"FARMERS",done:()=>Math.hypot(x.x-36,x.z-40)<7||!Vt.some(n=>n.squad==="river"&&!n.dead),at:()=>[36,40]},{text:"Clear the field camp",label:"CAMP",count:()=>Am().length,done:()=>Am().length===0,at:()=>{let n=Am().sort((e,t)=>Math.hypot(e.x-x.x,e.z-x.z)-Math.hypot(t.x-x.x,t.z-x.z))[0];return n?[n.x,n.z]:[36,30]}},{text:"Breach the research lab",label:"LAB",done:()=>x.z<cn-1,at:()=>[36,cn]},{text:"Kill SUBJECT ZERO",label:"SUBJECT ZERO",done:()=>!et.some(n=>n.T.boss&&n.state!=="dead"),at:()=>{let n=et.find(e=>e.T.boss);return n?[n.x,n.z]:[36,12]}}]}],qf=B2[0],Yn=0,Zm="";function z2(){let n=qf.objectives;for(Yn<n.length&&n[n.length-1].done()&&(Yn=n.length);Yn<n.length&&n[Yn].done();)Yn++,Yn<n.length&&(on("OBJECTIVE COMPLETE \u2014 "+n[Yn].text,3.2),We.card());let e=le("objective");if(!e)return;let t=n[Math.min(Yn,n.length-1)],i=Yn>=n.length?"MISSION COMPLETE":t.text+(t.count?` (${t.count()} left)`:"");i!==Zm&&(Zm=i,e.innerHTML=`<span>${Yn>=n.length?"\u2714":"\u25C6"} ${Or(i)}</span><small>${Math.min(Yn+1,n.length)} / ${n.length}</small>`)}function E0(){if(jt)return null;let n=qf.objectives;if(Yn>=n.length)return null;let[e,t]=n[Yn].at();return{x:e,z:t,color:Yn===n.length-1?"#ff8030":"#ffd030",label:n[Yn].label}}function H2(){let n=le("compass"),e=n.getContext("2d"),t=n.width,i=n.height,s=2.2,r=t/s;e.clearRect(0,0,t,i);let a=e.createLinearGradient(0,0,t,0);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.2,"rgba(0,0,0,.42)"),a.addColorStop(.8,"rgba(0,0,0,.42)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,6,t,24);let o=(-x.yaw%(Math.PI*2)+Math.PI*2)%(Math.PI*2),l=u=>(u=(u+Math.PI)%(Math.PI*2),u<0&&(u+=Math.PI*2),u-Math.PI),c={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};e.textAlign="center",e.textBaseline="middle";for(let u=0;u<360;u+=15){let f=l(u*Math.PI/180-o);if(Math.abs(f)>s/2)continue;let d=t/2+f*r,p=1-Math.pow(Math.abs(f)/(s/2),2);e.globalAlpha=p,c[u]?(e.fillStyle=u===0?"#ff6b5b":"#fff",e.font=`700 ${u%90?12:15}px Segoe UI, Roboto, Arial`,e.fillText(c[u],d,18)):(e.fillStyle="rgba(255,255,255,.7)",e.fillRect(d-.5,13,1,10))}e.globalAlpha=1,e.fillStyle="#fff",e.beginPath(),e.moveTo(t/2-5,0),e.lineTo(t/2+5,0),e.lineTo(t/2,6),e.fill(),e.font="600 10px Segoe UI, Roboto, Arial",e.fillStyle="rgba(255,255,255,.75)",e.fillText(Math.round(o*180/Math.PI)+"\xB0",t/2,40);let h=E0();if(h){let u=Math.atan2(h.x-x.x,-(h.z-x.z)),f=l(u-o),d=t/2+Be(f,-s/2+.04,s/2-.04)*r,p=Math.round(Math.hypot(h.x-x.x,h.z-x.z));e.fillStyle=h.color,e.beginPath(),e.moveTo(d,9),e.lineTo(d+7,18),e.lineTo(d,27),e.lineTo(d-7,18),e.fill(),e.strokeStyle="rgba(0,0,0,.6)",e.lineWidth=1,e.stroke(),e.fillStyle="#fff",e.font="700 10px Segoe UI, Roboto, Arial",e.fillText(h.label+" "+p+"m",Be(d,40,t-40),40+(Math.abs(f)<.12?10:0))}}function k2(){let n=le("radar"),e=n.getContext("2d"),t=n.width,i=t/2,s=3.1;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(i,i,i-3,0,Math.PI*2),e.clip(),e.fillStyle="#1f2a18",e.fillRect(0,0,t,t),e.translate(i,i),e.rotate(x.yaw),e.scale(s,s),e.translate(-x.x,-x.z),e.drawImage(Ta,0,0,nt,nt),qt&&qt.open<1&&(e.fillStyle="#ff3030",e.fillRect(qt.x-3.4,qt.z-.5,6.8,1));for(let o of za)o.dead||(e.fillStyle="#ff7a1a",e.beginPath(),e.arc(o.x,o.z,.6,0,Math.PI*2),e.fill());for(let o of In){e.fillStyle=o.type==="card"?Math.floor(pt*4)%2?"#ff3030":"#ffffff":o.type==="health"||o.type==="armor"?"#4cff70":o.type==="shotgun"||o.type==="rockets"?"#40c0ff":"#ffd040";let l=o.type==="card"?1.2:.7;e.fillRect(o.x-l,o.z-l,l*2,l*2)}for(let o of et)if(o.state!=="dead"){if(o.state==="idle"&&!o.T.boss){e.fillStyle="rgba(255,200,60,0.16)",e.beginPath(),e.moveTo(o.x,o.z);let l=Math.PI/2-o.yaw;e.arc(o.x,o.z,10,l-Cm,l+Cm),e.closePath(),e.fill()}e.fillStyle=o.state==="idle"?o.suspicion>.05?"#ffe040":"#ffb040":"#ff2a2a",e.beginPath(),e.arc(o.x,o.z,o.T.boss?2.2:.9,0,Math.PI*2),e.fill()}for(let o of Vt)o.dead||(e.fillStyle="#5cff8a",e.beginPath(),e.arc(o.x,o.z,.9,0,Math.PI*2),e.fill());e.restore();let r=E0();if(r){let o=r.x-x.x,l=r.z-x.z,c=Math.cos(x.yaw),h=Math.sin(x.yaw),u=(o*c-l*h)*s,f=(o*h+l*c)*s,d=Math.hypot(u,f),p=i-12,v=d>p;v&&(u*=p/d,f*=p/d),e.save(),e.translate(i+u,i+f),e.fillStyle=r.color,e.strokeStyle="#000",e.lineWidth=2,v?(e.rotate(Math.atan2(f,u)+Math.PI/2),e.beginPath(),e.moveTo(0,-8),e.lineTo(6,5),e.lineTo(-6,5),e.closePath(),e.fill(),e.stroke()):(e.beginPath(),e.arc(0,0,6,0,Math.PI*2),e.stroke()),e.restore(),e.font="bold 11px sans-serif",e.textAlign="center",e.fillStyle=r.color,e.fillText(r.label+" "+Math.round(Math.hypot(o,l))+"m",i,t-8)}e.fillStyle="#4cff6a",e.strokeStyle="#000",e.lineWidth=1.5,e.beginPath(),e.moveTo(i,i-8),e.lineTo(i+6,i+6),e.lineTo(i,i+3),e.lineTo(i-6,i+6),e.closePath(),e.fill(),e.stroke();let a=-Math.PI/2+x.yaw;e.fillStyle="#fff",e.font="bold 12px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("N",i+Math.cos(a)*(i-12),i+Math.sin(a)*(i-12)),e.textBaseline="alphabetic",e.lineWidth=3,e.strokeStyle="rgba(200,190,160,0.9)",e.beginPath(),e.arc(i,i,i-3,0,Math.PI*2),e.stroke()}function V2(n){let t=n.getContext("2d");n.width=nt*3.2,n.height=nt*3.2,t.fillStyle="rgba(20,24,18,0.75)",t.fillRect(0,0,n.width,n.height);for(let s of Kn)s.open||(t.fillStyle=s.kind==="gate"?"#ff3030":s.kind==="barrel"?"#ff9020":s.h>1.3?"#9a9aa4":"#6a6a50",t.fillRect(s.x0*3.2,s.z0*3.2,(s.x1-s.x0)*3.2,(s.z1-s.z0)*3.2));let i=E0();i&&Math.floor(pt*3)%2&&(t.fillStyle="#ffd030",t.fillRect(i.x*3.2-3,i.z*3.2-3,6,6));for(let s of Vt)s.dead||(t.fillStyle="#5cff8a",t.fillRect(s.x*3.2-2,s.z*3.2-2,4,4));for(let s of et)s.state!=="dead"&&s.state!=="idle"&&(t.fillStyle="#ff5050",t.fillRect(s.x*3.2-2,s.z*3.2-2,4,4));t.fillStyle="#4caf50",t.beginPath(),t.arc(x.x*3.2,x.z*3.2,4,0,Math.PI*2),t.fill(),t.strokeStyle="#4caf50",t.lineWidth=2,t.beginPath(),t.moveTo(x.x*3.2,x.z*3.2),t.lineTo(x.x*3.2-Math.sin(x.yaw)*12,x.z*3.2-Math.cos(x.yaw)*12),t.stroke()}function G2(){let n=le("face").getContext("2d"),e=40,t=46;n.clearRect(0,0,80,90);let i=x.hp>75?0:x.hp>50?1:x.hp>25?2:3,s=Vc;ut==="dead"&&(s="dead"),ut==="win"&&(s="grin");let r=s==="hitLeft"?-1:s==="hitRight"?1:s==="normal"?Bm:0;if(n.fillStyle=["#e8b98a","#e0ab7a","#d49a6a","#c98a5a"][i],n.fillRect(e-22,t-26,44,50),n.fillStyle="#2a1a10",n.fillRect(e-24,t-34,48,12),n.fillRect(e-24,t-26,5,18),n.fillRect(e+19,t-26,5,18),n.fillStyle="#c62828",n.fillRect(e-25,t-24,50,6),n.fillRect(e+22,t-22,8,4),i>=2&&(n.fillStyle="rgba(120,60,140,0.5)",n.fillRect(e+8,t-6,10,8)),i>=3&&n.fillRect(e-18,t-14,10,7),s==="dead")n.strokeStyle="#222",n.lineWidth=3,[[-10,-8],[10,-8]].forEach(([a,o])=>{n.beginPath(),n.moveTo(e+a-4,t+o-4),n.lineTo(e+a+4,t+o+4),n.moveTo(e+a+4,t+o-4),n.lineTo(e+a-4,t+o+4),n.stroke()});else{n.fillStyle="#fff",n.fillRect(e-15,t-12,10,7),n.fillRect(e+5,t-12,10,7),n.fillStyle="#222";let a=s==="ouch"?2:4;n.fillRect(e-12+r*3,t-11,a,5),n.fillRect(e+8+r*3,t-11,a,5),n.fillStyle="#3a2210";let o=/ouch|hit/.test(s)?2:0;n.fillRect(e-16,t-16+o,12,3),n.fillRect(e+4,t-16+o,12,3)}n.fillStyle="rgba(0,0,0,0.15)",n.fillRect(e-2,t-4,4,9),n.fillStyle="#5a2a1a",s==="grin"?(n.fillRect(e-12,t+10,24,6),n.fillStyle="#fff",n.fillRect(e-10,t+10,20,3)):/ouch|hit/.test(s)?n.fillRect(e-6,t+8,12,10):s==="dead"?n.fillRect(e-8,t+12,16,3):n.fillRect(e-9,t+12,18,3),n.fillStyle="rgba(60,40,20,0.3)",n.fillRect(e-20,t+6,40,16)}var Fy="rambo_jungle_3d_highscore_v1",Jm=()=>{try{let n=localStorage.getItem(Fy);return n?JSON.parse(n):null}catch{return null}},W2=n=>{try{localStorage.setItem(Fy,JSON.stringify(n))}catch{}};function By(){let n=Jm();le("highScoreLine").textContent=n?"\u{1F3C5} High Score: "+n.score+" by "+n.name:""}function ar(n){["startScreen","pauseScreen","gameOverScreen","winScreen","settingsScreen","creditsScreen"].forEach(e=>le(e)&&le(e).classList.toggle("hidden",e!==n)),le("hud").style.visibility=n==="startScreen"||n==="creditsScreen"||n==="settingsScreen"&&w0==="startScreen"?"hidden":"visible"}var w0="startScreen";function Hc(){if(le("setDiff")){le("setDiff").querySelectorAll("button").forEach((n,e)=>n.classList.toggle("on",e===nn.difficulty)),le("setQual").querySelectorAll("button").forEach((n,e)=>n.classList.toggle("on",e===Oa));for(let[n,e,t]of[["setSens","sens",i=>(+i).toFixed(1)],["setFov","fov",i=>Math.round(i)+"\xB0"],["setMaster","master",i=>Math.round(i*100)+"%"],["setMusic","music",i=>Math.round(i*100)+"%"],["setSfx","sfx",i=>Math.round(i*100)+"%"]])le(n).value=nn[e],le(n+"V").textContent=t(nn[e]);le("setInvert").checked=!!nn.invertY}}function Bv(n){w0=n,ar("settingsScreen"),Hc()}function X2(){le("setDiff").querySelectorAll("button").forEach((n,e)=>n.addEventListener("click",()=>{nn.difficulty=e,Ec(),Hc()})),le("setQual").querySelectorAll("button").forEach((n,e)=>n.addEventListener("click",()=>{nn.quality=e,Ec(),$c(e),Hc()}));for(let[n,e]of[["setSens","sens"],["setFov","fov"],["setMaster","master"],["setMusic","music"],["setSfx","sfx"]])le(n).addEventListener("input",()=>{nn[e]=parseFloat(le(n).value),e==="sens"&&(zo=nn.sens),Ec(),d0(),Hc()});le("setInvert").addEventListener("change",()=>{nn.invertY=le("setInvert").checked,Ec()}),le("settingsBtn").addEventListener("click",()=>Bv("startScreen")),le("creditsBtn")&&(le("creditsBtn").addEventListener("click",()=>ar("creditsScreen")),le("creditsBack").addEventListener("click",()=>ar("startScreen"))),le("pauseSettingsBtn").addEventListener("click",()=>Bv("pauseScreen")),le("settingsBack").addEventListener("click",()=>{ar(w0)})}var Qm=0,$m=0,zo=nn.sens;function A0(){let n=()=>{try{let e=ls.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}};try{let e=ls.requestPointerLock&&ls.requestPointerLock({unadjustedMovement:!0});e&&e.catch&&e.catch(n)}catch{n()}}function Qc(){Um=(le("playerName").value||"").trim()||"Rambo",Oi(),Yt=0,sr=0,p0=0,kc=0,m0=0,Pa=0,ws=0,Wr=!1,Br=0,Ho=0,Oc=0,Vc="normal",yn=0,fy(),x.yaw=0,x.pitch=0,ar(null),ut="playing",Yn=0,Zm="",jt?(on(`5TH AVENUE, MANHATTAN \u2014 the chimps are loose downtown. Keep moving, protect the farmers, and reach ${P0().toLocaleString()} points.`,7),Ye&&!Ye.city&&(Ye=null),xA()):(on("LEVEL 1 \u2014 "+qf.name+": "+qf.intro,7),NE(),Oy()),A0()}function R0(){ut==="playing"&&(ut="paused",ar("pauseScreen"))}function zy(){ut==="paused"&&(ar(null),ut="playing",A0())}function zv(n){let e=Math.floor(n/60),t=Math.floor(n%60);return e+":"+(t<10?"0":"")+t}function Hy(n){if(ut!=="playing")return;ut=n?"win":"dead",at.mouseFire=!1,at.mouseAim=!1,document.exitPointerLock&&document.exitPointerLock(),n&&!jt&&(We.win(),Yt+=Math.max(0,Math.round((600-ws)*5))+Math.round(x.hp)*5+Pa*50+(sr===Gr?1500:0)),n&&jt&&We.win();let e=Jm(),t=!e||Yt>e.score;t&&Yt>0&&W2({score:Yt,name:Um});let i=Jm(),s=kc?Math.round(m0/kc*100):0,r=jt?`<div class="stats"><div><span>Score</span><b>${Yt.toLocaleString()}</b></div><div><span>Wave</span><b>${Math.max(1,Wi)}</b></div><div><span>Kills</span><b>${sr}</b></div><div><span>Headshots</span><b>${Pa}</b></div><div><span>Accuracy</span><b>${s}%</b></div><div><span>Distance</span><b>${((Zo-kr)/1e3).toFixed(2)} km</b></div><div><span>Farmers kept safe</span><b>${C0}</b></div><div><span>Time</span><b>${zv(ws)}</b></div></div>`+(t&&Yt>0?'<div class="newBest">NEW HIGH SCORE</div>':i?`<div class="hsline">High score: ${i.score.toLocaleString()} by ${Or(i.name)}</div>`:""):`<strong>${Or(Um)}</strong> \u2014 Score: ${Yt}<br>\u{1F480} Kills: ${sr} / ${Gr} &nbsp; \u{1F3AF} Headshots: ${Pa}<br>Accuracy: ${s}% &nbsp; \u23F1\uFE0F ${zv(ws)}<br>`+(t&&Yt>0?'<span class="newBest">\u2B50 NEW HIGH SCORE! \u2B50</span>':i?`\u{1F3C5} High Score: ${i.score} by ${Or(i.name)}`:"");n?(le("winScore").innerHTML=r,ar("winScreen")):(le("finalScore").innerHTML=r,ar("gameOverScreen")),Km="",By()}le("startBtn").addEventListener("click",Qc);X2();le("playerName").addEventListener("keydown",n=>{n.key==="Enter"&&!le("startBtn").disabled&&Qc()});le("retryBtn").addEventListener("click",Qc);le("playAgainBtn").addEventListener("click",Qc);le("resumeBtn").addEventListener("click",zy);document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==ls&&ut==="playing"&&R0()});ls.addEventListener("mousedown",n=>{ut==="playing"&&(document.pointerLockElement!==ls&&A0(),n.button===0&&(at.mouseFire=!0),n.button===2&&(at.mouseAim=!0))});window.addEventListener("mouseup",n=>{n.button===0&&(at.mouseFire=!1),n.button===2&&(at.mouseAim=!1)});document.addEventListener("mousemove",n=>{if(ut!=="playing"||document.pointerLockElement!==ls)return;let e=n.movementX,t=n.movementY;if(Math.abs(e)>400||Math.abs(t)>400)return;Qm+=e,$m+=t;let i=.0021*zo*(Mn[x.weapon].scope?1-x.aim*.62:1-x.aim*.45);x.yaw-=e*i,x.pitch=Be(x.pitch-t*i*(nn.invertY?-1:1),-1.35,1.35)});window.addEventListener("wheel",n=>{if(ut!=="playing")return;let e=[1,2,3,4].filter(i=>x.has[i]),t=e.indexOf(x.weapon);jc(e[(t+(n.deltaY>0?1:-1)+e.length)%e.length])});ls.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("keydown",n=>{if(document.activeElement===le("playerName"))return;let e=n.key.toLowerCase();at[e]=!0,["tab"," ","arrowup","arrowdown","arrowleft","arrowright"].includes(e)&&n.preventDefault(),ut==="playing"?("1234".includes(e)&&e.length===1&&jc(+e),e==="r"&&zc(),e==="g"&&Ry(),e==="f3"&&(n.preventDefault(),_f=!_f,le("fps").textContent="-- FPS",le("fps").style.display=_f?"block":"none"),e==="tab"&&!jt&&(Df=!Df),e==="m"&&(qi=!qi,d0()),e==="p"&&R0(),(e==="["||e==="]")&&(zo=Be(Math.round((zo+(e==="]"?.1:-.1))*10)/10,.2,3),nn.sens=zo,Ec(),Hc(),on("Mouse sensitivity: "+zo.toFixed(1)+"   ( [  slower   ]  faster )",2)),e==="q"&&($c((Oa+1)%3),on("Graphics: "+["LOW","MEDIUM","HIGH"][Oa],2))):ut==="paused"&&(e==="p"||e==="enter")&&zy()});window.addEventListener("keyup",n=>{at[n.key.toLowerCase()]=!1});window.addEventListener("blur",()=>{for(let n in at)at[n]=!1;R0()});var Oa=2,Lc=0,Af=0;function $c(n){Oa=n,Lc=0,Af=0,Mi.setPixelRatio(n===2?Math.min(window.devicePixelRatio||1,1.25):n===1?.85:.6),Mi.shadowMap.enabled=n>=1,hi.castShadow=n>=1,hi.shadow.mapSize.set(n===2?4096:2048,n===2?4096:2048),hi.shadow.map&&(hi.shadow.map.dispose(),hi.shadow.map=null),c0.enabled=n>=1,ir.enabled=n>=2,h0.enabled=n>=1,Fr.enabled=n>=1,Fr.uniforms.uGrain.value=.035,Dr&&(Dr.visible=n>=1),Jt.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.needsUpdate=!0)}),u0()}function q2(n){ut!=="playing"||Oa===0||window.__noAutoQuality||(Lc+=n,Af++,Lc>=3&&(Af/Lc<38&&($c(Oa-1),on("Graphics quality lowered for smoother play (Q to change)",3)),Lc=0,Af=0))}function ky(n){pt+=n,ws+=n,U2(n),Vm=0;for(let e of et)e.atk&&e.state!=="dead"&&Vm++;for(let e of et)ow(e,n);for(let e of Vt)Pw(e,n);jt?(I0(),dA(n),lA(n),mA(n),vA(n)):(Yn>=1&&Vw(n),Iw(),z2(),R2(n)),Uw(n),$w(n),p2(n),h2(n),Ly(n),E2(n),A2(n),Br>0&&(Br-=n,Br<=0&&Hy(!0))}var Rm=0,e0=0;function t0(n){if(window.__noLoop){Rm=n,requestAnimationFrame(t0);return}let e=Math.min(.05,(n-(Rm||n))/1e3);Rm=n;let t=performance.now();if(ut==="playing")ky(e);else if(be&&ut==="title"){pt+=e,jt?(x.z-=e*3.2,x.x=Math.sin(pt*.07)*3,x.yaw=Math.sin(pt*.11)*.35,I0(),_t.position.set(x.x,2.6,x.z),_t.rotation.set(.04,x.yaw,0)):(x.yaw+=e*.06,_t.position.set(x.x,jf+1.5,x.z),_t.rotation.set(-.08,x.yaw,0)),o0(x.x,x.z);for(let i of et)i.mixer&&i.mixer.update(e);for(let i of Vt)i.mixer.update(e),dy(i)}else be&&Ly(e);be&&(Uy(e),Fr.uniforms.uTime.value=n/1e3,Fr.uniforms.uLow.value=ct(Fr.uniforms.uLow.value,ut==="playing"?Be((40-x.hp)/30,0,1):0,Math.min(1,e*3)),TE(e),BE(e),iy(),ut!=="playing"&&(f0.value=pt),Rs.render()),e0=e0*.9+(performance.now()-t)*.1,q2(e),requestAnimationFrame(t0)}var lt={road:7,walk:13,chunk:40,ahead:6,behind:1,cross:18},Hv=[7500,12e3,16e3],hr=new Map;var Wi=0,tr="calm",La=0,$s=[],Hr=new Set,n0=0,kr=0,nr=0,Xo=0,Rf=0,Zo=0,Cf=0,C0=0;var P0=()=>Hv[nn.difficulty]||Hv[1];function Y2(n){let e=Math.floor(-n/lt.chunk);if(e%2!==1)return!1;let t=-e*lt.chunk;return n<t-(lt.chunk-lt.cross)&&n>t-lt.chunk}var Xe=(n,e)=>zt(n*7.31+e*13.7,e*3.1+n,77),Re={};function Bo(n,e){let t=wi(n,1,1),i=new _e({map:t.map||null,color:e.tint||16777215,roughness:.88,metalness:0}),s={uTex:{value:e.texSize||3},uFloor:{value:e.floorH||3.5},uWin:{value:e.winW||2.4},uWx:{value:new he(e.wx0??.22,e.wx1??.78)},uWy:{value:new he(e.wy0??.24,e.wy1??.86)},uGlass:{value:new oe(e.glass||2765888)},uCurtain:{value:e.curtain?1:0},uShop:{value:4.3}};return i.onBeforeCompile=r=>{Object.assign(r.uniforms,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWP; varying vec3 vWN; uniform float uTex, uFloor, uWin, uCurtain, uShop; uniform vec2 uWx, uWy; uniform vec3 uGlass;
      float hh(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <map_fragment>",`
      vec3 an = abs(vWN); float fu = an.x > an.z ? vWP.z : vWP.x; float fy = vWP.y;
      float win = 0.0, lit = 0.0, frame = 0.0, h2 = 0.5;
      #ifdef USE_MAP
        diffuseColor *= texture2D(map, vec2(fu, fy) / uTex);
      #endif
      if (an.y < 0.5) {
        float fl = floor(fy / uFloor), py = fract(fy / uFloor);
        float col = floor(fu / uWin), px = fract(fu / uWin);
        h2 = hh(vec2(fl, col));
        if (fy > uShop) {
          float wx = step(uWx.x, px) * step(px, uWx.y), wy = step(uWy.x, py) * step(py, uWy.y);
          if (uCurtain > 0.5) { wx = step(0.04, px) * step(px, 0.96); wy = step(0.18, py); }
          win = wx * wy;
          float ex = min(abs(px - uWx.x), abs(px - uWx.y)), ey = min(abs(py - uWy.x), abs(py - uWy.y));
          frame = (1.0 - win) * step(min(ex * uWin, ey * uFloor), 0.09) * step(uWx.x - 0.05, px) * step(px, uWx.y + 0.05) * step(uWy.x - 0.05, py) * step(py, uWy.y + 0.05) * (1.0 - uCurtain);
          lit = step(0.93, hh(vec2(fl * 1.7, col + 3.0))) * win;
        } else {                                          // storefront: big glass panes and a dark sign band
          float sx = fract(fu / 3.2);
          win = step(0.05, sx) * step(sx, 0.95) * step(0.25, fy) * step(fy, 3.35);
          frame = (1.0 - win) * step(fy, 3.5);
          if (fy > 3.5 && fy < uShop) diffuseColor.rgb *= 0.25;
          lit = win * 0.12;
        }
      }
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.06, 0.06, 0.065), frame);
      diffuseColor.rgb = mix(diffuseColor.rgb, uGlass * (0.55 + 0.6 * h2), win);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.06 + 0.1 * h2, win);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.55, win);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += lit * vec3(1.0, 0.78, 0.5) * 0.3;`)},i.customProgramCacheKey=()=>"facade"+(e.curtain?"c":""),i}function j2(){if(Re.road)return;let n=wi("asphalt_04",2,6),e=n.map?n:wi("asphalt_02",2,6),t=wi("square_concrete_pavers",1.5,10),i=t.map?t:wi("concrete_floor_worn_001",1.5,10);Re.road=new _e({map:e.map,normalMap:e.normalMap,roughnessMap:e.roughnessMap,color:9211018,roughness:1}),Re.walk=new _e({map:i.map,normalMap:i.normalMap,roughnessMap:i.roughnessMap,color:13617858,roughness:1}),Re.curb=new _e({color:10131086,roughness:.9}),Re.marks=new _e({transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1,map:yi(512,(a,o)=>{a.clearRect(0,0,o,o),a.fillStyle="rgba(240,236,224,0.9)";for(let l of[-3.5,0,3.5])for(let c=0;c<40;c+=6)a.fillRect((l+7)/14*o-3,c/40*o,6,3/40*o);a.fillStyle="rgba(230,190,40,0.85)",a.fillRect(.25/14*o,0,4,o),a.fillRect(13.75/14*o-4,0,4,o)})}),Re.zebra=new _e({transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-3,depthWrite:!1,map:yi(256,(a,o)=>{a.clearRect(0,0,o,o),a.fillStyle="rgba(240,236,224,0.92)";for(let l=0;l<16;l++)a.fillRect(l*o/16+3,0,o/32,o)})}),Re.fac=[Bo("brown_brick_02",{texSize:2.2,floorH:3.3,winW:2,wx0:.26,wx1:.74,wy0:.22,wy1:.84,glass:2436147}),Bo("white_sandstone_bricks",{texSize:3,floorH:3.7,winW:2.6,wx0:.22,wx1:.78,glass:2897730,tint:15262420}),Bo("rectangular_facade_tiles",{texSize:3,floorH:3.6,winW:1.8,wx0:.08,wx1:.92,wy0:.3,wy1:.8,glass:2306880}),Bo("rectangular_facade_tiles",{texSize:4,floorH:3.9,winW:1.6,curtain:!0,glass:3495014,tint:8425632}),Bo("white_sandstone_bricks",{texSize:2.6,floorH:3.5,winW:2.2,wx0:.28,wx1:.72,glass:2502198,tint:12101776}),Bo("brown_brick_02",{texSize:2,floorH:3.2,winW:2.4,wx0:.2,wx1:.8,glass:2764598,tint:12611680})],Re.roof=new _e({color:5920854,roughness:.95}),Re.paintVC=new _e({vertexColors:!0,roughness:.28,metalness:.55});for(let a of["Sedan","Taxi"])rn[a]&&rn[a].scene.traverse(o=>{o.isMesh&&o.material.name==="Windows"&&(o.material.color.setHex(1185306),o.material.opacity=.82,o.material.roughness=.05,o.material.metalness=.3)});Re.dark=new _e({color:1908514,roughness:.6,metalness:.4}),Re.pole=new _e({color:2895923,roughness:.5,metalness:.7}),Re.lamp=new _e({color:16774364,emissive:16769712,emissiveIntensity:1.4}),Re.shed=new _e({color:3103290,roughness:.85}),Re.awnMat=new _e({vertexColors:!0,roughness:.8}),Re.awn=[9051164,1849962,1919530,2236962,6965788].map(a=>new oe(a).convertSRGBToLinear()),Re.red=new _e({color:9051164,roughness:.7}),Re.can=new _e({color:2310188,roughness:.7,metalness:.3});let s=["DELI","PHARMACY","BAGELS","PIZZA","COFFEE","JEWELERS","BOUTIQUE","BOOKS","SHOES","GIFTS","HOTEL","DINER","FLOWERS","BAKERY","ELECTRONICS","WATCHES"],r=yi(1024,(a,o)=>{s.forEach((l,c)=>{let h=o-(c+1)*64,u=["#111","#7a1414","#0f2a55","#123d22","#e8e0cc","#3a2410"][c%6],f=c%6===4?"#222":c%3?"#f2e6c8":"#ffd36a";a.fillStyle=u,a.fillRect(0,h,o,64),a.fillStyle=f,a.font="800 44px Georgia, serif",a.textAlign="center",a.textBaseline="middle",a.fillText(l,o/2,h+34),a.strokeStyle=f,a.lineWidth=3,a.strokeRect(200,h+8,o-400,48)})});Re.signMat=new _e({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:.25,roughness:.6}),Re.signs=s.map((a,o)=>o),Re.street=new _e({roughness:.6,map:yi(256,(a,o)=>{a.fillStyle="#1c6b3a",a.fillRect(0,0,o,o),a.fillStyle="#fff",a.font="700 74px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("5 AV",o/2,o/2+4)})}),Re.street.map.repeat.set(1,.4),Re.street.map.offset.set(0,.3)}var kv=new Ae,K2=new gt,Z2=new A,J2=new A;function kt(n,e,t,i,s,r,a=0,o=1,l=1,c=1,h,u){kv.compose(J2.set(i,s,r),K2.setFromAxisAngle(xi,a),Z2.set(o,l,c)),Vy(n,e,t,kv,h,u)}var Q2=new oe(1,1,1);function Vy(n,e,t,i,s,r){let a=(t.index,t.clone());a.applyMatrix4(i);for(let o of Object.keys(a.attributes))["position","normal","uv","color"].includes(o)||a.deleteAttribute(o);for(let o of Object.keys(a.morphAttributes))delete a.morphAttributes[o];if(a.attributes.uv||a.setAttribute("uv",new Qe(new Float32Array(a.attributes.position.count*2),2)),a.attributes.normal||a.computeVertexNormals(),r!==void 0){let o=a.attributes.uv;for(let l=0;l<o.count;l++)o.setY(l,(r+.1+o.getY(l)*.8)/16)}if(e.vertexColors){let o=s||Q2,l=a.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)c[h*3]=o.r,c[h*3+1]=o.g,c[h*3+2]=o.b;a.setAttribute("color",new Xt(c,3))}else a.attributes.color&&a.deleteAttribute("color");if(!a.index){let o=new Uint32Array(a.attributes.position.count);for(let l=0;l<o.length;l++)o[l]=l;a.setIndex(new Xt(o,1))}for(let o of Object.keys(a.attributes)){let l=a.attributes[o];(l.isInterleavedBufferAttribute||l.normalized||!(l.array instanceof Float32Array))&&a.setAttribute(o,new Qe(Array.from({length:l.count*l.itemSize},(c,h)=>l.getComponent(Math.floor(h/l.itemSize),h%l.itemSize)),l.itemSize))}(n.parts.get(e)||n.parts.set(e,[]).get(e)).push(a)}var Ni=new mt(1,1,1),ba=new bn(1,1).rotateX(-Math.PI/2),Yf=new Zt(1,1,1,10),Gy=new Zt(1,1,1,6);function Es(n,e,t,i,s,r,a,o,l){kt(n,e,Ni,(t+i)/2,(s+r)/2,(a+o)/2,0,i-t,r-s,o-a),l&&n.cols.push(an(Math.min(t,i),Math.max(t,i),Math.min(a,o),Math.max(a,o),r,l,null,s))}function td(n,e,t,i,s,r=1,a=!0,o=0,l=0,c){let h=rn[e];if(!h)return null;let u=Ha(e),f=new Ae().compose(new A(t,l,i),new gt().setFromAxisAngle(xi,s),new A(r,r,r)).multiply(new Ae().makeTranslation(u.x,u.y,u.z));for(let p of h.parts){let v=c&&p.mat.name==="Chassis";Vy(n,v?Re.paintVC:p.mat,p.geo,f.clone().multiply(p.matrix),v?c:void 0)}let d={position:new A(t,l,i)};if(a){let p=h.box.getSize(new A).multiplyScalar(r),v=Math.abs(Math.cos(s)),m=Math.abs(Math.sin(s)),g=(p.x*v+p.z*m)/2+o,M=(p.x*m+p.z*v)/2+o;n.cols.push(an(t-g,t+g,i-M,i+M,p.y,"solid"))}return d}function $2(n,e,t,i,s,r,a){let o=e*lt.walk,l=22,c=Re.fac[r%Re.fac.length];if(Es(n,c,o,o+e*l,0,s,t,i,"solid"),Es(n,Re.roof,o+e*.2,o+e*(l-.2),s,s+1.1,t+.2*Math.sign(i-t),i-.2*Math.sign(i-t)),s>45&&Xe(a,3)<.7){let f=s+12+Xe(a,4)*40,d=4+Xe(a,5)*3;Es(n,Re.fac[(r+(Xe(a,6)<.5?0:3))%Re.fac.length],o+e*d,o+e*l,s,f,t+Math.sign(i-t)*2,i-Math.sign(i-t)*2)}let h=Math.abs(i-t),u=(t+i)/2;if(h>6&&Xe(a,7)<.8){let f=Re.awn[Math.floor(Xe(a,8)*Re.awn.length)];kt(n,Re.awnMat,Ni,o-e*.9,3.25,u,0,1.8,.08,Math.min(h-2,10),f),kt(n,Re.signMat,Ni,o-e*.03,3.85,u,0,.06,.62,Math.min(h-3,7),void 0,Math.floor(Xe(a,9)*16))}}function eA(n){j2();let e=-n*lt.chunk,t=e-lt.chunk,i={i:n,z0:e,z1:t,group:new bt,parts:new Map,cols:[],items:[]},s=n%2===1,r=e-(lt.chunk-lt.cross);kt(i,Re.road,ba,0,0,(e+t)/2,0,lt.road*2,1,lt.chunk),kt(i,Re.marks,ba,0,.01,(e+(s?r:t))/2,0,lt.road*2,1,s?lt.chunk-lt.cross:lt.chunk);for(let o of[-1,1]){let l=s?r:t;kt(i,Re.walk,ba,o*(lt.road+lt.walk)/2,.005,(e+l)/2,0,lt.walk-lt.road,1,e-l),kt(i,Re.curb,Ni,o*(lt.road+.12),.06,(e+l)/2,0,.24,.12,e-l)}if(s){kt(i,Re.road,ba,0,.002,(r+t)/2,0,160,1,lt.cross);for(let o of[r-1.6,t+1.6])kt(i,Re.zebra,ba,0,.012,o,0,lt.road*2,1,2.6);for(let o of[-1,1]){for(let[l,c]of[[r,r-3],[t+3,t]])kt(i,Re.walk,ba,o*46,.004,(l+c)/2,0,66,1,3);for(let l=0;l<3;l++){let c=o*(lt.walk+22+l*18),h=c+o*17,u=30+Xe(n*3+l,11+o)*70;Es(i,Re.fac[(n+l+(o>0?2:0))%Re.fac.length],c,h,0,u,t-.5,t-20),Es(i,Re.fac[(n+l+1)%Re.fac.length],c,h,0,u*.8,r+20,r+.5)}Es(i,Re.fac[(n+4)%Re.fac.length],o*80,o*100,0,60,t-1,r+1),Vv(i,o,r-.7),Vv(i,o,t+.7,!0)}}for(let o of[-1,1]){let l=e,c=s?r:t,h=0;for(;l>c+.5;){let u=9+Xe(n*11+h,o+20)*14;l-u<c+6&&(u=l-c);let f=22+Math.pow(Xe(n*11+h,o+30),1.6)*110;$2(i,o,l,l-u,f,Math.floor(Xe(n*11+h,o+40)*60),n*31+h*7+o),l-=u,h++}}let a=s?r:t;for(let o of[-1,1]){for(let l=e-6-Xe(n,o)*4;l>a+3;l-=20)tA(i,o,l);if(Xe(n,50+o)<.6){let l=e-4-Xe(n,51+o)*(e-a-8);nA(i,o*(lt.road+.75),l)}for(let l=0;l<2;l++)if(Xe(n,52+o+l*7)<.55){let c=e-3-Xe(n,53+o+l*7)*(e-a-6);iA(i,o*(lt.road+.8),c)}if(Xe(n,54+o)<.3){let l=e-8-Xe(n,55+o)*(e-a-16);Es(i,Re.dark,o*10.3,o*11.7,0,2.3,l,l-2.6,"solid"),kt(i,Re.signMat,Ni,o*10.27,1.98,l-1.3,0,.05,.5,2.2,void 0,(n+3)%16)}if(Xe(n,56+o)<.22&&n>0){let l=e-10-Xe(n,57+o)*Math.max(1,e-a-22);sA(i,o,l)}if(Xe(n,58+o)<.35&&n>0){let l=e-4-Xe(n,59+o)*Math.max(1,e-a-20),c=l-12;rA(i,o,l,c)}for(let l=e-5;l>a+4;l-=7.5)Xe(n*5+Math.round(l),o+60)<.42&&Wv(i,o*5.4,l-Xe(n,l)*2,o>0?Math.PI:0,Xe(n*3,l+o)<.45?"Taxi":"Sedan",.08)}if(n>1&&Xe(n,70)<.55){let o=e-6-Xe(n,71)*(e-a-12),l=(Xe(n,72)-.5)*7;Wv(i,l,o,(Xe(n,73)-.5)*1.2+(Xe(n,74)<.5?0:Math.PI),Xe(n,75)<.6?"Taxi":"Sedan",0)}if(n>0){let o=(c,h,u)=>{let f=In.length;ed(c,h,u);for(let d=f;d<In.length;d++)i.items.push(In[d])};n===3&&o("shotgun",0,e-20),n===9&&o("rockets",0,e-20),Xe(n,80)<.45&&o("ammo",(Xe(n,81)-.5)*10,e-10-Xe(n,82)*15),Xe(n,83)<.3&&o("health",(Xe(n,84)-.5)*10,e-12-Xe(n,85)*15),Xe(n,86)<.18&&o("armor",(Xe(n,87)-.5)*8,e-14-Xe(n,88)*12),Xe(n,89)<.2&&o("nades",(Xe(n,90)-.5)*8,e-14-Xe(n,91)*12),n>9&&Xe(n,92)<.25&&o("rocketammo",(Xe(n,93)-.5)*8,e-14-Xe(n,94)*12)}for(let[o,l]of i.parts){let c=Cp(l,!1);l.forEach(u=>u.dispose());let h=new se(c,o);h.receiveShadow=!0,h.castShadow=!o.transparent&&o!==Re.road&&o!==Re.walk,i.group.add(h),(i.merged||(i.merged=[])).push(c)}i.parts=null,be.add(i.group),hr.set(n,i)}function Wy(n){be.remove(n.group);for(let t of n.merged||[])t.dispose();let e=new Set(n.cols);Kn=Kn.filter(t=>!e.has(t));for(let t of n.items){let i=In.indexOf(t);i>=0&&(be.remove(t.obj),In.splice(i,1))}hr.delete(n.i)}function tA(n,e,t){let i=e*(lt.road+.55);kt(n,Re.pole,Gy,i,3.6,t,0,.09,7.2,.09),kt(n,Re.pole,Ni,i-e*1,7.15,t,0,2,.09,.09),kt(n,Re.pole,Ni,i-e*1.9,7.05,t,0,.7,.16,.32),kt(n,Re.lamp,Ni,i-e*1.9,6.95,t,0,.55,.04,.24),kt(n,Re.pole,Yf,i,.35,t,0,.16,.7,.16),n.cols.push(an(i-.14,i+.14,t-.14,t+.14,7,"post")),Xe(Math.round(t),99)<.25&&kt(n,Re.street,Ni,i,3.2,t,0,.04,.3,1.1)}function Vv(n,e,t,i){let s=e*(lt.road+.6),r=4.2,a=5.6;kt(n,Re.pole,Gy,s,a/2,t,0,.11,a,.11),kt(n,Re.pole,Ni,s-e*r/2,a-.1,t,0,r,.1,.1),n.cols.push(an(s-.15,s+.15,t-.15,t+.15,a,"post")),rn.TrafficLight&&td(n,"TrafficLight",s-e*(r-.3),t,i?Math.PI:0,1.1,!1,0,a-1.25)}function nA(n,e,t){if(rn.Hydrant){td(n,"Hydrant",e,t,0,1,!0,.05);return}let i=Re.red;kt(n,i,Yf,e,.35,t,0,.16,.7,.16),kt(n,i,Yf,e,.75,t,0,.12,.12,.12),n.cols.push(an(e-.2,e+.2,t-.2,t+.2,.8,"solid"))}function iA(n,e,t){kt(n,Re.can,Yf,e,.45,t,0,.3,.9,.3),n.cols.push(an(e-.32,e+.32,t-.32,t+.32,.9,"solid"))}function sA(n,e,t){if(rn.Subway){td(n,"Subway",e*10.4,t,0,1,!0),kt(n,Re.dark,ba,e*10.4,.02,t,0,1.9,1,4.6);return}Es(n,Re.pole,e*9.6,e*11.6,0,1,t,t-5,"solid")}function rA(n,e,t,i){let s=e*9.4,r=e*lt.walk;Es(n,Re.shed,s,r,3.3,3.55,t,i),Es(n,Re.shed,s-e*.05,s+e*.05,3.55,4.4,t,i);for(let a=t;a>=i-.1;a-=4)kt(n,Re.pole,Ni,s+e*.1,1.65,a,0,.12,3.3,.12),n.cols.push(an(s-.1+e*.1,s+.1+e*.1,a-.08,a+.08,3.3,"post"));n.cols.push(an(Math.min(s,r),Math.max(s,r),i,t,3.55,"deck",null,3.3)),n.perches=n.perches||[],n.perches.push([e*11.2,(t+i)/2,3.55])}var Gv=[1843760,8002588,13159632,2763822,1915482,5922402,15263456];function Wv(n,e,t,i,s,r){if(rn[s])return td(n,s,e,t,i,1,!0,r,0,s==="Sedan"?new oe(Gv[Math.floor(Math.abs(Math.sin(e*12.9+t*78.2))*Gv.length)]).convertSRGBToLinear():void 0);let a=s==="Taxi"?15909402:5923952,o=Re["car"+s]||(Re["car"+s]=new _e({color:a,roughness:.35,metalness:.5}));kt(n,o,Ni,e,.7,t,i,1.9,.9,4.6),kt(n,Re.dark,Ni,e,1.35,t,i,1.7,.6,2.4),n.cols.push(an(e-1.1,e+1.1,t-2.4,t+2.4,1.6,"solid"))}function I0(){let n=Math.floor(-x.z/lt.chunk);for(let e=Math.max(0,n-lt.behind);e<=n+lt.ahead;e++)hr.has(e)||eA(e);for(let e of[...hr.values()])(e.i<n-lt.behind||e.i>n+lt.ahead+1)&&Wy(e);Ea&&Ea.position.set(x.x,-.04,x.z);for(let e=In.length-1;e>=0;e--)In[e].z-x.z>40&&(be.remove(In[e].obj),In.splice(e,1));for(let e=et.length-1;e>=0;e--){let t=et[e];(t.z-x.z>55||Math.abs(t.x)>50||t.state==="dead"&&t.z-x.z>25)&&(be.remove(t.obj),et.splice(e,1),Hr.delete(t))}for(let e=Vt.length-1;e>=0;e--){let t=Vt[e];(t.z-x.z>45||t.z-x.z<-120)&&(be.remove(t.obj),Vt.splice(e,1))}}function aA(n,e){let t=[];for(let i of hr.values())for(let s of i.perches||[])s[1]<e&&s[1]>n&&t.push(s);return t}function oA(){for(let n of[...hr.values()])Wy(n);hr=new Map,Jt.fog.color.set(11121340),Jt.fog.density=.0065,x.x=2.5,x.z=-4,x.y=0,Zo=x.z,kr=x.z,Wi=0,tr="calm",La=4,$s=[],Hr=new Set,nr=0,Xo=0,Rf=0,Cf=0,C0=0,Vt=[],Vf=0,I0();for(let n=0;n<7;n++)Xy(-8-n*12,n%3===1)}function Xy(n,e){let t=Math.random()<.5?-1:1,i=2+(Math.random()*4|0),s=e?0:Math.random()<.6?-1:1;for(let r=0;r<i;r++){let a=t*(8.4+Math.random()*3.4),o=vy(a,n-r*(e?1.1:1.7)+N(-.4,.4),e?(t>0?-Math.PI/2:Math.PI/2)+N(-1,1):s<0?Math.PI:0,!1);o&&(o.walkDir=s,o.walkSpd=.95+Math.random()*.45,o.squad="street",o.laneX=a,je(o,e?"idle":"walk",.1),o.mixer.update(Math.random()*2))}}function lA(n){Cf-=n;let e=Vt.filter(t=>!t.dead).length;if(Cf<=0&&e<22){Cf=N(2,4);let t=Math.random();Xy(t<.75?x.z-N(45,85):x.z+N(18,30),Math.random()<.3)}}function cA(n,e){let t=n.walkSpd*e,i=n.z+n.walkDir*t,s=n.x+(n.laneX-n.x)*Math.min(1,e);Hn(s,i,.38)?(n.laneX=Be(n.laneX+(n.laneX>0?-1.2:1.2)*(Math.random()<.5?1:-1),-12,12),Math.abs(n.laneX)<8.2&&(n.laneX=Math.sign(n.laneX||1)*8.6)):(n.x=s,n.z=i),Pn(n,n.walkDir<0?Math.PI:0,e*4),je(n,"walk",.3)}function hA(n){let e=[],t=Math.min(3+n+Math.floor(n/2),14);for(let i=0;i<t;i++)e.push("c");for(let i=0;i<Math.min(3,Math.floor(n/2));i++)e.push("t");for(let i=0;i<Math.min(3,Math.floor((n-1)/3));i++)e.push("b");return n%5===0&&e.push("A"),e}function uA(){Wi++,tr="spawning",n0=0;let n=hA(Wi);$s=[],n.forEach((e,t)=>$s.push({t:e,at:.4+t*N(.45,.9)})),L0("WAVE "+Wi,Wi%5===0?"SUBJECT ZERO IS COMING":n.length+" CHIMPS INCOMING"),We.alert(),Cn.roar(30,{x:x.x,z:x.z-30,y:0})}function fA(n){let e=Math.random(),t,i,s=0,r=x.z-N(28,55);if(n==="A")t=0,i=x.z-60;else if(e<.15)t=N(-6,6),i=x.z+N(16,24);else if(e<.4&&Y2(r-10))t=(Math.random()<.5?-1:1)*N(18,30),i=r-10;else if(e<.55){let l=aA(x.z-60,x.z-15);if(l.length){let c=l[Math.random()*l.length|0];t=c[0]+N(-.6,.6),i=c[1]+N(-4,4),s=c[2]}else t=N(-11,11),i=r}else t=N(-11.5,11.5),i=r;s||([t,i]=Bf(t,i,.7));let a=n!=="A"&&Math.random()<.4?Vt.filter(l=>!l.dead&&Math.hypot(l.x-x.x,l.z-x.z)<45&&_y(l)<3):[];if(a.length&&!s){let l=a[Math.random()*a.length|0],c=Math.random()*6.28,h=N(12,18);t=Be(l.x+Math.cos(c)*h,-12,12),i=l.z+Math.sin(c)*h,[t,i]=Bf(t,i,.7)}let o=Qf(n,t,i,s);o&&(a.length&&(o.forceTg=a.reduce((l,c)=>Math.hypot(c.x-t,c.z-i)<Math.hypot(l.x-t,l.z-i)?c:l),o.tgT=0),o.noChain=!0,o.yaw=Math.atan2(x.x-t,x.z-i),o.obj.rotation.y=o.yaw,o.pendingAlert=N(.05,.6),Hr.add(o),n==="A"&&(Wr=!1))}function dA(n){if(La-=n,tr==="calm"){La<=0&&uA();return}if(n0+=n,tr==="spawning"){for(let e=$s.length-1;e>=0;e--)n0>=$s[e].at&&(fA($s[e].t),$s.splice(e,1));$s.length||(tr="fighting");return}for(let e of Hr)(e.state==="dead"||!et.includes(e))&&Hr.delete(e);if(!Hr.size){let e=Vt.filter(i=>!i.dead&&Math.abs(i.z-x.z)<45).length,t=250+Wi*50+e*100;C0+=e,qy(t,null,"WAVE CLEARED"),L0("WAVE "+Wi+" CLEARED",`+${t}  \xB7  ${e} farmer${e===1?"":"s"} safe`,!0),tr="calm",La=7,We.card()}}function qy(n,e,t){Yt+=n;let i=document.createElement("div");i.className="pop"+(t?" big":""),i.textContent=(t?t+" ":"")+"+"+n,le("pops").appendChild(i),setTimeout(()=>i.remove(),1200)}function pA(n){nr=Xo>0?nr+1:1,Xo=3.2;let e=Math.min(4,1+Math.floor((nr-1)/2)*.5),t=Math.round(n.T.score*e)+(n.lastHitHead?50:0);return qy(t,n,nr>=3?"x"+e.toFixed(1).replace(".0",""):null),t}function mA(n){Xo=Math.max(0,Xo-n),Xo<=0&&(nr=0),kr=Math.min(kr,x.z);let e=Math.max(0,Zo-kr),t=Math.floor(e/10)*10;t>Rf&&(Yt+=t-Rf,Rf=t),Yt>=P0()&&ut==="playing"&&Br<=0&&(Br=1.5,L0("TARGET REACHED","The avenue is yours"))}var i0=0;function L0(n,e,t){let i=le("waveBanner");i&&(i.innerHTML=`<div class="wt">${Or(n)}</div><div class="ws">${Or(e)}</div>`,i.className=t?"good show":"show",i0=3.2)}function s0(n){i0-=n,i0<=0&&le("waveBanner")&&(le("waveBanner").className="");let e=P0(),t=Be(Yt/e*100,0,100),i=[Wi,tr,Math.floor(Yt/10),nr,Math.floor((Zo-kr)/10),Hr.size,Math.ceil(La)].join("|");if(i===s0.sig)return;s0.sig=i;let s=tr==="calm"?"NEXT WAVE IN "+Math.max(0,Math.ceil(La)):Hr.size+$s.length+" LEFT";le("goal").innerHTML=`<div class="gw"><b>WAVE ${Math.max(1,Wi)}</b><span>${s}</span></div><div class="gb"><i style="width:${t}%"></i></div><div class="gs"><b>${Yt.toLocaleString()}</b> / ${e.toLocaleString()}</div><div class="gd">${((Zo-kr)/1e3).toFixed(2)} km \xB7 5th Avenue</div>`+(nr>=3?`<div class="gc">COMBO x${Math.min(4,1+Math.floor((nr-1)/2)*.5)}</div>`:"")}function gA(){let n=le("radar"),e=n.getContext("2d"),t=n.width,i=t/2,s=3;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(i,i,i-3,0,Math.PI*2),e.clip(),e.fillStyle="rgba(14,18,22,0.78)",e.fillRect(0,0,t,t),e.translate(i,i),e.rotate(x.yaw),e.scale(s,s),e.translate(-x.x,-x.z),e.fillStyle="rgba(70,78,88,0.9)",e.fillRect(-lt.walk,x.z-80,lt.walk*2,160),e.fillStyle="rgba(40,44,50,0.95)",e.fillRect(-lt.road,x.z-80,lt.road*2,160);for(let r of hr.values())r.i%2===1&&(e.fillStyle="rgba(40,44,50,0.95)",e.fillRect(-80,r.z1,160,lt.cross));for(let r of In)e.fillStyle="#ffd030",e.fillRect(r.x-.6,r.z-.6,1.2,1.2);for(let r of Vt)r.dead||(e.fillStyle="#5fd36a",e.beginPath(),e.arc(r.x,r.z,.9,0,7),e.fill());for(let r of et)r.state!=="dead"&&(e.fillStyle=r.T.boss?"#ff5020":"#ff3b3b",e.beginPath(),e.arc(r.x,r.z,r.T.boss?1.8:1,0,7),e.fill());e.restore(),e.fillStyle="#fff",e.beginPath(),e.moveTo(i,i-7),e.lineTo(i+5,i+5),e.lineTo(i,i+2),e.lineTo(i-5,i+5),e.fill(),e.strokeStyle="rgba(255,255,255,0.25)",e.lineWidth=2,e.beginPath(),e.arc(i,i,i-3,0,Math.PI*2),e.stroke()}function xA(){let n=Oi();if(!n||Ye)return;let e=n.createBuffer(1,n.sampleRate*4,n.sampleRate),t=e.getChannelData(0),i=0;for(let h=0;h<t.length;h++)i=i*.992+(Math.random()*2-1)*.12,t[h]=i;let s=n.createBufferSource();s.buffer=e,s.loop=!0;let r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=420;let a=n.createGain();a.gain.value=.11,s.connect(r).connect(a).connect(zn),s.start();let o=n.createGain();o.gain.value=0,o.connect(Na);let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=600,l.connect(o);for(let[h,u]of[[73.42,-6],[73.42,7],[110,3],[146.83,-4]]){let f=n.createOscillator();f.type="sawtooth",f.frequency.value=h,f.detune.value=u;let d=n.createGain();d.gain.value=.05,f.connect(d).connect(l),f.start()}let c=n.createGain();c.gain.value=0,c.connect(Na),Ye={pad:o,drums:c,nb:e,siren:null,bed:null,haveBed:!1,city:!0,next:n.currentTime+.1,step:0,hornT:N(4,9),sirenT:N(10,20)}}function vA(n){if(!Ye||!Ye.city||qi)return;let e=Oi();if(e){if(Ye.hornT-=n,Ye.sirenT-=n,Ye.hornT<=0){Ye.hornT=N(5,14);let t=N(330,420),i=N(.008,.02);qe(t,N(.25,.6),"square",i,t),Math.random()<.4&&qe(t*1.26,.3,"square",i*.8,t*1.26,.35)}if(Ye.sirenT<=0){Ye.sirenT=N(18,35);let t=e.createOscillator(),i=e.createGain(),s=e.createOscillator(),r=e.createGain();t.type="triangle",t.frequency.value=900,s.frequency.value=.35,r.gain.value=300,s.connect(r).connect(t.frequency);let a=e.currentTime;i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(.012,a+3),i.gain.linearRampToValueAtTime(0,a+8),t.connect(i).connect(zn),t.start(),s.start(),t.stop(a+8.2),s.stop(a+8.2)}}}(async function(){u0(),By();try{await PE(e=>{le("loadFill").style.width=Math.round(e*100)+"%"})}catch(e){le("loadText").textContent="Could not load the game assets: "+e.message;return}I2(),fy(),jt||(x.x=34,x.z=62),x.yaw=0,ut="title",le("loadText").textContent="Ready!",le("startBtn").disabled=!1,requestAnimationFrame(t0)})();window.__r={TPL:rn,MODELS:Ba,cullList:()=>If,surfaceFor:ey,gtao:()=>ir,grade:()=>Fr,smaa:()=>h0,bloom:()=>c0,scene:Jt,renderer:Mi,sky:Zf,sunFlare:Fa};window.__g={get state(){return ut},get player(){return x},get enemies(){return et},get items(){return In},get gate(){return qt},get score(){return Yt},get frameMs(){return e0},get kills(){return sr},get barrels(){return za},keys:at,fire:Dy,newGame:Qc,setQuality:$c,startReload:zc,switchWeapon:jc,get levelTime(){return ws},sim(n){for(let e=0;e<n&&ut==="playing";e+=.05)ky(.05)},get grenades(){return bs},get dmgLog(){return Wm},get coverPts(){return Xc},get holes(){return Vo.length},get feed(){return document.getElementById("killfeed").textContent},throwGrenade:Ry,get gunSounds(){return Object.keys(Nr).map(n=>n+":"+Nr[n].length).join(",")},navBlocked:(n,e)=>Ur(Math.floor(n),Math.floor(e)),tp(n,e){x.x=n,x.z=e,x.vx=0,x.vz=0},frame(){_t.position.set(x.x,x.y+x.eye,x.z),_t.rotation.set(x.pitch,x.yaw,0),o0(x.x,x.z),Uy(.016),iy(!0);let n=performance.now();return Rs.render(),performance.now()-n},get rocks(){return Ia},get allies(){return Vt},get cols(){return Kn},hideVM(){Xf.visible=!1},vmInfo(){let n={};for(let e in Xi){let t=Xi[e];if(!t.fps)continue;t.g.updateMatrixWorld(!0);let i=t.fps.muzzle.getWorldPosition(new A),s=t.fps.port.getWorldPosition(new A);n[e]=[i.toArray().map(r=>+r.toFixed(3)),s.toArray().map(r=>+r.toFixed(3)),i.clone().sub(s).normalize().toArray().map(r=>+r.toFixed(2))]}return JSON.stringify(n)},reach(n,e){return v0(),!!jo(Gi.x,Gi.z,n,e)||Math.floor(n)===Math.floor(Gi.x)&&Math.floor(e)===Math.floor(Gi.z)},canSee(n){return Jo(x.x,x.y+x.eye,x.z,n.x,n.y+n.T.height*.6,n.z)},alertAll(){for(let n of et)n.state==="idle"&&Wc(n,!0)},dbg:{setWave(n){Wi=n,tr="calm",La=.1},get wave(){return Wi},addScore(n){Yt+=n}},look(n,e,t=0){x.yaw=Math.atan2(-(n-x.x),-(e-x.z)),x.pitch=t}};$c(nn.quality);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
