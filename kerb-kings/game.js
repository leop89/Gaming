(()=>{var id=0,Lc=1,nd=2;var zh=1,Hl=2,$i=3,Di=0,Ze=1,Zt=2,un=0,dn=1,us=2,Dc=3,Uc=4,Vl=5,In=100,sd=101,rd=102,ad=103,od=104,ld=200,Gl=201,cd=202,hd=203,Po=204,Qs=205,ud=206,dd=207,fd=208,pd=209,md=210,gd=211,vd=212,xd=213,yd=214,Lo=0,Do=1,Uo=2,ds=3,zo=4,ko=5,No=6,Fo=7,kh=0,_d=1,Md=2,Li=0,bd=1,wd=2,Sd=3,Ed=4,Td=5,Ad=6,Rd=7;var Nh=300,fs=301,ps=302,tr=303,Oo=304,pa=306,er=1e3,Dn=1001,Bo=1002,ri=1003,Cd=1004;var Er=1005;var ze=1006,Qa=1007;var _i=1008;var Mi=1009,Fh=1010,Oh=1011,ir=1012,Wl=1013,Un=1014,We=1015,wi=1016,ql=1017,Xl=1018,ms=1020,Bh=35902,Hh=1021,Vh=1022,si=1023,Gh=1024,Wh=1025,ls=1026,gs=1027,Vn=1028,$l=1029,qh=1030,Yl=1031;var Zl=1033,Yr=33776,Zr=33777,Kr=33778,Jr=33779,Ho=35840,Vo=35841,Go=35842,Wo=35843,qo=36196,Xo=37492,$o=37496,Yo=37808,Zo=37809,Ko=37810,Jo=37811,jo=37812,Qo=37813,tl=37814,el=37815,il=37816,nl=37817,sl=37818,rl=37819,al=37820,ol=37821,jr=36492,ll=36494,cl=36495,Xh=36283,hl=36284,ul=36285,dl=36286;var Qr=2300,fl=2301,to=2302,zc=2400,kc=2401,Nc=2402;var Id=3200,Pd=3201;var $h=0,Ld=1,hn="",Kt="srgb",Ts="srgb-linear",ma="linear",ae="srgb";var Xn=7680;var Fc=519,Dd=512,Ud=513,zd=514,lr=515,kd=516,Nd=517,Fd=518,Od=519,Oc=35044,ga=35048;var Bc="300 es",Zi=2e3,ta=2001,fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eo=Math.PI/180,ea=180/Math.PI;function cr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Ge(s,t,e){return Math.max(t,Math.min(e,s))}function Bd(s,t){return(s%t+t)%t}function io(s,t,e){return(1-e)*s+e*t}function Gs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ye(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ft=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class s{constructor(t,e,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=n[0],p=n[3],m=n[6],x=n[1],S=n[4],M=n[7],P=n[2],T=n[5],R=n[8];return r[0]=a*v+o*x+l*P,r[3]=a*p+o*S+l*T,r[6]=a*m+o*M+l*R,r[1]=c*v+h*x+u*P,r[4]=c*p+h*S+u*T,r[7]=c*m+h*M+u*R,r[2]=d*v+f*x+g*P,r[5]=d*p+f*S+g*T,r[8]=d*m+f*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(no.makeScale(t,e)),this}rotate(t){return this.premultiply(no.makeRotation(-t)),this}translate(t,e){return this.premultiply(no.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},no=new kt;function Yh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ia(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hd(){let s=ia("canvas");return s.style.display="block",s}var Hc={};function Ks(s){s in Hc||(Hc[s]=!0,console.warn(s))}function Vd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Gd(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wd(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Xt={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Vc=[.64,.33,.3,.6,.15,.06],Gc=[.2126,.7152,.0722],Wc=[.3127,.329],qc=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xt.define({[Ts]:{primaries:Vc,whitePoint:Wc,transfer:ma,toXYZ:qc,fromXYZ:Xc,luminanceCoefficients:Gc,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:Vc,whitePoint:Wc,transfer:ae,toXYZ:qc,fromXYZ:Xc,luminanceCoefficients:Gc,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}});var $n,pl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$n===void 0&&($n=ia("canvas")),$n.width=t.width,$n.height=t.height;let i=$n.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=$n}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,na=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(so(n[a].image)):r.push(so(n[a]))}else r=so(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function so(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xd=0,He=class s extends fn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Dn,n=Dn,r=ze,a=_i,o=si,l=Mi,c=s.DEFAULT_ANISOTROPY,h=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=cr(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Nh;He.DEFAULT_ANISOTROPY=1;var Qt=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,P=(m+1)/2,T=(h+d)/4,R=(u+v)/4,A=(g+p)/4;return S>M&&S>P?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=T/i,r=R/i):M>P?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=T/n,r=A/n):P<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(P),i=R/r,n=A/r),this.set(i,n,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends fn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new He(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new na(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Te=class extends ml{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vs=class extends He{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends He{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let p=1-o,m=l*d+c*f+h*g+u*v,x=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let P=Math.sqrt(S),T=Math.atan2(P,m*x);p=Math.sin(p*T)/P,o=Math.sin(o*T)/P}let M=o*x;if(l=l*p+d*M,c=c*p+f*M,h=h*p+g*M,u=u*p+v*M,p===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ro.copy(this).projectOnVector(t),this.sub(ro)}reflect(t){return this.sub(ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ro=new I,$c=new Ke,Je=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Ar.subVectors(this.max,Ws),Yn.subVectors(t.a,Ws),Zn.subVectors(t.b,Ws),Kn.subVectors(t.c,Ws),sn.subVectors(Zn,Yn),rn.subVectors(Kn,Zn),wn.subVectors(Yn,Kn);let e=[0,-sn.z,sn.y,0,-rn.z,rn.y,0,-wn.z,wn.y,sn.z,0,-sn.x,rn.z,0,-rn.x,wn.z,0,-wn.x,-sn.y,sn.x,0,-rn.y,rn.x,0,-wn.y,wn.x,0];return!ao(e,Yn,Zn,Kn,Ar)||(e=[1,0,0,0,1,0,0,0,1],!ao(e,Yn,Zn,Kn,Ar))?!1:(Rr.crossVectors(sn,rn),e=[Rr.x,Rr.y,Rr.z],ao(e,Yn,Zn,Kn,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vi=[new I,new I,new I,new I,new I,new I,new I,new I],vi=new I,Tr=new Je,Yn=new I,Zn=new I,Kn=new I,sn=new I,rn=new I,wn=new I,Ws=new I,Ar=new I,Rr=new I,Sn=new I;function ao(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Sn.fromArray(s,r);let o=n.x*Math.abs(Sn.x)+n.y*Math.abs(Sn.y)+n.z*Math.abs(Sn.z),l=t.dot(Sn),c=e.dot(Sn),h=i.dot(Sn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $d=new Je,qs=new I,oo=new I,zn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$d.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(qs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(oo)),this.expandByPoint(qs.copy(t.center).sub(oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gi=new I,lo=new I,Cr=new I,an=new I,co=new I,Ir=new I,ho=new I,vl=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){lo.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),an.copy(this.origin).sub(lo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Cr),o=an.dot(this.direction),l=-an.dot(Cr),c=an.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(lo).addScaledVector(Cr,d),f}intersectSphere(t,e){Gi.subVectors(t.center,this.origin);let i=Gi.dot(this.direction),n=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,i,n,r){co.subVectors(e,t),Ir.subVectors(i,t),ho.crossVectors(co,Ir);let a=this.direction.dot(ho),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;an.subVectors(this.origin,t);let l=o*this.direction.dot(Ir.crossVectors(an,Ir));if(l<0)return null;let c=o*this.direction.dot(co.cross(an));if(c<0||l+c>a)return null;let h=-o*an.dot(ho);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class s{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,g,v,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,g,v,p)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Jn.setFromMatrixColumn(t,0).length(),r=1/Jn.setFromMatrixColumn(t,1).length(),a=1/Jn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,Zd)}lookAt(t,e,i){let n=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),on.crossVectors(i,ii),on.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),on.crossVectors(i,ii)),on.normalize(),Pr.crossVectors(ii,on),n[0]=on.x,n[4]=Pr.x,n[8]=ii.x,n[1]=on.y,n[5]=Pr.y,n[9]=ii.y,n[2]=on.z,n[6]=Pr.z,n[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],x=i[3],S=i[7],M=i[11],P=i[15],T=n[0],R=n[4],A=n[8],w=n[12],_=n[1],C=n[5],F=n[9],k=n[13],G=n[2],$=n[6],O=n[10],K=n[14],H=n[3],j=n[7],st=n[11],bt=n[15];return r[0]=a*T+o*_+l*G+c*H,r[4]=a*R+o*C+l*$+c*j,r[8]=a*A+o*F+l*O+c*st,r[12]=a*w+o*k+l*K+c*bt,r[1]=h*T+u*_+d*G+f*H,r[5]=h*R+u*C+d*$+f*j,r[9]=h*A+u*F+d*O+f*st,r[13]=h*w+u*k+d*K+f*bt,r[2]=g*T+v*_+p*G+m*H,r[6]=g*R+v*C+p*$+m*j,r[10]=g*A+v*F+p*O+m*st,r[14]=g*w+v*k+p*K+m*bt,r[3]=x*T+S*_+M*G+P*H,r[7]=x*R+S*C+M*$+P*j,r[11]=x*A+S*F+M*O+P*st,r[15]=x*w+S*k+M*K+P*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*l*u-n*c*u-r*o*d+i*c*d+n*o*f-i*l*f)+v*(+e*l*f-e*c*d+r*a*d-n*a*f+n*c*h-r*l*h)+p*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+m*(-n*o*h-e*l*u+e*o*d+n*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=u*p*c-v*d*c+v*l*f-o*p*f-u*l*m+o*d*m,S=g*d*c-h*p*c-g*l*f+a*p*f+h*l*m-a*d*m,M=h*v*c-g*u*c+g*o*f-a*v*f-h*o*m+a*u*m,P=g*u*l-h*v*l-g*o*d+a*v*d+h*o*p-a*u*p,T=e*x+i*S+n*M+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=x*R,t[1]=(v*d*r-u*p*r-v*n*f+i*p*f+u*n*m-i*d*m)*R,t[2]=(o*p*r-v*l*r+v*n*c-i*p*c-o*n*m+i*l*m)*R,t[3]=(u*l*r-o*d*r-u*n*c+i*d*c+o*n*f-i*l*f)*R,t[4]=S*R,t[5]=(h*p*r-g*d*r+g*n*f-e*p*f-h*n*m+e*d*m)*R,t[6]=(g*l*r-a*p*r-g*n*c+e*p*c+a*n*m-e*l*m)*R,t[7]=(a*d*r-h*l*r+h*n*c-e*d*c-a*n*f+e*l*f)*R,t[8]=M*R,t[9]=(g*u*r-h*v*r-g*i*f+e*v*f+h*i*m-e*u*m)*R,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*m+e*o*m)*R,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*R,t[12]=P*R,t[13]=(h*v*n-g*u*n+g*i*d-e*v*d-h*i*p+e*u*p)*R,t[14]=(g*o*n-a*v*n-g*i*l+e*v*l+a*i*p-e*o*p)*R,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*d+e*o*d)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,p=a*u,m=o*u,x=l*c,S=l*h,M=l*u,P=i.x,T=i.y,R=i.z;return n[0]=(1-(v+m))*P,n[1]=(f+M)*P,n[2]=(g-S)*P,n[3]=0,n[4]=(f-M)*T,n[5]=(1-(d+m))*T,n[6]=(p+x)*T,n[7]=0,n[8]=(g+S)*R,n[9]=(p-x)*R,n[10]=(1-(d+v))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Jn.set(n[0],n[1],n[2]).length(),a=Jn.set(n[4],n[5],n[6]).length(),o=Jn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],xi.copy(this);let c=1/r,h=1/a,u=1/o;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=Zi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,g;if(o===Zi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ta)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Zi){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(a-r),d=(e+t)*c,f=(i+n)*h,g,v;if(o===Zi)g=(a+r)*u,v=-2*u;else if(o===ta)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Jn=new I,xi=new $t,Yd=new I(0,0,0),Zd=new I(1,1,1),on=new I,Pr=new I,ii=new I,Yc=new $t,Zc=new Ke,je=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kd=0,Kc=new I,jn=new Ke,Wi=new $t,Lr=new I,Xs=new I,Jd=new I,jd=new Ke,Jc=new I(1,0,0),jc=new I(0,1,0),Qc=new I(0,0,1),th={type:"added"},Qd={type:"removed"},Qn={type:"childadded",child:null},uo={type:"childremoved",child:null},xe=class s extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new je,i=new Ke,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new $t},normalMatrix:{value:new kt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jn.setFromAxisAngle(t,e),this.quaternion.multiply(jn),this}rotateOnWorldAxis(t,e){return jn.setFromAxisAngle(t,e),this.quaternion.premultiply(jn),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(Qc,t)}translateOnAxis(t,e){return Kc.copy(t).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(Qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Lr.copy(t):Lr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Xs,Lr,this.up):Wi.lookAt(Lr,Xs,this.up),this.quaternion.setFromRotationMatrix(Wi),n&&(Wi.extractRotation(n.matrixWorld),jn.setFromRotationMatrix(Wi),this.quaternion.premultiply(jn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),uo.child=t,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};xe.DEFAULT_UP=new I(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new I,qi=new I,fo=new I,Xi=new I,ts=new I,es=new I,eh=new I,po=new I,mo=new I,go=new I,vo=new Qt,xo=new Qt,yo=new Qt,Pn=class s{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),yi.subVectors(t,e),n.cross(yi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){yi.subVectors(n,e),qi.subVectors(i,e),fo.subVectors(t,e);let a=yi.dot(yi),o=yi.dot(qi),l=yi.dot(fo),c=qi.dot(qi),h=qi.dot(fo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return vo.setScalar(0),xo.setScalar(0),yo.setScalar(0),vo.fromBufferAttribute(t,e),xo.fromBufferAttribute(t,i),yo.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(vo,r.x),a.addScaledVector(xo,r.y),a.addScaledVector(yo,r.z),a}static isFrontFacing(t,e,i,n){return yi.subVectors(i,e),qi.subVectors(t,e),yi.cross(qi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),yi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ts.subVectors(n,i),es.subVectors(r,i),po.subVectors(t,i);let l=ts.dot(po),c=es.dot(po);if(l<=0&&c<=0)return e.copy(i);mo.subVectors(t,n);let h=ts.dot(mo),u=es.dot(mo);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(ts,a);go.subVectors(t,r);let f=ts.dot(go),g=es.dot(go);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(es,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return eh.subVectors(r,n),o=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(eh,o);let m=1/(p+v+d);return a=v*m,o=d*m,e.copy(i).addScaledVector(ts,a).addScaledVector(es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function _o(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Kt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Xt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Xt.workingColorSpace){if(t=Bd(t,1),e=Ge(e,0,1),i=Ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=_o(a,r,t+1/3),this.g=_o(a,r,t),this.b=_o(a,r,t-1/3)}return Xt.toWorkingColorSpace(this,n),this}setStyle(t,e=Kt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Kt){let i=Zh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Kt){return Xt.fromWorkingColorSpace(Be.copy(this),t),Math.round(Ge(Be.r*255,0,255))*65536+Math.round(Ge(Be.g*255,0,255))*256+Math.round(Ge(Be.b*255,0,255))}getHexString(t=Kt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Be.copy(this),e);let i=Be.r,n=Be.g,r=Be.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Kt){Xt.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,i=Be.g,n=Be.b;return t!==Kt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(Dr);let i=io(ln.h,Dr.h,e),n=io(ln.s,Dr.s,e),r=io(ln.l,Dr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new ht;ht.NAMES=Zh;var tf=0,kn=class extends fn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=cr(),this.name="",this.blending=dn,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Qs,this.blendEquation=In,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xn,this.stencilZFail=Xn,this.stencilZPass=Xn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dn&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Po&&(i.blendSrc=this.blendSrc),this.blendDst!==Qs&&(i.blendDst=this.blendDst),this.blendEquation!==In&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qe=class extends kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new I,Ur=new Ft,ne=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Oc,this.updateRanges=[],this.gpuType=We,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),n=Ye(n,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oc&&(t.usage=this.usage),t}};var ra=class extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var aa=class extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Dt=class extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},ef=0,ui=new $t,Mo=new xe,is=new I,ni=new Je,$s=new Je,Ie=new I,se=class s extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?aa:ra)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return Mo.lookAt(t),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(i,3))}else{for(let i=0,n=e.count;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(ni.min,$s.min),ni.expandByPoint(Ie),Ie.addVectors(ni.max,$s.max),ni.expandByPoint(Ie)):(ni.expandByPoint($s.min),ni.expandByPoint($s.max))}ni.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),Ie.add(is)),n=Math.max(n,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new I,l[A]=new I;let c=new I,h=new I,u=new I,d=new Ft,f=new Ft,g=new Ft,v=new I,p=new I;function m(A,w,_){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[A].add(v),o[w].add(v),o[_].add(v),l[A].add(p),l[w].add(p),l[_].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,w=x.length;A<w;++A){let _=x[A],C=_.start,F=_.count;for(let k=C,G=C+F;k<G;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new I,M=new I,P=new I,T=new I;function R(A){P.fromBufferAttribute(n,A),T.copy(P);let w=o[A];S.copy(w),S.sub(P.multiplyScalar(P.dot(w))).normalize(),M.crossVectors(T,w);let C=M.dot(l[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,C)}for(let A=0,w=x.length;A<w;++A){let _=x[A],C=_.start,F=_.count;for(let k=C,G=C+F;k<G;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new ne(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new $t,En=new vl,zr=new zn,nh=new I,kr=new I,Nr=new I,Fr=new I,bo=new I,Or=new I,sh=new I,Br=new I,ut=class extends xe{constructor(t=new se,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(bo.fromBufferAttribute(u,t),a?Or.addScaledVector(bo,h):Or.addScaledVector(bo.sub(e),h))}e.add(Or)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(r),En.copy(t.ray).recast(t.near),!(zr.containsPoint(En.origin)===!1&&(En.intersectSphere(zr,nh)===null||En.origin.distanceToSquared(nh)>(t.far-t.near)**2))&&(ih.copy(r).invert(),En.copy(t.ray).applyMatrix4(ih),!(i.boundingBox!==null&&En.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,En)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,P=S;M<P;M+=3){let T=o.getX(M),R=o.getX(M+1),A=o.getX(M+2);n=Hr(this,m,t,i,c,h,u,T,R,A),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let x=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);n=Hr(this,a,t,i,c,h,u,x,S,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,P=S;M<P;M+=3){let T=M,R=M+1,A=M+2;n=Hr(this,m,t,i,c,h,u,T,R,A),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let x=p,S=p+1,M=p+2;n=Hr(this,a,t,i,c,h,u,x,S,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function nf(s,t,e,i,n,r,a,o){let l;if(t.side===Ze?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Di,o),l===null)return null;Br.copy(o),Br.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:s}}function Hr(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,kr),s.getVertexPosition(l,Nr),s.getVertexPosition(c,Fr);let h=nf(s,t,e,i,kr,Nr,Fr,sh);if(h){let u=new I;Pn.getBarycoord(sh,kr,Nr,Fr,u),n&&(h.uv=Pn.getInterpolatedAttribute(n,o,l,c,u,new Ft)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,o,l,c,u,new Ft)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Pn.getNormal(kr,Nr,Fr,d.normal),h.face=d,h.barycoord=u}return h}var ai=class s extends se{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function g(v,p,m,x,S,M,P,T,R,A,w){let _=M/R,C=P/A,F=M/2,k=P/2,G=T/2,$=R+1,O=A+1,K=0,H=0,j=new I;for(let st=0;st<O;st++){let bt=st*C-k;for(let Ot=0;Ot<$;Ot++){let ce=Ot*_-F;j[v]=ce*x,j[p]=bt*S,j[m]=G,c.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[m]=T>0?1:-1,h.push(j.x,j.y,j.z),u.push(Ot/R),u.push(1-st/A),K+=1}}for(let st=0;st<A;st++)for(let bt=0;bt<R;bt++){let Ot=d+bt+$*st,ce=d+bt+$*(st+1),X=d+(bt+1)+$*(st+1),et=d+(bt+1)+$*st;l.push(Ot,ce,et),l.push(ce,X,et),H+=6}o.addGroup(f,H,w),f+=H,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ve(s){let t={};for(let e=0;e<s.length;e++){let i=xs(s[e]);for(let n in i)t[n]=i[n]}return t}function sf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Kh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var rf={clone:xs,merge:Ve},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oe=class extends kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},pn=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=new I,rh=new Ft,ah=new Ft,Pe=class extends pn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cn.x,cn.y).multiplyScalar(-t/cn.z),cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cn.x,cn.y).multiplyScalar(-t/cn.z)}getViewSize(t,e){return this.getViewBounds(t,rh,ah),e.subVectors(ah,rh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,ss=1,nr=class extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Pe(ns,ss,t,e);n.layers=this.layers,this.add(n);let r=new Pe(ns,ss,t,e);r.layers=this.layers,this.add(r);let a=new Pe(ns,ss,t,e);a.layers=this.layers,this.add(a);let o=new Pe(ns,ss,t,e);o.layers=this.layers,this.add(o);let l=new Pe(ns,ss,t,e);l.layers=this.layers,this.add(l);let c=new Pe(ns,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oa=class extends He{constructor(t,e,i,n,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sr=class extends Te{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new oa(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ai(5,5,5),r=new oe({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:un});r.uniforms.tEquirect.value=e;let a=new ut(n,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=ze),new nr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},wo=new I,lf=new I,cf=new kt,Yi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=wo.subVectors(i,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(wo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cf.getNormalMatrix(t),n=this.coplanarPoint(wo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tn=new zn,Vr=new I,rr=class{constructor(t=new Yi,e=new Yi,i=new Yi,n=new Yi,r=new Yi,a=new Yi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi){let i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],v=n[10],p=n[11],m=n[12],x=n[13],S=n[14],M=n[15];if(i[0].setComponents(l-r,d-c,p-f,M-m).normalize(),i[1].setComponents(l+r,d+c,p+f,M+m).normalize(),i[2].setComponents(l+a,d+h,p+g,M+x).normalize(),i[3].setComponents(l-a,d-h,p-g,M-x).normalize(),i[4].setComponents(l-o,d-u,p-v,M-S).normalize(),e===Zi)i[5].setComponents(l+o,d+u,p+v,M+S).normalize();else if(e===ta)i[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(t){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Vr.x=n.normal.x>0?t.max.x:t.min.x,Vr.y=n.normal.y>0?t.max.y:t.min.y,Vr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jh(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function hf(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var ke=class s extends se{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let x=m*d-a;for(let S=0;S<c;S++){let M=S*u-r;g.push(M,-x,0),v.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let S=x+c*m,M=x+c*(m+1),P=x+1+c*(m+1),T=x+1+c*m;f.push(S,M,T),f.push(M,P,T)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Uf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,zf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,np=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,cp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,up=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_p=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Zp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u0=`uniform sampler2D t2D;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,x0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,R0=`#define MATCAP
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
}`,C0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,P0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L0=`#define PHONG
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
}`,D0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,U0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,k0=`#define TOON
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
}`,N0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,F0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,H0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,V0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:vf,aomap_pars_fragment:xf,batching_pars_vertex:yf,batching_vertex:_f,begin_vertex:Mf,beginnormal_vertex:bf,bsdfs:wf,iridescence_fragment:Sf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Cf,color_fragment:If,color_pars_fragment:Pf,color_pars_vertex:Lf,color_vertex:Df,common:Uf,cube_uv_reflection_fragment:zf,defaultnormal_vertex:kf,displacementmap_pars_vertex:Nf,displacementmap_vertex:Ff,emissivemap_fragment:Of,emissivemap_pars_fragment:Bf,colorspace_fragment:Hf,colorspace_pars_fragment:Vf,envmap_fragment:Gf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:qf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:np,envmap_vertex:$f,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Kf,fog_pars_fragment:Jf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:tp,lights_lambert_pars_fragment:ep,lights_pars_begin:ip,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:xp,map_particle_fragment:yp,map_particle_pars_fragment:_p,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:bp,morphinstance_vertex:wp,morphcolor_vertex:Sp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ap,normal_fragment_begin:Rp,normal_fragment_maps:Cp,normal_pars_fragment:Ip,normal_pars_vertex:Pp,normal_vertex:Lp,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:zp,clearcoat_pars_fragment:kp,iridescence_pars_fragment:Np,opaque_fragment:Fp,packing:Op,premultiplied_alpha_fragment:Bp,project_vertex:Hp,dithering_fragment:Vp,dithering_pars_fragment:Gp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:$p,shadowmap_vertex:Yp,shadowmask_pars_fragment:Zp,skinbase_vertex:Kp,skinning_pars_vertex:Jp,skinning_vertex:jp,skinnormal_vertex:Qp,specularmap_fragment:t0,specularmap_pars_fragment:e0,tonemapping_fragment:i0,tonemapping_pars_fragment:n0,transmission_fragment:s0,transmission_pars_fragment:r0,uv_pars_fragment:a0,uv_pars_vertex:o0,uv_vertex:l0,worldpos_vertex:c0,background_vert:h0,background_frag:u0,backgroundCube_vert:d0,backgroundCube_frag:f0,cube_vert:p0,cube_frag:m0,depth_vert:g0,depth_frag:v0,distanceRGBA_vert:x0,distanceRGBA_frag:y0,equirect_vert:_0,equirect_frag:M0,linedashed_vert:b0,linedashed_frag:w0,meshbasic_vert:S0,meshbasic_frag:E0,meshlambert_vert:T0,meshlambert_frag:A0,meshmatcap_vert:R0,meshmatcap_frag:C0,meshnormal_vert:I0,meshnormal_frag:P0,meshphong_vert:L0,meshphong_frag:D0,meshphysical_vert:U0,meshphysical_frag:z0,meshtoon_vert:k0,meshtoon_frag:N0,points_vert:F0,points_frag:O0,shadow_vert:B0,shadow_frag:H0,sprite_vert:V0,sprite_frag:G0},it={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Pi={basic:{uniforms:Ve([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Ve([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new ht(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Ve([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Ve([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Ve([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new ht(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Ve([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Ve([it.points,it.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Ve([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Ve([it.common,it.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Ve([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Ve([it.sprite,it.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:Ve([it.common,it.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:Ve([it.lights,it.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Pi.physical={uniforms:Ve([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Gr={r:0,b:0,g:0},An=new je,W0=new $t;function q0(s,t,e,i,n,r,a){let o=new ht(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?e:t).get(S)),S}function v(x){let S=!1,M=g(x);M===null?m(o,l):M&&M.isColor&&(m(M,1),S=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(x,S){let M=g(S);M&&(M.isCubeTexture||M.mapping===pa)?(h===void 0&&(h=new ut(new ai(1,1,1),new oe({name:"BackgroundCubeMaterial",uniforms:xs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),An.copy(S.backgroundRotation),An.x*=-1,An.y*=-1,An.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(An)),h.material.toneMapped=Xt.getTransfer(M.colorSpace)!==ae,(u!==M||d!==M.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ut(new ke(2,2),new oe({name:"BackgroundMaterial",uniforms:xs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(M.colorSpace)!==ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,S){x.getRGB(Gr,Kh(s)),i.buffers.color.setClear(Gr.r,Gr.g,Gr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),l=S,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:v,addToRenderList:p}}function X0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(_,C,F,k,G){let $=!1,O=u(k,F,C);r!==O&&(r=O,c(r.object)),$=f(_,k,F,G),$&&g(_,k,F,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(_,C,F,k),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,C,F){let k=F.wireframe===!0,G=i[_.id];G===void 0&&(G={},i[_.id]=G);let $=G[C.id];$===void 0&&($={},G[C.id]=$);let O=$[k];return O===void 0&&(O=d(l()),$[k]=O),O}function d(_){let C=[],F=[],k=[];for(let G=0;G<e;G++)C[G]=0,F[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:k,object:_,attributes:{},index:null}}function f(_,C,F,k){let G=r.attributes,$=C.attributes,O=0,K=F.getAttributes();for(let H in K)if(K[H].location>=0){let st=G[H],bt=$[H];if(bt===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(bt=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(bt=_.instanceColor)),st===void 0||st.attribute!==bt||bt&&st.data!==bt.data)return!0;O++}return r.attributesNum!==O||r.index!==k}function g(_,C,F,k){let G={},$=C.attributes,O=0,K=F.getAttributes();for(let H in K)if(K[H].location>=0){let st=$[H];st===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(st=_.instanceColor));let bt={};bt.attribute=st,st&&st.data&&(bt.data=st.data),G[H]=bt,O++}r.attributes=G,r.attributesNum=O,r.index=k}function v(){let _=r.newAttributes;for(let C=0,F=_.length;C<F;C++)_[C]=0}function p(_){m(_,0)}function m(_,C){let F=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;F[_]=1,k[_]===0&&(s.enableVertexAttribArray(_),k[_]=1),G[_]!==C&&(s.vertexAttribDivisor(_,C),G[_]=C)}function x(){let _=r.newAttributes,C=r.enabledAttributes;for(let F=0,k=C.length;F<k;F++)C[F]!==_[F]&&(s.disableVertexAttribArray(F),C[F]=0)}function S(_,C,F,k,G,$,O){O===!0?s.vertexAttribIPointer(_,C,F,G,$):s.vertexAttribPointer(_,C,F,k,G,$)}function M(_,C,F,k){v();let G=k.attributes,$=F.getAttributes(),O=C.defaultAttributeValues;for(let K in $){let H=$[K];if(H.location>=0){let j=G[K];if(j===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){let st=j.normalized,bt=j.itemSize,Ot=t.get(j);if(Ot===void 0)continue;let ce=Ot.buffer,X=Ot.type,et=Ot.bytesPerElement,yt=X===s.INT||X===s.UNSIGNED_INT||j.gpuType===Wl;if(j.isInterleavedBufferAttribute){let rt=j.data,At=rt.stride,Pt=j.offset;if(rt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<H.locationSize;Bt++)m(H.location+Bt,rt.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Bt=0;Bt<H.locationSize;Bt++)p(H.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let Bt=0;Bt<H.locationSize;Bt++)S(H.location+Bt,bt/H.locationSize,X,st,At*et,(Pt+bt/H.locationSize*Bt)*et,yt)}else{if(j.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)m(H.location+rt,j.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let rt=0;rt<H.locationSize;rt++)p(H.location+rt);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let rt=0;rt<H.locationSize;rt++)S(H.location+rt,bt/H.locationSize,X,st,bt*et,bt/H.locationSize*rt*et,yt)}}else if(O!==void 0){let st=O[K];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(H.location,st);break;case 3:s.vertexAttrib3fv(H.location,st);break;case 4:s.vertexAttrib4fv(H.location,st);break;default:s.vertexAttrib1fv(H.location,st)}}}}x()}function P(){A();for(let _ in i){let C=i[_];for(let F in C){let k=C[F];for(let G in k)h(k[G].object),delete k[G];delete C[F]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;let C=i[_.id];for(let F in C){let k=C[F];for(let G in k)h(k[G].object),delete k[G];delete C[F]}delete i[_.id]}function R(_){for(let C in i){let F=i[C];if(F[_.id]===void 0)continue;let k=F[_.id];for(let G in k)h(k[G].object),delete k[G];delete F[_.id]}}function A(){w(),a=!0,r!==n&&(r=n,c(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function $0(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Y0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(R){return!(R!==si&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let A=R===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Mi&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==We&&!A)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:P,maxSamples:T}}function Z0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Yi,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!n||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:i,S=x*4,M=m.clippingState||null;l.value=M,M=h(g,d,S,f);for(let P=0;P!==S;++P)M[P]=e[P];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,M=f;S!==v;++S,M+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function K0(s){let t=new WeakMap;function e(a,o){return o===tr?a.mapping=fs:o===Oo&&(a.mapping=ps),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===tr||o===Oo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new sr(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ys=class extends pn{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},os=4,oh=[.125,.215,.35,.446,.526,.582],Ln=20,So=new ys,lh=new ht,Eo=null,To=0,Ao=0,Ro=!1,Cn=(1+Math.sqrt(5))/2,rs=1/Cn,ch=[new I(-Cn,rs,0),new I(Cn,rs,0),new I(-rs,0,Cn),new I(rs,0,Cn),new I(0,Cn,-rs),new I(0,Cn,rs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],_s=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eo,To,Ao),this._renderer.xr.enabled=Ro,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:wi,format:si,colorSpace:Ts,depthBuffer:!1},n=hh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J0(r)),this._blurMaterial=j0(r,t,e)}return n}_compileMaterial(t){let e=new ut(this._lodPlanes[0],t);this._renderer.compile(e,So)}_sceneToCubeUV(t,e,i,n){let o=new Pe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(lh),h.toneMapping=Li,h.autoClear=!1;let f=new qe({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new ut(new ai,f),v=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(lh),v=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):x===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let S=this._cubeSize;Wr(n,x*S,m>2?S:0,S,S),h.setRenderTarget(n),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===fs||t.mapping===ps;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Wr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,So)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ch[(n-r-1)%ch.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ut(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ln-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):Ln;p>Ln&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ln}`);let m=[],x=0;for(let R=0;R<Ln;++R){let A=R/v,w=Math.exp(-A*A/2);m.push(w),R===0?x+=w:R<p&&(x+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let M=this._sizeLods[n],P=3*M*(n>S-os?n-S+os:0),T=4*(this._cubeSize-M);Wr(e,P,T,3*M,2*M),l.setRenderTarget(e),l.render(u,So)}};function J0(s){let t=[],e=[],i=[],n=s,r=s-os+1+oh.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>s-os?l=oh[a-s+os-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),S=new Float32Array(p*g*f),M=new Float32Array(m*g*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,A=T>2?0:-1,w=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];x.set(w,v*g*T),S.set(d,p*g*T);let _=[T,T,T,T,T,T];M.set(_,m*g*T)}let P=new se;P.setAttribute("position",new ne(x,v)),P.setAttribute("uv",new ne(S,p)),P.setAttribute("faceIndex",new ne(M,m)),t.push(P),n>os&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function hh(s,t,e){let i=new Te(s,t,e);return i.texture.mapping=pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wr(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function j0(s,t,e){let i=new Float32Array(Ln),n=new I(0,1,0);return new oe({name:"SphericalGaussianBlur",defines:{n:Ln,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function uh(){return new oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function dh(){return new oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function Kl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Q0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===tr||l===Oo,h=l===fs||l===ps;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new _s(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new _s(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function tm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ks("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function em(s,t,e,i){let n={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}d.removeEventListener("dispose",a),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let S=0,M=x.length;S<M;S+=3){let P=x[S+0],T=x[S+1],R=x[S+2];d.push(P,T,T,R,R,P)}}else if(g!==void 0){let x=g.array;v=g.version;for(let S=0,M=x.length/3-1;S<M;S+=3){let P=S+0,T=S+1,R=S+2;d.push(P,T,T,R,R,P)}}else return;let p=new(Yh(d)?aa:ra)(d,1);p.version=v;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function im(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,i,1)}function u(d,f,g,v){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*v[x];e.update(m,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function nm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function sm(s,t,e){let i=new WeakMap,n=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let M=o.attributes.position.count*S,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*P*4*u),R=new vs(T,M,P,u);R.type=We,R.needsUpdate=!0;let A=S*4;for(let _=0;_<u;_++){let C=p[_],F=m[_],k=x[_],G=M*P*4*_;for(let $=0;$<C.count;$++){let O=$*A;f===!0&&(n.fromBufferAttribute(C,$),T[G+O+0]=n.x,T[G+O+1]=n.y,T[G+O+2]=n.z,T[G+O+3]=0),g===!0&&(n.fromBufferAttribute(F,$),T[G+O+4]=n.x,T[G+O+5]=n.y,T[G+O+6]=n.z,T[G+O+7]=0),v===!0&&(n.fromBufferAttribute(k,$),T[G+O+8]=n.x,T[G+O+9]=n.y,T[G+O+10]=n.z,T[G+O+11]=k.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new Ft(M,P)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function rm(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Nn=class extends He{constructor(t,e,i,n,r,a,o,l,c,h=ls){if(h!==ls&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ls&&(i=Un),i===void 0&&h===gs&&(i=ms),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ri,this.minFilter=l!==void 0?l:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jh=new He,fh=new Nn(1,1),Qh=new vs,tu=new gl,eu=new oa,ph=[],mh=[],gh=new Float32Array(16),vh=new Float32Array(9),xh=new Float32Array(4);function As(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=ph[n];if(r===void 0&&(r=new Float32Array(n),ph[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function va(s,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function am(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function om(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function lm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function hm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;xh.set(i),s.uniformMatrix2fv(this.addr,!1,xh),Re(e,i)}}function um(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;vh.set(i),s.uniformMatrix3fv(this.addr,!1,vh),Re(e,i)}}function dm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;gh.set(i),s.uniformMatrix4fv(this.addr,!1,gh),Re(e,i)}}function fm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function pm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function mm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function gm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function vm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function xm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function ym(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function _m(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function Mm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(fh.compareFunction=lr,r=fh):r=jh,e.setTexture2D(t||r,n)}function bm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||tu,n)}function wm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||eu,n)}function Sm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Qh,n)}function Em(s){switch(s){case 5126:return am;case 35664:return om;case 35665:return lm;case 35666:return cm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return vm;case 36294:return xm;case 36295:return ym;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Sm}}function Tm(s,t){s.uniform1fv(this.addr,t)}function Am(s,t){let e=As(t,this.size,2);s.uniform2fv(this.addr,e)}function Rm(s,t){let e=As(t,this.size,3);s.uniform3fv(this.addr,e)}function Cm(s,t){let e=As(t,this.size,4);s.uniform4fv(this.addr,e)}function Im(s,t){let e=As(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Pm(s,t){let e=As(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lm(s,t){let e=As(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Dm(s,t){s.uniform1iv(this.addr,t)}function Um(s,t){s.uniform2iv(this.addr,t)}function zm(s,t){s.uniform3iv(this.addr,t)}function km(s,t){s.uniform4iv(this.addr,t)}function Nm(s,t){s.uniform1uiv(this.addr,t)}function Fm(s,t){s.uniform2uiv(this.addr,t)}function Om(s,t){s.uniform3uiv(this.addr,t)}function Bm(s,t){s.uniform4uiv(this.addr,t)}function Hm(s,t,e){let i=this.cache,n=t.length,r=va(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||jh,r[a])}function Vm(s,t,e){let i=this.cache,n=t.length,r=va(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||tu,r[a])}function Gm(s,t,e){let i=this.cache,n=t.length,r=va(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||eu,r[a])}function Wm(s,t,e){let i=this.cache,n=t.length,r=va(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Qh,r[a])}function qm(s){switch(s){case 5126:return Tm;case 35664:return Am;case 35665:return Rm;case 35666:return Cm;case 35674:return Im;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Um;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Nm;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}var xl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Em(e.type)}},yl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qm(e.type)}},_l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Co=/(\w+)(\])?(\[|\.)?/g;function yh(s,t){s.seq.push(t),s.map[t.id]=t}function Xm(s,t,e){let i=s.name,n=i.length;for(Co.lastIndex=0;;){let r=Co.exec(i),a=Co.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){yh(e,c===void 0?new xl(o,s,t):new yl(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new _l(o),yh(e,u)),e=u}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);Xm(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function _h(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var $m=37297,Ym=0;function Zm(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Mh=new kt;function Km(s){Xt._getMatrix(Mh,Xt.workingColorSpace,s);let t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(s)){case ma:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function bh(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Zm(s.getShaderSource(t),a)}else return n}function Jm(s,t){let e=Km(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jm(s,t){let e;switch(t){case bd:e="Linear";break;case wd:e="Reinhard";break;case Sd:e="Cineon";break;case Ed:e="ACESFilmic";break;case Ad:e="AgX";break;case Rd:e="Neutral";break;case Td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qr=new I;function Qm(){Xt.getLuminanceCoefficients(qr);let s=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function eg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ig(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Js(s){return s!==""}function wh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(s){return s.replace(ng,rg)}var sg=new Map;function rg(s,t){let e=Lt[t];if(e===void 0){let i=sg.get(t);if(i!==void 0)e=Lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ml(e)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(s){return s.replace(ag,og)}function og(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Th(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function lg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===zh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$i&&(t="SHADOWMAP_TYPE_VSM"),t}function cg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ps:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function ug(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case kh:t="ENVMAP_BLENDING_MULTIPLY";break;case _d:t="ENVMAP_BLENDING_MIX";break;case Md:t="ENVMAP_BLENDING_ADD";break}return t}function dg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function fg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lg(e),c=cg(e),h=hg(e),u=ug(e),d=dg(e),f=tg(e),g=eg(r),v=n.createProgram(),p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`)):(p=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),m=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?Lt.tonemapping_pars_fragment:"",e.toneMapping!==Li?jm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Jm("linearToOutputTexel",e.outputColorSpace),Qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),a=Ml(a),a=wh(a,e),a=Sh(a,e),o=Ml(o),o=wh(o,e),o=Sh(o,e),a=Eh(a),o=Eh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=x+p+a,M=x+m+o,P=_h(n,n.VERTEX_SHADER,S),T=_h(n,n.FRAGMENT_SHADER,M);n.attachShader(v,P),n.attachShader(v,T),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function R(C){if(s.debug.checkShaderErrors){let F=n.getProgramInfoLog(v).trim(),k=n.getShaderInfoLog(P).trim(),G=n.getShaderInfoLog(T).trim(),$=!0,O=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,P,T);else{let K=bh(n,P,"vertex"),H=bh(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+K+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||G==="")&&(O=!1);O&&(C.diagnostics={runnable:$,programLog:F,vertexShader:{log:k,prefix:p},fragmentShader:{log:G,prefix:m}})}n.deleteShader(P),n.deleteShader(T),A=new hs(n,v),w=ig(n,v)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(v,$m)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ym++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}var pg=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wl(t),e.set(t,i)),i}},wl=class{constructor(t){this.id=pg++,this.code=t,this.usedTimes=0}};function mg(s,t,e,i,n,r,a){let o=new sa,l=new bl,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,_,C,F,k){let G=F.fog,$=k.geometry,O=w.isMeshStandardMaterial?F.environment:null,K=(w.isMeshStandardMaterial?e:t).get(w.envMap||O),H=K&&K.mapping===pa?K.image.height:null,j=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let st=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bt=st!==void 0?st.length:0,Ot=0;$.morphAttributes.position!==void 0&&(Ot=1),$.morphAttributes.normal!==void 0&&(Ot=2),$.morphAttributes.color!==void 0&&(Ot=3);let ce,X,et,yt;if(j){let ee=Pi[j];ce=ee.vertexShader,X=ee.fragmentShader}else ce=w.vertexShader,X=w.fragmentShader,l.update(w),et=l.getVertexShaderID(w),yt=l.getFragmentShaderID(w);let rt=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Pt=k.isInstancedMesh===!0,Bt=k.isBatchedMesh===!0,ve=!!w.map,Wt=!!w.matcap,be=!!K,z=!!w.aoMap,ci=!!w.lightMap,Ht=!!w.bumpMap,Vt=!!w.normalMap,Et=!!w.displacementMap,de=!!w.emissiveMap,St=!!w.metalnessMap,E=!!w.roughnessMap,y=w.anisotropy>0,N=w.clearcoat>0,Y=w.dispersion>0,J=w.iridescence>0,q=w.sheen>0,_t=w.transmission>0,at=y&&!!w.anisotropyMap,dt=N&&!!w.clearcoatMap,qt=N&&!!w.clearcoatNormalMap,Q=N&&!!w.clearcoatRoughnessMap,ft=J&&!!w.iridescenceMap,Tt=J&&!!w.iridescenceThicknessMap,Ct=q&&!!w.sheenColorMap,pt=q&&!!w.sheenRoughnessMap,Gt=!!w.specularMap,Nt=!!w.specularColorMap,he=!!w.specularIntensityMap,L=_t&&!!w.transmissionMap,nt=_t&&!!w.thicknessMap,W=!!w.gradientMap,Z=!!w.alphaMap,ct=w.alphaTest>0,ot=!!w.alphaHash,Ut=!!w.extensions,ye=Li;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ye=s.toneMapping);let Fe={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:ce,fragmentShader:X,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:yt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&k._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&k.instanceColor!==null,instancingMorph:Pt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ts,alphaToCoverage:!!w.alphaToCoverage,map:ve,matcap:Wt,envMap:be,envMapMode:be&&K.mapping,envMapCubeUVHeight:H,aoMap:z,lightMap:ci,bumpMap:Ht,normalMap:Vt,displacementMap:d&&Et,emissiveMap:de,normalMapObjectSpace:Vt&&w.normalMapType===Ld,normalMapTangentSpace:Vt&&w.normalMapType===$h,metalnessMap:St,roughnessMap:E,anisotropy:y,anisotropyMap:at,clearcoat:N,clearcoatMap:dt,clearcoatNormalMap:qt,clearcoatRoughnessMap:Q,dispersion:Y,iridescence:J,iridescenceMap:ft,iridescenceThicknessMap:Tt,sheen:q,sheenColorMap:Ct,sheenRoughnessMap:pt,specularMap:Gt,specularColorMap:Nt,specularIntensityMap:he,transmission:_t,transmissionMap:L,thicknessMap:nt,gradientMap:W,opaque:w.transparent===!1&&w.blending===dn&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:ct,alphaHash:ot,combine:w.combine,mapUv:ve&&v(w.map.channel),aoMapUv:z&&v(w.aoMap.channel),lightMapUv:ci&&v(w.lightMap.channel),bumpMapUv:Ht&&v(w.bumpMap.channel),normalMapUv:Vt&&v(w.normalMap.channel),displacementMapUv:Et&&v(w.displacementMap.channel),emissiveMapUv:de&&v(w.emissiveMap.channel),metalnessMapUv:St&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:at&&v(w.anisotropyMap.channel),clearcoatMapUv:dt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(w.sheenRoughnessMap.channel),specularMapUv:Gt&&v(w.specularMap.channel),specularColorMapUv:Nt&&v(w.specularColorMap.channel),specularIntensityMapUv:he&&v(w.specularIntensityMap.channel),transmissionMapUv:L&&v(w.transmissionMap.channel),thicknessMapUv:nt&&v(w.thicknessMap.channel),alphaMapUv:Z&&v(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Vt||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(ve||Z),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Ot,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:ve&&w.map.isVideoTexture===!0&&Xt.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:de&&w.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Zt,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ut&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&w.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function m(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)_.push(C),_.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(x(_,w),S(_,w),_.push(s.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function x(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function S(w,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){let _=g[w.type],C;if(_){let F=Pi[_];C=rf.clone(F.uniforms)}else C=w.uniforms;return C}function P(w,_){let C;for(let F=0,k=h.length;F<k;F++){let G=h[F];if(G.cacheKey===_){C=G,++C.usedTimes;break}}return C===void 0&&(C=new fg(s,_,w,r),h.push(C)),C}function T(w){if(--w.usedTimes===0){let _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:P,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:A}}function gg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function vg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ah(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rh(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,d,f,g,v,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function o(u,d,f,g,v,p){let m=a(u,d,f,g,v,p);f.transmission>0?i.push(m):f.transparent===!0?n.push(m):e.push(m)}function l(u,d,f,g,v,p){let m=a(u,d,f,g,v,p);f.transmission>0?i.unshift(m):f.transparent===!0?n.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||vg),i.length>1&&i.sort(d||Ah),n.length>1&&n.sort(d||Ah)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function xg(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Rh,s.set(i,[a])):n>=r.length?(a=new Rh,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function yg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new ht};break;case"SpotLight":e={position:new I,direction:new I,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function _g(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Mg=0;function bg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function wg(s){let t=new yg,e=_g(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let n=new I,r=new $t,a=new $t;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,S=0,M=0,P=0,T=0,R=0;c.sort(bg);for(let w=0,_=c.length;w<_;w++){let C=c[w],F=C.color,k=C.intensity,G=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*k,u+=F.g*k,d+=F.b*k;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],k);R++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,H=e.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=$,i.directionalShadowMatrix[f]=C.shadow.matrix,x++}i.directional[f]=O,f++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(F).multiplyScalar(k),O.distance=G,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[v]=O;let K=C.shadow;if(C.map&&(i.spotLightMap[P]=C.map,P++,K.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[v]=K.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=$,M++}v++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(F).multiplyScalar(k),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=O,p++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let K=C.shadow,H=e.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=O,g++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(k),O.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[m]=O,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==x||A.numPointShadows!==S||A.numSpotShadows!==M||A.numSpotMaps!==P||A.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=x,A.numPointShadows=S,A.numSpotShadows=M,A.numSpotMaps=P,A.numLightProbes=R,i.version=Mg++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,p=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let S=c[m];if(S.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(p),u++}else if(S.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(p),f++}else if(S.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function Ch(s){let t=new wg(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Sg(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Ch(s),t.set(n,[o])):r>=a.length?(o=new Ch(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sl=class extends kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ag(s,t,e){let i=new rr,n=new Ft,r=new Ft,a=new Qt,o=new Sl({depthPacking:Pd}),l=new El,c={},h=e.maxTextureSize,u={[Di]:Ze,[Ze]:Di,[Zt]:Zt},d=new oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Eg,fragmentShader:Tg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new se;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ut(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zh;let m=this.type;this.render=function(T,R,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let w=s.getRenderTarget(),_=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),F=s.state;F.setBlending(un),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==$i&&this.type===$i,G=m===$i&&this.type!==$i;for(let $=0,O=T.length;$<O;$++){let K=T[$],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let j=H.getFrameExtents();if(n.multiply(j),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,H.mapSize.y=r.y)),H.map===null||k===!0||G===!0){let bt=this.type!==$i?{minFilter:ri,magFilter:ri}:{};H.map!==null&&H.map.dispose(),H.map=new Te(n.x,n.y,bt),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let st=H.getViewportCount();for(let bt=0;bt<st;bt++){let Ot=H.getViewport(bt);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),F.viewport(a),H.updateMatrices(K,bt),i=H.getFrustum(),M(R,A,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===$i&&x(H,A),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(w,_,C)};function x(T,R){let A=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Te(n.x,n.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(R,null,A,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(R,null,A,f,v,null)}function S(T,R,A,w){let _=null,C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)_=C;else if(_=A.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let F=_.uuid,k=R.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let $=G[k];$===void 0&&($=_.clone(),G[k]=$,R.addEventListener("dispose",P)),_=$}if(_.visible=R.visible,_.wireframe=R.wireframe,w===$i?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=s.properties.get(_);F.light=A}return _}function M(T,R,A,w,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===$i)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let k=t.update(T),G=T.material;if(Array.isArray(G)){let $=k.groups;for(let O=0,K=$.length;O<K;O++){let H=$[O],j=G[H.materialIndex];if(j&&j.visible){let st=S(T,j,w,_);T.onBeforeShadow(s,T,R,A,k,st,H),s.renderBufferDirect(A,null,k,st,T,H),T.onAfterShadow(s,T,R,A,k,st,H)}}}else if(G.visible){let $=S(T,G,w,_);T.onBeforeShadow(s,T,R,A,k,$,null),s.renderBufferDirect(A,null,k,$,T,null),T.onAfterShadow(s,T,R,A,k,$,null)}}let F=T.children;for(let k=0,G=F.length;k<G;k++)M(F[k],R,A,w,_)}function P(T){T.target.removeEventListener("dispose",P);for(let A in c){let w=c[A],_=T.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var Rg={[Lo]:Do,[Uo]:No,[zo]:Fo,[ds]:ko,[Do]:Lo,[No]:Uo,[Fo]:zo,[ko]:ds};function Cg(s,t){function e(){let L=!1,nt=new Qt,W=null,Z=new Qt(0,0,0,0);return{setMask:function(ct){W!==ct&&!L&&(s.colorMask(ct,ct,ct,ct),W=ct)},setLocked:function(ct){L=ct},setClear:function(ct,ot,Ut,ye,Fe){Fe===!0&&(ct*=ye,ot*=ye,Ut*=ye),nt.set(ct,ot,Ut,ye),Z.equals(nt)===!1&&(s.clearColor(ct,ot,Ut,ye),Z.copy(nt))},reset:function(){L=!1,W=null,Z.set(-1,0,0,0)}}}function i(){let L=!1,nt=!1,W=null,Z=null,ct=null;return{setReversed:function(ot){if(nt!==ot){let Ut=t.get("EXT_clip_control");nt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let ye=ct;ct=null,this.setClear(ye)}nt=ot},getReversed:function(){return nt},setTest:function(ot){ot?rt(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(ot){W!==ot&&!L&&(s.depthMask(ot),W=ot)},setFunc:function(ot){if(nt&&(ot=Rg[ot]),Z!==ot){switch(ot){case Lo:s.depthFunc(s.NEVER);break;case Do:s.depthFunc(s.ALWAYS);break;case Uo:s.depthFunc(s.LESS);break;case ds:s.depthFunc(s.LEQUAL);break;case zo:s.depthFunc(s.EQUAL);break;case ko:s.depthFunc(s.GEQUAL);break;case No:s.depthFunc(s.GREATER);break;case Fo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=ot}},setLocked:function(ot){L=ot},setClear:function(ot){ct!==ot&&(nt&&(ot=1-ot),s.clearDepth(ot),ct=ot)},reset:function(){L=!1,W=null,Z=null,ct=null,nt=!1}}}function n(){let L=!1,nt=null,W=null,Z=null,ct=null,ot=null,Ut=null,ye=null,Fe=null;return{setTest:function(ee){L||(ee?rt(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(ee){nt!==ee&&!L&&(s.stencilMask(ee),nt=ee)},setFunc:function(ee,mi,Bi){(W!==ee||Z!==mi||ct!==Bi)&&(s.stencilFunc(ee,mi,Bi),W=ee,Z=mi,ct=Bi)},setOp:function(ee,mi,Bi){(ot!==ee||Ut!==mi||ye!==Bi)&&(s.stencilOp(ee,mi,Bi),ot=ee,Ut=mi,ye=Bi)},setLocked:function(ee){L=ee},setClear:function(ee){Fe!==ee&&(s.clearStencil(ee),Fe=ee)},reset:function(){L=!1,nt=null,W=null,Z=null,ct=null,ot=null,Ut=null,ye=null,Fe=null}}}let r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,S=null,M=null,P=null,T=null,R=new ht(0,0,0),A=0,w=!1,_=null,C=null,F=null,k=null,G=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=K>=2);let j=null,st={},bt=s.getParameter(s.SCISSOR_BOX),Ot=s.getParameter(s.VIEWPORT),ce=new Qt().fromArray(bt),X=new Qt().fromArray(Ot);function et(L,nt,W,Z){let ct=new Uint8Array(4),ot=s.createTexture();s.bindTexture(L,ot),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<W;Ut++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(nt+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ot}let yt={};yt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(ds),Ht(!1),Vt(Lc),rt(s.CULL_FACE),z(un);function rt(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function At(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Pt(L,nt){return u[L]!==nt?(s.bindFramebuffer(L,nt),u[L]=nt,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=nt),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function Bt(L,nt){let W=f,Z=!1;if(L){W=d.get(nt),W===void 0&&(W=[],d.set(nt,W));let ct=L.textures;if(W.length!==ct.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Ut=ct.length;ot<Ut;ot++)W[ot]=s.COLOR_ATTACHMENT0+ot;W.length=ct.length,Z=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,Z=!0);Z&&s.drawBuffers(W)}function ve(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let Wt={[In]:s.FUNC_ADD,[sd]:s.FUNC_SUBTRACT,[rd]:s.FUNC_REVERSE_SUBTRACT};Wt[ad]=s.MIN,Wt[od]=s.MAX;let be={[ld]:s.ZERO,[Gl]:s.ONE,[cd]:s.SRC_COLOR,[Po]:s.SRC_ALPHA,[md]:s.SRC_ALPHA_SATURATE,[fd]:s.DST_COLOR,[ud]:s.DST_ALPHA,[hd]:s.ONE_MINUS_SRC_COLOR,[Qs]:s.ONE_MINUS_SRC_ALPHA,[pd]:s.ONE_MINUS_DST_COLOR,[dd]:s.ONE_MINUS_DST_ALPHA,[gd]:s.CONSTANT_COLOR,[vd]:s.ONE_MINUS_CONSTANT_COLOR,[xd]:s.CONSTANT_ALPHA,[yd]:s.ONE_MINUS_CONSTANT_ALPHA};function z(L,nt,W,Z,ct,ot,Ut,ye,Fe,ee){if(L===un){v===!0&&(At(s.BLEND),v=!1);return}if(v===!1&&(rt(s.BLEND),v=!0),L!==Vl){if(L!==p||ee!==w){if((m!==In||M!==In)&&(s.blendEquation(s.FUNC_ADD),m=In,M=In),ee)switch(L){case dn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case us:s.blendFunc(s.ONE,s.ONE);break;case Dc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case dn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case us:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Dc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,S=null,P=null,T=null,R.set(0,0,0),A=0,p=L,w=ee}return}ct=ct||nt,ot=ot||W,Ut=Ut||Z,(nt!==m||ct!==M)&&(s.blendEquationSeparate(Wt[nt],Wt[ct]),m=nt,M=ct),(W!==x||Z!==S||ot!==P||Ut!==T)&&(s.blendFuncSeparate(be[W],be[Z],be[ot],be[Ut]),x=W,S=Z,P=ot,T=Ut),(ye.equals(R)===!1||Fe!==A)&&(s.blendColor(ye.r,ye.g,ye.b,Fe),R.copy(ye),A=Fe),p=L,w=!1}function ci(L,nt){L.side===Zt?At(s.CULL_FACE):rt(s.CULL_FACE);let W=L.side===Ze;nt&&(W=!W),Ht(W),L.blending===dn&&L.transparent===!1?z(un):z(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Z=L.stencilWrite;o.setTest(Z),Z&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),de(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(L){_!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),_=L)}function Vt(L){L!==id?(rt(s.CULL_FACE),L!==C&&(L===Lc?s.cullFace(s.BACK):L===nd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),C=L}function Et(L){L!==F&&(O&&s.lineWidth(L),F=L)}function de(L,nt,W){L?(rt(s.POLYGON_OFFSET_FILL),(k!==nt||G!==W)&&(s.polygonOffset(nt,W),k=nt,G=W)):At(s.POLYGON_OFFSET_FILL)}function St(L){L?rt(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function E(L){L===void 0&&(L=s.TEXTURE0+$-1),j!==L&&(s.activeTexture(L),j=L)}function y(L,nt,W){W===void 0&&(j===null?W=s.TEXTURE0+$-1:W=j);let Z=st[W];Z===void 0&&(Z={type:void 0,texture:void 0},st[W]=Z),(Z.type!==L||Z.texture!==nt)&&(j!==W&&(s.activeTexture(W),j=W),s.bindTexture(L,nt||yt[L]),Z.type=L,Z.texture=nt)}function N(){let L=st[j];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ct(L){ce.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),ce.copy(L))}function pt(L){X.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function Gt(L,nt){let W=c.get(nt);W===void 0&&(W=new WeakMap,c.set(nt,W));let Z=W.get(L);Z===void 0&&(Z=s.getUniformBlockIndex(nt,L.name),W.set(L,Z))}function Nt(L,nt){let Z=c.get(nt).get(L);l.get(nt)!==Z&&(s.uniformBlockBinding(nt,Z,L.__bindingPointIndex),l.set(nt,Z))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},j=null,st={},u={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,S=null,M=null,P=null,T=null,R=new ht(0,0,0),A=0,w=!1,_=null,C=null,F=null,k=null,G=null,ce.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:At,bindFramebuffer:Pt,drawBuffers:Bt,useProgram:ve,setBlending:z,setMaterial:ci,setFlipSided:Ht,setCullFace:Vt,setLineWidth:Et,setPolygonOffset:de,setScissorTest:St,activeTexture:E,bindTexture:y,unbindTexture:N,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:ft,texImage3D:Tt,updateUBOMapping:Gt,uniformBlockBinding:Nt,texStorage2D:qt,texStorage3D:Q,texSubImage2D:q,texSubImage3D:_t,compressedTexSubImage2D:at,compressedTexSubImage3D:dt,scissor:Ct,viewport:pt,reset:he}}function Ih(s,t,e,i){let n=Ig(i);switch(e){case Hh:return s*t;case Gh:return s*t;case Wh:return s*t*2;case Vn:return s*t/n.components*n.byteLength;case $l:return s*t/n.components*n.byteLength;case qh:return s*t*2/n.components*n.byteLength;case Yl:return s*t*2/n.components*n.byteLength;case Vh:return s*t*3/n.components*n.byteLength;case si:return s*t*4/n.components*n.byteLength;case Zl:return s*t*4/n.components*n.byteLength;case Yr:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Wo:return Math.max(s,16)*Math.max(t,8)/4;case Ho:case Go:return Math.max(s,8)*Math.max(t,8)/2;case qo:case Xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case jr:case ll:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Xh:case hl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ul:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ig(s){switch(s){case Mi:case Fh:return{byteLength:1,components:1};case ir:case Oh:case wi:return{byteLength:2,components:1};case ql:case Xl:return{byteLength:2,components:4};case Un:case Wl:case We:return{byteLength:4,components:1};case Bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Pg(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):ia("canvas")}function v(E,y,N){let Y=1,J=St(E);if((J.width>N||J.height>N)&&(Y=N/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(Y*J.width),_t=Math.floor(Y*J.height);u===void 0&&(u=g(q,_t));let at=y?g(q,_t):u;return at.width=q,at.height=_t,at.getContext("2d").drawImage(E,0,0,q,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+_t+")."),at}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function p(E){return E.generateMipmaps}function m(E){s.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(E,y,N,Y,J=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=y;if(y===s.RED&&(N===s.FLOAT&&(q=s.R32F),N===s.HALF_FLOAT&&(q=s.R16F),N===s.UNSIGNED_BYTE&&(q=s.R8)),y===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(q=s.R8UI),N===s.UNSIGNED_SHORT&&(q=s.R16UI),N===s.UNSIGNED_INT&&(q=s.R32UI),N===s.BYTE&&(q=s.R8I),N===s.SHORT&&(q=s.R16I),N===s.INT&&(q=s.R32I)),y===s.RG&&(N===s.FLOAT&&(q=s.RG32F),N===s.HALF_FLOAT&&(q=s.RG16F),N===s.UNSIGNED_BYTE&&(q=s.RG8)),y===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(q=s.RG8UI),N===s.UNSIGNED_SHORT&&(q=s.RG16UI),N===s.UNSIGNED_INT&&(q=s.RG32UI),N===s.BYTE&&(q=s.RG8I),N===s.SHORT&&(q=s.RG16I),N===s.INT&&(q=s.RG32I)),y===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(q=s.RGB8UI),N===s.UNSIGNED_SHORT&&(q=s.RGB16UI),N===s.UNSIGNED_INT&&(q=s.RGB32UI),N===s.BYTE&&(q=s.RGB8I),N===s.SHORT&&(q=s.RGB16I),N===s.INT&&(q=s.RGB32I)),y===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),N===s.UNSIGNED_INT&&(q=s.RGBA32UI),N===s.BYTE&&(q=s.RGBA8I),N===s.SHORT&&(q=s.RGBA16I),N===s.INT&&(q=s.RGBA32I)),y===s.RGB&&N===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),y===s.RGBA){let _t=J?ma:Xt.getTransfer(Y);N===s.FLOAT&&(q=s.RGBA32F),N===s.HALF_FLOAT&&(q=s.RGBA16F),N===s.UNSIGNED_BYTE&&(q=_t===ae?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(E,y){let N;return E?y===null||y===Un||y===ms?N=s.DEPTH24_STENCIL8:y===We?N=s.DEPTH32F_STENCIL8:y===ir&&(N=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Un||y===ms?N=s.DEPTH_COMPONENT24:y===We?N=s.DEPTH_COMPONENT32F:y===ir&&(N=s.DEPTH_COMPONENT16),N}function P(E,y){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==ri&&E.minFilter!==ze?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),A(y),y.isVideoTexture&&h.delete(y)}function R(E){let y=E.target;y.removeEventListener("dispose",R),_(y)}function A(E){let y=i.get(E);if(y.__webglInit===void 0)return;let N=E.source,Y=d.get(N);if(Y){let J=Y[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(E),Object.keys(Y).length===0&&d.delete(N)}i.remove(E)}function w(E){let y=i.get(E);s.deleteTexture(y.__webglTexture);let N=E.source,Y=d.get(N);delete Y[y.__cacheKey],a.memory.textures--}function _(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let J=0;J<y.__webglFramebuffer[Y].length;J++)s.deleteFramebuffer(y.__webglFramebuffer[Y][J]);else s.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)s.deleteFramebuffer(y.__webglFramebuffer[Y]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let N=E.textures;for(let Y=0,J=N.length;Y<J;Y++){let q=i.get(N[Y]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(N[Y])}i.remove(E)}let C=0;function F(){C=0}function k(){let E=C;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),C+=1,E}function G(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function $(E,y){let N=i.get(E);if(E.isVideoTexture&&Et(E),E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(N,E,y);return}}e.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+y)}function O(E,y){let N=i.get(E);if(E.version>0&&N.__version!==E.version){X(N,E,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+y)}function K(E,y){let N=i.get(E);if(E.version>0&&N.__version!==E.version){X(N,E,y);return}e.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+y)}function H(E,y){let N=i.get(E);if(E.version>0&&N.__version!==E.version){et(N,E,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+y)}let j={[er]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Bo]:s.MIRRORED_REPEAT},st={[ri]:s.NEAREST,[Cd]:s.NEAREST_MIPMAP_NEAREST,[Er]:s.NEAREST_MIPMAP_LINEAR,[ze]:s.LINEAR,[Qa]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},bt={[Dd]:s.NEVER,[Od]:s.ALWAYS,[Ud]:s.LESS,[lr]:s.LEQUAL,[zd]:s.EQUAL,[Fd]:s.GEQUAL,[kd]:s.GREATER,[Nd]:s.NOTEQUAL};function Ot(E,y){if(y.type===We&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ze||y.magFilter===Qa||y.magFilter===Er||y.magFilter===_i||y.minFilter===ze||y.minFilter===Qa||y.minFilter===Er||y.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,j[y.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,j[y.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,j[y.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,st[y.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,st[y.minFilter]),y.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,bt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ri||y.minFilter!==Er&&y.minFilter!==_i||y.type===We&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ce(E,y){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let Y=y.source,J=d.get(Y);J===void 0&&(J={},d.set(Y,J));let q=G(y);if(q!==E.__cacheKey){J[q]===void 0&&(J[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,N=!0),J[q].usedTimes++;let _t=J[E.__cacheKey];_t!==void 0&&(J[E.__cacheKey].usedTimes--,_t.usedTimes===0&&w(y)),E.__cacheKey=q,E.__webglTexture=J[q].texture}return N}function X(E,y,N){let Y=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=s.TEXTURE_3D);let J=ce(E,y),q=y.source;e.bindTexture(Y,E.__webglTexture,s.TEXTURE0+N);let _t=i.get(q);if(q.version!==_t.__version||J===!0){e.activeTexture(s.TEXTURE0+N);let at=Xt.getPrimaries(Xt.workingColorSpace),dt=y.colorSpace===hn?null:Xt.getPrimaries(y.colorSpace),qt=y.colorSpace===hn||at===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Q=v(y.image,!1,n.maxTextureSize);Q=de(y,Q);let ft=r.convert(y.format,y.colorSpace),Tt=r.convert(y.type),Ct=S(y.internalFormat,ft,Tt,y.colorSpace,y.isVideoTexture);Ot(Y,y);let pt,Gt=y.mipmaps,Nt=y.isVideoTexture!==!0,he=_t.__version===void 0||J===!0,L=q.dataReady,nt=P(y,Q);if(y.isDepthTexture)Ct=M(y.format===gs,y.type),he&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,Ct,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,Ct,Q.width,Q.height,0,ft,Tt,null));else if(y.isDataTexture)if(Gt.length>0){Nt&&he&&e.texStorage2D(s.TEXTURE_2D,nt,Ct,Gt[0].width,Gt[0].height);for(let W=0,Z=Gt.length;W<Z;W++)pt=Gt[W],Nt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,Tt,pt.data):e.texImage2D(s.TEXTURE_2D,W,Ct,pt.width,pt.height,0,ft,Tt,pt.data);y.generateMipmaps=!1}else Nt?(he&&e.texStorage2D(s.TEXTURE_2D,nt,Ct,Q.width,Q.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,ft,Tt,Q.data)):e.texImage2D(s.TEXTURE_2D,0,Ct,Q.width,Q.height,0,ft,Tt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Nt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,Ct,Gt[0].width,Gt[0].height,Q.depth);for(let W=0,Z=Gt.length;W<Z;W++)if(pt=Gt[W],y.format!==si)if(ft!==null)if(Nt){if(L)if(y.layerUpdates.size>0){let ct=Ih(pt.width,pt.height,y.format,y.type);for(let ot of y.layerUpdates){let Ut=pt.data.subarray(ot*ct/pt.data.BYTES_PER_ELEMENT,(ot+1)*ct/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ot,pt.width,pt.height,1,ft,Ut)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,pt.width,pt.height,Q.depth,ft,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Ct,pt.width,pt.height,Q.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,pt.width,pt.height,Q.depth,ft,Tt,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Ct,pt.width,pt.height,Q.depth,0,ft,Tt,pt.data)}else{Nt&&he&&e.texStorage2D(s.TEXTURE_2D,nt,Ct,Gt[0].width,Gt[0].height);for(let W=0,Z=Gt.length;W<Z;W++)pt=Gt[W],y.format!==si?ft!==null?Nt?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,Tt,pt.data):e.texImage2D(s.TEXTURE_2D,W,Ct,pt.width,pt.height,0,ft,Tt,pt.data)}else if(y.isDataArrayTexture)if(Nt){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,Ct,Q.width,Q.height,Q.depth),L)if(y.layerUpdates.size>0){let W=Ih(Q.width,Q.height,y.format,y.type);for(let Z of y.layerUpdates){let ct=Q.data.subarray(Z*W/Q.data.BYTES_PER_ELEMENT,(Z+1)*W/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,Q.width,Q.height,1,ft,Tt,ct)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,Tt,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,Q.width,Q.height,Q.depth,0,ft,Tt,Q.data);else if(y.isData3DTexture)Nt?(he&&e.texStorage3D(s.TEXTURE_3D,nt,Ct,Q.width,Q.height,Q.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,Tt,Q.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,Q.width,Q.height,Q.depth,0,ft,Tt,Q.data);else if(y.isFramebufferTexture){if(he)if(Nt)e.texStorage2D(s.TEXTURE_2D,nt,Ct,Q.width,Q.height);else{let W=Q.width,Z=Q.height;for(let ct=0;ct<nt;ct++)e.texImage2D(s.TEXTURE_2D,ct,Ct,W,Z,0,ft,Tt,null),W>>=1,Z>>=1}}else if(Gt.length>0){if(Nt&&he){let W=St(Gt[0]);e.texStorage2D(s.TEXTURE_2D,nt,Ct,W.width,W.height)}for(let W=0,Z=Gt.length;W<Z;W++)pt=Gt[W],Nt?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,ft,Tt,pt):e.texImage2D(s.TEXTURE_2D,W,Ct,ft,Tt,pt);y.generateMipmaps=!1}else if(Nt){if(he){let W=St(Q);e.texStorage2D(s.TEXTURE_2D,nt,Ct,W.width,W.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,Tt,Q)}else e.texImage2D(s.TEXTURE_2D,0,Ct,ft,Tt,Q);p(y)&&m(Y),_t.__version=q.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function et(E,y,N){if(y.image.length!==6)return;let Y=ce(E,y),J=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+N);let q=i.get(J);if(J.version!==q.__version||Y===!0){e.activeTexture(s.TEXTURE0+N);let _t=Xt.getPrimaries(Xt.workingColorSpace),at=y.colorSpace===hn?null:Xt.getPrimaries(y.colorSpace),dt=y.colorSpace===hn||_t===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let qt=y.isCompressedTexture||y.image[0].isCompressedTexture,Q=y.image[0]&&y.image[0].isDataTexture,ft=[];for(let Z=0;Z<6;Z++)!qt&&!Q?ft[Z]=v(y.image[Z],!0,n.maxCubemapSize):ft[Z]=Q?y.image[Z].image:y.image[Z],ft[Z]=de(y,ft[Z]);let Tt=ft[0],Ct=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),Gt=S(y.internalFormat,Ct,pt,y.colorSpace),Nt=y.isVideoTexture!==!0,he=q.__version===void 0||Y===!0,L=J.dataReady,nt=P(y,Tt);Ot(s.TEXTURE_CUBE_MAP,y);let W;if(qt){Nt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Gt,Tt.width,Tt.height);for(let Z=0;Z<6;Z++){W=ft[Z].mipmaps;for(let ct=0;ct<W.length;ct++){let ot=W[ct];y.format!==si?Ct!==null?Nt?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,ot.width,ot.height,Ct,ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Gt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,ot.width,ot.height,Ct,pt,ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Gt,ot.width,ot.height,0,Ct,pt,ot.data)}}}else{if(W=y.mipmaps,Nt&&he){W.length>0&&nt++;let Z=St(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Gt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(Q){Nt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ft[Z].width,ft[Z].height,Ct,pt,ft[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,ft[Z].width,ft[Z].height,0,Ct,pt,ft[Z].data);for(let ct=0;ct<W.length;ct++){let Ut=W[ct].image[Z].image;Nt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,Ut.width,Ut.height,Ct,pt,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Gt,Ut.width,Ut.height,0,Ct,pt,Ut.data)}}else{Nt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ct,pt,ft[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,Ct,pt,ft[Z]);for(let ct=0;ct<W.length;ct++){let ot=W[ct];Nt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,Ct,pt,ot.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Gt,Ct,pt,ot.image[Z])}}}p(y)&&m(s.TEXTURE_CUBE_MAP),q.__version=J.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function yt(E,y,N,Y,J,q){let _t=r.convert(N.format,N.colorSpace),at=r.convert(N.type),dt=S(N.internalFormat,_t,at,N.colorSpace),qt=i.get(y),Q=i.get(N);if(Q.__renderTarget=y,!qt.__hasExternalTextures){let ft=Math.max(1,y.width>>q),Tt=Math.max(1,y.height>>q);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,q,dt,ft,Tt,y.depth,0,_t,at,null):e.texImage2D(J,q,dt,ft,Tt,0,_t,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Vt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,J,Q.__webglTexture,0,Ht(y)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,J,Q.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(E,y,N){if(s.bindRenderbuffer(s.RENDERBUFFER,E),y.depthBuffer){let Y=y.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,q=M(y.stencilBuffer,J),_t=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=Ht(y);Vt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,q,y.width,y.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,q,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,q,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,E)}else{let Y=y.textures;for(let J=0;J<Y.length;J++){let q=Y[J],_t=r.convert(q.format,q.colorSpace),at=r.convert(q.type),dt=S(q.internalFormat,_t,at,q.colorSpace),qt=Ht(y);N&&Vt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,dt,y.width,y.height):Vt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,dt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,dt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);let J=Y.__webglTexture,q=Ht(y);if(y.depthTexture.format===ls)Vt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(y.depthTexture.format===gs)Vt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Pt(E){let y=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=Y}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");At(y.__webglFramebuffer,E)}else if(N){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=s.createRenderbuffer(),rt(y.__webglDepthbuffer[Y],E,!1);else{let J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),rt(y.__webglDepthbuffer,E,!1);else{let Y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(E,y,N){let Y=i.get(E);y!==void 0&&yt(Y.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&Pt(E)}function ve(E){let y=E.texture,N=i.get(E),Y=i.get(y);E.addEventListener("dispose",R);let J=E.textures,q=E.isWebGLCubeRenderTarget===!0,_t=J.length>1;if(_t||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=y.version,a.memory.textures++),q){N.__webglFramebuffer=[];for(let at=0;at<6;at++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[at]=[];for(let dt=0;dt<y.mipmaps.length;dt++)N.__webglFramebuffer[at][dt]=s.createFramebuffer()}else N.__webglFramebuffer[at]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let at=0;at<y.mipmaps.length;at++)N.__webglFramebuffer[at]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(_t)for(let at=0,dt=J.length;at<dt;at++){let qt=i.get(J[at]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&Vt(E)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let at=0;at<J.length;at++){let dt=J[at];N.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[at]);let qt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),ft=S(dt.internalFormat,qt,Q,dt.colorSpace,E.isXRRenderTarget===!0),Tt=Ht(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,ft,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,N.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,y);for(let at=0;at<6;at++)if(y.mipmaps&&y.mipmaps.length>0)for(let dt=0;dt<y.mipmaps.length;dt++)yt(N.__webglFramebuffer[at][dt],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else yt(N.__webglFramebuffer[at],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);p(y)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let at=0,dt=J.length;at<dt;at++){let qt=J[at],Q=i.get(qt);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture),Ot(s.TEXTURE_2D,qt),yt(N.__webglFramebuffer,E,qt,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,0),p(qt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(at=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,Y.__webglTexture),Ot(at,y),y.mipmaps&&y.mipmaps.length>0)for(let dt=0;dt<y.mipmaps.length;dt++)yt(N.__webglFramebuffer[dt],E,y,s.COLOR_ATTACHMENT0,at,dt);else yt(N.__webglFramebuffer,E,y,s.COLOR_ATTACHMENT0,at,0);p(y)&&m(at),e.unbindTexture()}E.depthBuffer&&Pt(E)}function Wt(E){let y=E.textures;for(let N=0,Y=y.length;N<Y;N++){let J=y[N];if(p(J)){let q=x(E),_t=i.get(J).__webglTexture;e.bindTexture(q,_t),m(q),e.unbindTexture()}}}let be=[],z=[];function ci(E){if(E.samples>0){if(Vt(E)===!1){let y=E.textures,N=E.width,Y=E.height,J=s.COLOR_BUFFER_BIT,q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=i.get(E),at=y.length>1;if(at)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let qt=i.get(y[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,N,Y,0,0,N,Y,J,s.NEAREST),l===!0&&(be.length=0,z.length=0,be.push(s.COLOR_ATTACHMENT0+dt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(be.push(q),z.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let qt=i.get(y[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Ht(E){return Math.min(n.maxSamples,E.samples)}function Vt(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Et(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function de(E,y){let N=E.colorSpace,Y=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==Ts&&N!==hn&&(Xt.getTransfer(N)===ae?(Y!==si||J!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}function St(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=O,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Bt,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=ci,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Vt}function Lg(s,t){function e(i,n=hn){let r,a=Xt.getTransfer(n);if(i===Mi)return s.UNSIGNED_BYTE;if(i===ql)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return s.BYTE;if(i===Oh)return s.SHORT;if(i===ir)return s.UNSIGNED_SHORT;if(i===Wl)return s.INT;if(i===Un)return s.UNSIGNED_INT;if(i===We)return s.FLOAT;if(i===wi)return s.HALF_FLOAT;if(i===Hh)return s.ALPHA;if(i===Vh)return s.RGB;if(i===si)return s.RGBA;if(i===Gh)return s.LUMINANCE;if(i===Wh)return s.LUMINANCE_ALPHA;if(i===ls)return s.DEPTH_COMPONENT;if(i===gs)return s.DEPTH_STENCIL;if(i===Vn)return s.RED;if(i===$l)return s.RED_INTEGER;if(i===qh)return s.RG;if(i===Yl)return s.RG_INTEGER;if(i===Zl)return s.RGBA_INTEGER;if(i===Yr||i===Zr||i===Kr||i===Jr)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Vo||i===Go||i===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qo||i===Xo||i===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qo||i===Xo)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$o)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yo||i===Zo||i===Ko||i===Jo||i===jo||i===Qo||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ko)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jr||i===ll||i===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===jr)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xh||i===hl||i===ul||i===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ms?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Tl=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ie=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dg={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new He,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new oe({vertexShader:Ug,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ut(new ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rl=class extends fn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=new Al,p=e.getContextAttributes(),m=null,x=null,S=[],M=[],P=new Ft,T=null,R=new Pe;R.viewport=new Qt;let A=new Pe;A.viewport=new Qt;let w=[R,A],_=new Tl,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=S[X];return et===void 0&&(et=new js,S[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=S[X];return et===void 0&&(et=new js,S[X]=et),et.getGripSpace()},this.getHand=function(X){let et=S[X];return et===void 0&&(et=new js,S[X]=et),et.getHandSpace()};function k(X){let et=M.indexOf(X.inputSource);if(et===-1)return;let yt=S[et];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||a),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",$);for(let X=0;X<S.length;X++){let et=M[X];et!==null&&(M[X]=null,S[X].disconnect(et))}C=null,F=null,v.reset(),t.setRenderTarget(m),f=null,d=null,u=null,n=null,x=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(m=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",G),n.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),n.renderState.layers===void 0){let et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Te(f.framebufferWidth,f.framebufferHeight,{format:si,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let et=null,yt=null,rt=null;p.depth&&(rt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?gs:ls,yt=p.stencil?ms:Un);let At={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(At),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Te(d.textureWidth,d.textureHeight,{format:si,type:Mi,depthTexture:new Nn(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ce.setContext(n),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(X){for(let et=0;et<X.removed.length;et++){let yt=X.removed[et],rt=M.indexOf(yt);rt>=0&&(M[rt]=null,S[rt].disconnect(yt))}for(let et=0;et<X.added.length;et++){let yt=X.added[et],rt=M.indexOf(yt);if(rt===-1){for(let Pt=0;Pt<S.length;Pt++)if(Pt>=M.length){M.push(yt),rt=Pt;break}else if(M[Pt]===null){M[Pt]=yt,rt=Pt;break}if(rt===-1)break}let At=S[rt];At&&At.connect(yt)}}let O=new I,K=new I;function H(X,et,yt){O.setFromMatrixPosition(et.matrixWorld),K.setFromMatrixPosition(yt.matrixWorld);let rt=O.distanceTo(K),At=et.projectionMatrix.elements,Pt=yt.projectionMatrix.elements,Bt=At[14]/(At[10]-1),ve=At[14]/(At[10]+1),Wt=(At[9]+1)/At[5],be=(At[9]-1)/At[5],z=(At[8]-1)/At[0],ci=(Pt[8]+1)/Pt[0],Ht=Bt*z,Vt=Bt*ci,Et=rt/(-z+ci),de=Et*-z;if(et.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(de),X.translateZ(Et),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),At[10]===-1)X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let St=Bt+Et,E=ve+Et,y=Ht-de,N=Vt+(rt-de),Y=Wt*ve/E*St,J=be*ve/E*St;X.projectionMatrix.makePerspective(y,N,Y,J,St,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function j(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let et=X.near,yt=X.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),_.near=A.near=R.near=et,_.far=A.far=R.far=yt,(C!==_.near||F!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,F=_.far),R.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,_.layers.mask=R.layers.mask|A.layers.mask;let rt=X.parent,At=_.cameras;j(_,rt);for(let Pt=0;Pt<At.length;Pt++)j(At[Pt],rt);At.length===2?H(_,R,A):_.projectionMatrix.copy(R.projectionMatrix),st(X,_,rt)};function st(X,et,yt){yt===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ea*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let bt=null;function Ot(X,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let rt=!1;yt.length!==_.cameras.length&&(_.cameras.length=0,rt=!0);for(let Pt=0;Pt<yt.length;Pt++){let Bt=yt[Pt],ve=null;if(f!==null)ve=f.getViewport(Bt);else{let be=u.getViewSubImage(d,Bt);ve=be.viewport,Pt===0&&(t.setRenderTargetTextures(x,be.colorTexture,d.ignoreDepthValues?void 0:be.depthStencilTexture),t.setRenderTarget(x))}let Wt=w[Pt];Wt===void 0&&(Wt=new Pe,Wt.layers.enable(Pt),Wt.viewport=new Qt,w[Pt]=Wt),Wt.matrix.fromArray(Bt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Bt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ve.x,ve.y,ve.width,ve.height),Pt===0&&(_.matrix.copy(Wt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),rt===!0&&_.cameras.push(Wt)}let At=n.enabledFeatures;if(At&&At.includes("depth-sensing")){let Pt=u.getDepthInformation(yt[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,n.renderState)}}for(let yt=0;yt<S.length;yt++){let rt=M[yt],At=S[yt];rt!==null&&At!==void 0&&At.update(rt,et,c||a)}bt&&bt(X,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let ce=new Jh;ce.setAnimationLoop(Ot),this.setAnimationLoop=function(X){bt=X},this.dispose=function(){}}},Rn=new je,kg=new $t;function Ng(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Kh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,x,S,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),S=x.envMap,M=x.envMapRotation;S&&(p.envMap.value=S,Rn.copy(M),Rn.x*=-1,Rn.y*=-1,Rn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Rn.y*=-1,Rn.z*=-1),p.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(Rn)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Fg(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){let M=S.program;i.uniformBlockBinding(x,M)}function c(x,S){let M=n[x.id];M===void 0&&(g(x),M=h(x),n[x.id]=M,x.addEventListener("dispose",p));let P=S.program;i.updateUBOMapping(x,P);let T=t.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){let S=u();x.__bindingPointIndex=S;let M=s.createBuffer(),P=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,P,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let S=n[x.id],M=x.uniforms,P=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,R=M.length;T<R;T++){let A=Array.isArray(M[T])?M[T]:[M[T]];for(let w=0,_=A.length;w<_;w++){let C=A[w];if(f(C,T,w,P)===!0){let F=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],G=0;for(let $=0;$<k.length;$++){let O=k[$],K=v(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,F+G,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,S,M,P){let T=x.value,R=S+"_"+M;if(P[R]===void 0)return typeof T=="number"||typeof T=="boolean"?P[R]=T:P[R]=T.clone(),!0;{let A=P[R];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return P[R]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(x){let S=x.uniforms,M=0,P=16;for(let R=0,A=S.length;R<A;R++){let w=Array.isArray(S[R])?S[R]:[S[R]];for(let _=0,C=w.length;_<C;_++){let F=w[_],k=Array.isArray(F.value)?F.value:[F.value];for(let G=0,$=k.length;G<$;G++){let O=k[G],K=v(O),H=M%P,j=H%K.boundary,st=H+j;M+=j,st!==0&&P-st<K.storage&&(M+=P-st),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=K.storage}}}let T=M%P;return T>0&&(M+=P-T),x.__size=M,x.__cache={},this}function v(x){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){let S=x.target;S.removeEventListener("dispose",p);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function m(){for(let x in n)s.deleteBuffer(n[x]);a=[],n={},r={}}return{bind:l,update:c,dispose:m}}var la=class{constructor(t={}){let{canvas:e=Hd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),p=null,m=null,x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this.toneMapping=Li,this.toneMappingExposure=1;let M=this,P=!1,T=0,R=0,A=null,w=-1,_=null,C=new Qt,F=new Qt,k=null,G=new ht(0),$=0,O=e.width,K=e.height,H=1,j=null,st=null,bt=new Qt(0,0,O,K),Ot=new Qt(0,0,O,K),ce=!1,X=new rr,et=!1,yt=!1,rt=new $t,At=new $t,Pt=new I,Bt=new Qt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function be(){return A===null?H:1}let z=i;function ci(b,D){return e.getContext(b,D)}try{let b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",ot,!1),z===null){let D="webgl2";if(z=ci(D,b),z===null)throw ci(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ht,Vt,Et,de,St,E,y,N,Y,J,q,_t,at,dt,qt,Q,ft,Tt,Ct,pt,Gt,Nt,he,L;function nt(){Ht=new tm(z),Ht.init(),Nt=new Lg(z,Ht),Vt=new Y0(z,Ht,t,Nt),Et=new Cg(z,Ht),Vt.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),de=new nm(z),St=new gg,E=new Pg(z,Ht,Et,St,Vt,Nt,de),y=new K0(M),N=new Q0(M),Y=new hf(z),he=new X0(z,Y),J=new em(z,Y,de,he),q=new rm(z,J,Y,de),Ct=new sm(z,Vt,E),Q=new Z0(St),_t=new mg(M,y,N,Ht,Vt,he,Q),at=new Ng(M,St),dt=new xg,qt=new Sg(Ht),Tt=new q0(M,y,N,Et,q,f,l),ft=new Ag(M,q,Vt),L=new Fg(z,de,Vt,Et),pt=new $0(z,Ht,de),Gt=new im(z,Ht,de),de.programs=_t.programs,M.capabilities=Vt,M.extensions=Ht,M.properties=St,M.renderLists=dt,M.shadowMap=ft,M.state=Et,M.info=de}nt();let W=new Rl(M,z);this.xr=W,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=Ht.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ht.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(O,K,!1))},this.getSize=function(b){return b.set(O,K)},this.setSize=function(b,D,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=b,K=D,e.width=Math.floor(b*H),e.height=Math.floor(D*H),B===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(O*H,K*H).floor()},this.setDrawingBufferSize=function(b,D,B){O=b,K=D,H=B,e.width=Math.floor(b*B),e.height=Math.floor(D*B),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(bt)},this.setViewport=function(b,D,B,V){b.isVector4?bt.set(b.x,b.y,b.z,b.w):bt.set(b,D,B,V),Et.viewport(C.copy(bt).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(Ot)},this.setScissor=function(b,D,B,V){b.isVector4?Ot.set(b.x,b.y,b.z,b.w):Ot.set(b,D,B,V),Et.scissor(F.copy(Ot).multiplyScalar(H).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(b){Et.setScissorTest(ce=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){st=b},this.getClearColor=function(b){return b.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(b=!0,D=!0,B=!0){let V=0;if(b){let U=!1;if(A!==null){let tt=A.texture.format;U=tt===Zl||tt===Yl||tt===$l}if(U){let tt=A.texture.type,lt=tt===Mi||tt===Un||tt===ir||tt===ms||tt===ql||tt===Xl,gt=Tt.getClearColor(),vt=Tt.getClearAlpha(),It=gt.r,zt=gt.g,xt=gt.b;lt?(g[0]=It,g[1]=zt,g[2]=xt,g[3]=vt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=It,v[1]=zt,v[2]=xt,v[3]=vt,z.clearBufferiv(z.COLOR,0,v))}else V|=z.COLOR_BUFFER_BIT}D&&(V|=z.DEPTH_BUFFER_BIT),B&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),dt.dispose(),qt.dispose(),St.dispose(),y.dispose(),N.dispose(),q.dispose(),he.dispose(),L.dispose(),_t.dispose(),W.dispose(),W.removeEventListener("sessionstart",Sc),W.removeEventListener("sessionend",Ec),bn.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let b=de.autoReset,D=ft.enabled,B=ft.autoUpdate,V=ft.needsUpdate,U=ft.type;nt(),de.autoReset=b,ft.enabled=D,ft.autoUpdate=B,ft.needsUpdate=V,ft.type=U}function ot(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ut(b){let D=b.target;D.removeEventListener("dispose",Ut),ye(D)}function ye(b){Fe(b),St.remove(b)}function Fe(b){let D=St.get(b).programs;D!==void 0&&(D.forEach(function(B){_t.releaseProgram(B)}),b.isShaderMaterial&&_t.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,B,V,U,tt){D===null&&(D=ve);let lt=U.isMesh&&U.matrixWorld.determinant()<0,gt=Qu(b,D,B,V,U);Et.setMaterial(V,lt);let vt=B.index,It=1;if(V.wireframe===!0){if(vt=J.getWireframeAttribute(B),vt===void 0)return;It=2}let zt=B.drawRange,xt=B.attributes.position,Yt=zt.start*It,ue=(zt.start+zt.count)*It;tt!==null&&(Yt=Math.max(Yt,tt.start*It),ue=Math.min(ue,(tt.start+tt.count)*It)),vt!==null?(Yt=Math.max(Yt,0),ue=Math.min(ue,vt.count)):xt!=null&&(Yt=Math.max(Yt,0),ue=Math.min(ue,xt.count));let fe=ue-Yt;if(fe<0||fe===1/0)return;he.setup(U,V,gt,B,vt);let $e,Jt=pt;if(vt!==null&&($e=Y.get(vt),Jt=Gt,Jt.setIndex($e)),U.isMesh)V.wireframe===!0?(Et.setLineWidth(V.wireframeLinewidth*be()),Jt.setMode(z.LINES)):Jt.setMode(z.TRIANGLES);else if(U.isLine){let Mt=V.linewidth;Mt===void 0&&(Mt=1),Et.setLineWidth(Mt*be()),U.isLineSegments?Jt.setMode(z.LINES):U.isLineLoop?Jt.setMode(z.LINE_LOOP):Jt.setMode(z.LINE_STRIP)}else U.isPoints?Jt.setMode(z.POINTS):U.isSprite&&Jt.setMode(z.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Jt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Jt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Mt=U._multiDrawStarts,Hi=U._multiDrawCounts,jt=U._multiDrawCount,gi=vt?Y.get(vt).bytesPerElement:1,qn=St.get(V).currentProgram.getUniforms();for(let ei=0;ei<jt;ei++)qn.setValue(z,"_gl_DrawID",ei),Jt.render(Mt[ei]/gi,Hi[ei])}else if(U.isInstancedMesh)Jt.renderInstances(Yt,fe,U.count);else if(B.isInstancedBufferGeometry){let Mt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Hi=Math.min(B.instanceCount,Mt);Jt.renderInstances(Yt,fe,Hi)}else Jt.render(Yt,fe)};function ee(b,D,B){b.transparent===!0&&b.side===Zt&&b.forceSinglePass===!1?(b.side=Ze,b.needsUpdate=!0,Sr(b,D,B),b.side=Di,b.needsUpdate=!0,Sr(b,D,B),b.side=Zt):Sr(b,D,B)}this.compile=function(b,D,B=null){B===null&&(B=b),m=qt.get(B),m.init(D),S.push(m),B.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),b!==B&&b.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();let V=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let tt=U.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){let gt=tt[lt];ee(gt,B,U),V.add(gt)}else ee(tt,B,U),V.add(tt)}),S.pop(),m=null,V},this.compileAsync=function(b,D,B=null){let V=this.compile(b,D,B);return new Promise(U=>{function tt(){if(V.forEach(function(lt){St.get(lt).currentProgram.isReady()&&V.delete(lt)}),V.size===0){U(b);return}setTimeout(tt,10)}Ht.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let mi=null;function Bi(b){mi&&mi(b)}function Sc(){bn.stop()}function Ec(){bn.start()}let bn=new Jh;bn.setAnimationLoop(Bi),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(b){mi=b,W.setAnimationLoop(b),b===null?bn.stop():bn.start()},W.addEventListener("sessionstart",Sc),W.addEventListener("sessionend",Ec),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(D),D=W.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,D,A),m=qt.get(b,S.length),m.init(D),S.push(m),At.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),X.setFromProjectionMatrix(At),yt=this.localClippingEnabled,et=Q.init(this.clippingPlanes,yt),p=dt.get(b,x.length),p.init(),x.push(p),W.enabled===!0&&W.isPresenting===!0){let tt=M.xr.getDepthSensingMesh();tt!==null&&ja(tt,D,-1/0,M.sortObjects)}ja(b,D,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(j,st),Wt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Wt&&Tt.addToRenderList(p,b),this.info.render.frame++,et===!0&&Q.beginShadows();let B=m.state.shadowsArray;ft.render(B,b,D),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=p.opaque,U=p.transmissive;if(m.setupLights(),D.isArrayCamera){let tt=D.cameras;if(U.length>0)for(let lt=0,gt=tt.length;lt<gt;lt++){let vt=tt[lt];Ac(V,U,b,vt)}Wt&&Tt.render(b);for(let lt=0,gt=tt.length;lt<gt;lt++){let vt=tt[lt];Tc(p,b,vt,vt.viewport)}}else U.length>0&&Ac(V,U,b,D),Wt&&Tt.render(b),Tc(p,b,D);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(M,b,D),he.resetDefaultState(),w=-1,_=null,S.pop(),S.length>0?(m=S[S.length-1],et===!0&&Q.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function ja(b,D,B,V){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||X.intersectsSprite(b)){V&&Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(At);let lt=q.update(b),gt=b.material;gt.visible&&p.push(b,lt,gt,B,Bt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||X.intersectsObject(b))){let lt=q.update(b),gt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Bt.copy(b.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Bt.copy(lt.boundingSphere.center)),Bt.applyMatrix4(b.matrixWorld).applyMatrix4(At)),Array.isArray(gt)){let vt=lt.groups;for(let It=0,zt=vt.length;It<zt;It++){let xt=vt[It],Yt=gt[xt.materialIndex];Yt&&Yt.visible&&p.push(b,lt,Yt,B,Bt.z,xt)}}else gt.visible&&p.push(b,lt,gt,B,Bt.z,null)}}let tt=b.children;for(let lt=0,gt=tt.length;lt<gt;lt++)ja(tt[lt],D,B,V)}function Tc(b,D,B,V){let U=b.opaque,tt=b.transmissive,lt=b.transparent;m.setupLightsView(B),et===!0&&Q.setGlobalState(M.clippingPlanes,B),V&&Et.viewport(C.copy(V)),U.length>0&&wr(U,D,B),tt.length>0&&wr(tt,D,B),lt.length>0&&wr(lt,D,B),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ac(b,D,B,V){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Te(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?wi:Mi,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));let tt=m.state.transmissionRenderTarget[V.id],lt=V.viewport||C;tt.setSize(lt.z,lt.w);let gt=M.getRenderTarget();M.setRenderTarget(tt),M.getClearColor(G),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Wt&&Tt.render(B);let vt=M.toneMapping;M.toneMapping=Li;let It=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),et===!0&&Q.setGlobalState(M.clippingPlanes,V),wr(b,B,V),E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let xt=0,Yt=D.length;xt<Yt;xt++){let ue=D[xt],fe=ue.object,$e=ue.geometry,Jt=ue.material,Mt=ue.group;if(Jt.side===Zt&&fe.layers.test(V.layers)){let Hi=Jt.side;Jt.side=Ze,Jt.needsUpdate=!0,Rc(fe,B,V,$e,Jt,Mt),Jt.side=Hi,Jt.needsUpdate=!0,zt=!0}}zt===!0&&(E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt))}M.setRenderTarget(gt),M.setClearColor(G,$),It!==void 0&&(V.viewport=It),M.toneMapping=vt}function wr(b,D,B){let V=D.isScene===!0?D.overrideMaterial:null;for(let U=0,tt=b.length;U<tt;U++){let lt=b[U],gt=lt.object,vt=lt.geometry,It=V===null?lt.material:V,zt=lt.group;gt.layers.test(B.layers)&&Rc(gt,D,B,vt,It,zt)}}function Rc(b,D,B,V,U,tt){b.onBeforeRender(M,D,B,V,U,tt),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(M,D,B,V,b,tt),U.transparent===!0&&U.side===Zt&&U.forceSinglePass===!1?(U.side=Ze,U.needsUpdate=!0,M.renderBufferDirect(B,D,V,U,b,tt),U.side=Di,U.needsUpdate=!0,M.renderBufferDirect(B,D,V,U,b,tt),U.side=Zt):M.renderBufferDirect(B,D,V,U,b,tt),b.onAfterRender(M,D,B,V,U,tt)}function Sr(b,D,B){D.isScene!==!0&&(D=ve);let V=St.get(b),U=m.state.lights,tt=m.state.shadowsArray,lt=U.state.version,gt=_t.getParameters(b,U.state,tt,D,B),vt=_t.getProgramCacheKey(gt),It=V.programs;V.environment=b.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(b.isMeshStandardMaterial?N:y).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,It===void 0&&(b.addEventListener("dispose",Ut),It=new Map,V.programs=It);let zt=It.get(vt);if(zt!==void 0){if(V.currentProgram===zt&&V.lightsStateVersion===lt)return Ic(b,gt),zt}else gt.uniforms=_t.getUniforms(b),b.onBeforeCompile(gt,M),zt=_t.acquireProgram(gt,vt),It.set(vt,zt),V.uniforms=gt.uniforms;let xt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(xt.clippingPlanes=Q.uniform),Ic(b,gt),V.needsLights=ed(b),V.lightsStateVersion=lt,V.needsLights&&(xt.ambientLightColor.value=U.state.ambient,xt.lightProbe.value=U.state.probe,xt.directionalLights.value=U.state.directional,xt.directionalLightShadows.value=U.state.directionalShadow,xt.spotLights.value=U.state.spot,xt.spotLightShadows.value=U.state.spotShadow,xt.rectAreaLights.value=U.state.rectArea,xt.ltc_1.value=U.state.rectAreaLTC1,xt.ltc_2.value=U.state.rectAreaLTC2,xt.pointLights.value=U.state.point,xt.pointLightShadows.value=U.state.pointShadow,xt.hemisphereLights.value=U.state.hemi,xt.directionalShadowMap.value=U.state.directionalShadowMap,xt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,xt.spotShadowMap.value=U.state.spotShadowMap,xt.spotLightMatrix.value=U.state.spotLightMatrix,xt.spotLightMap.value=U.state.spotLightMap,xt.pointShadowMap.value=U.state.pointShadowMap,xt.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=zt,V.uniformsList=null,zt}function Cc(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=hs.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Ic(b,D){let B=St.get(b);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Qu(b,D,B,V,U){D.isScene!==!0&&(D=ve),E.resetTextureUnits();let tt=D.fog,lt=V.isMeshStandardMaterial?D.environment:null,gt=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ts,vt=(V.isMeshStandardMaterial?N:y).get(V.envMap||lt),It=V.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,zt=!!B.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),xt=!!B.morphAttributes.position,Yt=!!B.morphAttributes.normal,ue=!!B.morphAttributes.color,fe=Li;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(fe=M.toneMapping);let $e=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Jt=$e!==void 0?$e.length:0,Mt=St.get(V),Hi=m.state.lights;if(et===!0&&(yt===!0||b!==_)){let hi=b===_&&V.id===w;Q.setState(V,b,hi)}let jt=!1;V.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==Hi.state.version||Mt.outputColorSpace!==gt||U.isBatchedMesh&&Mt.batching===!1||!U.isBatchedMesh&&Mt.batching===!0||U.isBatchedMesh&&Mt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Mt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Mt.instancing===!1||!U.isInstancedMesh&&Mt.instancing===!0||U.isSkinnedMesh&&Mt.skinning===!1||!U.isSkinnedMesh&&Mt.skinning===!0||U.isInstancedMesh&&Mt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Mt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Mt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Mt.instancingMorph===!1&&U.morphTexture!==null||Mt.envMap!==vt||V.fog===!0&&Mt.fog!==tt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Q.numPlanes||Mt.numIntersection!==Q.numIntersection)||Mt.vertexAlphas!==It||Mt.vertexTangents!==zt||Mt.morphTargets!==xt||Mt.morphNormals!==Yt||Mt.morphColors!==ue||Mt.toneMapping!==fe||Mt.morphTargetsCount!==Jt)&&(jt=!0):(jt=!0,Mt.__version=V.version);let gi=Mt.currentProgram;jt===!0&&(gi=Sr(V,D,U));let qn=!1,ei=!1,Hs=!1,pe=gi.getUniforms(),Ii=Mt.uniforms;if(Et.useProgram(gi.program)&&(qn=!0,ei=!0,Hs=!0),V.id!==w&&(w=V.id,ei=!0),qn||_!==b){Et.buffers.depth.getReversed()?(rt.copy(b.projectionMatrix),Gd(rt),Wd(rt),pe.setValue(z,"projectionMatrix",rt)):pe.setValue(z,"projectionMatrix",b.projectionMatrix),pe.setValue(z,"viewMatrix",b.matrixWorldInverse);let en=pe.map.cameraPosition;en!==void 0&&en.setValue(z,Pt.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pe.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,ei=!0,Hs=!0)}if(U.isSkinnedMesh){pe.setOptional(z,U,"bindMatrix"),pe.setOptional(z,U,"bindMatrixInverse");let hi=U.skeleton;hi&&(hi.boneTexture===null&&hi.computeBoneTexture(),pe.setValue(z,"boneTexture",hi.boneTexture,E))}U.isBatchedMesh&&(pe.setOptional(z,U,"batchingTexture"),pe.setValue(z,"batchingTexture",U._matricesTexture,E),pe.setOptional(z,U,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",U._indirectTexture,E),pe.setOptional(z,U,"batchingColorTexture"),U._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",U._colorsTexture,E));let Vs=B.morphAttributes;if((Vs.position!==void 0||Vs.normal!==void 0||Vs.color!==void 0)&&Ct.update(U,B,gi),(ei||Mt.receiveShadow!==U.receiveShadow)&&(Mt.receiveShadow=U.receiveShadow,pe.setValue(z,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ii.envMap.value=vt,Ii.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(Ii.envMapIntensity.value=D.environmentIntensity),ei&&(pe.setValue(z,"toneMappingExposure",M.toneMappingExposure),Mt.needsLights&&td(Ii,Hs),tt&&V.fog===!0&&at.refreshFogUniforms(Ii,tt),at.refreshMaterialUniforms(Ii,V,H,K,m.state.transmissionRenderTarget[b.id]),hs.upload(z,Cc(Mt),Ii,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(hs.upload(z,Cc(Mt),Ii,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pe.setValue(z,"center",U.center),pe.setValue(z,"modelViewMatrix",U.modelViewMatrix),pe.setValue(z,"normalMatrix",U.normalMatrix),pe.setValue(z,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let hi=V.uniformsGroups;for(let en=0,nn=hi.length;en<nn;en++){let Pc=hi[en];L.update(Pc,gi),L.bind(Pc,gi)}}return gi}function td(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function ed(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,D,B){St.get(b.texture).__webglTexture=D,St.get(b.depthTexture).__webglTexture=B;let V=St.get(b);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=B===void 0,V.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){let B=St.get(b);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,B=0){A=b,T=D,R=B;let V=!0,U=null,tt=!1,lt=!1;if(b){let vt=St.get(b);if(vt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(z.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(vt.__hasExternalTextures)E.rebindTextures(b,St.get(b.texture).__webglTexture,St.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let xt=b.depthTexture;if(vt.__boundDepthTexture!==xt){if(xt!==null&&St.has(xt)&&(b.width!==xt.image.width||b.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}let It=b.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(lt=!0);let zt=St.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[D])?U=zt[D][B]:U=zt[D],tt=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?U=St.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?U=zt[B]:U=zt,C.copy(b.viewport),F.copy(b.scissor),k=b.scissorTest}else C.copy(bt).multiplyScalar(H).floor(),F.copy(Ot).multiplyScalar(H).floor(),k=ce;if(Et.bindFramebuffer(z.FRAMEBUFFER,U)&&V&&Et.drawBuffers(b,U),Et.viewport(C),Et.scissor(F),Et.setScissorTest(k),tt){let vt=St.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+D,vt.__webglTexture,B)}else if(lt){let vt=St.get(b.texture),It=D||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,vt.__webglTexture,B||0,It)}w=-1},this.readRenderTargetPixels=function(b,D,B,V,U,tt,lt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=St.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){Et.bindFramebuffer(z.FRAMEBUFFER,gt);try{let vt=b.texture,It=vt.format,zt=vt.type;if(!Vt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-V&&B>=0&&B<=b.height-U&&z.readPixels(D,B,V,U,Nt.convert(It),Nt.convert(zt),tt)}finally{let vt=A!==null?St.get(A).__webglFramebuffer:null;Et.bindFramebuffer(z.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(b,D,B,V,U,tt,lt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=St.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){let vt=b.texture,It=vt.format,zt=vt.type;if(!Vt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-V&&B>=0&&B<=b.height-U){Et.bindFramebuffer(z.FRAMEBUFFER,gt);let xt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.bufferData(z.PIXEL_PACK_BUFFER,tt.byteLength,z.STREAM_READ),z.readPixels(D,B,V,U,Nt.convert(It),Nt.convert(zt),0);let Yt=A!==null?St.get(A).__webglFramebuffer:null;Et.bindFramebuffer(z.FRAMEBUFFER,Yt);let ue=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Vd(z,ue,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,tt),z.deleteBuffer(xt),z.deleteSync(ue),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,B=0){b.isTexture!==!0&&(Ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);let V=Math.pow(2,-B),U=Math.floor(b.image.width*V),tt=Math.floor(b.image.height*V),lt=D!==null?D.x:0,gt=D!==null?D.y:0;E.setTexture2D(b,0),z.copyTexSubImage2D(z.TEXTURE_2D,B,0,0,lt,gt,U,tt),Et.unbindTexture()},this.copyTextureToTexture=function(b,D,B=null,V=null,U=0){b.isTexture!==!0&&(Ks("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1],D=arguments[2],U=arguments[3]||0,B=null);let tt,lt,gt,vt,It,zt,xt,Yt,ue,fe=b.isCompressedTexture?b.mipmaps[U]:b.image;B!==null?(tt=B.max.x-B.min.x,lt=B.max.y-B.min.y,gt=B.isBox3?B.max.z-B.min.z:1,vt=B.min.x,It=B.min.y,zt=B.isBox3?B.min.z:0):(tt=fe.width,lt=fe.height,gt=fe.depth||1,vt=0,It=0,zt=0),V!==null?(xt=V.x,Yt=V.y,ue=V.z):(xt=0,Yt=0,ue=0);let $e=Nt.convert(D.format),Jt=Nt.convert(D.type),Mt;D.isData3DTexture?(E.setTexture3D(D,0),Mt=z.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(E.setTexture2DArray(D,0),Mt=z.TEXTURE_2D_ARRAY):(E.setTexture2D(D,0),Mt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,D.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,D.unpackAlignment);let Hi=z.getParameter(z.UNPACK_ROW_LENGTH),jt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),gi=z.getParameter(z.UNPACK_SKIP_PIXELS),qn=z.getParameter(z.UNPACK_SKIP_ROWS),ei=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,fe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,vt),z.pixelStorei(z.UNPACK_SKIP_ROWS,It),z.pixelStorei(z.UNPACK_SKIP_IMAGES,zt);let Hs=b.isDataArrayTexture||b.isData3DTexture,pe=D.isDataArrayTexture||D.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Ii=St.get(b),Vs=St.get(D),hi=St.get(Ii.__renderTarget),en=St.get(Vs.__renderTarget);Et.bindFramebuffer(z.READ_FRAMEBUFFER,hi.__webglFramebuffer),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let nn=0;nn<gt;nn++)Hs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(b).__webglTexture,U,zt+nn),b.isDepthTexture?(pe&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(D).__webglTexture,U,ue+nn),z.blitFramebuffer(vt,It,tt,lt,xt,Yt,tt,lt,z.DEPTH_BUFFER_BIT,z.NEAREST)):pe?z.copyTexSubImage3D(Mt,U,xt,Yt,ue+nn,vt,It,tt,lt):z.copyTexSubImage2D(Mt,U,xt,Yt,ue+nn,vt,It,tt,lt);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else pe?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Mt,U,xt,Yt,ue,tt,lt,gt,$e,Jt,fe.data):D.isCompressedArrayTexture?z.compressedTexSubImage3D(Mt,U,xt,Yt,ue,tt,lt,gt,$e,fe.data):z.texSubImage3D(Mt,U,xt,Yt,ue,tt,lt,gt,$e,Jt,fe):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,U,xt,Yt,tt,lt,$e,Jt,fe.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,U,xt,Yt,fe.width,fe.height,$e,fe.data):z.texSubImage2D(z.TEXTURE_2D,U,xt,Yt,tt,lt,$e,Jt,fe);z.pixelStorei(z.UNPACK_ROW_LENGTH,Hi),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,jt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,gi),z.pixelStorei(z.UNPACK_SKIP_ROWS,qn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ei),U===0&&D.generateMipmaps&&z.generateMipmap(Mt),Et.unbindTexture()},this.copyTextureToTexture3D=function(b,D,B=null,V=null,U=0){return b.isTexture!==!0&&(Ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,V=arguments[1]||null,b=arguments[2],D=arguments[3],U=arguments[4]||0),Ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,D,B,V,U)},this.initRenderTarget=function(b){St.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Et.unbindTexture()},this.resetState=function(){T=0,R=0,A=null,Et.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var Ui=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Fn=class extends He{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ri,h=ri,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class extends ne{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new $t,Ph=new $t,Xr=[],Lh=new Je,Og=new $t,Ys=new ut,Zs=new zn,Qe=class extends ut{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Og)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Je),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),Lh.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Lh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),Zs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(i),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,as),Ph.multiplyMatrices(i,as),Ys.matrixWorld=Ph,Ys.raycast(t,Xr);for(let a=0,o=Xr.length;a<o;a++){let l=Xr[a];l.instanceId=r,l.object=this,e.push(l)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fn(new Float32Array(n*this.count),n,this.count,Vn,We));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Se=class extends He{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gn=class s extends se{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ar=class s extends se{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],p=i/2,m=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(f,2));function x(){let M=new I,P=new I,T=0,R=(e-t)/i;for(let A=0;A<=r;A++){let w=[],_=A/r,C=_*(e-t)+t;for(let F=0;F<=n;F++){let k=F/n,G=k*l+o,$=Math.sin(G),O=Math.cos(G);P.x=C*$,P.y=-_*i+p,P.z=C*O,u.push(P.x,P.y,P.z),M.set($,R,O).normalize(),d.push(M.x,M.y,M.z),f.push(k,1-_),w.push(g++)}v.push(w)}for(let A=0;A<n;A++)for(let w=0;w<r;w++){let _=v[w][A],C=v[w+1][A],F=v[w+1][A+1],k=v[w][A+1];(t>0||w!==0)&&(h.push(_,C,k),T+=3),(e>0||w!==r-1)&&(h.push(C,F,k),T+=3)}c.addGroup(m,T,0),m+=T}function S(M){let P=g,T=new Ft,R=new I,A=0,w=M===!0?t:e,_=M===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),g++;let C=g;for(let F=0;F<=n;F++){let G=F/n*l+o,$=Math.cos(G),O=Math.sin(G);R.x=w*O,R.y=p*_,R.z=w*$,u.push(R.x,R.y,R.z),d.push(0,_,0),T.x=$*.5+.5,T.y=O*.5*_+.5,f.push(T.x,T.y),g++}for(let F=0;F<n;F++){let k=P+F,G=C+F;M===!0?h.push(G,G+1,k):h.push(G+1,G,k),A+=3}c.addGroup(m,A,M===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ca=class s extends ar{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ms=class s extends se{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let x=[],S=m/i,M=0;m===0&&a===0?M=.5/e:m===i&&l===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){let T=P/e;u.x=-t*Math.cos(n+T*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(n+T*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(T+M,1-S),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let S=h[m][x+1],M=h[m][x],P=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&f.push(S,M,T),(m!==i-1||l<Math.PI)&&f.push(M,P,T)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ha=class s extends se{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){let v=g/n*r,p=f/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){let v=(n+1)*f+g-1,p=(n+1)*(f-1)+g-1,m=(n+1)*(f-1)+g,x=(n+1)*f+g;a.push(v,p,x),a.push(p,m,x)}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Xe=class extends kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},On=class extends Xe{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function $r(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Bg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var bs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends bs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case kc:r=t,o=2*e-i;break;case Nc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kc:a=t,l=2*i-e;break;case Nc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,x=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-f)*p+(1.5+f)*v+.5*g,M=f*p-f*v;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+x*a[c+P]+S*a[l+P]+M*a[u+P];return r}},Il=class extends bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Pl=class extends bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},bi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$r(e,this.TimeBufferType),this.values=$r(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$r(t.times,Array),values:$r(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Bg(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=fl;var Bn=class extends bi{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=Qr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends bi{};Ll.prototype.ValueTypeName="color";var Dl=class extends bi{};Dl.prototype.ValueTypeName="number";var Ul=class extends bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ke.slerpFlat(r,0,a,c-o,a,c,l);return r}},ua=class extends bi{InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends bi{constructor(t,e,i){super(t,e,i)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Qr;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends bi{};zl.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Hg=new kl,Nl=class{constructor(t){this.manager=t!==void 0?t:Hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ws=class extends or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Io=new $t,Dh=new I,Uh=new I,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dh),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),Io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fl=class extends da{constructor(){super(new Pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=ea*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},fa=class extends or{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ol=class extends da{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Ol}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Es=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Jl="\\[\\]\\.:\\/",Vg=new RegExp("["+Jl+"]","g"),jl="[^"+Jl+"]",Gg="[^"+Jl.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",jl),qg=/(WCOD+)?/.source.replace("WCOD",Gg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),Yg=new RegExp("^"+Wg+qg+Xg+$g+"$"),Zg=["material","materials","bones","map"],Bl=class{constructor(t,e,i){let n=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(t){let e=Yg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Bl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ne=.016666666666666666,iu=8,re={top:40,accel:19,brake:46,reverse:9,drag:7,steer:1.3,steerLow:2,driftBase:.85,driftAdd:.85,first:6,rest:3,back:12,settle:20,help:2.6,helpGrip:.5,offroad:.52,kerb:.97,radius:1.22,gravity:24,bolt:.32,maxBolts:10},di={top:56,accel:70,pad:1.05,leap:1.5,start:1.2,draft:.9,trick:.8,nitro:1.5},Rs={levels:[.8,1.75,2.9],boosts:[.55,1,1.7],minSpeed:15,hop:2.1},Cs={spin:1.15,safe:2.2,keep:.25,bolts:3,rescue:2.2},oi={roll:1.1,boxBack:2.2,tyreSpeed:66,tyreLife:7,tyreBounces:5,hornetSpeed:62,hornetLife:12,oilLife:45,airbag:9,hornRadius:15,cometTime:4.6,cometTop:66},Ql={oil:[34,9,0],airbag:[26,11,3],tyre:[22,20,6],horn:[10,10,5],nitro:[8,24,18],hornet:[0,20,20],nitro3:[0,6,28],comet:[0,0,20]},xa={easy:{speed:.865,react:1.6,drift:.5,band:.06,aggro:.35,label:"Easy"},normal:{speed:.965,react:.9,drift:.85,band:.05,aggro:.7,label:"Normal"},hard:{speed:1.012,react:.45,drift:1,band:.045,aggro:1,label:"Hard"}},ya={laps:3,countdown:3.9,points:[15,12,10,8,6,4,2,1]};var Si=(s,t=9)=>[[-118,0,s,t-.5],[0,0,s,t],[112,0,s,t]],Ei=[{id:"porto",name:"Porto Sole",blurb:"Town streets, sea cliffs and a leap over the harbour.",stars:1},{id:"cove",name:"Coconut Cove",blurb:"Flat-out on the beach, then over the lagoon.",stars:1,edge:"posts",kerb:["#16b8c8","#fff6e0"],lip:[132,217],pts:[...Si(3,9.5),[184,14,3,9.5],[240,62,3.4,9],[252,130,4,9],[212,186,4.4,9],[146,212,4.6,9],[78,234,4,9.5],[8,256,3.4,9.5],[-62,240,3.2,9],[-112,190,3.6,8.5],[-168,156,4.4,8.5],[-236,160,5,8.5],[-300,138,4.6,8.5],[-336,82,4,8.5],[-316,20,3.4,9],[-254,-8,3,9],[-184,-4,3,9]],hazards:[["crab",-62,240],["crab",-236,160]]},{id:"harvest",name:"Harvest Hills",blurb:"Rolling farmland, windmills and a river to clear.",stars:1,edge:"fence",kerb:["#e0701a","#fff6e0"],lip:[140,-203],pts:[...Si(4),[190,-12,7,8.5],[254,-58,13,8.5],[272,-130,15,8.5],[228,-188,13,9],[156,-202,11,9],[84,-206,9,9],[14,-218,8,9],[-24,-276,12,8.5],[-84,-318,17,8.5],[-152,-302,20,8.5],[-188,-242,16,8.5],[-246,-200,11,8.5],[-316,-186,13,8.5],[-362,-130,17,8.5],[-344,-62,12,8.5],[-282,-20,7,9],[-202,-2,4.5,9]],hazards:[["bale",262,-90],["bale",-120,-316],["bale",-350,-96]]},{id:"thunder",name:"Thunder Oval",blurb:"Huge banked corners under the floodlights. Never lift.",stars:1,edge:"wall",bank:7.5,kerb:["#1565ff","#ffffff"],lip:[-60,-256],boosts:3,pts:[...Si(3,12),[214,-6,3,12],[304,-48,3,12],[342,-130,3,12],[304,-214,3,12],[212,-254,3,12],[110,-256,3,12],[10,-256,3,12],[-80,-256,3,12],[-176,-258,3,12],[-274,-252,3,12],[-354,-204,3,12],[-378,-124,3,12],[-336,-46,3,12],[-246,-4,3,12],[-180,0,3,12]],hazards:[]},{id:"frost",name:"Frostbite Pass",blurb:"Icy roads, a deep ravine and snowballs the size of cars.",stars:2,edge:"snow",grip:.93,slip:.72,kerb:["#1f6fd6","#f4f8ff"],lip:[-152,-372],pts:[...Si(4),[182,-30,7,8.5],[208,-96,13,8],[180,-160,19,8],[118,-178,25,8],[54,-160,30,8],[-12,-180,34,8],[-26,-240,38,8],[18,-290,42,8],[22,-346,45,8.5],[-14,-380,46,8.5],[-84,-376,44,9],[-154,-372,41,9],[-226,-372,36,9],[-296,-366,31,9],[-350,-324,27,8.5],[-356,-256,22,8.5],[-310,-204,18,8.5],[-306,-142,14,8.5],[-340,-84,10,8.5],[-320,-24,7,8.5],[-262,2,5,9],[-190,0,4.2,9]],hazards:[["snowball",204,-120],["snowball",-14,-210],["snowball",-354,-290]]},{id:"canyon",name:"Redrock Run",blurb:"Dusty bends between giant rocks. Mind the gap.",stars:2,edge:"rocks",kerb:["#c8431c","#f7e3bd"],lip:[-176,236],pts:[...Si(5),[186,18,7,8.5],[232,76,12,8.5],[206,142,18,8.5],[136,166,23,8.5],[84,214,28,8.5],[92,284,32,8.5],[38,334,34,8.5],[-36,324,34,8.5],[-86,270,32,9],[-148,238,30,9],[-222,234,26,9],[-294,230,21,9],[-352,190,17,8.5],[-360,122,13,8.5],[-322,66,10,8.5],[-282,12,7,8.5],[-218,-8,5.5,9],[-170,-3,5,9]],hazards:[["tumble",222,50],["tumble",90,250],["tumble",-344,92]]},{id:"neon",name:"Neon Nine",blurb:"Square corners, wet streets and lights everywhere.",stars:2,edge:"rail",kerb:["#ff2f9a","#12182a"],lip:[-178,-184],pts:[...Si(4),[172,-6,4,8.5],[204,-40,4,8.5],[208,-108,6,8.5],[204,-164,9,8.5],[168,-192,11,8.5],[104,-196,12,8.5],[68,-228,12,8.5],[64,-288,10,8.5],[30,-322,9,8.5],[-34,-324,9,8.5],[-72,-290,10,8.5],[-78,-222,12,8.5],[-112,-186,13,9],[-186,-184,11,9],[-268,-183,8,9],[-318,-150,6,8.5],[-324,-88,5,8.5],[-314,-36,4,8.5],[-270,-3,4,8.5],[-188,0,4,9]],hazards:[["drone",66,-260],["drone",-322,-110]]},{id:"temple",name:"Temple Tangle",blurb:"Tight jungle bends, old stones and a broken bridge.",stars:2,edge:"stone",kerb:["#c9a227","#3d4a2c"],lip:[-148,-334],pts:[...Si(4),[176,-16,6,8.5],[214,-66,10,8],[206,-130,14,8],[152,-162,17,8],[90,-146,19,8],[40,-104,20,8],[-20,-98,21,8],[-58,-140,23,8],[-46,-200,25,8],[-4,-248,27,8],[-22,-308,27,8],[-82,-334,25,8.5],[-150,-334,22,9],[-222,-332,18,9],[-292,-320,15,9],[-340,-270,13,8.5],[-326,-206,11,8],[-286,-152,9,8],[-298,-88,7,8],[-280,-30,5,8.5],[-226,-3,4.3,9],[-174,0,4,9]],hazards:[["boulder",210,-98],["boulder",-58,-170],["boulder",-334,-238]]},{id:"hollow",name:"Hollow Manor",blurb:"Fog, full moon, and something crossing the road.",stars:3,edge:"iron",kerb:["#6a2bb8","#e9e2f5"],lip:[-206,246],pts:[...Si(5),[176,18,7,8],[222,66,11,8],[216,134,15,8],[162,176,18,8],[98,160,19,8],[44,114,18,8],[-20,102,19,8],[-62,146,21,8],[-82,206,22,8.5],[-132,242,21,9],[-200,246,18,9],[-272,246,14,9],[-336,212,11,8],[-352,146,9,8],[-322,86,7,8],[-290,28,6,8],[-236,0,5,8.5],[-178,0,5,9]],hazards:[["ghost",222,96],["ghost",70,136],["ghost",-72,176],["ghost",-350,120]]},{id:"magma",name:"Magma Mile",blurb:"A road round a volcano that has had enough.",stars:3,edge:"rocks",kerb:["#ff6a12","#1d1a1c"],lip:[60,-380],pts:[...Si(7),[190,-24,9,8.5],[244,-82,13,8.5],[256,-158,18,8.5],[226,-228,22,8.5],[222,-302,25,8.5],[172,-360,26,8.5],[96,-380,26,9],[20,-380,23,9],[-56,-378,20,9],[-126,-354,19,8.5],[-190,-322,21,8.5],[-254,-294,20,8.5],[-292,-236,17,8.5],[-280,-168,14,8.5],[-292,-98,11,8.5],[-264,-32,8.5,8.5],[-192,-2,7.2,9]],hazards:[["fire",252,-120],["fire",224,-266],["fire",-222,-308],["fire",-286,-200]]},{id:"orbit",name:"Orbit One",blurb:"Low gravity, no ground and a very long way down.",stars:3,edge:"rail",gravity:.6,gap:58,void:!0,kerb:["#35d6ff","#1a1440"],lip:[-172,262],pts:[...Si(0),[184,20,2,9],[226,78,8,8.5],[204,142,15,8.5],[136,168,21,8.5],[84,214,27,8.5],[84,282,33,8.5],[34,334,38,8.5],[-38,328,40,8.5],[-84,278,38,9],[-148,262,35,9],[-236,262,27,9],[-312,250,20,9],[-364,200,14,8.5],[-360,130,9,8.5],[-314,78,5,8.5],[-284,20,2,8.5],[-226,-4,.5,9],[-176,0,0,9]],hazards:[["asteroid",222,110],["asteroid",82,250],["asteroid",-364,164]]},{id:"snack",name:"Big Breakfast",blurb:"You are toy-sized, the milk is spilt and the cat is awake.",stars:2,edge:"sugar",kerb:["#e3126a","#fff6e0"],lip:[-112,-370],pts:[...Si(5),[184,-10,5.5,9],[244,-50,7,8.5],[264,-120,10,8.5],[230,-184,13,8.5],[162,-198,15,8.5],[102,-166,15,8.5],[46,-122,14,8.5],[-18,-122,14,8.5],[-54,-172,16,8.5],[-22,-228,18,8.5],[34,-264,19,8.5],[48,-326,19,8.5],[0,-368,18,9],[-74,-372,17,9],[-150,-370,15,9],[-230,-368,13,9],[-308,-350,12,9],[-352,-294,11,8.5],[-334,-228,10,8.5],[-276,-188,9,8.5],[-256,-128,8,8.5],[-300,-74,7,8.5],[-292,-18,6,8.5],[-232,0,5,9],[-176,0,5,9]],hazards:[["orange",262,-96],["paw",74,-142],["orange",-38,-200],["paw",-266,-160]]}],Ji=Object.fromEntries(Ei.map(s=>[s.id,s]));var Kg=[[-118,0,3,8.5],[0,0,3,9],[112,-2,3,9],[172,-22,4,8.5],[202,-72,7.5,8],[182,-126,12.5,7.5],[124,-146,17,7.5],[72,-138,20,7.5],[32,-164,23,7.5],[20,-214,26.5,7.5],[-26,-244,29,8],[-76,-224,30,8],[-98,-176,29,7.5],[-142,-150,28,7.5],[-192,-168,28.5,8],[-244,-188,27,8],[-298,-164,23,8],[-332,-106,18,8],[-346,-42,13,8],[-338,14,9.5,8.5],[-302,42,7.5,9],[-250,44,5,9.5],[-198,36,3.6,9.5],[-154,10,3,9]],Jg=2,jg=(s,t,e,i,n)=>.5*(2*t+(e-s)*n+(2*s-5*t+4*e-i)*n*n+(3*t-s-3*e+i)*n*n*n),Rt=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s));function Qg(s){let t=[],e=s.length;for(let n=0;n<e;n++)for(let r=0;r<64;r++){let a=[s[(n+e-1)%e],s[n],s[(n+1)%e],s[(n+2)%e]];t.push([0,1,2,3].map(o=>jg(a[0][o],a[1][o],a[2][o],a[3][o],r/64)))}let i=[0];for(let n=1;n<=t.length;n++){let r=t[n-1],a=t[n%t.length];i.push(i[n-1]+Math.hypot(a[0]-r[0],a[1]-r[1]))}return{fine:t,at:i,len:i[t.length]}}var _a=class{constructor(t="porto"){this.level=Ji[t]||Ji.porto,this.id=this.level.id,this.home=this.id==="porto";let{fine:e,at:i,len:n}=Qg(this.level.pts||Kg),r=Math.round(n/Jg);this.n=r,this.len=n,this.step=n/r;for(let a of["x","z","y","half","tx","tz","curve","bank","wallL","wallR","line"])this[a]=new Float32Array(r);for(let a=0,o=0;a<r;a++){let l=a*this.step;for(;i[o+1]<l;)o++;let c=e[o],h=e[(o+1)%e.length],u=(l-i[o])/(i[o+1]-i[o]);this.x[a]=c[0]+(h[0]-c[0])*u,this.z[a]=c[1]+(h[1]-c[1])*u,this.y[a]=c[2]+(h[2]-c[2])*u,this.half[a]=c[3]+(h[3]-c[3])*u}this.shape(),this.marks(),this.edges(),this.raceLine()}wrap(t){return(t%this.n+this.n)%this.n}blur(t,e){let i=new Float32Array(this.n);for(let n=0;n<this.n;n++){let r=0;for(let a=-e;a<=e;a++)r+=t[this.wrap(n+a)];i[n]=r/(2*e+1)}return i}shape(){let{n:t}=this,e=new Float32Array(t);for(let n=0;n<t;n++){let r=this.wrap(n-1),a=this.wrap(n+1),o=this.x[a]-this.x[r],l=this.z[a]-this.z[r],c=Math.hypot(o,l);this.tx[n]=o/c,this.tz[n]=l/c}for(let n=0;n<t;n++){let r=this.wrap(n-1),a=this.wrap(n+1);e[n]=(this.tx[r]*this.tz[a]-this.tz[r]*this.tx[a])/(2*this.step)}this.curve=this.blur(e,3),this.y=this.blur(this.y,5);let i=this.blur(e,9);for(let n=0;n<t;n++)this.bank[n]=Math.max(-.1,Math.min(.1,-i[n]*2.6))*(this.level.bank?this.level.bank/2.6:1)}near(t,e){let i=1e9,n=0;for(let r=0;r<this.n;r++){let a=(this.x[r]-t)**2+(this.z[r]-e)**2;a<i&&(i=a,n=r)}return n*this.step}plan(){let t=this.level;this.start=this.near(20,0),this.lip=Math.round(this.near(...t.lip)/this.step)*this.step;let e=t.gap||42;this.land=this.lip+Math.round(e/this.step)*this.step,this.gallery=[-999,-999],this.town=[-999,-999];let i=(o,l)=>{let c=9,h=o;for(let u=o;u<l;u+=4){let d=0;for(let f=-8;f<=22;f+=6)d=Math.max(d,Math.abs(this.get("curve",u+f)));d<c-1e-4&&(c=d,h=u)}return h},n=o=>o<this.lip-70||o>this.land+30;this.pads=[[this.lip-25,0,9]];let r=t.boosts||2,a=this.start+130;for(let o=0;o<r+2;o++){let l=a+(this.len-a-60)*o/(r+2),c=i(l,l+(this.len-a)/(r+2)-50);n(c)&&this.pads.push([c,o%2?3.2:-3.2,3.2])}this.pads=this.pads.map(([o,l,c])=>({s:o,d:l,w:c,len:9})),this.boxRows=[this.start+76];for(let o of[.34,.56,.78]){let l=this.len*o;for(;!n(l)||this.pads.some(c=>Math.abs(c.s-l)<24);)l+=10;this.boxRows.push(l)}this.boxRows.push(this.land+46),this.bolts=[];for(let o=0;o<9;o++){let l=this.start+30+(this.len-200)*o/9;if(!n(l+15)||!n(l-30))continue;let c=this.get("curve",l+12),h=Math.abs(c)>.008?Math.sign(c)*4.2:o%2?4:-4;for(let u=0;u<6;u++)this.bolts.push([l+u*5,Math.abs(c)>.008?h:h*(1-u/2.5)])}this.hazards=(t.hazards||[]).map(([o,l,c],h)=>({kind:o,s:this.near(l,c),phase:h*2.1}))}marks(){if(!this.home)return this.plan(),this.ramp();this.hazards=[],this.start=this.near(20,0),this.lip=this.near(-284,43.5),this.land=this.lip+42-42%this.step,this.gallery=[this.near(-322,-128),this.near(-345,-28)],this.town=[this.near(196,-100),this.near(20,-200)],this.pads=[[this.lip-25,0,9],[this.near(-60,0),-3.5,3.2],[this.near(-172,-160),3.5,3.2],[this.near(160,-140),-3,3],[this.near(-50,-240),0,3.2]].map(([i,n,r])=>({s:i,d:n,w:r,len:9})),this.boxRows=[this.near(92,0),this.near(52,-148),this.near(-118,-160),this.near(-262,-184),this.land+42];let t=[],e=(i,n,r,a)=>{for(let o=0;o<n;o++)t.push([i+o*5,r+(a-r)*o/(n-1)])};e(this.near(50,0),6,4,4),e(this.near(190,-50),7,-5,-5),e(this.near(100,-144),6,3,-3),e(this.near(10,-230),6,-4,-4),e(this.near(-88,-200),6,4,4),e(this.near(-210,-176),6,0,4),e(this.near(-340,-70),7,-4,4),e(this.near(-160,14),6,-4,2),this.bolts=t,this.ramp()}ramp(){let t=Math.round(this.lip/this.step),e=this.y[this.wrap(t)];for(let i=-14;i<=0;i++){let n=(i+14)/14;this.y[this.wrap(t+i)]=this.y[this.wrap(t+i)]*(1-n)+e*n+4.1*n*n}for(let i=t-24;i<t+Math.round((this.land-this.lip)/this.step)+23;i++)this.bank[this.wrap(i)]*=0}edges(){for(let t=0;t<this.n;t++){let e=t*this.step,i=this.half[t],n=this.curve[t],r=e>this.town[0]&&e<this.town[1],a=e>this.gallery[0]-14&&e<this.gallery[1]+14,o=e>this.lip-40&&e<this.land+30,l=r?2.2:5.5,c=l;this.home||(l=c={snow:4.5,rocks:4.5,rail:2.4,stone:3,iron:3.4,sugar:3.6,wall:3}[this.level.edge]??5,n<-.012&&(l+=1.2),n>.012&&(c+=1.2)),a?l=c=1.6:o?l=c=.9:this.home&&(n<-.012&&(l+=1.5),n>.012&&(c+=1.5)),(e<190||e>this.len-110)&&(l=3.2,c=2.4),this.wallL[t]=i+l,this.wallR[t]=i+c}this.wallL=this.blur(this.wallL,5),this.wallR=this.blur(this.wallR,5)}raceLine(){let{n:t}=this,e=new Float32Array(t),i=new Float32Array(t),n=new Float32Array(t);for(let r=0;r<900;r++){for(let a=0;a<t;a++)i[a]=this.x[a]-this.tz[a]*e[a],n[a]=this.z[a]+this.tx[a]*e[a];for(let a=0;a<t;a++){let l=this.wrap(a-4),c=this.wrap(a+4),h=(i[l]+i[c])/2-i[a],u=(n[l]+n[c])/2-n[a],d=this.half[a]-2.2;e[a]=Math.max(-d,Math.min(d,e[a]+.45*(-this.tz[a]*h+this.tx[a]*u)))}}this.line=this.blur(e,3)}get(t,e){let i=e/this.step,n=Math.floor(i),r=i-n,a=this[t];return a[this.wrap(n)]*(1-r)+a[this.wrap(n+1)]*r}mod(t){return(t%this.len+this.len)%this.len}gap(t,e){let i=this.mod(t-e);return i>this.len/2?i-this.len:i}inGap(t){let e=this.mod(t);return e>this.lip&&e<this.land}point(t,e=0){let i=this.get("tx",t),n=this.get("tz",t);return{x:this.get("x",t)-n*e,z:this.get("z",t)+i*e,tx:i,tz:n,y:this.height(t,e)}}height(t,e){return this.get("y",t)+this.get("bank",t)*e}ground(t,e){return this.inGap(t)?-60:this.height(t,e)}yaw(t){return Math.atan2(this.get("tx",t),this.get("tz",t))}project(t,e,i){let n=Math.round(i/this.step),r=1e9,a=n;for(let h=n-9;h<=n+9;h++){let u=this.wrap(h),d=(this.x[u]-t)**2+(this.z[u]-e)**2;d<r&&(r=d,a=h)}let o=a*this.step;for(let h=0;h<2;h++){let u=this.get("tx",o),d=this.get("tz",o);o+=(t-this.get("x",o))*u+(e-this.get("z",o))*d}let l=this.get("tx",o),c=this.get("tz",o);return{s:this.mod(o),d:-(t-this.get("x",o))*c+(e-this.get("z",o))*l}}};var vn=[{id:"zizi",name:"Zizi",animal:"Fennec fox",body:"corsa",car:"Saetta GT",number:7,paint:["#d3120f","#fff4df","#ffc21a"],top:4,accel:3,grip:3,weight:2,line:"Never brakes. Rarely apologises."},{id:"otto",name:"Otto",animal:"Brown bear",body:"hammer",car:"Hammer 427",number:27,paint:["#f07a08","#15171c","#ffffff"],top:5,accel:2,grip:2,weight:5,line:"Big paws, bigger engine."},{id:"pesto",name:"Pesto",animal:"Tree frog",body:"pike",car:"Pike RS",number:64,paint:["#12a150","#f6f2e4","#ffe14a"],top:2,accel:5,grip:5,weight:1,line:"Sticks to every corner."},{id:"duke",name:"Duke",animal:"Bulldog",body:"baron",car:"Baron 250",number:12,paint:["#0b4a3a","#f3c13a","#f5ecd2"],top:4,accel:3,grip:2,weight:4,line:"Old money, old grudges."},{id:"nami",name:"Nami",animal:"Shark",body:"vanta",car:"Vanta LM",number:1,paint:["#1565ff","#eaf3ff","#ff3d2e"],top:5,accel:2,grip:3,weight:3,line:"Smells a slipstream a mile off."},{id:"mochi",name:"Mochi",animal:"Tiger",body:"kaze",car:"Kaze R",number:86,paint:["#f4f5f7","#e3122c","#15171c"],top:3,accel:4,grip:4,weight:2,line:"Sideways is a direction."},{id:"flip",name:"Flip",animal:"Penguin",body:"corsa",car:"Saetta Notte",number:99,paint:["#1b1d24","#16d3d8","#ff8a1f"],top:3,accel:4,grip:3,weight:2,line:"Still cannot fly. Keeps trying."},{id:"ruby",name:"Ruby",animal:"Red panda",body:"kaze",car:"Kaze Rosa",number:55,paint:["#ff4fa0","#ffffff","#4a1d8f"],top:3,accel:3,grip:5,weight:2,line:"Sweet until the lights go out."}],hr=Object.fromEntries(vn.map(s=>[s.id,s])),ur=(s,t)=>1+(s-3)*t;var dr=(s,t,e)=>Math.max(t,Math.min(e,s)),nu=()=>({throttle:0,brake:0,steer:0,drift:!1,item:!1,back:!1}),Is=class{constructor(t,e,i,n){Object.assign(this,{track:t,who:e,slot:i,emit:n,id:i});let r=t.level;this.g=re.gravity*(r.gravity||1),this.ice=r.slip||1,this.topMul=ur(e.top,.016),this.accMul=ur(e.accel,.09),this.gripMul=ur(e.grip,.045)*(r.grip||1),this.mass=ur(e.weight,.16);let a=t.start-7-i*5.2,o=i%2?3.3:-3.3;this.input=nu(),this.place(a,o),this.prog=-7-i*5.2,this.rank=i+1,Object.assign(this,{lap:0,laps:[],lapStart:0,done:0,bolts:0,item:null,count:0,roll:0,wrong:0,airTime:0,trick:0,stuck:0,falls:0,hits:0,best:this.prog})}place(t,e){let i=this.track.point(t,e);Object.assign(this,{x:i.x,z:i.z,y:i.y,s:this.track.mod(t),d:e,yaw:this.track.yaw(t),v:0,vy:0,px:0,pz:0,air:!1,drift:0,charge:0,slide:0,steer:0,rate:0,boost:0,boostPow:0,spin:0,safe:0,airbag:0,comet:0,draft:0,rescue:0,level:0,pressed:!1,slopeV:0,rough:!1})}get hx(){return Math.sin(this.yaw)}get hz(){return Math.cos(this.yaw)}addBoost(t,e){t>this.boost&&(this.boost=t,this.boostPow=Math.max(this.boostPow,t)),this.emit("boost",this,{kind:e,t})}hit(t,e){if(this.safe>0||this.comet>0||this.rescue>0||this.done)return!1;if(this.airbag>0)return this.airbag=0,this.safe=.6,this.emit("airbag",this),!1;this.spin=Cs.spin,this.safe=Cs.safe,this.v*=Cs.keep,this.boost=0,this.endDrift(!1),this.hits++;let i=Math.min(this.bolts,Cs.bolts);return this.bolts-=i,this.emit("hit",this,{kind:t,by:e,lost:i}),!0}endDrift(t){t&&this.level>0&&this.addBoost(Rs.boosts[this.level-1],"drift"+this.level),this.drift=0,this.charge=0,this.level=0}update(t=Ne){for(let i of["safe","airbag","spin","boost","comet"])this[i]=Math.max(0,this[i]-t);if(this.rescue>0)return this.doRescue(t);let e=this.spin>0?nu():this.input;this.turnWheel(e.steer,t),this.doDrift(e,t),this.doSpeed(e,t),this.doTurn(t),this.move(t),this.doHeight(t),this.doWalls()}turnWheel(t,e){t*this.steer<0&&(this.steer*=.6);let i=Math.abs(t)<Math.abs(this.steer)?re.back:Math.abs(this.steer)<.55?re.first*(this.bite||1):re.rest*(this.bite||1);this.steer+=dr(t-this.steer,-i*e,i*e)}doRescue(t){this.rescue-=t,this.rescue<=0&&(this.place(this.track.land+7,dr(this.d,-4,4)),this.safe=2,this.emit("back",this))}doDrift(t,e){let i=t.drift&&!this.pressed;if(this.pressed=t.drift,i&&this.air&&!this.trick&&this.airTime>.06&&(this.trick=Math.abs(t.steer)>.3?Math.sign(t.steer):1,this.emit("trick",this)),i&&!this.air&&this.v>Rs.minSpeed&&!this.spin&&(this.vy=Rs.hop*(this.track.level.gravity||1),this.air=!0,this.airTime=0,this.hopped=!0,this.emit("hop",this)),!this.drift&&t.drift&&Math.abs(t.steer)>.3&&this.v>Rs.minSpeed&&!this.trick&&(!this.air||this.hopped)&&(this.drift=Math.sign(t.steer),this.charge=0,this.level=0,this.emit("drift",this)),!this.drift)return;if(!t.drift||this.v<11)return this.endDrift(t.drift===!1&&this.v>=11);this.air||(this.charge+=e*(.72+.42*this.steer*this.drift));let n=Rs.levels.filter(r=>this.charge>=r).length;n>this.level&&(this.level=n,this.emit("charge",this,{level:n}))}topSpeed(){let t=(re.top+this.bolts*re.bolt)*this.topMul*(this.pace||1);return this.comet>0?66:this.boost>0?di.top+this.bolts*.15:(this.rough?t*=re.offroad:this.onKerb&&(t*=re.kerb),t)}doSpeed(t,e){let i=this.topSpeed(),n=this.boost>0||this.comet>0;if(this.boost<=0&&(this.boostPow=0),this.air&&!n){this.v-=1.5*e;return}if(n)this.v=Math.min(i,this.v+di.accel*e);else if(t.brake>0&&this.v>.5)this.v=Math.max(0,this.v-re.brake*t.brake*e);else if(t.brake>0)this.v=Math.max(-re.reverse,this.v-14*e);else if(t.throttle>0){let r=1-Math.max(0,this.v)/(i+.01);r>0&&(this.v+=re.accel*this.accMul*t.throttle*Math.min(1,.16+r*1.25)*e)}else this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),re.drag*e);this.v>i&&(this.v=Math.max(i,this.v-(this.rough?34:15)*e)),Math.abs(this.steer)>.6&&!this.drift&&!n&&this.v>30&&(this.v-=1.5*e/this.gripMul)}turnRate(){let t=Math.abs(this.v),e=this.gripMul;if(this.drift)return this.drift*Math.max(.05,re.driftBase+re.driftAdd*this.steer*this.drift)*(this.sens||1)*e*Math.min(1,t/26);let i=dr((t-10)/26,0,1);return this.steer*(this.sens||1)*(re.steerLow+(re.steer-re.steerLow)*i)*e*Math.min(1,t/8)*(this.v<0?-1:1)}helping(){if(!this.assist||this.drift||this.spin>0||this.v<10)return 0;let t=this.track,e=t.get("curve",this.s+this.v*.12)*this.v,i=t.get("tx",this.s+4),n=t.get("tz",this.s+4),r=Math.atan2(this.hx*n-this.hz*i,this.hx*i+this.hz*n);if(Math.abs(r)>1)return 0;let a=e*this.input.steer<0?0:1,o=1-Math.min(1,Math.abs(this.input.steer)*1.6);return e*re.helpGrip*a*(.35+.65*o)+dr(r*re.help,-.5,.5)*o}doTurn(t){let e=(this.turnRate()+this.helping())*(this.air&&!this.hopped?.35:1);this.rate+=(e-this.rate)*(1-Math.exp(-t*re.settle*this.ice*this.ice)),Math.abs(this.v)<1&&(this.rate=e),this.yaw-=this.rate*t;let i=this.drift?this.drift*(.42+.16*this.steer*this.drift):dr(e*.07,-.12,.12);this.slide+=(i-this.slide)*Math.min(1,t*6.5)}move(t){this.ox=this.x,this.oz=this.z,this.x+=(this.hx*this.v+this.px)*t,this.z+=(this.hz*this.v+this.pz)*t;let e=Math.exp(-t*5);if(this.px*=e,this.pz*=e,this.air&&!this.hopped&&this.airTime>.15&&Math.abs(this.d)>4.5){let o=(Math.abs(this.d)-4.5)*Math.sign(this.d)*t*2.2,l=this.track.get("tx",this.s),c=this.track.get("tz",this.s);this.x+=c*o,this.z-=l*o}let i=this.track.project(this.x,this.z,this.s),n=this.track.gap(i.s,this.s);this.prog+=n,this.s=i.s,this.d=i.d;let r=this.track.get("half",i.s),a=Math.abs(i.d)-r;this.rough=a>.9&&!this.air,this.onKerb=a>-.3&&a<=.9&&!this.air}doHeight(t){let e=this.track.ground(this.s,this.d);if(!this.air){let i=(e-this.y)/t,n=this.slopeV-this.g*t;i<n-2.2-(this.track.level.gravity&&Math.abs(this.track.gap(this.track.lip,this.s))>8?60:0)?(this.air=!0,this.hopped=!1,this.airTime=0,this.vy=Math.min(13,this.slopeV)*(this.track.level.gravity?.66:1),this.emit("fly",this)):(this.y=e,this.slopeV+=(i-this.slopeV)*.5)}if(this.air){if(this.airTime+=t,this.vy-=this.g*t,this.y+=this.vy*t,this.y<(this.track.home?-.6:this.track.height(this.s,0)-12)){this.falls++,this.emit("splash",this),this.rescue=Cs.rescue,this.v=0,this.endDrift(!1),this.trick=0,this.air=!1;return}this.y<=e&&e>-50&&this.landed(e)}}landed(t){if(this.y<t-2.5){this.y-=30;return}let e=-this.vy;this.y=t,this.air=!1,this.vy=0,this.slopeV=0,this.airTime>.35&&(this.emit("land",this,{hard:e,time:this.airTime}),this.trick&&this.addBoost(di.trick*Math.min(1.8,.6+this.airTime),"trick")),this.trick=0,this.hopped=!1}doWalls(){if(this.rescue>0)return;let t=this.track,e=this.d>0?t.get("wallR",this.s):t.get("wallL",this.s),i=Math.abs(this.d)-(e-1.05);if(i<=0)return;let n=Math.sign(this.d),r=t.get("tx",this.s),a=t.get("tz",this.s),o=-a*n,l=r*n;this.x-=o*i,this.z-=l*i,this.d-=n*i;let c=(this.hx*o+this.hz*l)*this.v+this.px*o+this.pz*l;if(c<.5)return;let h=Math.sign(this.hx*r+this.hz*a)||1,u=Math.atan2(r*h,a*h),d=Math.atan2(Math.sin(u-this.yaw),Math.cos(u-this.yaw));this.yaw+=d*(c>8?.4:.12),this.rate*=.5,this.v*=1-Math.min(.34,Math.max(0,c-2)*.013);let f=Math.min(8,c*.42);this.px=-o*f,this.pz=-l*f,c>12&&this.endDrift(!1),c>2.5&&this.emit("wall",this,{into:c,nx:o,nz:l})}};var tc=Object.keys(Ql);function tv(s,t,e=iu){let i=e>1?(s-1)/(e-1):0,n=tc.map(a=>{let[o,l,c]=Ql[a];return i<.5?o+(l-o)*i*2:l+(c-l)*(i-.5)*2}),r=t()*n.reduce((a,o)=>a+o,0);for(let a=0;a<tc.length;a++)if(r-=n[a],r<=0)return tc[a];return"nitro"}var Ma=class{constructor(t){this.race=t,this.shots=[],this.oils=[],this.next=1;let e=t.track;this.boxes=e.boxRows.flatMap(i=>{let n=e.get("half",i);return[-.66,-.22,.22,.66].map(r=>({s:e.mod(i),d:r*n,off:0,...this.at(i,r*n)}))}),this.bolts=e.bolts.map(([i,n])=>({s:e.mod(i),d:n,off:0,...this.at(i,n)}))}at(t,e){let i=this.race.track.point(t,e);return{x:i.x,y:i.y,z:i.z}}update(t){for(let e of this.boxes)e.off=Math.max(0,e.off-t);for(let e of this.bolts)e.off=Math.max(0,e.off-t);for(let e of this.race.cars)e.rescue>0||(this.collect(e),this.pads(e),this.rollItem(e,t));this.moveShots(t),this.checkOil(t)}collect(t){let{race:e}=this;for(let i of this.boxes)!i.off&&Math.abs(i.x-t.x)<2&&Math.abs(i.z-t.z)<2&&Math.abs(i.y-t.y)<2.6&&(i.off=oi.boxBack,e.emit("box",t,{x:i.x,y:i.y,z:i.z}),!t.item&&t.roll<=0&&!t.done&&(t.roll=oi.roll));for(let i of this.bolts)!i.off&&Math.abs(i.x-t.x)<1.7&&Math.abs(i.z-t.z)<1.7&&Math.abs(i.y-t.y)<2&&(i.off=9,t.bolts<re.maxBolts&&t.bolts++,e.emit("bolt",t))}pads(t){if(!t.air)for(let e of this.race.track.pads)Math.abs(this.race.track.gap(t.s,e.s))<e.len/2&&Math.abs(t.d-e.d)<e.w&&(t.padAt!==e||t.boost<.4)&&(t.padAt=e,t.addBoost(e.w>6?di.leap:di.pad,"pad"))}rollItem(t,e){t.roll<=0||(t.roll-=e,!(t.roll>0)&&(t.item=this.race.solo?"nitro":tv(t.rank,this.race.rnd,this.race.cars.length),t.count=t.item==="nitro3"?3:1,t.itemAge=0,this.race.emit("item",t,{item:t.item})))}use(t,e){if(!t.item||t.spin>0||t.rescue>0||t.done)return;let i=t.item,{race:n}=this;--t.count<=0&&(t.item=null),n.emit("use",t,{item:i}),i==="nitro"||i==="nitro3"?t.addBoost(di.nitro,"nitro"):i==="airbag"?t.airbag=oi.airbag:i==="comet"?(t.comet=oi.cometTime,t.endDrift(!1)):i==="horn"?this.horn(t):i==="oil"?this.oils.push({id:this.next++,...this.at(t.s,t.d),s:t.s,d:t.d,x:t.x-t.hx*3.4,z:t.z-t.hz*3.4,life:oi.oilLife,by:t,arm:.5}):this.shoot(t,i,e)}shoot(t,e,i){let n=i&&e==="tyre"?-1:1;this.shots.push({id:this.next++,kind:e,by:t,x:t.x+t.hx*3*n,z:t.z+t.hz*3*n,y:t.y+.5,yaw:t.yaw+(n<0?Math.PI:0),s:t.s,d:t.d,life:e==="tyre"?oi.tyreLife:oi.hornetLife,left:oi.tyreBounces,age:0,target:e==="hornet"?this.race.ahead(t):null})}horn(t){for(let e of this.race.cars)if(e!==t&&Math.hypot(e.x-t.x,e.z-t.z)<oi.hornRadius){let i=e.x-t.x,n=e.z-t.z,r=Math.hypot(i,n)||1;e.hit("horn",t)&&(e.px+=i/r*12,e.pz+=n/r*12)}this.shots=this.shots.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)>oi.hornRadius||(this.race.emit("pop",null,{x:e.x,y:e.y,z:e.z}),!1))}moveShots(t){let e=this.race.track;for(let i of this.shots){i.life-=t,i.age+=t;let n=i.kind==="tyre"?oi.tyreSpeed:oi.hornetSpeed;i.kind==="hornet"&&this.steerHornet(i,t),i.x+=Math.sin(i.yaw)*n*t,i.z+=Math.cos(i.yaw)*n*t;let r=e.project(i.x,i.z,i.s);i.s=r.s,i.d=r.d;let a=e.ground(i.s,i.d);i.y=i.kind==="hornet"?Math.max(a,e.height(i.s,i.d))+1.3:a<-50?i.y-9*t:a+.45,i.y<e.height(i.s,i.d)-9&&(i.life=0),i.kind==="tyre"&&this.bounce(i),this.strike(i)}this.shots=this.shots.filter(i=>i.life>0)}steerHornet(t,e){let i=this.race.track,n=t.target,r;if(n&&!n.done&&i.gap(n.s,t.s)<26&&i.gap(n.s,t.s)>-8)r=Math.atan2(n.x-t.x,n.z-t.z);else{let o=i.point(t.s+14,i.get("line",t.s+14));r=Math.atan2(o.x-t.x,o.z-t.z)}let a=Math.atan2(Math.sin(r-t.yaw),Math.cos(r-t.yaw));t.yaw+=Math.max(-5*e,Math.min(5*e,a))}bounce(t){let e=this.race.track,i=(t.d>0?e.get("wallR",t.s):e.get("wallL",t.s))-.5;if(Math.abs(t.d)<i)return;let n=Math.sign(t.d),r=e.yaw(t.s),a=Math.atan2(Math.sin(t.yaw-r),Math.cos(t.yaw-r)),o=e.point(t.s,n*(i-.1));t.yaw=r-a,t.x=o.x,t.z=o.z,t.d=n*i,t.left--,this.race.emit("bounce",null,{x:t.x,y:t.y,z:t.z}),t.left<0&&(t.life=0,this.race.emit("pop",null,{x:t.x,y:t.y,z:t.z}))}strike(t){for(let e of this.race.cars)e===t.by&&t.age<.6||e.rescue>0||t.life<=0||Math.hypot(e.x-t.x,e.z-t.z)<1.9&&Math.abs(e.y-t.y)<2.6&&(e.hit(t.kind,t.by),t.life=0,this.race.emit("pop",e,{x:t.x,y:t.y,z:t.z}))}checkOil(t){for(let e of this.oils){e.life-=t,e.arm-=t;for(let i of this.race.cars)e.life>0&&!i.air&&!i.rescue&&(i!==e.by||e.arm<=0)&&Math.hypot(i.x-e.x,i.z-e.z)<1.9&&(i.hit("oil",e.by),e.life=0)}this.oils=this.oils.filter(e=>e.life>0)}};var Ps=(s,t,e)=>Math.max(t,Math.min(e,s)),ev=s=>Math.atan2(Math.sin(s),Math.cos(s)),fr=class{constructor(t,e,i){this.race=t,this.car=e,this.lv=xa[i];let n=t.rnd;this.lane=(n()-.5)*2.6,this.skill=this.lv.drift*(.8+n()*.3),this.mood=1-e.slot*.004+(n()-.5)*.02,this.wait=1+n()*2,this.shift=0,this.driftFor=0,this.startBoost=n()<this.lv.drift*.75,this.wander=n()*9}update(t){let e=this.car,i=this.race.track,n=e.input;n.item=!1,n.back=!1,n.brake=0,n.throttle=1,e.pace=this.pace(),this.wander+=t*.35,this.dodge(t);let r=9+Math.max(0,e.v)*.42,a=e.s+r,o=i.get("half",a)-1.7,l=this.jumping()?Ps(e.d,-4,4)*.7:Ps(i.get("line",a)*.9+this.lane+Math.sin(this.wander)*.9+this.shift,-o,o),c=i.point(a,l),h=-ev(Math.atan2(c.x-e.x,c.z-e.z)-e.yaw),u=h*2*Math.max(8,e.v)/r;this.steer(u,t),this.unstick(t),this.useItem(t)}jumping(){let t=this.race.track.gap(this.race.track.lip,this.car.s);return t>-50&&t<55}pace(){let t=this.race.human,e=this.car;if(!t||t.done)return this.lv.speed*this.mood;let i=Ps((t.prog-e.prog)/110,-1,1);return this.lv.speed*this.mood*(1+i*this.lv.band)}steer(t,e){let i=this.car,n=i.input,r=i.gripMul,a=re.steer*r;if(i.drift){this.driftFor+=e,n.steer=Ps((t*i.drift/r-re.driftBase)/re.driftAdd,-1,1)*i.drift,(t*i.drift<.36||this.driftFor>3.4||this.jumping())&&(n.drift=!1);return}n.steer=Ps(t/a,-1,1),n.drift=!1,this.driftFor=0,Math.abs(t)>a*.64&&i.v>24&&!i.air&&!this.jumping()&&this.race.rnd()<this.skill*.12?n.drift=!0:Math.abs(t)>a*1.5&&i.v>30&&(n.brake=.5),i.air&&!i.hopped&&i.airTime>.2&&!i.trick&&this.race.rnd()<this.skill*.04&&(n.drift=!0)}dodge(t){let e=this.car,i=this.race.track,n=0;for(let r of this.race.cars){if(r===e||r.rescue>0)continue;let a=i.gap(r.s,e.s);a>1&&a<15&&Math.abs(r.d-e.d)<2.4&&r.v<e.v+1&&(n+=(e.d>=r.d?1:-1)*2.8)}for(let r of this.race.items.oils){let a=i.gap(r.s,e.s);a>1&&a<32&&Math.abs(r.d-e.d)<2.2&&(n+=(e.d>=r.d?1:-1)*3.2)}for(let r of this.race.hazards.list){let a=i.gap(r.s,e.s);r.live&&a>1&&a<36&&Math.abs(r.d-e.d)<3.4&&(n+=(e.d>=r.d?1:-1)*3.6)}this.shift+=(Ps(n,-4,4)-this.shift)*Math.min(1,t*3)}unstick(t){let e=this.car;this.race.time<1||e.spin>0||e.rescue>0||(e.stuck=e.v<4?e.stuck+t:0,e.stuck>1.2&&(e.input.brake=1,e.input.throttle=0,e.input.steer*=-1,e.stuck>2.2&&(e.stuck=-1)))}useItem(t){let e=this.car,i=this.race,n=i.track;if(!e.item){this.wait=this.lv.react*(.5+i.rnd()*1.8);return}if(this.wait-=t,this.wait>0)return;let r=Math.abs(n.get("curve",e.s+20)),a=l=>n.gap(l.s,e.s),o=!1;e.item.startsWith("nitro")?o=r<.008||e.v<24:e.item==="tyre"?o=i.cars.some(l=>l!==e&&a(l)>4&&a(l)<30&&Math.abs(l.d-e.d)<2.5&&r<.01)&&i.rnd()<this.lv.aggro*.2:e.item==="hornet"?o=e.rank>1&&i.rnd()<this.lv.aggro*.03:e.item==="oil"?o=i.cars.some(l=>l!==e&&a(l)<-4&&a(l)>-24)&&i.rnd()<this.lv.aggro*.1:e.item==="horn"?o=i.cars.some(l=>l!==e&&Math.abs(a(l))<10)&&i.rnd()<this.lv.aggro*.06:o=i.rnd()<.03,o&&(e.input.item=!0,this.wait=this.lv.react+i.rnd())}};var su={snowball:{r:2.1,rate:.55},tumble:{r:1.4,rate:.9,soft:!0},bale:{r:1.6,rate:.5,soft:!0},boulder:{r:1.9,rate:.6},ghost:{r:1.5,rate:.75},crab:{r:1.5,rate:.6},drone:{r:1.4,rate:.85},asteroid:{r:1.9,rate:.45},orange:{r:1.9,rate:.6},paw:{r:2.6,jet:!0},fire:{r:1.9,jet:!0}},ba=class{constructor(t){this.race=t,this.list=t.track.hazards.map((e,i)=>({...e,...su[e.kind],id:i,d:0,live:!su[e.kind].jet,heat:0,roll:0,side:i%2?1:-1})),this.update(0)}update(t){let e=this.race.track,i=Math.max(0,this.race.time);for(let n of this.list){let r=e.get("half",n.s)-.6;if(n.jet){let o=(i*.3+n.phase*.37)%1;n.heat=o<.5?0:o<.62?(o-.5)/.12*.3:o<.94?1:0,n.live=n.heat>.9,n.d=n.side*r*.45*(Math.floor(i*.3+n.phase*.37)%2?1:-1)}else{let o=n.d;n.d=Math.sin(i*n.rate+n.phase)*r,n.roll+=(n.d-o)/n.r,n.way=Math.sign(n.d-o)||1}let a=e.point(n.s,n.d);if(n.x=a.x,n.y=a.y,n.z=a.z,!!n.live){for(let o of this.race.cars)if(!(o.rescue>0||o.y-n.y>2.2||Math.hypot(o.x-n.x,o.z-n.z)>n.r+.7)){if(o.comet>0){this.race.emit("smash",o,{kind:n.kind,x:n.x,y:n.y,z:n.z}),n.phase+=1.5;continue}if(n.soft){if(this.race.time-(o.softAt||-9)<1.2)continue;o.softAt=this.race.time,o.v*=.72,o.px+=(o.x-n.x)*2,o.pz+=(o.z-n.z)*2,this.race.emit("smash",o,{kind:n.kind,x:n.x,y:n.y,z:n.z})}else o.hit(n.kind,null)}}}}};function ec(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var iv={},wa=(s="porto")=>iv[s]||=new _a(s),xn=class{constructor({player:t="zizi",level:e="normal",seed:i=1,solo:n=!1,assist:r=!1,laps:a=ya.laps,demo:o=!1,track:l="porto"}={}){this.track=wa(l),this.rnd=ec(i),this.level=e,this.solo=n,this.laps=a,this.time=-ya.countdown,this.events=[],this.over=!1,this.demo=o,this.beat=4,this.held=0;let c=vn.filter(u=>u.id!==t);for(let u=c.length-1;u>0;u--){let d=Math.floor(this.rnd()*(u+1));[c[u],c[d]]=[c[d],c[u]]}let h=n?[hr[t]]:[...c.slice(0,5),hr[t],...c.slice(5)];this.cars=h.map((u,d)=>new Is(this.track,u,d,(f,g,v)=>this.emit(f,g,v))),this.human=o?null:this.cars.find(u=>u.who.id===t),this.focus=this.human||this.cars[this.cars.length-3]||this.cars[0],this.human&&(this.human.assist=r),this.items=new Ma(this),this.hazards=new ba(this),this.brains=this.cars.filter(u=>u!==this.human).map(u=>new fr(this,u,e)),this.order=[...this.cars]}emit(t,e,i){this.events.push({type:t,car:e,...i})}drain(){let t=this.events;return this.events=[],t}ahead(t){return this.order[this.order.indexOf(t)-1]||null}takeOver(){this.human&&!this.auto&&(this.human.assist=!1,this.human.sens=this.human.bite=1,this.auto=new fr(this,this.human,"normal"),this.auto.wait=99)}update(t){let e=this.time;if(this.time+=Ne,this.human&&t&&!this.auto&&Object.assign(this.human.input,t),this.time<0)return this.countdown(t);e<0&&this.launch();for(let i of this.brains)i.update(Ne);this.auto&&(this.auto.update(Ne),this.human.input.item=!1);for(let i of this.cars)i.input.item&&this.items.use(i,i.input.back),i.input.item=!1;for(let i of this.cars)i.update(Ne);this.bumps(),this.items.update(Ne),this.hazards.update(Ne),this.slipstream(),this.laptimes(),this.rankings(),this.wrongWay()}countdown(t){let e=Math.ceil(-this.time);e<this.beat&&e<=3&&(this.beat=e,this.emit("beep",null,{n:e})),this.held=t?.throttle>0?this.held+Ne:0}launch(){this.emit("go");for(let t of this.brains)t.startBoost&&t.car.addBoost(di.start*(.5+this.rnd()*.5),"start");this.human&&(this.held>.15&&this.held<1.25?this.human.addBoost(di.start,"start"):this.held>2.6&&(this.human.spin=.9,this.emit("flood",this.human)))}bumps(){let t=re.radius*2;for(let e=0;e<this.cars.length;e++)for(let i=e+1;i<this.cars.length;i++){let n=this.cars[e],r=this.cars[i];if(n.rescue>0||r.rescue>0||Math.abs(n.y-r.y)>1.6)continue;let a=r.x-n.x,o=r.z-n.z,l=Math.hypot(a,o);if(l>=t||l<1e-4)continue;let c=a/l,h=o/l,u=r.mass/(n.mass+r.mass),d=t-l;n.x-=c*d*u,n.z-=h*d*u,r.x+=c*d*(1-u),r.z+=h*d*(1-u),n.comet>0&&r.hit("comet",n),r.comet>0&&n.hit("comet",r);let f=(n.hx*n.v-r.hx*r.v)*c+(n.hz*n.v-r.hz*r.v)*h;if(f<.4)continue;let g=Math.min(8,2.2+f*.5);n.px-=c*g*u*1.5,n.pz-=h*g*u*1.5,r.px+=c*g*(1-u)*1.5,r.pz+=h*g*(1-u)*1.5,f>1.5&&this.time-(n.bumpAt||-9)>.25&&(n.bumpAt=this.time,this.emit("bump",n,{other:r,rel:f,x:n.x+c*l/2,y:n.y+.5,z:n.z+h*l/2}))}}slipstream(){for(let t of this.cars){let e=t.v>28&&!t.boost&&!t.spin&&this.cars.some(i=>{if(i===t||i.v<24)return!1;let n=i.x-t.x,r=i.z-t.z,a=n*t.hx+r*t.hz,o=Math.abs(n*t.hz-r*t.hx);return a>3&&a<17&&o<1.5});t.drafting=e,t.draft=e?t.draft+Ne:Math.max(0,t.draft-Ne*2),t.draft>1.35&&(t.draft=0,t.addBoost(di.draft,"draft"))}}laptimes(){for(let t of this.cars){let e=Math.floor(t.prog/this.track.len)+1;t.done||e<=t.lap||(t.lap>0&&t.laps.push(this.time-t.lapStart),t.lap=e,t.lapStart=e===1?0:this.time,e>this.laps?(t.lap=this.laps,t.done=this.time,t.finish=this.cars.filter(i=>i.done).length,this.emit("finish",t,{place:t.finish}),t===this.human&&(this.takeOver(),this.over=!0)):e>1&&this.emit("lap",t,{lap:e,time:t.laps[t.laps.length-1]}))}}rankings(){this.order.sort((t,e)=>t.done&&e.done?t.done-e.done:t.done?-1:e.done?1:e.prog-t.prog),this.order.forEach((t,e)=>{t.rank!==e+1&&t===this.focus&&this.time>2&&this.emit("rank",t,{from:t.rank,to:e+1}),t.rank=e+1})}wrongWay(){let t=this.human;if(!t)return;let e=this.track,i=t.hx*e.get("tx",t.s)+t.hz*e.get("tz",t.s);t.wrong=i<-.3&&t.v>3?t.wrong+Ne:0}results(){return this.order.map((t,e)=>({place:e+1,who:t.who,you:t===this.human,time:t.done||this.time+Math.max(0,this.laps*this.track.len-t.prog)/38,real:!!t.done,points:ya.points[e]}))}};var ru="kerb-kings-1",ic=/^[a-z]{3,12}$/,sc={level:"easy",laps:3,quality:"high",fps:0,fov:66,steer:1,help:!0,music:.55,sound:.8,slow:!0,shake:!0,blur:!0,counter:!1,device:""},au={level:["easy","normal","hard"],laps:[3,5],quality:["low","medium","high"],fps:[0,60,30],device:["","computer","phone"]},nc={fov:[55,85],steer:[.5,1.5],music:[0,1],sound:[0,1]};function ou(s){let t={...sc};if(!s||typeof s!="object")return t;for(let e of Object.keys(sc)){let i=s[e];au[e]?au[e].includes(i)&&(t[e]=i):nc[e]?typeof i=="number"&&i>=nc[e][0]&&i<=nc[e][1]&&(t[e]=i):typeof i=="boolean"&&(t[e]=i)}return t}var lu=s=>s===1?"gold":s===2?"silver":s===3?"bronze":"",pr=s=>typeof s=="number"&&s>5&&s<3600,Sa=class{constructor(t){this.store=t;let e={};try{e=JSON.parse(t?.getItem(ru)||"{}")||{}}catch{e={}}this.settings=ou(e.settings),this.records={lap:pr(e.records?.lap)?e.records.lap:0,race:{},wins:Number.isInteger(e.records?.wins)&&e.records.wins>=0?e.records.wins:0,driver:typeof e.records?.driver=="string"?e.records.driver.slice(0,12):"zizi"},this.times(this.records.race,e.records?.race);let i=this.records;i.track=typeof e.records?.track=="string"&&ic.test(e.records.track)?e.records.track:"porto",i.more={},i.cups={};for(let[n,r]of Object.entries(e.records?.more||{}).slice(0,40))ic.test(n)&&(i.more[n]={lap:pr(r?.lap)?r.lap:0,race:{}},this.times(i.more[n].race,r?.race));for(let[n,r]of Object.entries(e.records?.cups||{}).slice(0,40))ic.test(n)&&[1,2,3].includes(r)&&(i.cups[n]=r)}times(t,e){for(let[i,n]of Object.entries(e||{}))/^(easy|normal|hard|trial)-[35]$/.test(i)&&pr(n)&&(t[i]=n)}of(t){return t==="porto"?this.records:this.records.more[t]||{lap:0,race:{}}}write(){try{this.store?.setItem(ru,JSON.stringify({settings:this.settings,records:this.records}))}catch{}}set(t,e){return this.settings=ou({...this.settings,[t]:e}),this.write(),this.settings[t]}reset(){let t=this.settings.device;this.settings={...sc,device:t},this.write()}finish({track:t="porto",mode:e,laps:i,time:n,best:r,place:a}){let o=this.records;t!=="porto"&&(o.more[t]||={lap:0,race:{}});let l=this.of(t),c=`${e}-${i}`,h={lap:pr(r)&&(!l.lap||r<l.lap),race:pr(n)&&(!l.race[c]||n<l.race[c])};return h.lap&&(l.lap=r),h.race&&(l.race[c]=n),e!=="trial"&&(a===1&&o.wins++,a<=3&&(o.cups[t]=Math.min(a,o.cups[t]||9))),this.write(),h}},Ti=s=>{if(!s)return"\u2013";let t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(2).padStart(5,"0")}`};var cu={KeyW:"go",ArrowUp:"go",KeyS:"brake",ArrowDown:"brake",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"drift",ShiftLeft:"drift",ShiftRight:"drift",KeyE:"item",Enter:"item",KeyC:"look"},Ea=class{constructor(t){this.down=new Set,this.tap=new Set,this.touch={on:!1,steer:0,drift:!1,brake:!1,look:!1},this.onKey=null,this.pads={},t.addEventListener("keydown",e=>{if(this.onKey?.(e)){e.preventDefault();return}let i=cu[e.code];!i||e.ctrlKey||e.metaKey||e.altKey||(this.active&&e.preventDefault(),e.repeat||(this.down.add(e.code),this.tap.add(i)))}),t.addEventListener("keyup",e=>this.down.delete(e.code)),t.addEventListener("blur",()=>this.clear()),this.win=t}clear(){this.down.clear(),this.tap.clear(),Object.assign(this.touch,{steer:0,drift:!1,brake:!1,look:!1})}has(t){for(let e of this.down)if(cu[e]===t)return!0;return!1}pad(){let t=[...this.win.navigator.getGamepads?.()||[]].find(r=>r&&r.connected);if(!t)return null;let e=r=>t.buttons[r]?.value>.3,i=Math.abs(t.axes[0])>.14?t.axes[0]:0,n={steer:e(14)?-1:e(15)?1:i,go:t.buttons[7]?.value>.15||e(0),brake:t.buttons[6]?.value>.15||e(1),drift:e(5)||e(4),item:e(2)||e(3),look:e(11),start:e(9)};return n.itemTap=n.item&&!this.pads.item,n.startTap=n.start&&!this.pads.start,this.pads=n,n}read(){let t=this.pad(),e=this.touch,i=(this.has("right")?1:0)-(this.has("left")?1:0),n=i||(t?.steer??0)||(e.on?e.steer:0),r=this.tap.has("item")||t?.itemTap||!1;return this.tap.clear(),{throttle:this.has("go")||t?.go||e.on&&!e.brake?1:0,brake:this.has("brake")||t?.brake||e.on&&e.brake?1:0,steer:Math.max(-1,Math.min(1,n)),drift:this.has("drift")||!!t?.drift||e.on&&e.drift,item:r,back:this.has("look")||!!t?.look||e.on&&e.look,pause:t?.startTap||!1}}};var Ta=class{constructor(){this.ctx=null,this.vol={music:.5,sound:.8},this.cars=[]}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),i=e.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=9,i.attack.value=.003,i.release.value=.2,this.out=e.createGain(),this.out.gain.value=.9,this.out.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.out),this.mus=e.createGain(),this.mus.connect(this.out),this.levels(this.vol.music,this.vol.sound);let n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=n.getChannelData(0),a=0;for(let c=0;c<r.length;c++)r[c]=Math.random()*2-1;this.white=n;let o=this.pink=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)a=(a+.02*(Math.random()*2-1))/1.02,l[c]=a*3.5;this.bed={skid:this.loop(this.white,"bandpass",1500,2.2),wind:this.loop(this.pink,"lowpass",700,.5),rough:this.loop(this.pink,"lowpass",260,.8),crowd:this.loop(this.white,"bandpass",950,.55),sea:this.loop(this.pink,"lowpass",420,.3),jet:this.loop(this.white,"bandpass",620,.8)},e.state!=="running"&&e.resume().catch(()=>{})}levels(t,e){if(this.vol={music:t,sound:e},!this.ctx)return;let i=this.ctx.currentTime;this.mus.gain.setTargetAtTime(t*t*.62,i,.05),this.sfx.gain.setTargetAtTime(e*e,i,.05)}loop(t,e,i,n){let r=this.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();return a.buffer=t,a.loop=!0,o.type=e,o.frequency.value=i,o.Q.value=n,l.gain.value=0,a.connect(o),o.connect(l),l.connect(this.sfx),a.start(0,Math.random()),{f:o.frequency,g:l.gain}}motor(t){let e=this.ctx,i=[],n=e.createGain(),r=e.createWaveShaper(),a=e.createBiquadFilter(),o=e.createGain(),l=e.createStereoPanner?e.createStereoPanner():null,c=new Float32Array(257);for(let h=0;h<257;h++){let u=h/128-1;c[h]=Math.tanh(u*2.6)}r.curve=c,a.type="lowpass",a.frequency.value=500,a.Q.value=1.4,o.gain.value=0;for(let[h,u,d]of[["sawtooth",1,.34],["sawtooth",1.507,.16],["square",.5,.26],["triangle",2.01,.14]]){let f=e.createOscillator(),g=e.createGain();f.type=h,g.gain.value=d,f.connect(g),g.connect(n),f.start(),i.push([f,u])}return n.connect(r),r.connect(a),a.connect(o),l?(o.connect(l),l.connect(this.sfx)):o.connect(this.sfx),{o:i,lp:a,g:o,pan:l,pitch:t,rpm:.2,gear:1,stop(){i.forEach(([h])=>h.stop()),o.disconnect()}}}setCars(t){this.ctx&&(this.cars.forEach(e=>e.stop()),this.cars=Array.from({length:t},()=>this.motor(1)))}rev(t,e,i,n,r,a,o,l=1){let c=this.ctx.currentTime,h=[0,11,19,28,37,60],u=1;for(;u<5&&e>h[u];)u++;let d=Math.min(1.1,.3+.7*(e-h[u-1]*.55)/(h[u]-h[u-1]*.55))*(i?1:.86)+(n?.12:0);t.rpm+=(d-t.rpm)*(u!==t.gear?.5:.2),t.gear=u;let f=(38+t.rpm*128)*o*l;for(let[g,v]of t.o)g.frequency.setTargetAtTime(f*v,c,.018);t.lp.frequency.setTargetAtTime(320+t.rpm*1500+(i?700:0)+(n?1500:0),c,.03),t.g.gain.setTargetAtTime(r,c,.04),t.pan&&t.pan.pan.setTargetAtTime(a,c,.05)}drive(t,e,i,n){if(!this.ctx||!this.cars.length)return;let r=this.ctx.currentTime,a=(p,m,x)=>{this.bed[p].g.setTargetAtTime(m,r,.06),x&&this.bed[p].f.setTargetAtTime(x,r,.06)},o=t.time<0&&e.input.throttle?22+Math.sin(r*13)*3:Math.max(e.v,4);this.rev(this.cars[0],o,e.input.throttle,e.boost>0,e.rescue>0?0:.15,0,1.06-e.who.weight*.055);let l=t.cars.filter(p=>p!==e&&!p.rescue).map(p=>({c:p,d:Math.hypot(p.x-e.x,p.z-e.z)})).sort((p,m)=>p.d-m.d),c=-Math.cos(e.yaw),h=Math.sin(e.yaw);for(let p=1;p<this.cars.length;p++){let m=l[p-1];if(!m||m.d>70){this.cars[p].g.gain.setTargetAtTime(0,r,.05);continue}let x=((m.c.x-e.x)*c+(m.c.z-e.z)*h)/(m.d+3);this.rev(this.cars[p],Math.max(m.c.v,6),1,m.c.boost>0,.13/(1+m.d*.17),x*.8,1.1-m.c.who.weight*.07,1+Math.max(-.08,Math.min(.08,(e.v-m.c.v)*.003)))}let u=Math.abs(e.v),d=!e.air&&(e.drift||e.spin>0)?1:0;a("skid",d?.085:0,1250+u*12+e.level*130),a("wind",Math.min(.5,(u/56)**2*.34+(e.air&&!e.hopped?.3:0)),380+u*15),a("rough",e.rough&&u>4?.6:e.onKerb&&u>6?.35:0,e.onKerb?130:260),a("jet",e.boost>0||e.comet>0?.13:0,e.comet>0?1100:760);let f=t.track.mod(e.s),g=Math.exp(-(((f-130)/95)**2)),v=Math.exp(-(((f-t.track.land-20)/60)**2));a("crowd",.03+g*.1+v*.07+(this.cheer=Math.max(0,(this.cheer||0)-n*.12)),900+Math.sin(r*1.7)*130),a("sea",.12+.05*Math.sin(r*.7))}hush(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of this.cars)e.g.gain.setTargetAtTime(0,t,.05);for(let e of Object.values(this.bed))e.g.setTargetAtTime(0,t,.08)}tone(t,e,i,{type:n="sine",vol:r=.2,at:a=0,attack:o=.004,pan:l=0}={}){let c=this.ctx,h=c.currentTime+a,u=c.createOscillator(),d=c.createGain();u.type=n,u.frequency.setValueAtTime(t,h),u.frequency.exponentialRampToValueAtTime(Math.max(20,e),h+i),d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(r,h+o),d.gain.exponentialRampToValueAtTime(5e-4,h+i),u.connect(d),d.connect(this.sfx),u.start(h),u.stop(h+i+.02)}noise(t,{f0:e=1e3,f1:i=1e3,q:n=.8,type:r="bandpass",vol:a=.3,at:o=0,attack:l=.003,soft:c=!1}={}){let h=this.ctx,u=h.currentTime+o,d=h.createBufferSource(),f=h.createBiquadFilter(),g=h.createGain();d.buffer=c?this.pink:this.white,d.loop=!0,f.type=r,f.Q.value=n,f.frequency.setValueAtTime(e,u),f.frequency.exponentialRampToValueAtTime(Math.max(30,i),u+t),g.gain.setValueAtTime(0,u),g.gain.linearRampToValueAtTime(a,u+l),g.gain.exponentialRampToValueAtTime(5e-4,u+t),d.connect(f),f.connect(g),g.connect(this.sfx),d.start(u,Math.random()),d.stop(u+t+.02)}play(t,e=1){!this.ctx||!hu[t]||hu[t](this,e)}},zi=(s,t,e,i)=>t.forEach((n,r)=>s.tone(n,n,i.len||.14,{type:"triangle",vol:.14,...i,at:r*e})),hu={hover:s=>s.tone(620,700,.05,{type:"triangle",vol:.05}),click:s=>{s.tone(520,880,.08,{type:"square",vol:.06}),s.noise(.05,{f0:3e3,vol:.06})},back:s=>s.tone(620,330,.1,{type:"square",vol:.06}),beep:s=>{s.tone(440,440,.32,{type:"square",vol:.1}),s.tone(441,441,.32,{type:"sawtooth",vol:.06})},go:s=>{s.tone(880,880,.75,{type:"square",vol:.11}),s.tone(1320,1320,.75,{type:"sawtooth",vol:.05})},boost:(s,t)=>{s.noise(.55,{f0:400,f1:3400,vol:.28*t,q:.7}),s.tone(120,460,.32,{type:"sawtooth",vol:.11*t}),s.tone(60,40,.25,{vol:.3*t})},hop:s=>s.tone(210,340,.08,{type:"triangle",vol:.12}),charge:(s,t)=>zi(s,[520,700,940].slice(t-1,t+1).concat(1100+t*160),.05,{len:.1,vol:.1,type:"square"}),box:s=>{s.noise(.22,{f0:5200,f1:2400,vol:.2,q:1.5}),zi(s,[1568,2093,2637],.035,{len:.16,vol:.07})},roll:s=>s.tone(980+Math.random()*500,1100,.045,{type:"square",vol:.035}),item:s=>zi(s,[784,1046,1318,1568],.055,{len:.18,vol:.1}),bolt:s=>{s.tone(1180,1180,.07,{type:"square",vol:.05}),s.tone(1760,1760,.26,{type:"triangle",vol:.12,at:.05})},hit:s=>{s.noise(.35,{f0:1600,f1:200,vol:.5,q:.5}),s.tone(160,42,.35,{vol:.5}),zi(s,[900,760,620,500,400],.11,{len:.16,vol:.07,type:"square"})},bump:(s,t)=>{s.noise(.12,{f0:900,f1:300,vol:.3*t}),s.tone(150,60,.13,{vol:.34*t})},wall:(s,t)=>{s.noise(.26,{f0:2600,f1:700,vol:.26*t,q:1.1}),s.tone(110,46,.2,{vol:.4*t})},land:(s,t)=>{s.tone(95,34,.34,{vol:.62*t}),s.noise(.3,{f0:700,f1:160,vol:.36*t,q:.5}),s.noise(.25,{f0:4200,f1:1800,vol:.1*t,at:.03})},fly:s=>{s.noise(1,{f0:500,f1:1500,vol:.16,q:.6,attack:.15}),s.tone(300,620,.5,{type:"triangle",vol:.06})},trick:s=>zi(s,[659,880,1174],.05,{len:.14,vol:.1}),splash:s=>{s.noise(.9,{f0:1400,f1:300,vol:.55,q:.4}),s.noise(.5,{f0:3800,f1:1500,vol:.2,at:.08})},tyre:s=>{s.noise(.25,{f0:500,f1:1400,vol:.28}),s.tone(240,120,.2,{vol:.25})},hornet:s=>{for(let t=0;t<3;t++)s.tone(210+t*7,320+t*9,.6,{type:"sawtooth",vol:.06})},oil:s=>{s.tone(420,130,.22,{vol:.28}),s.tone(300,90,.2,{vol:.22,at:.1})},airbagUp:s=>{s.noise(.3,{f0:300,f1:1800,vol:.2,soft:!0}),s.tone(330,660,.3,{vol:.12})},airbag:s=>{s.noise(.2,{f0:1200,f1:300,vol:.4}),s.tone(700,180,.28,{vol:.25})},horn:s=>{for(let t of[233,294,349,466])s.tone(t,t*.985,.85,{type:"sawtooth",vol:.1,attack:.02});s.noise(.5,{f0:300,f1:120,vol:.3,soft:!0})},comet:s=>{s.noise(1.2,{f0:300,f1:4200,vol:.34,q:.6,attack:.05}),zi(s,[392,523,659,784,1046],.07,{len:.25,vol:.1,type:"sawtooth"})},cone:(s,t)=>{s.noise(.09,{f0:1500,f1:600,vol:.3*t,q:1.5}),s.tone(420,190,.12,{type:"triangle",vol:.22*t})},dolphin:(s,t)=>{s.noise(.5,{f0:1500,f1:500,vol:.3*t,q:.5});for(let e=0;e<4;e++)s.tone(2300+e*260,3300+e*180,.07,{vol:.035*t,at:.1+e*.085})},firework:s=>{s.tone(130,38,.5,{vol:.3}),s.noise(.7,{f0:1100,f1:260,vol:.2,q:.4}),s.noise(.9,{f0:5200,f1:3800,vol:.05,at:.12,q:2})},smash:(s,t)=>{s.noise(.3,{f0:1100,f1:240,vol:.4*t,q:.5}),s.tone(140,50,.25,{vol:.35*t})},fire:(s,t)=>s.noise(.9,{f0:300,f1:900,vol:.34*t,q:.5,attack:.05}),sizzle:s=>{s.noise(1.1,{f0:5200,f1:1400,vol:.34,q:.5}),s.tone(150,40,.5,{vol:.4})},lost:s=>s.tone(900,90,1.3,{type:"triangle",vol:.2}),boo:s=>{s.tone(520,760,.35,{type:"triangle",vol:.12}),s.tone(760,420,.6,{type:"triangle",vol:.12,at:.32})},pop:s=>{s.noise(.16,{f0:2e3,f1:500,vol:.28}),s.tone(260,70,.14,{vol:.25})},lap:s=>zi(s,[784,988,1174,1568],.08,{len:.28,vol:.12}),last:s=>zi(s,[784,784,784,1046,1174,1568],.1,{len:.24,vol:.13,type:"square"}),win:s=>{zi(s,[523,659,784,1046,784,1046,1318,1568],.13,{len:.5,vol:.14}),s.cheer=.3},lose:s=>zi(s,[523,494,440,392],.18,{len:.4,vol:.12}),up:s=>s.tone(700,1050,.1,{type:"triangle",vol:.09}),down:s=>s.tone(520,340,.12,{type:"triangle",vol:.08}),sad:s=>s.tone(300,140,.5,{type:"sawtooth",vol:.1})};var mr=s=>440*2**((s-69)/12),nv=[[40,[64,67,71]],[40,[64,67,71]],[45,[64,69,72]],[45,[64,69,72]],[48,[64,67,72]],[43,[62,67,71]],[45,[64,69,72]],[47,[63,66,71]]],sv=[[45,[64,69,72]],[47,[63,66,71]],[40,[64,67,71]],[48,[64,67,72]],[45,[64,69,72]],[47,[63,66,71]],[48,[64,67,72]],[47,[63,66,69]]],rv=[[0,76,2],[3,79,2],[6,83,3],[10,81,1],[12,79,2],[14,78,2],[16,79,4],[22,76,2],[24,74,2],[26,76,4],[32,81,2],[35,84,2],[38,88,3],[42,86,1],[44,84,2],[46,83,2],[48,84,3],[51,81,5],[64,79,2],[67,76,2],[70,79,2],[72,84,4],[78,83,2],[80,83,3],[83,79,3],[86,74,2],[88,79,6],[96,81,2],[99,84,2],[102,81,2],[104,76,6],[112,78,2],[114,83,2],[116,87,4],[122,83,4]],av=[[0,88,6],[8,84,2],[10,86,2],[12,88,4],[16,87,6],[24,83,6],[32,83,3],[35,79,3],[38,83,2],[40,88,6],[48,84,3],[51,79,3],[54,84,2],[56,91,6],[64,88,6],[72,84,2],[74,86,2],[76,88,4],[80,90,6],[88,87,6],[96,91,3],[99,88,3],[102,84,2],[104,88,6],[112,87,4],[116,83,4],[120,90,4],[124,87,4]],Aa=class{constructor(t){this.s=t,this.step=0,this.on=!1,this.heat=0,this.bpm=152,this.key=0,this.tune={key:0,bpm:152}}play(t=0,e=!0){this.heat=t,this.s.ctx&&(e&&(this.step=0,this.key=this.tune.key,this.bpm=this.tune.bpm,this.next=this.s.ctx.currentTime+.08),this.on=!0)}stop(){this.on=!1}finalLap(){this.bpm=this.tune.bpm+16,this.key=this.tune.key+1,this.heat=3}tick(){let t=this.s.ctx;if(!(!t||!this.on||t.state!=="running"))for((!this.next||this.next<t.currentTime-.3)&&(this.next=t.currentTime+.05);this.next<t.currentTime+.16;)this.beat(this.next,this.step++),this.next+=60/this.bpm/4}v(t,e,i,n,r,a,o){let l=this.s.ctx,c=l.createOscillator(),h=l.createGain(),u=l.createBiquadFilter();return c.type=n,c.frequency.setValueAtTime(e,t),o&&c.frequency.exponentialRampToValueAtTime(o,t+i),u.type="lowpass",u.frequency.setValueAtTime(a,t),u.frequency.exponentialRampToValueAtTime(Math.max(200,a*.45),t+i),h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(r,t+.006),h.gain.setValueAtTime(r,t+Math.max(.01,i*.55)),h.gain.exponentialRampToValueAtTime(6e-4,t+i),c.connect(u),u.connect(h),h.connect(this.s.mus),c.start(t),c.stop(t+i+.02),c}hiss(t,e,i,n,r="highpass"){let a=this.s.ctx,o=a.createBufferSource(),l=a.createBiquadFilter(),c=a.createGain();o.buffer=this.s.white,l.type=r,l.frequency.value=i,c.gain.setValueAtTime(n,t),c.gain.exponentialRampToValueAtTime(6e-4,t+e),o.connect(l),l.connect(c),c.connect(this.s.mus),o.start(t,Math.random()),o.stop(t+e+.02)}beat(t,e){let i=e%16,n=Math.floor(e/16),r=Math.floor(n/8)%4,a=r===2,o=(a?sv:nv)[n%8],l=this.key,c=60/this.bpm/4,h=this.heat,u=n%8===7&&i>=10;(i===0||i===6||i===8||h>1&&i===14)&&(this.v(t,150,.17,"sine",.75,900,42),this.hiss(t,.02,3e3,.1)),(i===4||i===12||u)&&(this.hiss(t,.15,1500,u?.2+(i-10)*.02:.3,"bandpass"),this.v(t,220,.1,"triangle",.25,2e3,130)),(i%2===0||h>1)&&this.hiss(t,i%4===2?.09:.03,7500,i%4===2?.1:.055),e%128===0&&this.hiss(t,1.3,5e3,.15);let d=[0,null,0,12,null,0,7,null,0,null,0,12,null,10,7,5][i];if(d!==null){let g=mr(o[0]+l+d-0);this.v(t,g,c*1.5,"sawtooth",.24,760),this.v(t,g,c*1.5,"square",.1,420)}if(i===2||i===5||i===10||i===13&&n%2)for(let g of o[1])this.v(t,mr(g+l),c*(i===5?1.9:1.1),"sawtooth",.055,2600);h>0&&i%2===0&&this.v(t,mr(o[1][i/2%3]+12+l),c*.9,"square",.022,2400);let f=e%128;if(r===1||a||h>1||r===3&&h>0){for(let[g,v,p]of a?av:rv)if(g===f){let m=this.v(t,mr(v+l),c*p*.97,this.tune.lead||"square",this.tune.lead==="triangle"?.13:.062,3600),x=this.v(t,mr(v+l)*1.005,c*p*.97,"sawtooth",.045,3e3),S=this.s.ctx;if(p>3){let M=S.createOscillator(),P=S.createGain();M.frequency.value=6,P.gain.setValueAtTime(0,t),P.gain.linearRampToValueAtTime(7,t+c*2.5),M.connect(P),P.connect(m.frequency),P.connect(x.frequency),M.start(t),M.stop(t+c*p)}}}}};var ov={p:[Uint16Array,4,!0],n:[Int8Array,4,!0],c:[Uint8Array,4,!0],m:[Uint8Array,4,!0],u:[Uint16Array,2,!0]},lv={p:"position",n:"normal",c:"aCol",m:"aMat",u:"uv"};async function cv(s){let t=await fetch(s);if(!t.ok)throw new Error(`${s}: ${t.status}`);let e=new Uint8Array(await t.arrayBuffer());return e[0]!==31||e[1]!==139?e.buffer:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function uu(s){let t=await cv(s),e=new DataView(t).getUint32(0,!0),{parts:i}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),n=4+e,r={};for(let[a,o]of Object.entries(i)){let l=new se,c=new Float32Array(o.n*3),h=new Uint16Array(t,n+o.a.p[0],o.a.p[1]);for(let u=0;u<o.n;u++)for(let d=0;d<3;d++)c[u*3+d]=o.lo[d]+h[u*4+d]/65535*o.span[d];l.setAttribute("position",new ne(c,3));for(let u of["n","c","m","u"])if(o.a[u]){let[d,f,g]=ov[u];l.setAttribute(lv[u],new ne(new d(t,n+o.a[u][0],o.a[u][1]),f,g))}l.setIndex(new ne(new(o.wide?Uint32Array:Uint16Array)(t,n+o.a.i[0],o.a.i[1]),1)),l.computeBoundingSphere(),l.computeBoundingBox(),l.userData=o,r[a]=l}return r}var Ra=s=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("Could not load "+s)),i.src=s});var yn=new I(-.46,.6,.62).normalize(),mt={uFar:{value:null},uFarM:{value:new $t},uFarOn:{value:0},uTime:{value:0},uCheer:{value:new Qt(0,0,0,0)},uShade:{value:null},uShadeBox:{value:new Qt(0,0,1,1)},uHaze:{value:new ht(.5,.66,.84)},uHazeK:{value:85e-5},uGlowC:{value:new ht(.5,.34,.16)},uSunW:{value:yn},uSunC:{value:new ht(1,1,1)},uSnow:{value:0},uGrA:{value:new Qt},uRkA:{value:new Qt},uCrack:{value:0},uRoad:{value:new ht(.66,.67,.7)},uWet:{value:0},uLine:{value:new Qt(.82,.81,.77,0)},uCamW:{value:new $t}},hv=`
uniform highp sampler2DShadow uFar; uniform mat4 uFarM; uniform float uFarOn; uniform mat4 uCamW; uniform vec3 uHaze,uGlowC,uSunW; uniform float uHazeK;
float farSun(vec3 vp, vec3 vn){ if(uFarOn<.5) return 1.; vec3 w=(uCamW*vec4(vp,1.)).xyz+(uCamW*vec4(vn,0.)).xyz*.22; vec4 q=uFarM*vec4(w,1.); vec3 p=q.xyz*.5+.5; if(p.x<=0.||p.x>=1.||p.y<=0.||p.y>=1.) return 1.; p.z-=.0009; float t=0.; const float e=.00034;
 t+=texture(uFar,p); t+=texture(uFar,p+vec3(e,e*.4,0.)); t+=texture(uFar,p+vec3(-e*.4,e,0.)); t+=texture(uFar,p+vec3(-e,-e*.4,0.)); t+=texture(uFar,p+vec3(e*.4,-e,0.)); return t*.2; }
`;function Le(s){Object.assign(s.uniforms,{uFar:mt.uFar,uFarM:mt.uFarM,uFarOn:mt.uFarOn,uCamW:mt.uCamW,uHaze:mt.uHaze,uHazeK:mt.uHazeK,uGlowC:mt.uGlowC,uSunW:mt.uSunW,uTime:mt.uTime}),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+hv).replace("#include <lights_fragment_begin>",Lt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= farSun( -vViewPosition, normal );")).replace("#include <fog_fragment>","{ if(!(gl_FragColor.r+gl_FragColor.g+gl_FragColor.b<1e4)) gl_FragColor.rgb=uHaze*.25; gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(40.)); float hd=length(vViewPosition); vec3 hv=(uCamW*vec4(normalize(-vViewPosition),0.)).xyz; float hz=1.-exp(-max(0.,hd-30.)*uHazeK);  gl_FragColor.rgb=mix(gl_FragColor.rgb,uHaze+uGlowC*pow(max(0.,dot(hv,uSunW)),6.),hz); }")}var rc=null;function du(s){if(rc){mt.uFar.value=rc,mt.uFarOn.value=0;return}let t=rc=new Nn(4,4,We);t.compareFunction=lr,t.minFilter=t.magFilter=ze;let e=new Te(4,4,{depthTexture:t});s.setRenderTarget(e),s.clear(),s.setRenderTarget(null),mt.uFar.value=t,mt.uFarOn.value=0}function fu(s){yn.set(...s.sun).normalize(),mt.uHaze.value.setRGB(...s.haze),mt.uHazeK.value=s.hazeK,mt.uGlowC.value.setRGB(...s.glow),mt.uSnow.value=s.snow,mt.uGrA.value.set(...s.grass),mt.uRkA.value.set(...s.rock),mt.uCrack.value=s.crack,mt.uRoad.value.setRGB(...s.road),mt.uWet.value=s.wet,mt.uLine.value.set(...s.line),mt.uSunC.value.set(s.sunCol).multiplyScalar(s.sunPow/4.6)}var Ca=class{constructor(t,e,i){this.scene=t;let n=this.light=new Ss(i.sunCol,i.sunPow);n.castShadow=!0,n.shadow.mapSize.setScalar(e.carShadow);let r=n.shadow.camera;r.left=r.bottom=-24,r.right=r.top=24,r.near=1,r.far=160,n.shadow.bias=-.001,n.shadow.normalBias=.045,n.shadow.radius=2.2,t.add(n,n.target,new ws(...i.hemi))}follow(t){let e=this.light,i=48/e.shadow.mapSize.x;e.target.position.set(Math.round(t.x/i)*i,t.y,Math.round(t.z/i)*i),e.position.copy(e.target.position).addScaledVector(yn,80),e.target.updateMatrixWorld()}bake(t,e,i){let n=new ys(-1,1,1,-1,1,1600),r=i.getCenter(new I);n.position.copy(r).addScaledVector(yn,800),n.lookAt(r),n.updateMatrixWorld();let a=new I,o=new Je,l=n.matrixWorldInverse;for(let v=0;v<8;v++)o.expandByPoint(a.set(v&1?i.max.x:i.min.x,v&2?i.max.y:i.min.y,v&4?i.max.z:i.min.z).applyMatrix4(l));Object.assign(n,{left:o.min.x,right:o.max.x,bottom:o.min.y,top:o.max.y,near:Math.max(1,-o.max.z-20),far:-o.min.z+20}),n.updateProjectionMatrix();let c=new Nn(e,e,We);c.compareFunction=lr,c.minFilter=c.magFilter=ze;let h=new Te(e,e,{depthTexture:c,format:Vn}),u=[],d=[],f=new qe({side:Zt});this.scene.traverse(v=>{if(v.isMesh){if(!v.userData.still){v.visible&&(d.push(v),v.visible=!1);return}u.push([v,v.material]),v.material=v.material.userData.leaf||f}});let g=[t.shadowMap.autoUpdate,this.scene.background];t.shadowMap.autoUpdate=!1,this.scene.background=null,t.setRenderTarget(h),t.clear(),t.render(this.scene,n),t.setRenderTarget(null),[t.shadowMap.autoUpdate,this.scene.background]=g;for(let[v,p]of u)v.material=p;for(let v of d)v.visible=!0;mt.uFar.value=c,mt.uFarM.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),mt.uFarOn.value=1,this.far?.dispose(),this.far=h}};var ac=["plaster","blocks","rock","grass","asphalt","pavers","planks"],uv=[1,.3,.42,.11,.26,.2,.34,.5],oc={uCol:{value:null},uNor:{value:null}};async function pu(s,t=()=>{}){let e=document.createElement("canvas");e.width=e.height=s;let i=e.getContext("2d",{willReadFrequently:!0});for(let[n,r]of[["uCol","col"],["uNor","nor"]]){let a=new Uint8Array(s*s*4*ac.length);(await Promise.all(ac.map(c=>Ra(`assets/tex/${c}_${r}.webp`).then(h=>(t(),h))))).forEach((c,h)=>{i.drawImage(c,0,0,s,s),a.set(i.getImageData(0,0,s,s).data,h*s*s*4)});let l=new vs(a,s,s,ac.length);l.format=si,l.type=Mi,r==="col"&&(l.colorSpace=Kt),l.wrapS=l.wrapT=er,l.minFilter=_i,l.magFilter=ze,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,oc[n].value?.dispose(),oc[n].value=l}}var Ls=`
uniform highp sampler2DArray uCol,uNor; uniform sampler2D uShade; uniform vec4 uShadeBox; uniform float uSnow; uniform vec3 uSunC; varying vec3 vW; varying vec3 vWN;
vec3 mean(float l){ return l<1.5?vec3(.235,.215,.160):l<2.5?vec3(.50,.42,.315):l<3.5?vec3(.29,.24,.18):l<4.5?vec3(.13,.20,.025):l<5.5?vec3(.165,.155,.16):l<6.5?vec3(.24,.16,.10):vec3(.05,.035,.028); }
vec3 detail(vec2 q,float l){ return texture(uCol,vec3(q,l-1.)).rgb; }
vec3 bend(vec3 n,vec2 q,float l,float k){ vec3 t=texture(uNor,vec3(q,l-1.)).xyz*2.-1.; t.xy*=k; vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition); vec2 u=dFdx(q),v=dFdy(q); vec3 p=cross(b,n),r=cross(n,a); vec3 T=p*u.x+r*v.x,B=p*u.y+r*v.y; float m=max(dot(T,T),dot(B,B)); if(m<1e-12) return n; float s=inversesqrt(m); return normalize(T*(t.x*s)+B*(t.y*s)+n*t.z); }
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float cloudy(vec2 p){return vn(p)*.55+vn(p*2.3+7.)*.3+vn(p*5.1+3.)*.15;}
float standing(){ vec2 q=(vW.xz-uShadeBox.xy)/uShadeBox.zw; return (q.x<0.||q.y<0.||q.x>1.||q.y>1.)?1.:mix(1.,texture2D(uShade,q).r,smoothstep(.4,.9,vWN.y)); }
`,Ds=()=>({...oc,uCheer:mt.uCheer,uSnow:mt.uSnow,uSunC:mt.uSunC,uShade:mt.uShade,uShadeBox:mt.uShadeBox}),Us=s=>s.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 w=vec4(transformed,1.); vec3 wn=objectNormal;
#ifdef USE_INSTANCING
w=instanceMatrix*w; wn=mat3(instanceMatrix)*wn;
#endif
vW=(modelMatrix*w).xyz; vWN=normalize(mat3(modelMatrix)*wn); }`);function Ia({bob:s=!1,tint:t=s,double:e=!1}={}){let i=new Xe({roughness:1,metalness:1,side:e?Zt:Di});return i.onBeforeCompile=n=>{Object.assign(n.uniforms,Ds()),Le(n),n.vertexShader=Us(n.vertexShader).replace("#include <common>",`#include <common>
attribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; varying vec4 vM; varying vec3 vP; varying vec3 vON; uniform float uTime; uniform vec4 uCheer;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=vec4(pow(aCol.rgb,vec3(2.2)),aCol.a); vM=aMat; vP=position; vON=normal;
 #ifdef USE_INSTANCING
 vP+=vec3(instanceMatrix[3][0],instanceMatrix[3][1],instanceMatrix[3][2])*vec3(.37,0.,.61);
 ${s?"float ph=instanceMatrix[3][0]*3.1+instanceMatrix[3][2]*1.7; vec2 cd=vec2(instanceMatrix[3][0],instanceMatrix[3][2])-uCheer.xy; float near=uCheer.z*exp(-dot(cd,cd)/520.), mex=pow(max(0.,sin(instanceMatrix[3][0]*.085-uTime*2.1)),10.); float j=max(0.,sin(uTime*(7.+near*5.)+ph))*(.35+.35*sin(ph*5.)+near*1.5)+mex*1.3; transformed.y+=j*.28; transformed.x+=sin(uTime*3.5+ph)*.05*position.y;":""}
 #endif
 #ifdef USE_INSTANCING_COLOR
 if(aMat.z*12.75>2.5&&aMat.z*12.75<3.5&&aCol.r>.99) vC.rgb=instanceColor;
 #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC; varying vec4 vM; varying vec3 vP; varying vec3 vON;${Ls} float lay; vec2 tq;`).replace("#include <color_fragment>",`lay=floor(vM.z*12.75+.5); if(lay>2.5&&lay<3.5&&vC.a>=0.&&${t?"true":"false"}) lay=0.; vec3 an=abs(vON); tq=an.y>.6?vP.xz:an.x>an.z?vP.zy:vP.xy; float sc=${uv.map((r,a)=>`lay<${a}.5?${r.toFixed(2)}:`).join("")}1.; tq*=sc; vec3 base=vC.rgb; if(lay>.5) base*=mix(vec3(1.),detail(tq,lay)/mean(lay),.85); if(lay>.5&&lay<1.5){ float g=cloudy(vP.xz*.35+vP.y*.23); base*=.86+.26*g; } 
${t?"":`#ifdef USE_COLOR
base*=vColor*1.9;
#endif`}
if(uSnow>0.) base=mix(base,vec3(.78,.84,.95),uSnow*smoothstep(.50,.78,vWN.y)*(1.-step(.02,vM.w))*${s?"0.":"1."}); diffuseColor.rgb=base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(lay>.5) normal=bend(normal,tq,lay,1.);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vC.rgb*vM.w*5.;").replace("#include <aomap_fragment>","float ao=vC.a*standing(); reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*mix(ao,1.,.4);")},i.customProgramCacheKey=()=>"world"+s+t,i}function mu(s){let t=new Xe({map:s,alphaTest:.42,side:Zt,roughness:.75,metalness:0,envMapIntensity:.75});return t.alphaToCoverage=!0,t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ds()),Le(e),e.vertexShader=Us(e.vertexShader).replace("#include <common>",`#include <common>
attribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=aCol; vec3 o=vec3(0.);
#ifdef USE_INSTANCING
o=vec3(instanceMatrix[3][0],0.,instanceMatrix[3][2]);
#endif
float wp=uTime*1.6+o.x*.13+o.z*.09; transformed+=vec3(sin(wp+position.y*.5),.35*sin(wp*2.3+position.x*2.),cos(wp*.8+position.z*.6))*aMat.w*.11;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;${Ls}`).replace("#include <color_fragment>","").replace("#include <map_fragment>",`vec4 L=texture2D(map,vMapUv); diffuseColor.a=L.a; float tn=vC.g*vC.g*1.75; vec3 lc=L.rgb;
#ifdef USE_COLOR
lc=vColor*(.30+dot(L.rgb,vec3(2.3)));
#endif
diffuseColor.rgb=lc*tn*(.86+.28*vn(vW.xz*.06)); if(uSnow>0.) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.81,.94),uSnow*smoothstep(.30,.75,vC.g)*smoothstep(.25,.75,vn(vW.xz*1.7+vW.y))*.92);`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <aomap_fragment>","vec3 sv=normalize((viewMatrix*vec4(uSunW,0.)).xyz); float thru=pow(max(0.,dot(normalize(-vViewPosition),sv)),3.)*.9+.16; reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*vec3(1.2,1.25,.55)*thru*farSun(-vViewPosition,normal)*min(1.,tn); reflectedLight.indirectDiffuse*=min(1.,.35+tn*.8);")},t.customProgramCacheKey=()=>"leaf",t.userData.leaf=new qe({map:s,alphaTest:.5,side:Zt}),t}var dv=`
varying vec2 vUv; uniform vec3 sun,sLow,sMid,sTop,sLit,sDark,sUnder,sGlow; uniform float env,amt,stars,moon,space;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n(p);p=p*2.03+vec3(3.1,1.7,5.3);a*=.5;}return s;}
uniform vec2 turn;
float puff(vec3 d){ d.xz=vec2(d.x*turn.x-d.z*turn.y,d.x*turn.y+d.z*turn.x); float e=d.y; if(e<.015) return 0.; vec3 q=vec3(d.x,0.,d.z)/length(d.xz); float band=smoothstep(.02,.10,e)*(1.-smoothstep(.30,.62,e)); float base=fbm(vec3(q*3.2)+vec3(0.,e*5.5,0.)); float hi=fbm(vec3(q*9.)+vec3(4.,e*15.,2.)); float f=base*.72+hi*.34; return smoothstep(.53,.66,f-.10*(1.-band))*band; }
void main(){ float ph=(vUv.x-.5)*6.2831853, th=vUv.y*3.14159265; vec3 d=vec3(cos(ph)*sin(th),-cos(th),sin(ph)*sin(th)); float e=max(d.y,0.), s=max(dot(d,sun),0.);
 vec3 c=mix(sMid,sTop,pow(e,.55)); c=mix(c,sLow,exp(-e*9.)*.62); c+=sGlow*(pow(s,9.)*.56+pow(s,90.)*1.4);
 if(stars>0.){ vec3 g=d*170.; vec3 id=floor(g); float q=h(id*1.7); vec3 f=fract(g)-.5; float tw=step(.988-.006*stars,q)*smoothstep(.34,.0,length(f)); c+=vec3(.9,.95,1.15)*tw*(.5+2.2*h(id+9.))*min(1.,stars)*smoothstep(space>.5?-1.1:.02,.25,d.y); if(space>.5){ float nb=fbm(d*2.6+3.), n2=fbm(d*5.2+8.); c+=vec3(.42,.10,.62)*smoothstep(.46,.78,nb)*.42+vec3(.05,.34,.62)*smoothstep(.50,.80,n2)*.34; } }
 if(moon>0.){ float m=dot(d,sun); float rr=.9986-.0016*moon*moon*.5; float disc=smoothstep(rr,rr+.0006,m); float cr=fbm(d*34.); c=mix(c,vec3(1.5,1.52,1.45)*(.72+.5*cr),disc); c+=vec3(.20,.24,.40)*pow(max(0.,m),60.)*.9; }
 if(space>.5){ vec3 pd=normalize(vec3(.55,.20,-.80)); float pm=dot(d,pd), R=.905; if(pm>R){ vec3 tx=normalize(cross(vec3(0.,1.,0.),pd)), ty=cross(pd,tx); vec2 uvp=vec2(dot(d,tx),dot(d,ty))/sqrt(1.-R*R); float rr2=min(1.,dot(uvp,uvp)); vec3 nn=normalize(tx*uvp.x+ty*uvp.y-pd*sqrt(1.-rr2)); float li=max(0.,dot(nn,sun)); float la=fbm(vec3(uvp*2.4,1.)), cl2=fbm(vec3(uvp*5.+la,4.)); vec3 pc=mix(vec3(.04,.20,.52),vec3(.20,.38,.14),smoothstep(.50,.56,la)); pc=mix(pc,vec3(.9),smoothstep(.52,.70,cl2)*.8); c=pc*(li*1.7+.02)+vec3(.2,.5,1.)*pow(rr2,5.)*(li*.9+.1); } else c+=vec3(.15,.40,1.)*smoothstep(R-.03,R,pm)*.5; }
 float cl=puff(d)*amt; if(cl>.001){ float up=puff(normalize(d+sun*.05)), up2=puff(normalize(d+sun*.11)); float lit=clamp(1.1-.55*up-.4*up2,0.,1.); vec3 cc=mix(sDark,sLit,lit); cc+=sGlow*pow(s,6.)*1.4*(1.-cl); c=mix(c,cc,cl*.96); }
 float w=fbm(vec3(d.xz/(e+.18)*1.4,7.)); c=mix(c,sLit*.72,smoothstep(.52,.85,w)*.30*smoothstep(.25,.6,e)*amt);
 if(d.y<0.&&space<.5){ c=mix(sLow*.5+sMid*.35,sUnder,smoothstep(0.,-.14,d.y)); }
 if(moon<.1){ if(env>.5) c+=vec3(1.,.82,.58)*smoothstep(.9965,.9992,s)*26.; else c+=vec3(1.,.86,.62)*smoothstep(.9990,.9996,s)*14.; }
 gl_FragColor=vec4(c,1.); }`;function vu(s,t,e){let i=e.sky,n=d=>({value:new I(...d)}),r=new oe({fragmentShader:dv,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{sun:{value:yn},env:{value:0},sLow:n(i.low),sMid:n(i.mid),sTop:n(i.top),sLit:n(i.lit),sDark:n(i.dark),sUnder:n(i.under),sGlow:n(e.glow.map(d=>d*1.9)),turn:{value:new Ft(Math.cos(i.turn||0),Math.sin(i.turn||0))},amt:{value:i.amt},stars:{value:i.stars},moon:{value:i.moon},space:{value:i.space}},depthTest:!1,depthWrite:!1,toneMapped:!1}),a=new Ui,o=new ut(new ke(2,2),r);o.frustumCulled=!1,a.add(o);let l=new pn,c=(d,f)=>{let g=new Te(d,d/2,{type:wi,minFilter:_i,generateMipmaps:!0});return g.texture.mapping=tr,g.texture.anisotropy=4,r.uniforms.env.value=f,s.setRenderTarget(g),s.render(a,l),s.setRenderTarget(null),g},h=c(t,0),u=c(1024,1);return o.geometry.dispose(),{background:h.texture,light:u.texture,free(){for(let d of[h,u])d.texture.dispose(),d.dispose();r.dispose()}}}var gu=s=>(s.texture.userData.rt=s,s.texture);function lc(s,t,e,i,n=[]){let r=new _s(s),a=t.background,o;if(i){t.background=e.light,n.forEach(h=>{h.visible=!1});let l=new sr(256,{type:wi}),c=new nr(.5,2500,l);c.position.copy(i),c.update(s,t),n.forEach(h=>{h.visible=!0}),o=gu(r.fromCubemap(l.texture)),t.background=a,l.dispose()}else o=gu(r.fromEquirectangular(e.light));return r.dispose(),o}var cc={sun:[-.46,.6,.62],sunCol:"#ffe0b4",sunPow:5.2,hemi:["#ffe9cf","#d8b48c",.85],env:1.3,expo:1.22,haze:[.5,.66,.84],hazeK:85e-5,glow:[.5,.34,.16],sky:{low:[.86,.84,.78],mid:[.46,.66,.9],top:[.05,.19,.56],lit:[1.55,1.42,1.22],dark:[.5,.58,.72],amt:1,stars:0,moon:0,space:0,aurora:0,under:[.24,.22,.17]},grass:[0,0,0,0],rock:[0,0,0,0],snow:0,crack:0,road:[.66,.67,.7],wet:0,line:[.82,.81,.77,0],verge:["#8f9c4c","#7d8f3c",4],paveVerge:["#a79e92",6],water:{deep:[.008,.075,.155],mid:[.015,.27,.36],shal:[.17,.62,.6],mode:0},music:{key:0,bpm:152},bright:0},Ai=s=>({...cc.sky,...s}),Ri=s=>({...cc,...s}),xu={porto:cc,cove:Ri({sun:[-.35,.78,.5],sunPow:5.6,land:"island",haze:[.5,.74,.88],sky:Ai({turn:.7,top:[.02,.22,.6],mid:[.32,.68,.92]}),grass:[.58,.46,.26,.62],rock:[.62,.5,.32,.5],verge:["#e6cf9c","#e0c58c",1],water:{deep:[.004,.12,.22],mid:[.01,.42,.5],shal:[.3,.86,.78],mode:0},music:{key:5,bpm:144},plants:[["palm",2,900,{near:4,scale:[.85,1.25],solid:1.4}],["bush",2,500,{near:4,scale:[.6,1.3]}],["fern_0",1,700,{near:3.4,scale:[.7,1.4]}],["rock",3,160,{near:5,scale:[.6,2.2]}]],things:"cove"}),harvest:Ri({sun:[-.62,.42,.52],sunCol:"#ffcf8e",sunPow:5.4,hemi:["#ffe2bd","#d9a05c",1],land:"hills",haze:[.72,.68,.6],glow:[.7,.42,.14],sky:Ai({turn:1.3,low:[1,.82,.58],mid:[.6,.68,.8],top:[.12,.26,.56],lit:[1.7,1.35,.98],dark:[.58,.54,.62]}),grass:[.34,.25,.055,.66],verge:["#a8923e","#9c8434",4],water:{deep:[.02,.09,.1],mid:[.05,.2,.2],shal:[.2,.36,.3],mode:0},music:{key:2,bpm:156},weather:["leaf",260],plants:[["oak",2,1500,{near:5,scale:[.7,1.35],solid:2.4,tint:["#e2571c","#f0931e","#c8331a","#e9b92c","#a8401a"]}],["bush_0",1,500,{near:4,scale:[.5,1.1],tint:["#b8872a","#a85a1c","#8a8a2c"]}],["tuft",1,2600,{near:.6,far:22,scale:[.6,1.2],tint:["#d8b04a","#c89a3c"]}],["pumpkin",0,190,{near:2.5,far:40,scale:[.7,1.6]}],["rock",3,80,{near:6,scale:[.5,1.6]}]],things:"harvest"}),thunder:Ri({sun:[-.8,.2,.56],sunCol:"#ff9e58",sunPow:4.6,hemi:["#c9b4e8","#e0956a",1.15],env:1.5,expo:1.3,land:"plain",haze:[.66,.46,.52],glow:[1,.45,.12],sky:Ai({turn:2,low:[1.5,.68,.34],mid:[.72,.42,.56],top:[.07,.1,.36],lit:[1.9,.92,.6],dark:[.34,.26,.42]}),grass:[.1,.2,.05,.4],verge:["#6f8f4a","#638540",4],water:{deep:[.01,.1,.2],mid:[.02,.22,.4],shal:[.1,.45,.6],mode:0},music:{key:-2,bpm:164},things:"thunder"}),frost:Ri({sun:[-.5,.46,.6],sunCol:"#fff0dc",sunPow:4.9,hemi:["#dfeaff","#b8c8ea",1.1],env:1.25,expo:1.06,land:"alps",haze:[.72,.82,.96],hazeK:.0012,glow:[.34,.26,.16],sky:Ai({turn:2.6,low:[.92,.94,.98],mid:[.5,.7,.95],top:[.05,.2,.58]}),grass:[.74,.82,.95,1],rock:[.34,.37,.44,.8],snow:1,road:[.78,.84,.95],wet:.35,verge:["#eef4ff","#e6eefc",1],paveVerge:["#dfe8f6",1],water:{deep:[.1,.26,.38],mid:[.25,.48,.6],shal:[.62,.8,.88],mode:2},music:{key:7,bpm:148},weather:["snow",1100],plants:[["fir",2,2100,{near:4.5,scale:[.7,1.5],solid:2.2}],["rock",3,260,{near:6,scale:[.6,3.2]}],["snowman",0,46,{near:3,far:18,scale:[.9,1.3],face:!0}]],things:"frost"}),canyon:Ri({sun:[-.58,.5,.5],sunCol:"#ffd29a",sunPow:5.8,hemi:["#ffe3bf","#e08a50",1.05],land:"mesa",haze:[.84,.66,.5],hazeK:.001,glow:[.6,.36,.14],sky:Ai({turn:3.3,low:[1,.84,.62],mid:[.44,.66,.86],top:[.04,.2,.52],amt:.6}),grass:[.52,.24,.1,.96],rock:[.5,.19,.08,.92],road:[.84,.72,.62],verge:["#d28a52","#c97f48",1],paveVerge:["#cf9a66",1],water:{deep:[.05,.16,.14],mid:[.1,.3,.25],shal:[.38,.44,.3],mode:0},music:{key:-3,bpm:150},weather:["dust",220],plants:[["cactus",2,420,{near:4,scale:[.8,1.4],solid:.8}],["rock",3,520,{near:4,scale:[.5,3],tint:["#d98a5c"]}],["tuft",1,900,{near:1,far:30,scale:[.5,1],tint:["#c9a45a","#a88a48"]}],["bush_0",1,260,{near:3.5,scale:[.4,.9],tint:["#8a8a4a","#a8964a"]}]],things:"canyon"}),neon:Ri({sun:[-.5,.55,.6],sunCol:"#8fb0ff",sunPow:.85,hemi:["#7a58e0","#ff4fa8",1.5],env:2.2,expo:1.7,side:1,land:"city",night:1,haze:[.085,.055,.17],hazeK:.002,glow:[.05,.05,.12],sky:Ai({turn:4,low:[.42,.14,.4],mid:[.1,.06,.22],top:[.01,.012,.05],lit:[.34,.16,.4],dark:[.06,.04,.13],stars:.5,moon:1,under:[.05,.03,.09]}),grass:[.045,.045,.06,1],rock:[.07,.07,.1,1],road:[.62,.64,.8],wet:.85,line:[.2,1.3,1.9,1],verge:["#4a4a5c","#464658",6],paveVerge:["#55556a",6],water:{deep:[.01,.012,.05],mid:[.03,.03,.1],shal:[.08,.05,.16],mode:0},music:{key:1,bpm:160,lead:"sawtooth"},weather:["rain",700],bright:1,things:"neon"}),temple:Ri({sun:[-.38,.72,.58],sunCol:"#fff0c4",sunPow:4.8,hemi:["#dff0c8","#8aa05c",1],land:"jungle",haze:[.52,.68,.58],hazeK:.0021,glow:[.34,.32,.12],sky:Ai({turn:4.6,low:[.86,.92,.8],mid:[.42,.66,.74],top:[.06,.24,.44]}),grass:[.06,.15,.03,.55],rock:[.17,.19,.11,.6],road:[.72,.7,.58],verge:["#5f7a34","#55702e",4],paveVerge:["#8f8a6c",2],water:{deep:[.02,.1,.08],mid:[.05,.24,.17],shal:[.2,.42,.26],mode:0},music:{key:-5,bpm:146},weather:["firefly",130],plants:[["jungle",2,2600,{near:6,scale:[.75,1.3],solid:2.6}],["palm",2,420,{near:4.5,scale:[.7,1.1],solid:1.5}],["fern_0",1,2600,{near:.8,far:34,scale:[.8,1.9]}],["bush",2,1100,{near:3.4,far:60,scale:[.6,1.6]}],["rock",3,220,{near:5,scale:[.6,2.4]}]],things:"temple"}),hollow:Ri({sun:[-.52,.52,-.58],sunCol:"#b4c4ff",sunPow:1.9,hemi:["#7d7cc0","#5a4a78",.9],env:1.5,expo:1.75,land:"gloom",night:1,haze:[.17,.15,.27],hazeK:.0042,glow:[.14,.16,.26],sky:Ai({turn:5.3,low:[.3,.22,.42],mid:[.1,.09,.23],top:[.012,.014,.06],lit:[.44,.42,.66],dark:[.08,.07,.17],stars:1,moon:2.2,under:[.05,.045,.08]}),grass:[.055,.075,.06,.9],rock:[.11,.1,.15,.9],road:[.52,.5,.62],wet:.25,verge:["#54604a","#4c5844",4],paveVerge:["#6c6680",2],water:{deep:[.01,.05,.03],mid:[.03,.14,.06],shal:[.12,.34,.12],mode:3},music:{key:-4,bpm:142,lead:"triangle"},weather:["firefly",110],bright:.5,plants:[["dead",2,620,{near:4.5,scale:[.9,1.7],solid:1.6}],["grave",2,620,{near:3,far:46,scale:[.9,1.5]}],["lanternpumpkin",0,190,{near:1.6,far:20,scale:[.8,1.7],face:!0}],["tuft",1,1700,{near:.8,far:26,scale:[.6,1.3],tint:["#5c6a52","#4f5a5c"]}],["rock",3,120,{near:5,scale:[.6,2]}]],things:"hollow"}),magma:Ri({sun:[-.55,.4,.6],sunCol:"#ffb078",sunPow:3,hemi:["#a08090","#ff6a2a",1.05],env:1.5,expo:1.55,land:"volcano",night:.4,haze:[.3,.16,.13],hazeK:.0015,glow:[.6,.2,.05],sky:Ai({turn:5.9,low:[1.05,.38,.16],mid:[.34,.16,.17],top:[.07,.05,.09],lit:[.62,.3,.24],dark:[.1,.07,.08],under:[.3,.08,.02]}),grass:[.075,.062,.062,1],rock:[.1,.082,.082,.95],crack:1,road:[.66,.62,.62],line:[1.6,.7,.15,1],verge:["#4a403e","#443a38",1],paveVerge:["#584a46",2],water:{deep:[1.5,.16,.01],mid:[3.2,.6,.04],shal:[5,1.7,.2],mode:1},music:{key:-1,bpm:162,lead:"sawtooth"},weather:["ember",480],plants:[["basalt",2,300,{near:5,scale:[.7,1.9],solid:2.6}],["dead_0",1,150,{near:4,scale:[.7,1.2],solid:1.2}],["crystal_0",1,170,{near:3,scale:[.6,1.5]}],["rock",3,700,{near:4,scale:[.5,3],tint:["#5a4c4a"]}]],things:"magma"}),orbit:Ri({sun:[-.6,.52,.55],sunCol:"#fff4e2",sunPow:5,hemi:["#6a78d8","#3a2a7a",.9],env:1.4,expo:1.35,side:.6,land:"none",haze:[.03,.03,.09],hazeK:12e-5,glow:[0,0,0],sky:Ai({low:[.05,.04,.13],mid:[.025,.025,.085],top:[.008,.008,.03],lit:[0,0,0],dark:[0,0,0],amt:0,stars:2,space:1,under:[.02,.02,.06]}),road:[.46,.5,.66],line:[.3,1.5,2.2,1],verge:["#6a7590","#64708a",1],paveVerge:["#78839c",1],water:null,music:{key:3,bpm:154,lead:"triangle"},bright:.6,weather:["mote",160],things:"orbit"}),snack:Ri({sun:[-.5,.62,.52],sunCol:"#ffe9c8",sunPow:5.2,hemi:["#fff4e4","#f0d2b0",1],env:1,expo:.95,land:"table",haze:[.9,.8,.66],hazeK:36e-5,glow:[.35,.26,.12],sky:Ai({low:[1,.86,.66],mid:[1,.9,.72],top:[1,.94,.8],amt:0,under:[.5,.4,.3]}),crack:-1,road:[.74,.37,.2],line:[.95,.86,.8,0],verge:["#f6c9d6","#f2bccc",1],paveVerge:["#ffe3c4",1],rock:[.62,.4,.2,0],water:{deep:[1.25,1.2,1.1],mid:[1.4,1.34,1.22],shal:[1.5,1.44,1.32],mode:0},music:{key:4,bpm:158,lead:"triangle"},weather:["sunmote",150],plants:[["loop",3,1100,{near:3,far:52,scale:[.8,1.8]}],["berry",1,420,{near:3.5,far:200,scale:[.9,2.4],solid:1.6}],["rock",3,520,{near:2.5,far:55,scale:[.2,.9],tint:["#e0a862","#c98a4b"]}]],things:"snack"})};var gr=(s,t,e=4)=>1-Math.abs(_e(s,t,e)*2-1),yu={island:(s,t,e,i)=>{let n=62-e+(_e(s*.012,t*.012)-.5)*46;return{h:n>0?Math.min(i,1+n*.11)+(_e(s*.03,t*.03)-.45)*2.4*Rt(n/40):-Math.min(14,.6-n*.1),e:n}},hills:(s,t,e,i)=>({h:i+(_e(s*.011,t*.011)-.45)*26*Rt((e-14)/90)+46*Rt((e-190)/300)*_e(s*.005,t*.005),e:60}),plain:(s,t,e,i)=>({h:i-.4+(_e(s*.02,t*.02)-.5)*2*Rt((e-40)/60)+60*Rt((e-420)/500)*_e(s*.004,t*.004),e:60}),alps:(s,t,e,i)=>{let n=Rt((e-22)/190),r=gr(s*.0068+3,t*.0068,4);return{h:i*(1-n*.25)+n*(34+118*r*r*(.6+.6*_e(s*.004,t*.004)))+130*Rt((e-210)/420)*r+(_e(s*.03,t*.03)-.5)*5,e:60}},mesa:(s,t,e,i)=>{let n=_e(s*.0085+11,t*.0085+2,4),r=Rt((n-.5)/.035)*30+Rt((n-.58)/.03)*26+Rt((n-.655)/.025)*24;return{h:i+r*Rt((e-26)/26)+(_e(s*.03,t*.03)-.5)*3+14*Rt((e-260)/300),e:60}},city:(s,t,e,i)=>({h:i-.3+0*e,e:60,pave:1}),jungle:(s,t,e,i)=>({h:i+(_e(s*.014,t*.014)-.42)*34*Rt((e-16)/70)+90*Rt((e-170)/330)*gr(s*.006,t*.006,3),e:60}),gloom:(s,t,e,i)=>({h:i+(_e(s*.013,t*.013)-.45)*22*Rt((e-16)/70)+60*Rt((e-210)/330)*gr(s*.006,t*.006,3),e:60}),volcano:(s,t,e,i)=>{let n=Math.hypot(s+20,t+190),r=Math.max(0,128-n)*1.05,a=n<20?r-(20-n)*3.2:r,o=120-e+(_e(s*.012,t*.012)-.5)*60,l=(gr(s*.02,t*.02,3)-.5)*9*Rt((e-15)/40);return{h:o>0||n<130?Math.max(i*Rt((o+10)/40)+l,a*Rt((e-20)/30)+Math.min(i,12)):-Math.min(8,.8-o*.08)+70*Rt((e-480)/300)*gr(s*.006,t*.006,3),e:n<130?60:o}},table:(s,t,e,i)=>{let n=Rt((e-16)/60),r=_e(s*.009,t*.009);return{h:i*(1-.5*Rt((e-120)/300))+(Math.sin(s*.045+r*9)*Math.sin(t*.038+r*7)*2.6+(r-.45)*12)*n,e:60}},none:()=>({h:-400,e:-60})};var Pa=[[1500,90],[420,84],[250,52],[200,24],[160,16],[0,15.5],[-120,16.5],[-160,32],[-186,53],[-236,57],[-239,20],[-231,-8],[-246,-34],[-272,-34],[-287,-8],[-287,60],[-318,63],[-356,36],[-371,-44],[-360,-116],[-333,-196],[-350,-300],[-440,-430],[-700,-640],[-1500,-760],[-1500,-1500],[1500,-1500]],La=(s,t)=>{let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},fv=(s,t)=>{let e=Math.floor(s),i=Math.floor(t),n=Rt(s-e),r=Rt(t-i);return(La(e,i)*(1-n)+La(e+1,i)*n)*(1-r)+(La(e,i+1)*(1-n)+La(e+1,i+1)*n)*r},_e=(s,t,e=4)=>{let i=.5,n=0;for(let r=0;r<e;r++)n+=i*fv(s,t),s=s*2.03+5.3,t=t*2.03+1.7,i*=.5;return n};function hc(s,t){let e=1e9,i=!1;for(let n=0,r=Pa.length-1;n<Pa.length;r=n++){let[a,o]=Pa[r],[l,c]=Pa[n],h=l-a,u=c-o,d=Math.max(0,Math.min(1,((s-a)*h+(t-o)*u)/(h*h+u*u)));e=Math.min(e,Math.hypot(s-a-h*d,t-o-u*d)),o>t!=c>t&&s<(l-a)*(t-o)/(c-o)+a&&(i=!i)}return i?e:-e}var _u=(s,t,e,i,n)=>{let r=[];for(let o=e;o<=i+.01;o+=n)r.push(o);let a=n;for(let o=e;o>s;)a*=1.16,o-=a,r.unshift(Math.max(s,o));a=n;for(let o=r[r.length-1];o<t;)a*=1.16,o+=a,r.push(Math.min(t,o));return r},Da=class{constructor(t,e=3,i=null){this.track=t,this.form=t.home?null:yu[i];let n=this.box=[1e9,-1e9,1e9,-1e9];for(let u=0;u<t.n;u++)n[0]=Math.min(n[0],t.x[u]),n[1]=Math.max(n[1],t.x[u]),n[2]=Math.min(n[2],t.z[u]),n[3]=Math.max(n[3],t.z[u]);t.home?this.box=[-410,260,-330,110]:this.box=[n[0]-62,n[1]+62,n[2]-62,n[3]+62];let[r,a,o,l]=this.box;this.mid=t.point((t.lip+t.land)/2,0),this.startY=t.get("y",t.start),this.xs=_u(r-1100,a+1250,r,a,e),this.zs=_u(o-1100,l+1400,o,l,e);let c=this.xs.length,h=this.zs.length;this.h=new Float32Array(c*h),this.mix=new Float32Array(c*h*3),this.knots=[];for(let u=0;u<t.n;u+=8)this.knots.push([t.x[u],t.z[u],Math.min(t.y[u],u*t.step>t.lip-30&&u*t.step<t.land?6:99)]);for(let u=0;u<h;u++)for(let d=0;d<c;d++)this.cell(d,u,u*c+d)}road(t,e){let i=this.track,n=1e9,r=0;for(let o=0;o<i.n;o+=2){let l=(i.x[o]-t)**2+(i.z[o]-e)**2;l<n&&(n=l,r=o)}let a=i.project(t,e,r*i.step);return{dist:Math.sqrt(n),s:a.s,d:a.d}}base(t,e,i){if(i<0){let u=this.isle(t,e);return Math.max(-Math.min(16,1+-i*.22),u)}let n=0,r=0;for(let[u,d,f]of this.knots){let g=(u-t)**2+(d-e)**2,v=1/(g*Math.sqrt(g)+300);n+=v,r+=v*f}r/=n;let a=Math.max(0,-e-235+Math.max(0,-t-150)*.1),o=Math.max(0,t-235),l=Rt((Math.min(a,400)+Math.min(o,300))/260);r+=(_e(t*.018,e*.018)-.46)*(5+22*l)+a*.34*(.55+_e(t*.006+9,e*.006)*1.3)+o*.3*(.4+_e(t*.008+3,e*.008+4)*1.3);let c=r-2;r-=(a*.34*.9+o*.2)*(1-Rt(i/260))*(t<-200||t>240?1:0),r=Math.max(r,3+c*.1);let h=1-Math.abs(_e(t*.0045+2,e*.0045,3)*2-1);return r+=Math.max(0,a-60)*h*h*.3*Rt(i/260),r}isle(t,e){let i=-99;for(let[n,r,a,o]of[[-820,520,210,95],[560,980,260,120],[-280,1180,170,60]]){let l=Math.hypot(t-n,e-r)/a;l<1.15&&(i=Math.max(i,o*(1-l*l)*(.5+_e(t*.011,e*.011,5))-3))}return i}wildCell(t,e,i){let n=this.xs[t],r=this.zs[e],a=this.track,o=this.road(n,r),l=0,c=0;for(let[v,p,m]of this.knots){let x=(v-n)**2+(p-r)**2,S=1/(x*Math.sqrt(x)+300);l+=S,c+=S*m}c/=l;let h=this.form(n,r,o.dist,c),u=o.d>0?a.get("wallR",o.s):a.get("wallL",o.s),d=o.s>a.lip-3&&o.s<a.land+1,f=h.h,g=h.pave||0;if(f>-300){let v=Rt((175-Math.abs(n-8))/30)*Rt((34-Math.abs(r+6))/12);if(f=f*(1-v)+(this.startY-.3)*v,v>.5&&(g=1),v>.5&&(h.e=60),!d){let T=Rt((o.dist-u-2.5)/(h.e<0?3:15));f=(a.height(o.s,Math.max(-u-2,Math.min(u+2,o.d)))-.45)*(1-T)+f*T}let p=this.mid,m=(n-p.x)*p.tx+(r-p.z)*p.tz,x=-(n-p.x)*p.tz+(r-p.z)*p.tx,S=Math.sin(x*.021)*16*Rt((Math.abs(x)-30)/80),M=(a.land-a.lip)/2-4,P=(1-Rt((Math.abs(m+S)-M)/7))*(1-Rt((Math.abs(x)-230)/120))*(d?1:Rt((o.dist-u-6)/14));f=f*(1-P)+Math.min(f,-4)*P}this.h[i]=f,this.mix[i*3]=g,this.mix[i*3+1]=h.e,this.mix[i*3+2]=0}cell(t,e,i){if(this.form)return this.wildCell(t,e,i);let n=this.xs[t],r=this.zs[e],a=hc(n,r),o=this.track,l=this.base(n,r,a),c=0;if(n>-430&&n<270&&r>-330&&r<120){let h=this.road(n,r),u=h.d>0?o.get("wallR",h.s):o.get("wallL",h.s),d=h.s>o.gallery[0]-10&&h.s<o.gallery[1]+10,f=h.s>o.lip-3&&h.s<o.land+1;if(d&&h.d<0&&(l+=17*Rt((-h.d-u-1)/12)*Rt((h.s-o.gallery[0]+10)/20)*Rt((o.gallery[1]+10-h.s)/20)),a>0&&!f&&(l=Math.max(l,1.6)),a>0&&r>-60&&n>-210&&n<190){let g=Rt((60+r)/22);l=l*(1-g)+2.9*g,c=Rt((70+r)/16)*Rt((n+138)/18)}if(f)Math.abs(h.d)<40&&a<4&&(l=Math.min(l,-3));else{let g=Rt((h.dist-u-2.5)/(a<0?3:15)),v=o.height(h.s,Math.max(-u-2,Math.min(u+2,h.d)))-.45;(a>-2||g<.5)&&(l=v*(1-g)+l*g),h.s>o.town[0]-20&&h.s<o.town[1]+10&&(c=Math.max(c,1-Rt((h.dist-u-6)/10)))}}a>=0&&a<5&&l<6&&(l=l*Rt(a/1.5)+-.8*(1-Rt(a/1.5))),this.h[i]=l,this.mix[i*3]=c,this.mix[i*3+1]=a,this.mix[i*3+2]=_e(n*.03,r*.03)}find(t,e){let i=0,n=t.length-2;for(;i<n;){let r=i+n+1>>1;t[r]<=e?i=r:n=r-1}return i}height(t,e){let i=this.find(this.xs,t),n=this.find(this.zs,e),r=this.xs.length,a=Math.max(0,Math.min(1,(t-this.xs[i])/(this.xs[i+1]-this.xs[i]))),o=Math.max(0,Math.min(1,(e-this.zs[n])/(this.zs[n+1]-this.zs[n]))),l=n*r+i;return(this.h[l]*(1-a)+this.h[l+1]*a)*(1-o)+(this.h[l+r]*(1-a)+this.h[l+r+1]*a)*o}slope(t,e){return Math.hypot(this.height(t+1.5,e)-this.height(t-1.5,e),this.height(t,e+1.5)-this.height(t,e-1.5))/3}};function Mu(s){let{xs:t,zs:e,h:i,mix:n}=s,r=t.length,a=e.length,o=new Float32Array(r*a*3),l=[];for(let d=0;d<a;d++)for(let f=0;f<r;f++){let g=d*r+f;if(o[g*3]=t[f],o[g*3+1]=i[g],o[g*3+2]=e[d],f&&d&&Math.max(i[g],i[g-1],i[g-r],i[g-r-1])>-9){let v=g-r-1,p=g-r,m=g-1;l.push(v,m,p,p,m,g)}}let c=new se;c.setAttribute("position",new ne(o,3)),c.setAttribute("aMix",new ne(n,3)),c.setIndex(l),c.computeVertexNormals();let h=new Xe({roughness:.95,metalness:0});h.onBeforeCompile=d=>{Object.assign(d.uniforms,Ds(),{uGrA:mt.uGrA,uRkA:mt.uRkA,uCrack:mt.uCrack,uTime:mt.uTime}),Le(d),d.vertexShader=Us(d.vertexShader).replace("#include <common>",`#include <common>
attribute vec3 aMix; varying vec3 vX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vX=aMix;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vX;${Ls} uniform vec4 uGrA,uRkA; uniform float uCrack,uTime; float kR; vec2 qr; float kP;`).replace("#include <color_fragment>",`vec3 wn=normalize(vWN), an=abs(wn); float far=smoothstep(60.,260.,length(vViewPosition)); qr=(an.y>.75?vW.xz:an.x>an.z?vW.zy:vW.xy)*.085; vec2 qg=vW.xz*.24; float mac=cloudy(vW.xz*.045), mid=cloudy(vW.xz*.31);
 kR=smoothstep(.80,.66,wn.y+(mid-.5)*.16); float shore=(1.-smoothstep(1.,9.,vX.y+mid*4.))*smoothstep(4.5,1.5,vW.y); kR=max(kR,shore*.9); kP=smoothstep(.45,.55,vX.x+(mid-.5)*.2)*(1.-kR);
 vec3 gr=detail(qg,4.); gr=mix(gr,detail(qg*.19,4.),.45); gr*=mix(vec3(.86,.92,.80),vec3(1.5,1.22,1.1),smoothstep(.35,.7,mac)); gr=mix(gr,vec3(.10,.13,.045),far*.45); vec3 bare=detail(vW.xz*.16,3.)*vec3(1.05,.86,.62); gr=mix(gr,bare,smoothstep(.66,.78,mid*.6+mac*.45)*.7);
 vec3 rk=mix(detail(qr,3.),detail(qr*.31+.4,3.),.45)*vec3(1.32,1.16,1.)*(.8+.45*mac); rk*=mix(1.,.55,smoothstep(1.3,.2,vW.y)); vec3 pv=detail(vW.xz*.20,6.)*vec3(1.75,1.75,1.75)*(.85+.3*mid);
 float gl=dot(gr,vec3(2.9)), rl=dot(rk,vec3(1.25)); gr=mix(gr,uGrA.rgb*mix(1.,gl,.32+.3*step(uSnow,.5)),uGrA.a); rk=mix(rk,uRkA.rgb*mix(1.,rl,.75),uRkA.a); pv=mix(pv,uGrA.rgb*dot(pv,vec3(1.6))*1.6,uGrA.a*.85*step(.99,uGrA.a)); if(uSnow>.5) rk=mix(rk,uGrA.rgb,smoothstep(.55,.72,wn.y+(mid-.5)*.3)*.9);
 if(uCrack<0.){ vec2 cg=abs(fract(vW.xz/13.)-.5), cw=fwidth(vW.xz/13.)*.75+.002; vec2 cb=smoothstep(.25-cw,.25+cw,cg); float wv=.90+.10*(sin(vW.x*9.)*sin(vW.z*9.))*(1.-far); gr=mix(vec3(.90,.86,.78),vec3(.78,.055,.075),(cb.x+cb.y)*.5)*wv*(.82+.3*mac); pv=gr; float ly=vW.y*.42+sin(vW.x*.16)*.16+sin(vW.z*.13)*.16, lb=fract(ly); float sp=.72+.5*cloudy(vW.xy*1.3+vW.z*1.1); vec3 cake=mix(vec3(.86,.56,.24),vec3(.40,.17,.07),step(.5,fract(ly*.5)))*sp; cake=mix(cake,vec3(.95,.90,.82),smoothstep(.70,.73,lb)); cake=mix(cake,vec3(.72,.03,.08),smoothstep(.88,.90,lb)); rk=cake; kR=smoothstep(.74,.62,wn.y); kP=0.; }
 diffuseColor.rgb=mix(mix(gr,rk,kR),pv,kP);`).replace("#include <normal_fragment_maps>","normal=uCrack<0.?normal:kP>.5?bend(normal,vW.xz*.20,6.,1.):kR>.5?bend(normal,qr,3.,1.5):bend(normal,qg,4.,.8);").replace("#include <emissivemap_fragment>","if(uCrack>0.){ vec2 cq=vW.xz*.055; float cw=vn(cq*2.3+4.)*1.4; float cr=abs(vn(cq+cw)*2.-1.); float c2=abs(vn(cq*2.7+cw*.6+7.)*2.-1.); float k=max(smoothstep(.075,.0,cr),smoothstep(.05,.0,c2)*.7)*smoothstep(.45,.62,vn(vW.xz*.017+3.)); totalEmissiveRadiance+=mix(vec3(1.6,.12,.0),vec3(5.,1.5,.15),k*k)*k*(.75+.25*sin(uTime*1.3+vW.x*.1))*uCrack; }").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=standing(); reflectedLight.indirectSpecular*=standing()*.5;")},h.customProgramCacheKey=()=>"land";let u=new ut(c,h);return u.receiveShadow=!0,u.userData.still=!0,u}function pv(s,t){let i=new Float32Array(262144);for(let r=0;r<512;r++)for(let a=0;a<512;a++)i[r*512+a]=s.height(t.x+(a+.5)/512*t.z,t.y+(r+.5)/512*t.w);let n=new Fn(i,512,512,Vn,We);return n.minFilter=n.magFilter=ze,n.needsUpdate=!0,n}function bu(s,t,e){let i=s.box,n=new Qt(i[0]-60,i[2]-60,i[1]-i[0]+120,i[3]-i[2]+120),r=c=>({value:new I(...c)}),a=new ke(6e3,6e3,1,1);a.rotateX(-Math.PI/2);let o=new oe({transparent:!1,uniforms:{...mt,uSky:{value:t},uFloor:{value:pv(s,n)},uBox:{value:n},uSun:{value:yn},wDeep:r(e.deep),wMid:r(e.mid),wShal:r(e.shal),uMode:{value:e.mode}},vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vW; uniform sampler2D uSky,uFloor; uniform vec4 uBox; uniform vec3 uSun,uHaze,uGlowC,uSunC,wDeep,wMid,wShal; uniform float uTime,uFarOn,uMode,uHazeK; uniform highp sampler2DShadow uFar; uniform mat4 uFarM;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float wave(vec2 p){float t=uTime*.9; mat2 r=mat2(.8,.6,-.6,.8); float s=0.,a=.5; p*=.16; for(int i=0;i<5;i++){ s+=a*(1.-abs(vn(p+vec2(t*.35,t*.22)*(1.+float(i)*.35))*2.-1.)); p=r*p*2.1+3.7; a*=.46; } return s;}
vec3 sky(vec3 d){ vec2 u=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5); return textureLod(uSky,u,2.5).rgb; }
vec3 molten(vec2 p,float dist){ float t=uTime*.10; vec2 q=p*.045; float w=vn(q*1.7+vec2(t,-t))*1.6; float a=vn(q+w+vec2(t*.6,t*.3)), b=vn(q*2.9+w*1.4-vec2(t*.8,0.)); float crust=smoothstep(.34,.62,a*.62+b*.38); float vein=pow(1.-abs(b*2.-1.),6.); vec3 hot=mix(wShal,wMid,smoothstep(.15,.5,a)); vec3 c=mix(hot,wDeep*.16+vec3(.03,.012,.01),crust); return c+wMid*vein*.7*(.7+.3*sin(uTime*2.+p.x*.2)); }
void main(){ vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW); vec2 p=vW.xz; float e=.09+dist*.0035, k=1./(1.+dist*.006); float w0=wave(p),wx=wave(p+vec2(e,0.)),wz=wave(p+vec2(0.,e)); vec3 N=normalize(vec3(-(wx-w0)/e*.62*k,1.,-(wz-w0)/e*.62*k));
 vec2 q=(p-uBox.xy)/uBox.zw; float fl=(q.x<0.||q.y<0.||q.x>1.||q.y>1.)?-16.:texture2D(uFloor,q).r; float dp=max(0.,-fl);
 float F=.02+.98*pow(1.-max(0.,dot(N,V)),5.); F=mix(F,min(F,.55),.6); vec3 R=reflect(-V,N); R.y=abs(R.y)+.02; vec3 rf=sky(normalize(R));
 vec3 deep=wDeep, mid=wMid, shal=wShal; vec3 c=mix(shal,mid,smoothstep(.3,3.6,dp)); c=mix(c,deep,smoothstep(3.,14.,dp)); c*=.72+.55*w0;
 float sh=1.; if(uFarOn>.5){ vec3 s=(uFarM*vec4(vW,1.)).xyz*.5+.5; if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.){ s.z-=.0012; sh=texture(uFar,s+vec3(N.xz*.0006,0.)); } } c*=mix(.5,1.,sh); vec3 o=mix(c,rf,F);
 o+=uSunC*vec3(1.,.9,.75)*pow(max(0.,dot(normalize(uSun+V),N)),420.)*14.*sh;
 float edge=dp+ (vn(p*.55+uTime*.25)-.5)*1.1+sin(uTime*.9+vn(p*.07)*12.)*.22; float foam=smoothstep(1.35,.25,edge)*smoothstep(.34,.62,vn(p*2.6+uTime*.3)*.55+vn(p*6.1-uTime*.2)*.45+(.9-edge)*.35); foam+=smoothstep(.80,.92,w0)*.28*smoothstep(260.,20.,dist); o=mix(o,(uSunC*.75+.18)*mix(.55,1.,sh),clamp(foam,0.,1.)*.9);
 if(uMode>.5&&uMode<1.5) o=molten(p,dist); else if(uMode>1.5&&uMode<2.5){ float ck=abs(vn(p*.10+vn(p*.3)*1.2)*2.-1.), c3=abs(vn(p*.31+9.)*2.-1.); vec3 ice=mix(wMid,wShal,vn(p*.06)); ice=mix(ice,vec3(.92,.97,1.),max(smoothstep(.05,.0,ck),smoothstep(.035,.0,c3)*.6)); ice=mix(ice,vec3(.86,.92,1.),smoothstep(.55,.75,vn(p*.09+5.))); o=mix(ice*mix(.45,1.,sh),sky(normalize(vec3(R.x,abs(R.y),R.z))),F*.5+.06); } else if(uMode>2.5) o=mix(o,wShal*1.3,.25+.4*smoothstep(.42,.72,vn(p*.13+uTime*.05)*.5+vn(p*.31-uTime*.04)*.32+vn(p*.83)*.18));
 float hz=1.-exp(-max(0.,dist-30.)*uHazeK); o=mix(o,uHaze+uGlowC*pow(max(0.,dot(-V,uSun)),6.),hz); gl_FragColor=vec4(o,1.); }`}),l=new ut(a,o);return l.frustumCulled=!1,l.renderOrder=-1,l}var wu=s=>{let t=parseInt(s.slice(1),16);return[t>>16,t>>8&255,t&255].map(e=>e)},vr=class{constructor(t){this.t=t,this.p=[],this.c=[],this.m=[],this.i=[],this.u=[]}run(t,e,i,n,r=!1){let a=null,o=Math.max(1,Math.round((e-t)/i));for(let l=0;l<=o;l++){let c=t+(e-t)*l/o,h=n(c,l);if(!h){a=null;continue}let u=this.p.length/3;for(let[d,f,g,v=0,p=.85,m=0,x=0]of h){let S=this.t.point(c,d);this.p.push(S.x,S.y+f,S.z),this.c.push(...wu(g),255),this.m.push(p*255,m*255,v*20,x*255)}if(a!==null)for(let d=0;d<h.length-1;d++){let f=a+d,g=u+d;r?this.i.push(f,g,f+1,f+1,g,g+1):this.i.push(f,f+1,g,f+1,g+1,g)}a=u}return this}mesh(t){let e=new se;e.setAttribute("position",new Dt(this.p,3)),e.setAttribute("aCol",new ne(new Uint8Array(this.c),4,!0)),e.setAttribute("aMat",new ne(new Uint8Array(this.m),4,!0)),e.setIndex(this.i);let i=e.toNonIndexed();i.computeVertexNormals();let n=new ut(i,t);return n.receiveShadow=!0,n.userData.still=!0,n}};function mv(s,t){let e=new Xe({roughness:.9,metalness:0});return e.onBeforeCompile=i=>{Object.assign(i.uniforms,Ds(),{uStart:{value:s.start},uLip:{value:s.lip},uLand:{value:s.land},uRoad:mt.uRoad,uWet:mt.uWet,uLine:mt.uLine,uSide:{value:t.side||0}}),Le(i),i.vertexShader=Us(i.vertexShader).replace("#include <common>",`#include <common>
attribute vec4 aR; varying vec4 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vR; uniform float uStart,uLip,uLand,uWet; uniform vec3 uRoad; uniform vec4 uLine; uniform float uSide; float pud;${Ls} float rub, pnt; float box(float a,float b,float x,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`).replace("#include <color_fragment>",`float d=vR.y, S=vR.x, hw=vR.w; vec2 q=vW.xz*.27; float n1=cloudy(vW.xz*.11), n2=cloudy(vW.xz*.9); vec3 a=detail(q,5.); a=mix(a,detail(q*.27+.3,5.),.4); a*=uRoad*(.82+.36*n1); pud=uWet*smoothstep(.34,.62,n1*.75+n2*.25); a*=1.-.55*pud; if(uSnow>0.) a=mix(a,vec3(.70,.77,.90),uSnow*.85*smoothstep(.42,.80,n1*.45+n2*.35+abs(d)/hw*.42-exp(-pow((d-vR.z)/2.6,2.))*.34));
 float pat=step(.62,vn(vec2(floor(S/17.)*3.7,1.3)))*step(.5,vn(vec2(floor(S/17.)*9.1,4.)))*box(-hw*.9,-.6,d,.02); a*=1.-.16*pat; rub=exp(-pow((d-vR.z)/2.3,2.))*(.62+.5*n2); float t1=exp(-pow((d-vR.z-.85)/.34,2.))+exp(-pow((d-vR.z+.85)/.34,2.)); a*=1.-.44*rub-.16*min(1.,t1)*n2;
 float fw=fwidth(d), w=max(.012,fw*.6), ed=abs(d); pnt=box(hw-.38,hw-.20,ed,w); float ds=S-uStart; float fs=max(.02,fwidth(S)*.6);
 if(abs(ds)<1.25){ vec2 c=floor(vec2(d,ds)/.62+.0001); pnt=max(pnt*0.,mod(c.x+c.y,2.)); a=mix(a,vec3(.018),.9); }
 float gr=(-ds-4.4)/5.2, gi=floor(gr); if(gr>0.&&gr<8.){ float side=mod(gi,2.)<.5?-3.3:3.3, gx=abs(d-side), gs=fract(gr)*5.2; pnt=max(pnt,box(.0,.13,gs,fs*.6)*step(gx,1.25)); pnt=max(pnt,box(1.12,1.25,gx,w)*step(gs,1.6)); }
 float jl=uLip-S; if(jl>2.&&jl<19.){ float v=fract((jl+ed*.8)/6.5); pnt=max(pnt,box(.0,.30,v,fs*.2)*step(ed,hw-1.2)*.9); }
 if(jl>-.2&&jl<1.3){ pnt=mod(floor(d/.9)+step(.65,jl),2.); a=vec3(.02); }
 float wear=smoothstep(.15,.55,n2*.65+n1*.35)*(1.-.55*rub); vec3 pc=(jl>-.2&&jl<19.)?vec3(1.,.55,.05):min(uLine.rgb,vec3(1.)); diffuseColor.rgb=mix(a,pc*.82,pnt*mix(.55,1.,wear));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.86-.26*rub,.5,pnt*.6),.07,pud*.92);").replace("#include <emissivemap_fragment>","if(uSide>0.){ vec3 sg=vec3(1.,.10,.45)*exp(-max(0.,hw+1.8-d)/2.4)+vec3(.08,.62,1.)*exp(-max(0.,hw+1.8+d)/2.4); totalEmissiveRadiance+=sg*uSide*(.10+pud*.75)*(.55+.45*n1); } totalEmissiveRadiance+=uLine.rgb*uLine.w*pnt*((S>uLip-19.&&S<uLip+2.)||abs(S-uStart)<1.3?0.:1.);").replace("#include <normal_fragment_maps>","normal=bend(normal,q,5.,.9*(1.-.5*pnt)*(1.-pud*.9));").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=standing(); reflectedLight.indirectSpecular*=standing()*.75;")},e.customProgramCacheKey=()=>"asphalt",e}function gv(s,t){let e=[],i=[],n=[],a=-1,o=s.n*1;for(let h=0;h<=o;h++){let u=h*s.step,d=s.mod(u);if(d>s.lip+.01&&d<s.land-.01){a=-1;continue}let g=s.get("half",u),v=e.length/3;for(let p=0;p<=10;p++){let m=g*(p/10*2-1),x=s.point(u,m);e.push(x.x,x.y,x.z),i.push(u,m,s.get("line",u),g)}if(a>=0)for(let p=0;p<10;p++){let m=a+p,x=v+p;n.push(m,m+1,x,m+1,x+1,x)}a=v}let l=new se;l.setAttribute("position",new Dt(e,3)),l.setAttribute("aR",new Dt(i,4)),l.setIndex(n),l.computeVertexNormals();let c=new ut(l,mv(s,t));return c.receiveShadow=!0,c.userData.still=!0,c}var uc=[["#0f4fb5","#fff","BRISA"],["#e3122c","#fff","VELOCE"],["#ffc21a","#151515",null],["#0d8a5f","#fff","LIMONATA"],["#151515","#ffc21a","KURB KINGS"],["#f6f1e4","#d3262f","GELATI NOVE"],["#6a2bb8","#fff","NOTTE FM"],["#ff6a1a","#fff","TURBO TORTA"]];function Su(s="PORTO SOLE"){let t=document.createElement("canvas");t.width=1024,t.height=1024;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",uc.forEach(([n,r,a],o)=>{let l=a||s,c=o*128;e.fillStyle=n,e.fillRect(0,c,1024,128),e.fillStyle=r,e.globalAlpha=.16;for(let u=-1;u<9;u++)e.beginPath(),e.moveTo(u*130,c+128),e.lineTo(u*130+50,c+128),e.lineTo(u*130+120,c),e.lineTo(u*130+70,c),e.fill();e.globalAlpha=1;let h=104;do e.font=`italic 900 ${h}px "Barlow Condensed", sans-serif`,h-=4;while(e.measureText(l).width>400);e.fillText(l,256,c+70),e.fillText(l,768,c+70)});let i=new Se(t);return i.colorSpace=Kt,i.anisotropy=8,i}var De=s=>{let t=new Xe(s);return t.onBeforeCompile=Le,t.customProgramCacheKey=()=>"plain"+Object.keys(s).join(),t};function vv(s,t,e){let i=[],n=[],r=[];for(let[l,c,h,u=.1,d=.82,f=0]of e)for(let g=l,v=0;g<c-4;g+=9,v++)for(let p=0;p<3;p++){let m=(v*5+(h>0?3:0))%uc.length,x=i.length/3;for(let S of[p,p+1]){let M=g+S*3,P=h*((h>0?s.get("wallR",M):s.get("wallL",M))-.03+f),T=s.point(M,P);for(let R of[u,u+d]){i.push(T.x,T.y+R,T.z);let A=h>0?1-S/3:S/3;n.push(A,1-(m+(R>u?.02:.98))/uc.length)}}h>0?r.push(x,x+1,x+2,x+1,x+3,x+2):r.push(x,x+2,x+1,x+1,x+2,x+3)}let a=new se;a.setAttribute("position",new Dt(i,3)),a.setAttribute("uv",new Dt(n,2)),a.setIndex(r),a.computeVertexNormals();let o=new ut(a,De({map:t,roughness:.5,side:Zt}));return o.receiveShadow=!0,o.userData.still=!0,o}function xv(s,t){let e=new vr(s);for(let i of[-1,1])for(let n=0;n<s.n;n++){let r=n*s.step,a=r+s.step/2;if(a>s.lip-46&&a<s.land+26||a>s.start-60&&a<s.start+40||Math.max(...[-10,0,10].map(d=>Math.abs(s.get("curve",a+d))))<.0085)continue;let l=(s.level.kerb||["#d81e2c","#f4f1ea"])[n%2?0:1],c=s.get("half",r),h=s.get("half",r+s.step),u=d=>{let f=d?h:c,g=[[f-.02,.012],[f+.34,.085],[f+.8,.05],[f+1,-.06]].map(([v,p])=>[v*i,p,l,1,.6]);return i>0?g:g.reverse()};e.run(r,r+s.step,s.step,(d,f)=>u(f))}return e.mesh(t)}var ti=(s,t,e)=>{let i=s.mod(t);return s.home?i<196||i>s.len-112||i>s.lip-46&&i<s.lip||i>s.land&&i<s.land+34?"wall":i>s.gallery[0]-10&&i<s.gallery[1]+10?"gallery":i>s.lip-1&&i<s.land+1?null:i>s.town[0]&&i<s.town[1]?"stone":"armco":i>s.lip-1&&i<s.land+1?null:s.level.void?"rail":i<196||i>s.len-112||i>s.lip-46&&i<s.land+34?"wall":s.level.edge};function yv(s,t,e){let i=new vr(s),n=r=>{if(!s.home){let o=ti(s,r,1);return o==="wall"||o==="rail"?[e.paveVerge[0],e.paveVerge[1],.85]:[e.verge[0],e.verge[2],.95]}let a=ti(s,r,1);return a==="armco"?["#8f9c4c",4,.95]:a==="stone"?["#a8927c",6,.9]:["#a79e92",6,.9]};for(let r=0;r<s.n;r++){let a=r*s.step;if(!ti(s,a+1,1))continue;let[o,l,c]=n(a+1),h=s.home?o==="#8f9c4c"?"#7d8f3c":o:o===e.verge[0]?e.verge[1]:o;for(let u of[-1,1])i.run(a,a+s.step,s.step,d=>{let f=s.get("half",d),g=u>0?s.get("wallR",d):s.get("wallL",d),v=[[f-.1,-.03],[f+.9,-.05],[(f+g)/2+.4,-.02],[g+.9,0],[g+2.6,-.5]].map(([p,m])=>[p*u,m,h,l,c]);return u>0?v:v.reverse()})}return i.mesh(t)}function _v(s,t,e){let i=new vr(s),n=(g,v,p,m,x,S,M,P=S,T=0)=>{i.run(g,v,2,R=>{let A=(p>0?s.get("wallR",R):s.get("wallL",R))+T,w=[[A,-.5,S,M],[A,m,S,M],[A,m,P,M],[A+x,m,P,M],[A+x,m,S,M],[A+x,-2.5,S,M]].map(([_,...C])=>[_*p,...C]);return p>0?w:w.reverse()})},r=0,a=[ti(s,1,1)];for(let g=1;g<=s.n;g++){let v=g===s.n?"end":ti(s,g*s.step+1,1);if(v===a[0])continue;let p=r*s.step,m=g*s.step;if(a[0]==="wall")for(let x of[-1,1])n(p,m,x,1.05,.42,"#d8d4ca",1,"#e8e4da");if(a[0]==="rail")for(let x of[-1,1])Mv(i,s,p,m,x);if(a[0]==="snow")for(let x of[-1,1])bv(i,s,p,m,x);if(a[0]==="stone")for(let x of[-1,1])n(p,m,x,.95,.5,"#e0d0b4",2,"#efe4cf");r=g,a=[v]}let o=s,[l,c]=o.gallery;o.home&&n(l-10,c+10,-1,6.4,1.2,"#cdbb9c",2);let h=g=>o.get("wallR",g),u=g=>o.get("wallL",g);if(o.level.void)return wv(i,o),i.mesh(t);if(o.home&&n(l-10,c+10,1,.85,.5,"#e0d0b4",2,"#efe4cf"),o.home){i.run(l-2,c+2,2,g=>[[h(g)-.1,7,"#d9c8aa",2],[h(g)+1.7,7,"#d9c8aa",2],[h(g)+1.7,5.7,"#cdbb9c",2],[h(g)-.1,5.7,"#cdbb9c",2],[h(g)-.1,7,"#cdbb9c",2]]);for(let g=l-2;g<c-2;g+=7.2){let v=g+3.7;i.run(g,v,1.85,p=>[[-u(p)-.1,6,"#cfc0a6",1],[h(p)+.1,6,"#cfc0a6",1]],!0),i.run(g,v,1.85,p=>[[-u(p)-1.2,7,"#c9b998",1],[h(p)+.1,6.9,"#c9b998",1]]);for(let[p,m]of[[g,!1],[v,!0]])zs(i,p,[[-u(p)-.1,6],[h(p)+.1,6],[h(p)+.1,6.95],[-u(p)-.1,6.95]],"#cfc0a6",1,m)}for(let g=l-1;g<c;g+=7.2){i.run(g,g+1.3,1.3,v=>[[h(v)+.1,-.4,"#d9c8aa",2],[h(v)+.1,6,"#d9c8aa",2]],!0),i.run(g,g+1.3,1.3,v=>[[h(v)+1.5,6,"#d9c8aa",2],[h(v)+1.5,-3,"#d9c8aa",2]],!0);for(let[v,p]of[[g,!1],[g+1.3,!0]])zs(i,v,[[h(v)+.1,-.4],[h(v)+1.5,-.4],[h(v)+1.5,6],[h(v)+.1,6]],"#d9c8aa",2,p)}for(let[g,v]of[[l-2,!1],[c+2,!0]])zs(i,g,[[-u(g)-2.6,-1],[-u(g),-1],[-u(g),7.4],[-u(g)-2.6,7.4]],"#cdbb9c",2,v),zs(i,g,[[-u(g)-.1,5.7],[h(g)+1.7,5.7],[h(g)+1.7,7.5],[-u(g)-.1,7.5]],"#d9c8aa",2,v)}let d=o.home?"#d8c6a6":"#"+new ht(...e.rock.slice(0,3)).multiplyScalar(1.5).getHexString(),f=o.home?2:3;for(let[g,v]of[[o.lip,!0],[o.land,!1]]){let p=-u(g)-.5,m=h(g)+.5;zs(i,g,[[p,-14],[m,-14],[m,-.02],[p,-.02]],d,f,v)}for(let g of[-1,1])for(let[v,p]of[[o.lip-30,o.lip],[o.land,o.land+26]])i.run(v,p,2,m=>{let x=(g>0?h(m):u(m))+.44,S=[[x,1,d,f],[x,-13,d,f]].map(([M,...P])=>[M*g,...P]);return g>0?S:S.reverse()});return i.mesh(t)}function Mv(s,t,e,i,n){let r=l=>n>0?t.get("wallR",l):t.get("wallL",l),a=n>0?"#ff3fa4":"#2fd0ff",o=l=>{let c=l.map(([h,...u])=>[h*n,...u]);return n>0?c:c.reverse()};s.run(e,i,2,l=>o([[r(l),-.3,"#1b1f33",0,.4,.4],[r(l),.62,"#1b1f33",0,.4,.4]])),s.run(e,i,2,l=>o([[r(l),.62,a,0,.3,0,.75],[r(l),.8,a,0,.3,0,.75],[r(l)+.28,.8,a,0,.3,0,.75],[r(l)+.28,.62,a,0,.3,0,.75]])),s.run(e,i,2,l=>o([[r(l)+.28,.62,"#1b1f33",0,.4,.4],[r(l)+.5,-.6,"#1b1f33",0,.4,.4]]))}function bv(s,t,e,i,n){s.run(e,i,2,r=>{let a=n>0?t.get("wallR",r):t.get("wallL",r),o=Math.sin(r*.7)*.13+Math.sin(r*1.9+n)*.08,l=[[a-.35,-.1],[a+.05,.62+o],[a+.6,1+o],[a+1.3,.85+o*.6],[a+2.4,-.2]].map(([c,h])=>[c*n,h,"#eef4ff",1,.9]);return n>0?l:l.reverse()})}function wv(s,t){for(let[e,i]of[[0,t.lip],[t.land,t.len]]){s.run(e,i,2,n=>{let r=-t.get("wallL",n)-.6,a=t.get("wallR",n)+.6;return[[r,-.5,"#39415c",0,.5,.5],[r+2.5,-2.4,"#2a3048",0,.5,.5],[a-2.5,-2.4,"#2a3048",0,.5,.5],[a,-.5,"#39415c",0,.5,.5]]},!0);for(let n=e+6;n<i-4;n+=12)s.run(n,n+.7,.7,r=>{let a=-t.get("wallL",r)-.9,o=t.get("wallR",r)+.9;return[[a,.2,"#35d6ff",0,.3,0,.7],[a+2.6,-2.7,"#35d6ff",0,.3,0,.7],[o-2.6,-2.7,"#35d6ff",0,.3,0,.7],[o,.2,"#35d6ff",0,.3,0,.7]]},!0)}for(let[e,i]of[[t.lip,!0],[t.land,!1]])zs(s,e,[[-t.get("wallL",e)-.6,-.5],[-t.get("wallL",e)+1.9,-2.4],[t.get("wallR",e)-1.9,-2.4],[t.get("wallR",e)+.6,-.5]],"#39415c",0,i)}function zs(s,t,e,i,n,r){let a=s.p.length/3;for(let[o,l]of e){let c=s.t.point(t,o);s.p.push(c.x,s.t.get("y",t)+l,c.z),s.c.push(...wu(i),255),s.m.push(220,0,n*20,0)}r?s.i.push(a,a+1,a+2,a,a+2,a+3):s.i.push(a,a+2,a+1,a,a+3,a+2)}function Sv(s){return new oe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:s},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;uniform float uTime;void main(){float x=abs(vUv.x-.5)*2.;float n=max(1.,floor(1.));float v=fract(vUv.y*3.+x*.75*1.-uTime*2.4);float c=smoothstep(.0,.05,v)*(1.-smoothstep(.42,.48,v));float e=smoothstep(1.,.93,x)*smoothstep(0.,.03,vUv.y)*smoothstep(1.,.97,vUv.y);float rim=(1.-smoothstep(.90,.97,x)*1.)*e;float edge=smoothstep(.86,.90,x)*e;vec3 k=mix(vec3(.03,.06,.10),mix(vec3(.05,1.1,2.6),vec3(.5,2.6,3.2),c*(1.-x*.5)),max(c*.95,0.));k=mix(k,vec3(.3,2.2,3.),edge);gl_FragColor=vec4(k,e*.95);}"})}function Ev(s,t){let e=[],i=[],n=[];for(let l of s.pads){let h=Math.min(l.w,s.get("half",l.s)-.5),u=l.w>6?4:1;for(let d=0;d<u;d++){let f=l.d-h+2*h*d/u+.1,g=l.d-h+2*h*(d+1)/u-.1,v=e.length/3;for(let p=0;p<=5;p++)for(let[m,x]of[[f,0],[g,1]]){let S=s.point(l.s+(p/5-.5)*l.len,m);e.push(S.x,S.y+.03,S.z),i.push(x,p/5)}for(let p=0;p<5;p++){let m=v+p*2;n.push(m,m+1,m+2,m+1,m+3,m+2)}}}let r=new se;r.setAttribute("position",new Dt(e,3)),r.setAttribute("uv",new Dt(i,2)),r.setIndex(n);let a=Sv(t);a.side=Zt;let o=new ut(r,a);return o.renderOrder=2,o}function Eu(s,t,e,i,n){let r=new ie,a=s.len;return r.add(gv(s,n),yv(s,t,n),xv(s,t),_v(s,t,n),Ev(s,i)),r.add(vv(s,e,[[4,192,1],[4,192,-1],[a-108,a-3,1],[a-108,a-3,-1],[s.lip-44,s.lip-3,1],[s.lip-44,s.lip-3,-1],[s.land+2,s.land+32,1],[s.land+2,s.land+32,-1]])),r}var Tv={posts:"posts",fence:"fence",rocks:"rocks",iron:"iron",armco:"armco",sugar:"sugar"},Au=Math.PI*2;function Ru(s){let t=s.look,e=s.track,i=e.point(e.start+1.2,0);s.put("gantry",i.x,i.y,i.z,e.yaw(e.start)),s.extra={spin:[],glow:[]},Tu[t.things]&&Tu[t.things](s,e),Av(s,e),(t.plants||[]).forEach(n=>Rv(s,e,...n))}function Av(s,t){let e=Tv[t.level.edge];if(e)for(let i of[-1,1])for(let n=0;n<t.len;n+=4){if([0,2,4].some(h=>ti(t,n+h,i)!==t.level.edge))continue;let r=i>0?"wallR":"wallL",a=t.point(n,i*(t.get(r,n)+.1)),o=t.point(n+4,i*(t.get(r,n+4)+.1)),l=Math.atan2(-(o.z-a.z),o.x-a.x)+(i>0?0:Math.PI),c=Math.hypot(o.x-a.x,o.z-a.z);s.put(e,(a.x+o.x)/2,(a.y+o.y)/2-.05,(a.z+o.z)/2,l,[c/4*1.01,1,1])}if(!["rail","snow"].includes(t.level.edge))for(let i of[-1,1])for(let n=200;n<t.len-130;n+=3.2){if(t.get("curve",n-6)*i>-.019||ti(t,n,i)!==t.level.edge)continue;let r=t.point(n,i*(t.get(i>0?"wallR":"wallL",n)-.18));s.put("tyres",r.x,r.y-.03,r.z,Math.atan2(-r.tz,r.tx))}}function Rv(s,t,e,i,n,r){let a=s.land,o=s.rnd,l=a.box,c=(r.tint||[]).map(f=>new ht(f)),h=r.far||260,u=Math.round(n*(h<60?s.amount:.6+.4*s.amount)),d=u*7;for(;u>0&&d-- >0;){let f,g;if(h<60){let M=o()*t.len,P=o()<.5?-1:1,T=t.point(M,P*(t.get(P>0?"wallR":"wallL",M)+r.near+o()**1.6*(h-r.near)));f=T.x,g=T.z}else f=l[0]-90+o()*(l[1]-l[0]+180),g=l[2]-90+o()*(l[3]-l[2]+180);let v=s.road(f,g);if(v.edge<r.near||r.solid&&!s.free(f,g,r.solid*.9)||!s.free(f,g,.6))continue;let p=a.height(f,g);if(p<.7||t.gap(v.s,t.lip)>-6&&t.gap(v.s,t.land)<6||a.slope(f,g)>(e==="rock"?1.4:.8)||g>-34&&g<30&&Math.abs(f-8)<150&&r.solid)continue;let m=r.scale[0]+o()*(r.scale[1]-r.scale[0]),x=i>1?`${e}_${Math.floor(o()*i)}`:e==="tuft"?"tuft_0":e,S=r.face?t.yaw(v.s)+(v.d>0?Math.PI/2:-Math.PI/2)+(o()-.5)*.8:o()*Au;s.put(x,f,p-.1,g,S,e==="rock"?[m,m*(.6+o()*.6),m]:m,c.length?c[Math.floor(o()*c.length)]:null),r.solid?s.take(f,g,r.solid*m,.45):m>.9&&e!=="tuft"&&s.spots.push([f,g,m,.55]),u--}}function Ce(s,t,e,i,n,r,a,o={}){let l=t.point(i,n*(t.get(n>0?"wallR":"wallL",i)+r));if(s.road(l.x,l.z).edge<a-.5||!s.free(l.x,l.z,a))return null;let c=o.y??(a>12?Math.min(...[0,1,2,3,4,5].map(u=>s.land.height(l.x+Math.cos(u*1.047)*a*.85,l.z+Math.sin(u*1.047)*a*.85))):s.land.height(l.x,l.z));if(c<.5&&!o.any)return null;let h=Math.atan2(l.tz*n,-l.tx*n)+(o.turn||0);return s.put(e,l.x,c+(o.up||0),l.z,h,o.scale||1,o.color||null),a>.5&&s.take(l.x,l.z,a,o.shade??.4),{...l,y:c,yaw:h}}var ji=(s,t,e)=>{for(let i=205;i<s.len-120;i+=t)i>s.lip-50&&i<s.land+36||e(i)},Tu={cove(s,t){s.paddock(),ji(t,27,i=>{let n=s.rnd()<.5?-1:1;Ce(s,t,"hut_"+(s.rnd()<.5?0:1),i,n,7+s.rnd()*9,5.4,{up:.2})});let e=["#ff4fa0","#1565ff","#ffc21a","#16c3d8","#ffffff"];ji(t,9,i=>{let n=s.rnd()<.5?-1:1,r=s.rnd();r<.34?Ce(s,t,"board",i,n,2.2+s.rnd()*2,.4,{color:new ht(e[Math.floor(s.rnd()*5)]),up:-.2,turn:s.rnd()}):r<.6&&Ce(s,t,"parasol",i,n,4+s.rnd()*6,2,{color:new ht(e[Math.floor(s.rnd()*5)])})});for(let[i,n,r]of[[330,150,1],[300,260,2],[160,320,.4],[-60,330,1.7],[-220,260,2.3],[-420,120,.9],[-400,10,1.2],[60,-90,1.5]])s.put("yacht",i,0,n,r);for(let[i,n,r]of[[420,260,34],[-470,200,42],[200,430,30],[-150,420,26]])s.put("island",i,-3,n,r,[r,r*.9,r]);for(let[i,n,r,a]of[[40,90,40,"#ff4fa0"],[-240,70,54,"#16c3d8"]])s.put("balloon",i,r,n,0,1,new ht(a))},harvest(s,t){s.paddock(!1),s.mills=[];for(let[e,i,n]of[[330,1,24],[690,-1,30],[960,1,26],[1290,1,28],[480,-1,22]]){let r=Ce(s,t,"mill",e,i,n,7);r&&s.mills.push(r)}for(let[e,i]of[[250,-1],[420,1],[820,1],[1100,-1],[1230,-1],[1390,1]])Ce(s,t,"barn",e,i,15,9.5,{turn:Math.PI/2*Math.floor(s.rnd()*2)});ji(t,11,e=>{let i=s.rnd(),n=s.rnd()<.5?-1:1;i<.45?Ce(s,t,"bale",e,n,3+s.rnd()*14,1.5,{turn:s.rnd()*6,up:1.05}):i<.55&&Ce(s,t,"scarecrow",e,n,4+s.rnd()*7,.8)});for(let[e,i,n,r]of[[60,-90,46,"#ff7a1a"],[-210,-90,60,"#ffc21a"],[200,-300,70,"#e3122c"]])s.put("balloon",e,n,i,0,1,new ht(r))},thunder(s,t){s.paddock(!1);let e=(i,n)=>{let r=t.point(i,n*(t.get(n>0?"wallR":"wallL",i)+1.4));if(!s.free(r.x,r.z,9))return;let a=Math.atan2(r.tz*n,-r.tx*n),o=r.y-.05;s.put("stand",r.x,o,r.z,a),s.take(r.x-Math.sin(a)*4,r.z-Math.cos(a)*4,11,.4);for(let l=0;l<8;l++)for(let c=0;c<37;c++)if(s.rnd()<.34*s.amount){let h=-11.5+c*.62,u=-l*.95-.35;s.put("fan_"+Math.floor(s.rnd()*3),r.x+Math.cos(a)*h+Math.sin(a)*u,o+1.15+l*.55,r.z-Math.sin(a)*h+Math.cos(a)*u,a,1,new ht(["#e3122c","#1565ff","#ffc21a","#ffffff","#ff7a1a"][Math.floor(s.rnd()*5)]))}};for(let i=250;i<t.len-130;i+=27.5)if(i<t.lip-60||i>t.land+50){let n=t.get("curve",i);e(i,n>0?-1:1)}for(let i=t.lip-30;i<t.land+40;i+=27.5){let n=t.point(i,42);s.take(n.x,n.z,1,1)}for(let i=20;i<t.len;i+=118)for(let n of[-1])Ce(s,t,"flood",i,n,22,2,{any:!0});Ce(s,t,"control",t.start+90,-1,26,6);for(let i=0;i<7;i++){let n=t.point(t.lip+4.5+i*5.6,0);s.put("bus_"+i%3,n.x,.9,n.z,t.yaw(t.lip)+Math.PI/2,[1.15,1.15,1.6])}},frost(s,t){s.paddock(!1),ji(t,34,e=>{let i=s.rnd()<.5?-1:1;Ce(s,t,"chalet",e,i,8+s.rnd()*8,7.4,{up:.1})}),s.lift=[];for(let e=0;e<7;e++){let i=130-e*52,n=-62-e*9;if(s.road(i,n).edge<4)continue;let r=s.land.height(i,n);s.put("pylon",i,r,n,.17+Math.PI/2),s.lift.push([i,r+15.6,n]),s.take(i,n,2,.5)}for(let[e,i,n,r]of[[-60,-110,96,"#1565ff"],[140,-290,110,"#e3122c"]])s.put("balloon",e,n,i,0,1,new ht(r))},canyon(s,t){s.paddock(!1);for(let[e,i]of[[262,1],[1150,1.05]]){let n=t.point(e,0);s.put("arch",n.x,n.y,n.z,t.yaw(e),i);for(let r of[-15,15]){let a=t.point(e,r);s.take(a.x,a.z,5,.3)}}for(let e=0;e<46;e++){let i=s.rnd()*t.len,n=s.rnd()<.5?-1:1,r=Math.floor(s.rnd()*3);Ce(s,t,"butte_"+r,i,n,[26,19,34][r]+s.rnd()*70,[22,15,30][r],{scale:.8+s.rnd()*.5,turn:s.rnd()*6,shade:.25,up:-3})}ji(t,9.6,e=>{if(e>400&&e<520||e>1240&&e<1330)for(let i of[-1,1])Ce(s,t,"saloon_"+Math.floor(s.rnd()*3),e,i,3.4,4.3,{up:.1})});for(let[e,i]of[[540,1],[900,-1],[1350,1]])Ce(s,t,"tower",e,i,7,3)},neon(s,t){s.paddock(!1),s.city=!0},temple(s,t){s.paddock(!1);for(let[e,i,n]of[[90,-50,0],[-170,-210,.3],[70,-400,2.9],[-400,-120,1.5]])s.road(e,i).edge<24||(s.put("pyramid",e,s.land.height(e,i)+.5,i,n),s.take(e,i,29,.3));ji(t,46,e=>Ce(s,t,"idol",e,s.rnd()<.5?-1:1,4.5,2.4,{scale:1+s.rnd()*.5})),ji(t,8.5,e=>{let i=s.rnd()<.5?-1:1,n=s.rnd();n<.4?Ce(s,t,s.rnd()<.5?"column_0":"column_1",e,i,2.6+s.rnd()*5,1.1):n<.75&&Ce(s,t,"torch",e,i,1.1,.4)})},hollow(s,t){s.paddock(!1);for(let[e,i,n]of[[-180,120,2.6],[150,260,3.5],[-60,-70,0]])s.road(e,i).edge<20||(s.put("manor",e,s.land.height(e,i)+.8,i,n,1.5),s.take(e,i,22,.3));ji(t,19,e=>Ce(s,t,"lamp",e,s.rnd()<.5?-1:1,1.3,.5))},magma(s,t){s.paddock(!1)},snack(s,t){s.paddock(!1);let e=(r,a,o)=>{let l=t.point(a,0),c=[t.point(a,-19),t.point(a,19)];s.put(r,l.x,l.y-.1,l.z,t.yaw(a));for(let h of c)s.take(h.x,h.z,o,.4);return l};e("cereal",t.near(-178,0),12),s.donutAt=t.land+88,e("donut",s.donutAt,9),e("donut",t.near(20,-256),9);let i=[["pancakes",17],["milk",12],["mug_0",13],["toaster",20],["jam",9],["egg",15],["half",8],["strawberry",6],["mug_1",13],["strawberry",6],["half",8]];for(let[r,a,o,l]of[[170,-95,"pancakes",0],[-150,-90,"mug_0",2.2],[-165,-270,"toaster",.5],[150,-300,"milk",2.6]]){let c=i.find(h=>h[0]===o)[1];s.road(r,a).edge>c-2&&(s.put(o,r,s.land.height(r,a)-.3,a,l,o==="toaster"?1.3:1.25),s.take(r,a,c*1.25,.3))}let n=0;ji(t,15.5,r=>{let[a,o]=i[n++%i.length],l=n%2?1:-1;Ce(s,t,a,r,l,o+1.5+s.rnd()*9,o,{turn:(s.rnd()-.5)*1.1,up:a==="egg"?.5:-.3,scale:.9+s.rnd()*.35,shade:.3})||Ce(s,t,"strawberry",r,-l,7+s.rnd()*6,5.5,{turn:s.rnd()*6,up:-.4})});for(let[r,a,o,l]of[[60,-60,1.3,1],[-90,-60,1.8,1.1],[-120,-180,.4,1]])s.road(r,a).edge>26&&(s.put("fork",r,s.land.height(r,a)+1.2,a,o,l),s.take(r,a,14,.5))},orbit(s,t){let e=t.point(t.start-20,-t.get("wallL",t.start)-1);for(let i of[-36,-6,24])s.put("deck",i+4,s.sy,e.z+.3,0);s.paddock(!1);for(let i=10;i<t.len;i+=31)for(let n of[-1,1]){if(i>t.lip-4&&i<t.land+4)continue;let r=t.point(i,n*(t.get(n>0?"wallR":"wallL",i)+1));Math.abs(r.x)<60&&r.z<0&&Math.abs(r.z)<20||s.put("beacon",r.x,r.y-.2,r.z)}s.put("station",-60,60,130,.5,1.7),s.put("station",420,-60,-160,1.9,1.3);for(let[i,n,r,a]of[[120,46,90,1],[-280,70,130,2],[30,30,-120,.4],[-430,40,330,2.2]])s.put("satellite",i,n,r,a,1.8);for(let i=0;i<150;i++){let n=s.rnd()*Au,r=190+s.rnd()*420,a=2+s.rnd()**3*26,o=-60+Math.cos(n)*r,l=160+Math.sin(n)*r,c=-90+s.rnd()*200;s.road(o,l).dist<40+a||s.put("asteroid",o,c,l,s.rnd()*6,[a,a*(.6+s.rnd()*.5),a],null,s.rnd()*3)}}};var Cu=["RAMEN","KURB","TURBO","HOTEL","NOVE","24H","DRIFT","PIZZA","ARCADE","BRISA","VELOCE","KINGS","DISCO","NOTTE","SUSHI","GELATI"],Cv=["#ff2f9a","#2fd0ff","#ffd21f","#8b5bff","#36ffa0","#ff6a2a"];function Iu(s,t,e,i,n,r,a){let o=new ie,l=new ai(1,1,1).translate(0,.5,0),c=[],h=[],u=t.box,d=new Xe({roughness:.35,metalness:.35});d.onBeforeCompile=A=>{Le(A),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP,vS; flat varying vec3 vQ; flat varying float vI;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vP=position*vS; vQ=normal; vI=fract(instanceMatrix[3][0]*.137+instanceMatrix[3][2]*.071);`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP,vS; flat varying vec3 vQ; flat varying float vI; float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}`).replace("#include <color_fragment>","diffuseColor.rgb=mix(vec3(.055,.06,.10),vec3(.12,.10,.16),vI);").replace("#include <emissivemap_fragment>",`if(abs(vQ.y)<.5){ vec2 w=vec2(abs(vQ.x)>.5?vP.z:vP.x,vP.y); vec2 sz=vI<.33?vec2(2.2,3.4):vI<.66?vec2(3.0,3.4):vec2(1.5,3.0); vec2 c=floor(w/sz), f=fract(w/sz); float on=step(vI<.5?.58:.46,h1(c+floor(vI*97.)*3.1+abs(vQ.x)*17.)); float fd=length(vViewPosition); float ed=smoothstep(.10,.16,f.x)*smoothstep(.90,.84,f.x)*smoothstep(.22,.28,f.y)*smoothstep(.86,.80,f.y); vec3 k=mix(vec3(1.,.72,.38),vec3(.45,.78,1.),step(.62,h1(c.yy+vI*31.))); totalEmissiveRadiance+=k*on*mix(ed,.42,smoothstep(120.,420.,fd))*(.55+.75*h1(c*1.7)); diffuseColor.rgb*=mix(1.,.5,ed);
 float top=smoothstep(vS.y-1.2,vS.y-.9,vP.y); vec3 nc=vI<.25?vec3(1.,.18,.6):vI<.5?vec3(.18,.8,1.):vI<.75?vec3(.5,.35,1.):vec3(1.,.8,.15); totalEmissiveRadiance+=nc*top*3.; float cor=min(abs(abs(vP.x)-vS.x*.5),abs(vP.y)*0.+9.); if(vI>.55) totalEmissiveRadiance+=nc*smoothstep(.22,.1,max(abs(abs(vP.x)-vS.x*.5),abs(abs(vP.z)-vS.z*.5)))*2.4; }`)},d.customProgramCacheKey=()=>"tower";let f=(A,w,_,C,F,k)=>{let G=Math.min(t.height(A,w),3)-6;c.push(new $t().compose(new I(A,G,w),new Ke().setFromEuler(new je(0,k,0)),new I(_,F+6,C))),i(A,w,Math.hypot(_,C)*.5,.4)};for(let A=196;A<s.len-110;A+=7)for(let w of[-1,1]){let _=11+e()*9,C=11+e()*8,F=s.get(w>0?"wallR":"wallL",A),k=F+C/2+3.2,G=s.point(A,w*k),$=Math.max(_,C)*.5;if(r(G.x,G.z).edge<$-1||!n(G.x,G.z,$*.94)||A>s.lip-20&&A<s.land+20)continue;let O=s.yaw(A),K=16+e()**2*62;if(f(G.x,G.z,C,_,K,O),e()<.85){let H=e()<.5,j=(1.5+_*.1)*1.75;h.push({p:s.point(A,w*(F+(H?3.1-j/2:3))),side:w,yaw:O,y:G.y+6+e()*6,k:Math.floor(e()*Cu.length),tall:H,w:_})}}for(let A=0;A<900;A++){let w=u[0]-260+e()*(u[1]-u[0]+520),_=u[2]-260+e()*(u[3]-u[2]+520),C=14+e()*16,F=r(w,_);F.edge<C*.8+3||!n(w,_,C*.66)||_>-34&&_<26&&Math.abs(w-8)<160||f(w,_,C,12+e()*16,22+e()**2*110*(F.edge>60?1.3:.8),0)}let g=new Qe(l,d,c.length);c.forEach((A,w)=>g.setMatrixAt(w,A)),g.userData.still=!0,g.receiveShadow=!0,g.frustumCulled=!1,o.add(g);let v=document.createElement("canvas");v.width=1024,v.height=1024;let p=v.getContext("2d");p.fillStyle="#05060f",p.fillRect(0,0,1024,1024),p.textAlign="center",p.textBaseline="middle",Cu.forEach((A,w)=>{let _=w%4*256,C=Math.floor(w/4)*256,F=Cv[w%6];p.strokeStyle=F,p.lineWidth=10,p.strokeRect(_+14,C+62,228,132),p.fillStyle="#fff";let k=104;do p.font=`italic 900 ${k}px "Barlow Condensed", sans-serif`,k-=4;while(p.measureText(A).width>200);p.shadowColor=F,p.shadowBlur=22,p.fillText(A,_+128,C+134),p.fillStyle=F,p.globalAlpha=.55,p.fillText(A,_+128,C+134),p.globalAlpha=1,p.shadowBlur=0});let m=new Se(v);m.colorSpace=Kt,m.anisotropy=4;let x=[],S=[],M=[],P=(A,w,_,C,F,k,G,$,O)=>{let K=x.length/3;for(let[H,j,st,bt]of[[-1,-1,.01,.2],[1,-1,.24,.2],[1,1,.24,.05],[-1,1,.01,.05]])x.push(A+C*H*k*.5,w+j*G*.5,_+F*H*k*.5),S.push($+st,O-bt);M.push(K,K+1,K+2,K,K+2,K+3)};for(let A of h){let w=1.5+A.w*.1,_=w*1.75,C=Math.sin(A.yaw),F=Math.cos(A.yaw),k=A.k%4/4,G=1-Math.floor(A.k/4)/4,$=A.tall?-F:C*A.side,O=A.tall?C:F*A.side;P(A.p.x,A.y,A.p.z,$,O,_,w,k,G),P(A.p.x+O*.08,A.y,A.p.z-$*.08,-$,-O,_,w,k,G)}let T=new se;T.setAttribute("position",new Dt(x,3)),T.setAttribute("uv",new Dt(S,2)),T.setIndex(M);let R=new oe({uniforms:{t:{value:m},uTime:mt.uTime},vertexShader:"varying vec2 u;varying float q;void main(){u=uv;q=floor(uv.x*4.)+floor(uv.y*4.)*4.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying float q;uniform sampler2D t;uniform float uTime;void main(){vec3 c=texture2D(t,u).rgb;float k=floor(u.x*4.)+floor(u.y*4.)*4.;float f=step(.06,fract(sin(floor(uTime*9.)*12.9+k*78.2)*437.5))+.25;c=c*c;gl_FragColor=vec4(c*3.4*min(1.,f),1.);}"});return o.add(new ut(T,R)),o}var Ua=["#e3122c","#1565ff","#ffc21a","#12a150","#ff7a1a","#ffffff","#7b3fe4","#16c3d8","#ff4fa0","#22252c"].map(s=>new ht(s)),za=class{constructor(t,e,i,n,r,a){Object.assign(this,{track:t,land:e,models:i,mats:n,amount:r,look:a}),this.inland=t.home?hc:(o,l)=>e.height(o,l)>.5?50:-1,this.sy=t.get("y",t.start)-.05,this.rnd=ec(77),this.list={},this.solid=[],this.spots=[],this.group=new ie}put(t,e,i,n,r=0,a=1,o=null,l=0){let c=new $t().compose(new I(e,i,n),new Ke().setFromEuler(new je(l,r,0,"YXZ")),Array.isArray(a)?new I(...a):new I(a,a,a));(this.list[t]||=[]).push({m:c,x:e,y:i,z:n,yaw:r,color:o,size:Array.isArray(a)?1:a})}road(t,e){let i=this.land.road(t,e);return{...i,edge:i.dist-(i.d>0?this.track.get("wallR",i.s):this.track.get("wallL",i.s))}}free(t,e,i){return this.solid.every(n=>Math.hypot(n[0]-t,n[1]-e)>n[2]+i)}take(t,e,i,n=.5){this.solid.push([t,e,i]),this.spots.push([t,e,i*1.15,n])}home(t,e,i,n=null,r=!1){let a=n??Math.floor(this.rnd()*5),o=[5.6,5.2,6.9,5.4,6.2][a];if(!this.free(t,e,o)||this.road(t,e).edge<o-(r?1.6:0)||this.inland(t,e)<o+1)return!1;let l=1e9,c=-1e9;for(let[h,u]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let d=this.land.height(t+h*o*.75,e+u*o*.75);l=Math.min(l,d),c=Math.max(c,d)}return c-l>5.2?!1:(this.put("house_"+a,t,Math.max(l+.05,c-1.3),e,i),this.take(t,e,o,.35),!0)}town(){let t=this.track,[e,i]=t.town;for(let n of[-1,1])for(let r=e-6;r<i+4;r+=1.5)for(let a of[Math.floor(this.rnd()*5)]){let o=[4.4,4.4,4.9,4.4,4.9][a],l=n>0?t.get("wallR",r):t.get("wallL",r),c=t.point(r,n*(l+o+1.3));this.home(c.x,c.z,Math.atan2(-c.tx*0+c.tz*n,-c.tx*n),a,!0)}for(let n=0;n<1500;n++){let r=20+this.rnd()*260,a=-285+this.rnd()*250;if(this.road(r,a).edge<7)continue;let o=this.road(r,a);this.home(r,a,Math.round((t.yaw(o.s)+(o.d>0?-1:1)*Math.PI/2)/.26)*.26)}for(let n=-150;n<130;n+=3)this.home(n,-42-this.rnd()*4,0);for(let n=0;n<260;n++)this.home(-215+this.rnd()*330,-62-this.rnd()*60,(this.rnd()-.5)*.3)}landmarks(){let t=this.land;this.take(92,-98,11,.3),this.put("church",92,t.height(92,-98)+.4,-98,.25),this.take(-352,42,5,.3);let e=-338,i=50;this.put("lighthouse",e,t.height(e,i),i);let n=this.track.point(this.track.start+1.2,0);this.put("gantry",n.x,n.y,n.z,this.track.yaw(this.track.start));for(let[r,a,o,l,c]of[[-60,120,1,46,0],[150,150,1.1,70,2],[-210,130,.9,38,4],[-420,-20,1.15,60,7],[40,-330,1.2,120,8],[-180,-60,.95,64,3]])this.put("balloon",r,l,a,c,o,Ua[c]);for(let[r,a,o]of[[-256,12,2.7],[-270,2,2.9],[-262,-16,1.1],[-246,-8,2.8],[-262,92,1.2],[-214,110,2.1],[-120,62,1.5],[-60,90,1.9],[10,58,1.2],[70,84,2.2],[120,52,1.7],[-30,150,.6],[180,120,2.4],[-330,120,1],[-420,40,.3],[-440,-90,.1]])this.put("yacht",r,-.05,a,o,1);this.yachts=this.list.yacht.map((r,a)=>({x:r.x,z:r.z,yaw:[2.7,2.9,1.1,2.8,1.2,2.1,1.5,1.9,1.2,2.2,1.7,.6,2.4,1,.3,.1][a]})),delete this.list.yacht}paddock(t=!0){let e=this.track,i=this.amount;for(let n of[-52,-24,4,32]){let r=e.near(n,0),a=e.get("wallL",r),o=-a-1.2;this.put("stand",n,this.sy,o),this.take(n,o-4,9,.35),this.take(n-7,o-4,6,.4),this.take(n+7,o-4,6,.4);for(let l=0;l<8;l++)for(let c=0;c<37;c++)this.rnd()<.74*i&&this.put("fan_"+Math.floor(this.rnd()*3),n-11.5+c*.62,this.sy+1.3+l*.55-.15,o-l*.95-.35,(this.rnd()-.5)*.7,.92+this.rnd()*.14,Ua[Math.floor(this.rnd()*10)])}if(t)for(let n=-112;n<130;n+=15){let r=e.near(n,0),a=e.point(r,e.get("wallR",r)+2).z;this.put("palm_"+Math.abs(n)%2,n,this.sy-.25,a,this.rnd()*6,.95+this.rnd()*.2),this.spots.push([n,a,1.3,.5]),this.put("lamp",n+7.5,this.sy-.05,a+.4,Math.PI),n%2&&this.put("parasol",n+3.8,this.sy-.05,a+1.2,this.rnd()*3,1,Ua[Math.floor(this.rnd()*5)])}if(!e.level.void)for(let[n,r,a]of[[60,190,-1],[e.len-105,e.len-4,-1],[20,190,1],[e.land+4,e.land+60,1],[e.land+4,e.land+60,-1],[e.lip-44,e.lip-4,-1],[e.town[0],e.town[1],1],[e.town[0],e.town[1],-1]])for(let o=n;o<r;o+=.9){if(this.rnd()>.34*i)continue;let l=a>0?e.get("wallR",o):e.get("wallL",o),c=a*(l+1+this.rnd()*(o>380&&o<620?.15:.7)),h=e.point(o,c);!this.free(h.x,h.z,.2)&&o<200||this.put("fan_"+Math.floor(this.rnd()*3),h.x,h.y-.05,h.z,Math.atan2(-h.tz*-a,h.tx*-a)+(this.rnd()-.5)*.6,.92+this.rnd()*.14,Ua[Math.floor(this.rnd()*10)])}}barriers(){let t=this.track;for(let e of[-1,1])for(let i=0;i<t.len;i+=4){if(ti(t,i+2,e)!=="armco"||ti(t,i+4,e)!=="armco"||ti(t,i,e)!=="armco")continue;let n=e>0?t.get("wallR",i+2):t.get("wallL",i+2),r=t.point(i+2,e*(n+.12)),a=t.point(i,e*n),o=t.point(i+4,e*(e>0?t.get("wallR",i+4):t.get("wallL",i+4))),l=Math.atan2(-(o.z-a.z),o.x-a.x)+(e>0?0:Math.PI),c=Math.hypot(o.x-a.x,o.z-a.z);this.put("armco",r.x,r.y-.05,r.z,l+Math.PI*0,[c/4*1.01,1,1]),t.get("curve",i-4)*-e>.016&&i%8}for(let e of[-1,1])for(let i=200;i<t.lip-60;i+=3.2){if(t.get("curve",i-6)*e>-.0165||ti(t,i,e)==="gallery")continue;let r=e>0?t.get("wallR",i):t.get("wallL",i),a=t.point(i,e*(r-.18));this.put("tyres",a.x,a.y-.03,a.z,Math.atan2(-a.tz,a.tx))}}green(){let t=this.land,e=this.rnd,i=(n,r,a)=>this.free(n,r,a)&&this.inland(n,r)>4;for(let n=0;n<2600;n++){let r=-400+e()*700,a=-460+e()*500;if(this.road(r,a).edge<4.5||!i(r,a,2.2)||t.slope(r,a)>.75||a>-58&&r>-112&&r<190)continue;let l=r>10&&a>-260,c=e();if(c<(l?.1:.34))this.put("pine_"+n%2,r,t.height(r,a)-.2,a,e()*6.28,.8+e()*.55),this.take(r,a,2.6,.45);else if(c<.42)this.put("cypress_"+n%2,r,t.height(r,a)-.1,a,e()*6.28,.75+e()*.5),this.take(r,a,1.3,.4);else if(c<.72){let h=.7+e()*1.1;this.put("bush_"+(e()<.26?1:0),r,t.height(r,a)-.1,a,e()*6.28,h),this.spots.push([r,a,1.3*h,.45])}}for(let[n,r,a]of[[640,800,1],[900,1010,-1]])for(let o=n;o<r;o+=8.5){let l=this.track,c=l.point(o,a*((a>0?l.get("wallR",o):l.get("wallL",o))+3.4));this.road(c.x,c.z).edge<2||!this.free(c.x,c.z,1)||(this.put("cypress_"+Math.round(o)%2,c.x,t.height(c.x,c.z)-.1,c.z,e()*6,.85+e()*.3),this.take(c.x,c.z,1.3,.4))}{let n=this.track,[r,a]=n.gallery;for(let o=r-8;o<a+8;o+=2.1){let l=n.point(o,-(n.get("wallL",o)+.5)),c=n.point(o,n.get("wallR",o)+.9);e()<.75&&this.put(e()<.6?"bush_1":"bush_0",l.x,l.y+6.3,l.z,e()*6,.75+e()*.5),e()<.35&&this.put("bush_1",c.x,c.y+6.9,c.z,e()*6,.55+e()*.3)}}for(let n=0;n<420;n++){let r=-236+e()*120,a=-60+e()*86;if(this.road(r,a).edge<2.5||!i(r,a,1))continue;let l=e(),c=.6+e();this.put(l<.3?"bush_1":"bush_0",r,t.height(r,a)-.1,a,e()*6,c),this.spots.push([r,a,1.3*c,.45])}for(let n=0;n<5200*this.amount;n++){let r=this.track,a=e()*r.len,o=e()<.5?-1:1,l=o>0?r.get("wallR",a):r.get("wallL",a);if(ti(r,a,o)!=="armco")continue;let c=e()<.35,h=r.get("half",a),u=c?h+1.5+e()*Math.max(0,l-h-2.2):l+.6+e()**2*9,d=r.point(a,o*u),f=u>l+1?t.height(d.x,d.z):d.y;if(this.inland(d.x,d.z)<2||!this.free(d.x,d.z,.3))continue;let g=e();!c&&g<.12?this.put("bush_"+(e()<.4?1:0),d.x,f-.1,d.z,e()*6,.45+e()*.6):this.put("tuft_0",d.x,f-.06,d.z,e()*6,(c?.38:.7)+e()*.5)}for(let n=0;n<1500;n++){let r=-400+e()*660,a=-300+e()*400,o=this.inland(r,a);if(o<-7||o>3.5||this.road(r,a).edge<3||a>0&&r>-150&&r<165&&o>-.5)continue;let l=.7+e()**3*3.2;this.put("rock_"+n%3,r,t.height(r,a)*.5-.1,a,e()*6,[l,l*(.7+e()*.5),l],null,e()*.5)}}build(){this.track.home?(this.landmarks(),this.paddock(),this.town(),this.barriers(),this.green()):(Ru(this),this.yachts=this.list.yacht||[],delete this.list.yacht);for(let[t,e]of Object.entries(this.list))for(let i of[t,t+"_leaf"]){let n=this.models[i];if(!n)continue;let r={};for(let o of e)(r[`${Math.floor(o.x/130)},${Math.floor(o.z/130)}`]||=[]).push(o);let a=i.endsWith("_leaf")?this.mats.leaf:t.startsWith("fan")?this.mats.fan:t==="balloon"||t==="parasol"||t==="board"?this.mats.tint:this.mats.world;for(let o of Object.values(r)){let l=new Qe(n,a,o.length);o.forEach((h,u)=>{l.setMatrixAt(u,h.m),h.color&&l.setColorAt(u,h.color)}),l.computeBoundingSphere(),l.receiveShadow=!0,l.userData.still=t!=="balloon",l.userData.small=/tuft|fan|rock|bush|parasol|fern|pumpkin|grave|crystal|loop|berry|half|strawberry/.test(t),this.group.add(l);let c=this.models[i+"_far"];if(c){let h=new Qe(c,a,o.length);h.instanceMatrix=l.instanceMatrix,h.boundingSphere=l.boundingSphere,h.receiveShadow=!0,h.visible=!1,l.userData.twin=h,this.group.add(h)}}}return this.city&&this.group.add(Iu(this.track,this.land,this.rnd,(...t)=>this.take(...t),(...t)=>this.free(...t),(...t)=>this.road(...t))),this.shade(),this.group}shade(){let e=document.createElement("canvas");e.width=e.height=1024;let i=e.getContext("2d"),n=mt.uShadeBox.value.set(this.land.box[0],this.land.box[2],Math.max(this.land.box[1]-this.land.box[0],this.land.box[3]-this.land.box[2]),Math.max(this.land.box[1]-this.land.box[0],this.land.box[3]-this.land.box[2])),r=1024/n.z;i.fillStyle="#fff",i.fillRect(0,0,1024,1024);for(let[o,l,c,h]of this.spots){let u=(o-n.x)*r,d=(l-n.y)*r,f=(c+2)*r,g=i.createRadialGradient(u,d,f*.25,u,d,f);g.addColorStop(0,`rgba(0,0,0,${1-h})`),g.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=g,i.fillRect(u-f,d-f,2*f,2*f)}let a=new Se(e);a.flipY=!1,mt.uShade.value=a}};var Iv={snow:[.055,2.4,1.6,[1,1.05,1.15],0,0,34],rain:[.012,24,.5,[.55,.7,1.1],1,0,30],leaf:[.11,1.5,3.2,[1.1,.42,.08],0,0,44],ember:[.05,-2.6,2.2,[6,1.9,.25],0,1,44],dust:[.07,.15,6,[.95,.66,.42],0,0,44],firefly:[.05,0,.9,[2.6,3,.7],0,1,46],sunmote:[.045,.12,.8,[1.3,1,.55],0,1,50],mote:[.035,0,.4,[1.2,2,2.6],0,1,60]},ka=class{constructor(t,e,i){let[n,r]=e,[a,o,l,c,h,u,d]=Iv[n],f=Math.round(r*i),g=new Es,v=new Float32Array(f*4);for(let x=0;x<v.length;x++)v[x]=Math.random();g.setAttribute("position",new Dt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),g.setIndex([0,1,2,0,2,3]),g.setAttribute("s",new mn(v,4)),g.instanceCount=f,this.u={t:{value:0},cam:{value:new I},vel:{value:new I}};let p=x=>x.toFixed(4),m=new oe({transparent:!0,depthWrite:!1,side:Zt,blending:u?us:dn,uniforms:this.u,vertexShader:`attribute vec4 s; uniform float t; uniform vec3 cam,vel; varying vec2 u; varying float a; void main(){ u=position.xy; const float B=${p(d)}; vec3 o=s.xyz*B; o.y-=t*${p(o)}*(.6+.8*s.w); o.x+=sin(t*.7+s.w*40.)*${p(l)}*.6+t*${p(l)}*.25; o.z+=cos(t*.5+s.x*30.)*${p(l)}*.6; vec3 p=mod(o-cam,B)-B*.5+cam; float d=length(p-cam); a=smoothstep(B*.5,B*.32,d)*smoothstep(.6,2.2,d)${u?"*(.55+.45*sin(t*3.+s.w*50.))":""}; vec4 v=viewMatrix*vec4(p,1.); float k=${p(a)}*(.6+.8*s.w); ${h?`vec3 w=(viewMatrix*vec4(vec3(0.,-${p(o)},0.)-vel*.8,0.)).xyz; vec2 q=normalize(w.xy+1e-4); v.xy+=q*position.y*length(w)*.016+vec2(-q.y,q.x)*position.x*k; v.z+=w.z*position.y*.016;`:`float r=t*(1.+s.w*3.)+s.x*9.; vec2 q=position.xy; ${n==="leaf"?"q.x*=cos(r*1.7);":""} v.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*q*k;`} gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 u; varying float a; void main(){ float r=${n==="leaf"?"max(abs(u.x)*1.6+abs(u.y)*.5,abs(u.y))":h?"abs(u.x)":"length(u)"}; float k=a*smoothstep(1.,${n==="leaf"?".85":".15"},r)*${n==="dust"?".35":h?".45":".9"}; gl_FragColor=vec4(vec3(${c.map(p).join(",")})${u?"*k":""},k); }`});this.mesh=new ut(g,m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,t.add(this.mesh)}update(t,e,i){this.u.t.value=t,this.u.cam.value.copy(e.position),i&&this.u.vel.value.copy(i)}};var Lu={low:{scale:.75,msaa:0,glow:4,tex:512,far:2048,carShadow:1024,crowd:.25,step:5,sky:1024,small:110,detail:-45,far3d:9},medium:{scale:1,msaa:2,glow:5,tex:512,far:4096,carShadow:1024,crowd:.7,step:3.5,sky:2048,small:230,detail:30,far3d:18},high:{scale:1,msaa:4,glow:5,tex:1024,far:4096,carShadow:2048,crowd:1,step:3,sky:2048,small:420,detail:75,far3d:28}},xr=()=>new Promise(s=>setTimeout(s,0)),Pu={},Na=null,Du=s=>Pu[s]||=uu(`assets/${s}.bin.gz`).catch(t=>{throw delete Pu[s],t});async function Pv(s,t){if(Na)return Na;let[e,i,n]=await Promise.all([["world","Opening the toolbox"],["cars","Warming up engines"],["drivers","Waking the drivers"]].map(([a,o])=>Du(a).then(l=>(t(o),l))));await pu(s.tex,()=>t("Laying the track"));let r=new He(await Ra("assets/tex/leaves.webp"));return r.colorSpace=Kt,r.anisotropy=4,r.flipY=!1,r.needsUpdate=!0,t("Planting trees"),Na={world:e,cars:i,folk:n,leaves:r}}async function Uu(s,t,e,i){let n=!Na,r=n?27:8,a=0,o=O=>{a++,i(Math.min(.97,a/r),O)},l=xu[t.id],[{world:c,cars:h,folk:u,leaves:d},f]=await Promise.all([Pv(e,o),t.home?{}:Du("lv_"+t.id)]),g={...c,...f};o("Checking the map"),await xr(),du(s),fu(l);let v=new Ui;mt.uShade.value=new Fn(new Uint8Array([255,255,255,255]),1,1),mt.uShade.value.needsUpdate=!0;let p=vu(s,e.sky,l);v.background=p.background;let m=v.environment=lc(s,v,p);o("Waiting for the weather"),await xr();let x=new Da(t,e.step,l.land);l.land!=="none"&&v.add(Mu(x)),o("Shaping the land"),await xr();let S={world:Ia(),fan:Ia({bob:!0}),tint:Ia({tint:!0}),leaf:mu(d)};l.water&&v.add(bu(x,p.background,l.water)),v.add(Eu(t,S.world,Su(t.level.name.toUpperCase()),mt.uTime,l)),o("Painting kerbs"),await xr();let M=mt.uShade.value,P=new za(t,x,g,S,e.crowd,l),T=P.build();M.dispose(),v.add(T),o("Letting the crowd in"),await xr();let R=x.box,A=Math.max(...t.y),w=new Ca(v,e,l);w.bake(s,e.far,t.home?new Je(new I(-420,-4,-330),new I(290,60,110)):new Je(new I(R[0]-20,-4,R[2]-20),new I(R[1]+20,A+45,R[3]+20)));let _=t.point(t.start,0);v.environment=lc(s,v,p,new I(_.x,_.y+2.2,_.z)),v.environmentIntensity=l.env,m.userData.rt.dispose();let C=l.weather?new ka(v,l.weather,e.crowd<.5?.4:1):null;o("Lighting up");let F=T.children.filter(O=>O.userData.small),k=new I,G=T.children.filter(O=>O.userData.twin),$=T.children.filter(O=>O.userData.still===!1);return{look:l,yachts:P.yachts,mills:P.mills,lift:P.lift,lists:P.list,scene:v,sun:w,sky:p,cars:h,folk:u,world:g,mats:S,land:x,things:T,update(O,K,H){mt.uTime.value=O,mt.uCamW.value.copy(K.matrixWorld),C?.update(O,K,H),$.forEach((j,st)=>{j.position.y=Math.sin(O*.25+st)*1.6});for(let j of G){let st=k.copy(j.boundingSphere.center).distanceTo(K.position)<e.detail+j.boundingSphere.radius;j.visible=st,j.userData.twin.visible=!st}for(let j of F)j.visible=k.copy(j.boundingSphere.center).distanceTo(K.position)<e.small+j.boundingSphere.radius*.5},free(){let O=new Set;v.traverse(K=>{K.isInstancedMesh&&K.dispose(),K.geometry&&K.geometry.dispose();for(let H of[K.material].flat())if(H&&!O.has(H)){O.add(H),H.map&&H.map!==d&&H.map.dispose();for(let j of Object.values(H.uniforms||{}))(j?.value?.isCanvasTexture||j?.value?.isDataTexture&&!j.value.isDataArrayTexture)&&j.value.dispose();H.dispose()}}),v.environment.userData.rt.dispose(),p.free(),w.far?.dispose(),w.light.shadow.map?.dispose(),w.light.dispose(),mt.uShade.value.dispose(),v.clear()}}}var Lv="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",dc=(s,t)=>new oe({vertexShader:Lv,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Dv="varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float cut;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.);vec3 s=min(texture2D(t,vUv+o*px).rgb,vec3(5.));if(cut>0.){float l=max(s.r,max(s.g,s.b));s*=smoothstep(cut,cut+1.6,l);}c+=s;}gl_FragColor=vec4(c*.25,1.);}",Uv="varying vec2 vUv;uniform sampler2D t;uniform sampler2D b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(t,vUv+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}",zv=`varying vec2 vUv;uniform sampler2D t,glow;uniform float speed,punch,time,asp,expo,fade;uniform vec2 mid;
vec3 film(vec3 x){ x*=expo; const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777); const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){ vec2 d=vUv-mid; float r=length(d*vec2(asp,1.)); float am=speed*smoothstep(.34,1.05,r)*.045; vec3 c=vec3(0.); float j=h(gl_FragCoord.xy)-.5;
 if(am>.0015){ for(int i=0;i<9;i++){ float f=(float(i)+j)/8.; c+=min(texture2D(t,vUv-d*am*f).rgb,vec3(12.)); } c/=9.; } else c=texture2D(t,vUv).rgb;
  c+=texture2D(glow,vUv).rgb*(.10+punch*.06); c=film(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.16); c=mix(c,c*c*(3.-2.*c),.16); c*=vec3(1.015,1.,.975); c*=1.-.24*smoothstep(.5,1.25,r); c+=(h(gl_FragCoord.xy+fract(time)*61.)-.5)*.006; c*=fade;
 c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c,1.); }`,ks=class{constructor(t,e){this.r=t,this.scene=new Ui,this.quad=new ut(new ke(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.cam=new pn,this.levels=e.glow,this.down=dc(Dv,{t:{value:null},px:{value:new Ft},cut:{value:0}}),this.up=dc(Uv,{t:{value:null},b:{value:null},px:{value:new Ft},k:{value:1}}),this.last=dc(zv,{t:{value:null},glow:{value:null},speed:{value:0},punch:{value:0},time:{value:0},asp:{value:1},expo:{value:1.22},fade:{value:1},mid:{value:new Ft(.5,.52)}}),this.samples=e.msaa,this.main=new Te(4,4,{type:wi,samples:e.msaa}),this.d=[],this.u=[];for(let i=0;i<6;i++){let n=()=>new Te(4,4,{type:wi,depthBuffer:!1});this.d.push(n()),this.u.push(n())}}size(t,e){this.main.setSize(t,e),this.last.uniforms.asp.value=t/e;for(let i=0;i<6;i++){let n=Math.max(2,t>>i+1),r=Math.max(2,e>>i+1);this.d[i].setSize(n,r),this.u[i].setSize(n,r)}}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let{r:i,d:n,u:r}=this;i.setRenderTarget(this.main),i.render(t,e);let a=this.levels,o=this.main;for(let c=0;c<a;c++)this.down.uniforms.t.value=o.texture,this.down.uniforms.px.value.set(.5/o.width*2,.5/o.height*2),this.down.uniforms.cut.value=c?0:1.15,this.draw(this.down,n[c]),o=n[c];let l=n[a-1];for(let c=a-2;c>=0;c--)this.up.uniforms.t.value=l.texture,this.up.uniforms.b.value=n[c].texture,this.up.uniforms.px.value.set(1/l.width,1/l.height),this.draw(this.up,r[c]),l=r[c];this.last.uniforms.t.value=this.main.texture,this.last.uniforms.glow.value=l.texture,this.draw(this.last,null)}};function Qi({livery:s=null,colors:t=["#fff","#fff","#fff"],glass:e=!1,head:i=!1}={}){let n=new On({roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1}),r=n.userData.u={uLiv:{value:s},uP:{value:t.map(a=>new ht(a))},uGlow:{value:1},uBrake:{value:0},uFlash:{value:new ht(0,0,0)},uHasLiv:{value:s?1:0},uBend:{value:new I}};return e&&(n.transparent=!0,n.depthWrite=!1,n.side=Zt),n.onBeforeCompile=a=>{Object.assign(a.uniforms,r),Le(a),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; varying vec4 vM; varying vec3 vO; varying vec3 vON; uniform vec3 uBend;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=vec4(pow(aCol.rgb,vec3(2.2)),aCol.a); vM=aMat; vO=position; vON=normal;
`+(i?"float be=max(0.,position.y-.17); be*=be*(1.+.25*sin(position.x*9.)); transformed+=vec3(uBend.x*3.2,uBend.y*1.4-dot(uBend.xz,uBend.xz)*1.1,uBend.z*3.2)*be;":"")+`
#ifdef USE_INSTANCING_COLOR
if(aMat.z*12.75>2.5) vC.rgb=instanceColor;
#endif`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC; varying vec4 vM; varying vec3 vO; varying vec3 vON; uniform sampler2D uLiv; uniform vec3 uP[3]; uniform float uGlow,uBrake,uHasLiv; uniform vec3 uFlash; float slot; float glaze;`).replace("#include <color_fragment>",`float vd=length(vViewPosition); if(uFarOn>.5&&vd<3.4&&fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>(vd-1.9)/1.5) discard; // fade out when right against the lens
 slot=vM.z*12.75; glaze=0.; vec3 base=vC.rgb; float rough=vM.x, metal=vM.y;
 if(slot>.5){ glaze=1.; base=slot<1.5?uP[0]:slot<2.5?uP[1]:uP[2]; if(slot<1.5&&uHasLiv>.5){ vec3 an=abs(normalize(vON)); vec2 q; float len=clamp(vO.z/4.+.5,0.,1.); if(an.x>.62) q=vec2(vO.x>0.?1.-len:len, clamp(vO.y/2.,0.,.985)*.5); else q=vec2(len,.5+clamp(vO.x/4.+.25,.008,.492)); vec4 L=texture2D(uLiv,q); base=mix(base,L.rgb,L.a); } }
 #ifdef USE_INSTANCING_COLOR
 if(slot>2.5) base=vC.rgb;
 #endif
 diffuseColor.rgb=base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rough;").replace("#include <metalnessmap_fragment>","float metalnessFactor=metal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vC.rgb*vM.w*(vC.r>vC.b*6. ? (3.2+uBrake*9.) : 2.4*uGlow) + uFlash;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=glaze;`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vC.a; reflectedLight.indirectSpecular*=mix(vC.a,1.,.25)*mix(vC.a,1.,.25); clearcoatSpecularIndirect*=vC.a; reflectedLight.directDiffuse*=mix(1.,vC.a,.35);").replace("#include <opaque_fragment>",e?`float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.); diffuseColor.a=.16+.7*fr;
#include <opaque_fragment>`:"#include <opaque_fragment>")},n.customProgramCacheKey=()=>"paint"+e+i,n}var ki=1024,mc=512,_n=s=>(s/4+.5)*ki,yr=s=>ki-s/2*mc,gc=s=>mc-(s/4+.25)*ki,pc=(s,t=800)=>`italic ${t} ${s}px "Barlow Condensed", sans-serif`,Fa=s=>{let t=parseInt(s.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255},Ue=(s,t,e)=>{s.fillStyle=e,s.beginPath(),t.forEach(([i,n],r)=>r?s.lineTo(i,n):s.moveTo(i,n)),s.closePath(),s.fill()},Ns=(s,t,e=2.6,i="rgba(6,6,8,.82)")=>{s.strokeStyle=i,s.lineWidth=e,s.lineJoin="round",s.beginPath(),t.forEach(([n,r],a)=>a?s.lineTo(n,r):s.moveTo(n,r)),s.stroke()},Ci=s=>s.map(([t,e])=>[_n(t),yr(e)]),li=s=>s.map(([t,e])=>[_n(t),gc(e)]);function zu(s,t,e,i,n,r,a){s.fillStyle=r,s.beginPath(),s.ellipse(t,e,i,i,0,0,7),s.fill(),s.fillStyle=a,s.font=pc(i*1.55,900),s.textAlign="center",s.textBaseline="middle",s.fillText(n,t-i*.06,e+i*.08)}var fc=["GELATI NOVE","PORTO SOLE","VELOCE","BRISA","LIMONATA","KURB KINGS"],ku={corsa(s,[,t,e]){for(let i of[-1,1])Ue(s,li([[2,i*.1],[2,i*.34],[-2,i*.24],[-2,i*.1]]),i>0?t:e);Ue(s,Ci([[.9,.1],[.7,.22],[-.4,.27],[-1.5,.45],[-1.5,.1]]),t),Ue(s,Ci([[.9,.2],[-.4,.27],[-1.5,.45],[-1.5,.51],[-.4,.32],[.9,.235]]),e)},baron(s,[,t]){Ue(s,li([[2,-.17],[2,.17],[-2,.17],[-2,-.17]]),t);for(let e of[-1,1])Ue(s,li([[2,e*.21],[2,e*.235],[-2,e*.235],[-2,e*.21]]),t)},hammer(s,[,t,e]){for(let i of[-1,1])Ue(s,li([[2,i*.07],[2,i*.33],[-2,i*.33],[-2,i*.07]]),t),Ue(s,li([[2,i*.36],[2,i*.385],[-2,i*.385],[-2,i*.36]]),e);Ue(s,Ci([[1.9,.24],[1.9,.29],[-1.9,.29],[-1.9,.24]]),t)},pike(s,[,t,e]){Ue(s,Ci([[.3,.1],[.7,1.1],[-.05,1.1],[-.5,.1]]),t),Ue(s,Ci([[-.6,.1],[-.15,1.1],[-.35,1.1],[-.8,.1]]),e),Ue(s,li([[2,-1],[2,1],[1.05,.5],[.9,0],[1.05,-.5]]),t)},vanta(s,[,t,e]){Ue(s,Ci([[2,.05],[2,.3],[.6,.36],[-.6,.9],[-2,.95],[-2,.05]]),t),Ue(s,Ci([[2,.3],[.6,.36],[-.6,.9],[-.75,.9],[.55,.31],[2,.26]]),e);for(let i of[-1,1])Ue(s,li([[2,i*.03],[2,i*.26],[.3,i*.1],[.3,i*.03]]),t)},kaze(s,[,t,e]){Ue(s,Ci([[.9,.1],[.2,.9],[-.5,.9],[.2,.1]]),t),Ue(s,Ci([[.05,.1],[-.65,.9],[-.9,.9],[-.2,.1]]),e),Ue(s,li([[2,.05],[2,.5],[.3,.9],[-2,.9],[-2,.42],[.3,.4]]),t),Ue(s,li([[2,-.02],[2,.03],[.3,.37],[-2,.39],[-2,.32],[.3,.32]]),e)}};function kv(s,t){let e=t==="pike"?.34:.4;Ns(s,Ci([[e,.2],[e+.02,.5],[e-.02,1]])),Ns(s,Ci([[-.5,1],[-.5,.55],[-.4,.3],[-.28,.2],[e,.2]])),s.fillStyle="rgba(8,8,10,.8)",s.fillRect(_n(-.42),yr(.6),30,7);for(let i of[-1,1])Ns(s,li([[1.5,i*.42],[1.2,i*.56],[.52,i*.58]]));Ns(s,li([[.52,-.58],[.5,0],[.52,.58]])),Ns(s,li([[1.5,-.42],[1.53,0],[1.5,.42]])),Ns(s,li([[-.72,-.6],[-.72,.6]])),s.fillStyle="rgba(12,12,14,.75)";for(let[i,n]of[[1.3,.46],[1.3,-.46],[.6,.5],[.6,-.5]])s.beginPath(),s.arc(_n(i),gc(n),4,0,7),s.fill()}function Nu(s){let t=document.createElement("canvas");t.width=t.height=ki*2;let e=t.getContext("2d"),[i,n,r]=s.paint,a="#121317";e.scale(2,2),e.save(),e.beginPath(),e.rect(0,0,ki,mc),e.clip(),ku[s.body](e,s.paint),e.restore();let o=document.createElement("canvas");o.width=o.height=ki*2;let l=o.getContext("2d");l.scale(2,2),ku[s.body](l,s.paint),e.clearRect(0,0,ki,ki),e.drawImage(o,0,0,ki,ki);let c=Fa(i)>.75?a:"#fbf7ec",h=Fa(i)>.75?"#fff":a;zu(e,_n(-.04),yr(.455),43,s.number,c,h),s.body==="vanta"&&(e.save(),e.translate(_n(.98),gc(0)),e.rotate(-Math.PI/2),zu(e,0,0,56,s.number,c,h),e.restore()),e.textBaseline="middle",e.textAlign="center";let u=fc[s.number%fc.length];e.font=pc(25),e.fillStyle=Fa(n)>.5?a:"#fff",e.fillStyle=Fa(i)>.5?a:"#fff",e.fillText(u,_n(-1.02)+2,yr(.155)),e.font=pc(21),e.fillText(fc[(s.number+2)%6],_n(.62),yr(.6)),kv(e,s.body);let d=new Se(t);return d.colorSpace=Kt,d.anisotropy=8,d.generateMipmaps=!0,d}var fi=9,Fu=.135,Gn=()=>new I,Nv,Fv=()=>Nv||=De({vertexColors:!0,side:Zt,roughness:.85}),vc=class{constructor(t,e){this.scene=t,this.p=Array.from({length:fi},Gn),this.o=Array.from({length:fi},Gn);let i=this.g=new se,n=[],r=[],a=new ht(e.paint[1]),o=new ht(e.paint[2]);for(let l=0;l<fi;l++)for(let c=0;c<2;c++){let h=l%3===2||l===fi-1?o:a;n.push(h.r,h.g,h.b)}for(let l=0;l<fi-1;l++){let c=l*2;r.push(c,c+1,c+2,c+1,c+3,c+2)}i.setAttribute("position",new ne(new Float32Array(fi*6),3).setUsage(ga)),i.setAttribute("normal",new ne(new Float32Array(fi*6).fill(.577),3)),i.setAttribute("color",new Dt(n,3)),i.setIndex(r),this.mesh=new ut(i,Fv()),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.t=Math.random()*9,this.d=Gn()}update(t,e,i,n,r){if(this.mesh.visible=r,!r){this.live=!1;return}let{p:a,o,d:l}=this;this.t+=n,(!this.live||a[0].distanceTo(t)>5)&&(this.live=!0,a.forEach((f,g)=>{f.copy(t).addScaledVector(e,-Fu*g),o[g].copy(f)}));let c=Math.min(.033,n),h=Math.min(1,i/26);l.copy(t).sub(a[0]);for(let f=1;f<fi;f++){a[f].addScaledVector(l,.86),o[f].addScaledVector(l,.86);let g=a[f],v=g.x,p=g.y,m=g.z,x=.94,S=Math.sin(this.t*(9+i*.22)-f*.95)*(5+i*1.5)*(.35+f/fi);g.x+=(v-o[f].x)*x+(-e.x*i*1.5-e.z*S)*c*c*5,g.y+=(p-o[f].y)*x+(-9*(1-h*.9)+h*9+Math.cos(this.t*13-f*1.3)*h*34)*c*c*3,g.z+=(m-o[f].z)*x+(-e.z*i*1.5+e.x*S)*c*c*5,o[f].set(v,p,m)}a[0].copy(t),o[0].copy(t);for(let f=0;f<5;f++)for(let g=1;g<fi;g++){let v=a[g-1],p=a[g];l.copy(p).sub(v);let m=l.length()||1;p.copy(v).addScaledVector(l,Fu/m)}let u=this.g.attributes.position,d=this.g.attributes.normal;for(let f=0;f<fi;f++){let g=.07+f*.008,v=a[f],p=Math.sin(this.t*5-f*.55)*.9*f/fi+.35,m=Math.cos(p)*g,x=Math.sin(p)*g;u.setXYZ(f*2,v.x+e.z*x,v.y-m,v.z-e.x*x),u.setXYZ(f*2+1,v.x-e.z*x,v.y+m,v.z+e.x*x),d.setXYZ(f*2,-e.z,.5,e.x),d.setXYZ(f*2+1,-e.z,.7,e.x)}u.needsUpdate=d.needsUpdate=!0}free(){this.scene.remove(this.mesh),this.g.dispose()}},Oa=class{constructor(t,e,i,n){this.v=t,this.m=e.folk,this.scarf=new vc(i,n),this.pose="drive",this.left=0,this.blink=1+Math.random()*3,this.shut=0,this.bend=Gn(),this.bendV=Gn(),this.glance=0,this.glanceT=2,this.n=Gn(),this.f=Gn(),this.home=t.suit.geometry,this.lids=new ut(e.folk["lids_"+n.id],t.headMat),t.head.add(this.lids),this.lids.visible=!1}act(t,e){this.left=e,this.pose!==t&&(this.pose=t,this.v.suit.geometry=t==="drive"?this.home:this.m["pose_"+t],this.pop=1)}update(t,e,i){let n=this.v,r=n.car;this.left>0&&(this.left-=t)<=0&&this.act("drive",0),this.pop=Math.max(0,(this.pop||0)-t*5);let a=Math.sin(this.pop*Math.PI)*.16;if(n.driver.scale.set(1-a*.5,1+a,1-a*.5),this.blink-=t,this.blink<0&&(this.shut=.11,this.blink=Math.random()<.2?.28:1.6+Math.random()*3.4),this.shut-=t,this.lids.visible=this.shut>0||r.spin>.15||this.pose==="cheer"&&Math.sin(e*2.3+r.id)>-.2,this.glanceT-=t,this.glanceT<0){this.glanceT=.5,this.glance=0;for(let f of i){if(f.car===r||!f.at||!n.at)continue;let g=f.at.x-n.at.x,v=f.at.z-n.at.z;if(Math.abs(g)+Math.abs(v)>9)continue;let p=Math.sin(n.at.yaw),m=Math.cos(n.at.yaw),x=g*-m+v*p,S=g*p+v*m;Math.abs(x)>1.2&&Math.abs(S)<4&&Math.random()<.6&&(this.glance=-Math.sign(x)*.9,this.glanceT=.9)}}n.look=this.glance;let o=(r.drift?r.drift*.2:r.steer*.13)*Math.min(1,Math.abs(r.v)/20),l=this.pose==="cheer"?Math.abs(Math.sin(e*7+r.id))*.07:0;n.driver.rotation.z+=(o-n.driver.rotation.z)*Math.min(1,t*8),n.driver.rotation.x+=((r.boost>0?-.1:r.v>36?.07:0)-n.driver.rotation.x)*Math.min(1,t*6),n.driver.position.y=n.u.seat[1]+l+(r.onKerb||r.rough?Math.abs(Math.sin(e*31))*.02:0);let c=this.bend,h=this.bendV,u=-Math.min(.9,Math.max(0,r.v)/62)+Math.sin(e*27+r.id)*.05*Math.min(1,r.v/40),d=-n.turn*.5-(r.rate||0)*.18;h.z+=((u-c.z)*190-h.z*11)*t,h.x+=((d-c.x)*190-h.x*9)*t,h.y+=((-n.squash*1.6-c.y)*240-h.y*9)*t,c.addScaledVector(h,t),c.clampScalar(-1.1,1.1),n.headMat.userData.u.uBend.value.copy(c),n.at&&(n.driver.updateWorldMatrix(!0,!1),this.n.set(0,.415,-.13).applyMatrix4(n.driver.matrixWorld),this.f.set(0,0,1).transformDirection(n.driver.matrixWorld),this.scarf.update(this.n,this.f,Math.max(0,r.v),t,n.root.visible&&!n.light))}free(){this.scarf.free()}};var Ov=()=>new oe({transparent:!0,depthWrite:!1,blending:us,side:Zt,uniforms:{t:{value:0},c:{value:new ht}},vertexShader:"varying vec2 u;varying float w;uniform float t;void main(){u=uv;w=uv.y;vec3 p=position;p.xy*=1.+.14*sin(t*60.+uv.y*9.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 u;varying float w;uniform float t;uniform vec3 c;void main(){float n=.75+.25*sin(w*26.-t*70.+sin(u.x*25.)*2.);float a=pow(1.-w,1.6)*n;gl_FragColor=vec4(mix(c,vec3(3.),pow(1.-w,5.))*a,a);}"}),Bu=new ca(.13,1.5,14,4,!0).translate(0,-.75,0).rotateX(Math.PI/2).scale(1,1,-1);{let s=Bu.attributes;for(let t=0;t<s.position.count;t++)s.uv.setY(t,Math.min(1,Math.abs(s.position.getZ(t))/1.5));for(let t=0;t<s.position.count;t++){let e=Math.abs(s.position.getZ(t))/1.5,i=e<.01?1:Math.sqrt(Math.max(0,1-e))/Math.max(.05,e);s.position.setX(t,s.position.getX(t)*i),s.position.setY(t,s.position.getY(t)*i)}}var Fs=(s,t,e)=>s+(t-s)*e,Bv=(s,t,e)=>s+Math.atan2(Math.sin(t-s),Math.cos(t-s))*e,Hv=["x","y","z","yaw","slide","v","steer"],Vv=new I(0,1,0),_r=new I,xc=new I,Mr=new I,Ou=new $t,yc;function Gv(){if(yc)return yc;let s=document.createElement("canvas");s.width=64,s.height=128;let t=s.getContext("2d");return t.filter="blur(9px)",t.fillStyle="#000",t.beginPath(),t.roundRect(13,14,38,100,10),t.fill(),yc=new Se(s)}function Wv(s){let t=document.createElement("canvas");t.width=256,t.height=72;let e=t.getContext("2d");e.fillStyle="#fbf7ec",e.fillRect(0,0,256,72),e.fillStyle="#1f5fd0",e.fillRect(0,0,26,72),e.fillStyle="#15171c",e.font='italic 800 62px "Barlow Condensed", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(`${s.name.toUpperCase()} ${s.number}`,141,39);let i=new Se(t);return i.colorSpace=Kt,i.anisotropy=4,De({map:i,roughness:.5})}var qv=()=>new oe({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},k:{value:1}},vertexShader:"varying vec3 n,v,p;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v,p;uniform float t,k;void main(){float f=pow(1.-abs(dot(n,v)),2.2);float s=smoothstep(.86,1.,sin(p.y*16.-t*6.))*.3;vec3 c=mix(vec3(.1,1.2,2.2),vec3(1.6,2.4,2.8),f);gl_FragColor=vec4(c,(f*.85+s*.35+.05)*k);}"}),Ba=class{constructor(t,e,i,n=24){this.farAt=n,this.swap=[],this.car=t,this.models=e,this.now={},this.was={},this.root=new ie,this.body=new ie,this.root.add(this.body),i.add(this.root),this.scene=i,this.names={get:d=>Object.entries({...e.cars,...e.folk}).find(([,f])=>f===d)?.[0],far:d=>e.cars[d+"_far"]||e.folk[d+"_far"]};let r=t.who,a=e.cars["car_"+r.body],o=this.u=a.userData;this.mat=Qi({livery:Nu(r),colors:r.paint}),this.glass=Qi({glass:!0});let l=(d,f,g=this.body,v=!0)=>{let p=new ut(d,f),m=this.names.get(d);return p.castShadow=v,m&&this.swap.push([p,d,this.names.far(m)]),p.receiveShadow=!0,g.add(p),p};l(a,this.mat);let c=l(e.cars["glass_"+r.body],this.glass,this.body,!1);c.renderOrder=3,this.driver=new ie,this.driver.position.set(...o.seat),this.body.add(this.driver),this.suit=l(e.folk["body_"+r.id],this.mat,this.driver),this.headMat=Qi({colors:r.paint,head:!0}),this.headMat.userData.u.uFlash=this.mat.userData.u.uFlash,this.head=l(e.folk["head_"+r.id],this.headMat,this.driver),this.head.position.set(0,.42,.02);let h=new ut(new ke(.47,.13),Wv(r)),u={corsa:[1.7,.66],baron:[1.74,.47],hammer:[1.7,.73],pike:[1.42,.62],vanta:[1.74,.68],kaze:[1.69,.7]}[r.body];h.position.set(0,u[1],-u[0]-.042),h.rotation.y=Math.PI,this.body.add(h),this.plate=h,this.wheels=[[1,o.fy,o.r,1],[-1,o.fy,o.r,1],[1,o.ry,o.rr,0],[-1,o.ry,o.rr,0]].map(([d,f,g,v])=>{let p=new ie,m=l(e.cars["wheel_"+o.rim],this.mat,p);return p.position.set(d*.8,g,f),p.scale.setScalar(g),d>0&&(m.rotation.y=Math.PI),this.root.add(p),{k:p,w:m,r:g,front:v,side:d,spin:0}}),this.shadow=new ut(new ke(2.7,5.1).rotateX(-Math.PI/2),new qe({map:Gv(),transparent:!0,depthWrite:!1,opacity:.62,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.shadow.renderOrder=1,i.add(this.shadow),this.shield=new ut(new Ms(1,32,20),qv()),this.shield.scale.set(1.75,1.35,2.35),this.shield.position.y=.65,this.shield.visible=!1,this.shield.renderOrder=5,this.root.add(this.shield),this.fire=Ov(),this.jets=[1,-1].map(d=>{let f=new ut(Bu,this.fire);return f.position.set(d*.22,.42,-1.72),f.renderOrder=6,f.visible=!1,this.body.add(f),f}),this.hot=0,this.actor=new Oa(this,e,i,r),this.squash=0,this.squashV=0,this.roll=0,this.pitch=0,this.turn=0,this.nod=0,this.trickA=0,this.look=0,this.snap(),this.snap()}snap(){let{now:t,was:e,car:i}=this;for(let n of Hv)e[n]=t[n]??i[n],t[n]=i[n]}carriers(t,e){!t&&!this.bees||(this.bees||(this.bees=[1,-1].map(i=>{let n=new ut(this.models.world.hornet,this.mat);n.position.set(i*.95,2.5,0);let r=new ut(new ar(.018,.018,1.75,6),De({color:1382172,roughness:.6}));return r.position.set(-i*.16,-.95,0),r.rotation.z=-i*.2,n.add(r),this.root.add(n),n})),this.bees.forEach((i,n)=>{i.visible=t,i.position.y=2.5+Math.sin(e*9+n*2)*.08,i.rotation.z=Math.sin(e*7+n)*.12}))}kick(t){this.squashV+=t}detail(t){let e=Math.hypot(this.root.position.x-t.x,this.root.position.z-t.z),i=this.light?e>this.farAt-2:e>this.farAt;if(i!==this.light){this.light=i;for(let[n,r,a]of this.swap)a&&!(n===this.suit&&this.actor.pose!=="drive")&&(n.geometry=i?a:r)}}draw(t,e,i,n=[]){let{car:r,now:a,was:o,root:l}=this,c=r.track,h=Math.hypot(a.x-o.x,a.z-o.z)>6,u=h?1:t;l.visible=!(r.rescue>1.45);let d=Fs(o.x,a.x,u),f=Fs(o.y,a.y,u),g=Fs(o.z,a.z,u),v=Bv(o.yaw,a.yaw,u)-Fs(o.slide,a.slide,u),p=Fs(o.v,a.v,u),m=Fs(o.steer,a.steer,u);if(r.rescue>0&&r.rescue<=1.45){let T=c.point(c.land+7,Math.max(-4,Math.min(4,r.d))),R=r.rescue/1.45;d=T.x,g=T.z,f=T.y+R*R*9+.1,v=c.yaw(c.land+7)+Math.sin(i*5)*.12*R}f+=this.drop||0,this.carriers(r.rescue>0&&r.rescue<=1.45,i),this.at={x:d,y:f,z:g,yaw:v,v:p},l.position.set(d,f,g),this.tilt(v,e),this.spring(e,p,m,i);for(let T of this.wheels){T.spin+=p*e/T.r,T.w.rotation.x=(T.side>0?-1:1)*T.spin,T.k.rotation.y=T.front?-m*.42+(r.drift?r.drift*.5:0):0;let R=r.air&&r.airTime>.1?-.1:Math.sin(T.spin*.31+T.side*2+T.front)*.006*Math.min(1,p/20);T.k.position.y+=(T.r+R-T.k.position.y)*Math.min(1,e*18)}let x=c.ground(r.s,r.d),S=Math.max(0,f-x);this.shadow.visible=l.visible&&x>-50,this.shadow.position.set(d,x+.035,g),this.shadow.quaternion.copy(this.flat||l.quaternion),this.shadow.material.opacity=.62*Math.max(0,1-S/4),this.shadow.scale.setScalar(1+S*.12),this.shield.visible=r.airbag>0,r.airbag>0&&(this.shield.material.uniforms.t.value=i,this.shield.material.uniforms.k.value=Math.min(1,r.airbag/1.2)*(r.airbag<1.5?.6+.4*Math.sin(i*20):1));let M=this.mat.userData.u;M.uBrake.value=r.input.brake>0&&p>1?1:0;let P=r.comet>0?.55+.25*Math.sin(i*30):0;M.uFlash.value.setRGB(P*1.4,P*.9,P*.15),this.actor.update(Math.min(e,.05),i,n),this.drop>0&&(this.dropV=(this.dropV||0)+26*e,this.drop-=this.dropV*e,this.drop<=0&&(this.drop=0,this.dropV=0,this.kick(-7),this.onDrop?.())),r.safe>0&&!r.spin&&!r.comet&&!r.airbag&&(l.visible=l.visible&&Math.sin(i*34)>-.55)}tilt(t,e){let i=this.car,n=i.track;if(_r.set(Math.sin(t),0,Math.cos(t)),Mr.copy(Vv),!i.air&&!n.inGap(i.s+1.5)&&!n.inGap(i.s-1.5)){let r=(n.height(i.s+1.4,i.d)-n.height(i.s-1.4,i.d))/2.8,a=n.get("bank",i.s),o=n.get("tx",i.s),l=n.get("tz",i.s);Mr.set(-r*o+a*l,1,-r*l-a*o).normalize()}else Mr.addScaledVector(_r,-Math.max(-.35,Math.min(.35,i.vy*.022))).normalize();this.up=this.up?this.up.lerp(Mr,Math.min(1,e*11)).normalize():Mr.clone(),xc.crossVectors(this.up,_r).normalize(),_r.crossVectors(xc,this.up),Ou.makeBasis(xc,this.up,_r),this.root.quaternion.setFromRotationMatrix(Ou),this.flat=this.root.quaternion.clone()}spring(t,e,i,n){let r=this.car;this.squashV+=(-this.squash*260-this.squashV*15)*t,this.squash+=this.squashV*t;let a=Math.max(-.28,Math.min(.28,this.squash));this.body.scale.set(1-a*.45,1+a,1-a*.35);let o=(e-(this.lastV??e))/Math.max(t,.001);this.lastV=e;let l=r.drift?r.drift*.1:i*.055*Math.min(1,e/20),c=Math.max(-.07,Math.min(.06,-o*.0022))-(r.boost>0&&!r.air?.045:0);this.roll+=(l-this.roll)*Math.min(1,t*9),this.pitch+=(c-this.pitch)*Math.min(1,t*8);let h=0,u=0;r.spin>0&&(h=(1-(1-(1-r.spin/1.15))**2.4)*Math.PI*4),r.trick&&r.air?this.trickA=Math.min(1,this.trickA+t*1.9):this.trickA=0,this.trickA>0&&(u=(1-(1-this.trickA)**2)*Math.PI*2*r.trick);let d=0;if(this.trickA>0){let m=(1-(1-this.trickA)**2)*Math.PI*2,x=this.style||0;x===1?(h=m*r.trick,u=0):x===2&&(d=-m,u=0)}let f=r.air?0:r.rough?1:r.onKerb?.7:0,g=r.v<2&&r.input.throttle>0&&!this.still?1:0;this.bob=Math.sin(n*37+r.id)*.028*f+Math.sin(n*63)*.012*g,this.body.rotation.set(this.pitch+d+Math.sin(n*29)*.012*f-g*.02,h,u+this.roll+Math.sin(n*33+1)*.018*f+Math.sin(n*55)*.012*g),this.body.position.y=this.bob+Math.sin(n*41+r.id)*.0035+(this.trickA>0?Math.sin(this.trickA*Math.PI)*.35:0),this.carry(h,u,d),this.hot+=((r.boost>0||r.comet>0?1:0)-this.hot)*Math.min(1,t*12);for(let m of this.jets)m.visible=this.hot>.04,m.scale.set(.7+this.hot*.5,.7+this.hot*.5,this.hot*(.85+Math.sin(n*47+m.position.x*9)*.18)*(r.boostPow>1.3?1.35:1));this.fire.uniforms.t.value=n,r.comet>0?this.fire.uniforms.c.value.setRGB(4,2.2,.3):r.boostPow>1.3?this.fire.uniforms.c.value.setRGB(3,.6,3.2):this.fire.uniforms.c.value.setRGB(.3,1.3,4);let v=-i*.55+(r.drift?r.drift*.35:0)+this.look;this.turn+=(v-this.turn)*Math.min(1,t*9),this.nod+=((r.spin>0?.35:r.boost>0?-.12:0)-this.nod)*Math.min(1,t*7),this.head.rotation.set(this.nod+Math.sin(n*9+r.id)*.012,this.turn,-this.turn*.25-this.roll*.8);let p=1+Math.max(-.1,Math.min(.14,-this.squash*.9));this.head.scale.set(p,2-p,p)}carry(t,e,i=0){let n=t||e||i;if(!n&&!this.carried)return;this.carried=n;let r=this.body;if(!this.rig){this.rig=new ie,this.root.add(this.rig);for(let a of this.wheels)this.rig.add(a.k)}this.rig.rotation.set(i,t,e),this.rig.position.y=n?r.position.y:0}portrait(t){this.shadow.visible=t}free(){this.actor.free(),this.headMat.dispose(),this.fire.dispose(),this.scene.remove(this.root,this.shadow),this.mat.userData.u.uLiv.value.dispose(),this.mat.dispose(),this.plate.geometry.dispose(),this.plate.material.map.dispose(),this.plate.material.dispose(),this.glass.dispose(),this.shadow.material.dispose(),this.shadow.geometry.dispose(),this.shield.geometry.dispose(),this.shield.material.dispose()}};var Ni=new xe;function Xv(){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d");t.fillStyle="#ffd21f",t.fillRect(0,0,256,256),t.fillStyle="#12182a";for(let i=0;i<8;i++)for(let n of[0,1])(i+n)%2||(t.fillRect(i*32,n*16,32,16),t.fillRect(i*32,224+n*16,32,16),t.fillRect(n*16,i*32,16,32),t.fillRect(224+n*16,i*32,16,32));t.fillStyle="#e3122c",t.beginPath(),t.arc(128,128,76,0,7),t.fill(),t.fillStyle="#fff6e0",t.font='italic 900 128px "Barlow Condensed", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("K",122,136);let e=new Se(s);return e.colorSpace=Kt,e.anisotropy=4,e}function $v(s,t){let e=new ai(s,s,s,8,8,8),i=e.attributes.position,n=new I,r=new I,a=s/2-t;for(let o=0;o<i.count;o++)n.fromBufferAttribute(i,o),r.copy(n).clampScalar(-a,a),n.sub(r).normalize().multiplyScalar(t).add(r),i.setXYZ(o,n.x,n.y,n.z);return e.computeVertexNormals(),e}var Ha=class{constructor(t,e,i){this.scene=t,this.models=e,this.track=i,this.group=new ie,t.add(this.group),this.gold=Qi({colors:["#ffb52b","#fff","#fff"]});let n=new On({map:Xv(),roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.05});n.onBeforeCompile=a=>{Le(a),a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*.28+vec3(.5,.35,.05)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.5);")},this.boxes=new Qe($v(1.35,.2),n,60),this.nuts=new Qe(e.world.nut,this.gold,120);for(let a of[this.boxes,this.nuts])a.frustumCulled=!1,a.castShadow=!0,this.group.add(a);this.wasp=Qi(),this.shots=new Map,this.oils=new Map,this.pop=[],this.oilGeo=new gn(1,40),this.oilMat=new On({color:394760,roughness:.06,metalness:.2,clearcoat:1,iridescence:1,iridescenceIOR:1.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),this.oilMat.onBeforeCompile=Le;let r=this.oilGeo.attributes.position;for(let a=1;a<r.count;a++){let o=Math.atan2(r.getY(a),r.getX(a)),l=1+.14*Math.sin(o*3+1)+.09*Math.sin(o*7);r.setXY(a,r.getX(a)*l,r.getY(a)*l)}this.oilGeo.rotateX(-Math.PI/2),this.gantry()}gantry(){let t=this.track,e=t.start+.62,i=t.point(e,0),n=this.sign=new ie;n.position.set(i.x,i.y,i.z),n.rotation.y=t.yaw(e),this.scene.add(n);let r=document.createElement("canvas");r.width=2048,r.height=256;let a=r.getContext("2d");a.fillStyle="#12182a",a.fillRect(0,0,2048,256);for(let c=0;c<64;c++)a.fillStyle=c%2?"#e3122c":"#fff6e0",a.beginPath(),a.moveTo(c*32,0),a.lineTo(c*32+32,0),a.lineTo(c*32+20,24),a.lineTo(c*32-12,24),a.fill(),a.beginPath(),a.moveTo(c*32,232),a.lineTo(c*32+32,232),a.lineTo(c*32+20,256),a.lineTo(c*32-12,256),a.fill();a.fillStyle="#ffd21f",a.font='italic 900 190px "Barlow Condensed", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText("KURB KINGS",1024,140);let o=new Se(r);o.colorSpace=Kt,o.anisotropy=8;for(let c of[0,1]){let h=new ut(new ke(15,1.875),De({map:o,roughness:.5}));h.position.set(0,7.85,c?1.25:-.05),h.rotation.y=c?0:Math.PI,n.add(h)}this.lamps=[];let l=new ut(new ai(5.6,1.15,.3),De({color:1382172,roughness:.6}));l.position.set(0,6.2,-.15),n.add(l);for(let c of[-2.3,2.3]){let h=new ut(new ai(.14,1.1,.14),l.material);h.position.set(c,7.1,-.1),n.add(h)}for(let c=0;c<5;c++){let h=new ut(new Ms(.37,20,14),new qe({color:1311748}));h.scale.z=.5,h.position.set(2-c,6.2,-.32),n.add(h),this.lamps.push(h)}}lights(t){let e=t<0?Math.max(0,Math.min(5,Math.ceil((t+3.1)/.62))):0,i=t>=0&&t<3;this.lamps.forEach((n,r)=>{i?n.material.color.setRGB(.3,6,.8):r<e?n.material.color.setRGB(7,.25,.15):n.material.color.setRGB(.05,.02,.02)})}sync(t,e,i){let n=t.items;this.lights(t.time),n.boxes.forEach((r,a)=>{let o=r.off>0?0:1;r.show=(r.show??1)+(o-(r.show??1))*Math.min(1,i*(o?7:40)),Ni.position.set(r.x,r.y+1.15+Math.sin(e*2.2+a)*.1,r.z),Ni.rotation.set(.45,e*1.5+a,.35),Ni.scale.setScalar(Math.max(1e-4,r.show)),Ni.updateMatrix(),this.boxes.setMatrixAt(a,Ni.matrix)}),this.boxes.count=t.solo?0:n.boxes.length,this.boxes.instanceMatrix.needsUpdate=!0,n.bolts.forEach((r,a)=>{Ni.position.set(r.x,r.y+.78+Math.sin(e*3+a*.6)*.06,r.z),Ni.rotation.set(0,e*3+a*.5,0),Ni.scale.setScalar(r.off>0?1e-4:1),Ni.updateMatrix(),this.nuts.setMatrixAt(a,Ni.matrix)}),this.nuts.count=n.bolts.length,this.nuts.instanceMatrix.needsUpdate=!0,this.match(this.shots,n.shots,r=>{let a=new ut(r.kind==="tyre"?this.models.cars.wheel_2:this.models.world.hornet,this.wasp);return a.castShadow=!0,r.kind==="tyre"&&a.scale.setScalar(.5),a},(r,a)=>{r.position.set(a.x,a.y+(a.kind==="hornet"?Math.sin(e*9)*.07:0),a.z),a.kind==="tyre"?(r.rotation.order="YXZ",r.rotation.set(e*30,a.yaw,0)):(r.rotation.order="YXZ",r.rotation.set(.12,a.yaw,Math.sin(e*7)*.15))}),this.match(this.oils,n.oils,()=>{let r=new ut(this.oilGeo,this.oilMat);return r.receiveShadow=!0,r.scale.setScalar(.01),r},(r,a)=>{r.position.set(a.x,this.track.height(a.s,a.d)+.03,a.z),r.scale.setScalar(r.scale.x+(1.5-r.scale.x)*Math.min(1,i*9)),r.rotation.y=a.id})}match(t,e,i,n){let r=new Set(e.map(a=>a.id));for(let[a,o]of t)r.has(a)||(this.group.remove(o),t.delete(a));for(let a of e){let o=t.get(a.id);o||(o=i(a),t.set(a.id,o),this.group.add(o)),n(o,a)}}clear(){this.match(this.shots,[],null,null),this.match(this.oils,[],null,null)}};var wt={smoke:0,spark:1,flame:2,star:3,water:4,paper:5,ring:6,dust:7,streak:8},Hu=1500,Va=class{constructor(t){let e=this.g=new Es;e.setAttribute("position",new Dt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let i=(r,a)=>{let o=new mn(new Float32Array(Hu*a),a);return o.setUsage(ga),e.setAttribute(r,o),o.array};this.aP=i("aP",4),this.aV=i("aV",4),this.aC=i("aC",4),this.aK=i("aK",4);let n=new oe({transparent:!0,depthWrite:!1,blending:Vl,blendSrc:Gl,blendDst:Qs,side:Zt,vertexShader:`attribute vec4 aP,aV,aC,aK; varying vec2 vU; varying vec4 vC; flat varying vec3 vK; void main(){ vU=position.xy; vC=aC; vK=aK.xyz; float ty=aK.x; vec4 c=viewMatrix*vec4(aP.xyz,1.); vec3 p;
 if(ty==6.){ p=aP.xyz+vec3(position.x,0.,position.y)*aP.w; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); return; }
 if(ty==1.||ty==8.){ vec3 v=(viewMatrix*vec4(aV.xyz,0.)).xyz; vec2 d=length(v.xy)>.01?normalize(v.xy):vec2(0.,1.); vec2 n=vec2(-d.y,d.x); c.xy+=d*position.y*(aP.w+length(v)*aV.w)+n*position.x*aP.w; c.z+=v.z*aV.w*position.y; }
 else { float s=sin(aK.y),k=cos(aK.y); vec2 q=position.xy; if(ty==5.) q.x*=cos(aK.y*2.3); c.xy+=vec2(q.x*k-q.y*s,q.x*s+q.y*k)*aP.w; } gl_Position=projectionMatrix*c; }`,fragmentShader:`varying vec2 vU; varying vec4 vC; flat varying vec3 vK; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){ float ty=vK.x, r=length(vU), a=0., add=0.; vec3 c=vC.rgb;
 if(ty==0.||ty==7.){ float q=n(vU*2.1+vK.z*37.)*.6+n(vU*4.7+vK.z*11.)*.4; a=smoothstep(1.,.25,r+(q-.5)*.9); a*=a; c*=.72+.5*(vU.y*.35+.5+(q-.5)); }
 else if(ty==1.||ty==8.){ a=smoothstep(1.,.0,abs(vU.x))*smoothstep(1.,.2,abs(vU.y)); add=1.; }
 else if(ty==2.){ float q=n(vU*2.6+vK.z*21.); a=smoothstep(.95,.1,r+(q-.5)*.7); c*=mix(vec3(1.),vec3(1.5,1.6,1.9),smoothstep(.5,.0,r)); add=.85; }
 else if(ty==3.){ float an=mod(atan(vU.x,vU.y)+.62832,1.256637)-.62832; vec2 q=r*vec2(cos(an),abs(sin(an))); vec2 tip=vec2(.95,0.), inn=.44*vec2(cos(.62832),sin(.62832)); vec2 ed=inn-tip; float e=(ed.x*(q.y-tip.y)-ed.y*(q.x-tip.x))/length(ed); a=smoothstep(-.03,.03,e); c=mix(c,vec3(1.6),smoothstep(.10,.28,e)*.6); }
 else if(ty==4.){ a=smoothstep(1.,.35,r+(n(vU*3.+vK.z*9.)-.5)*.6); } else if(ty==5.){ a=step(abs(vU.x),.6)*step(abs(vU.y),1.); }
 else if(ty==6.){ a=smoothstep(.72,.9,r)*smoothstep(1.,.93,r); add=.8; }
 if(ty!=6.&&ty!=5.&&ty!=1.&&ty!=8.) a*=smoothstep(1.,.78,r); a*=vC.a; gl_FragColor=vec4(c*a,a*(1.-add)); }`});this.mesh=new ut(e,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,t.add(this.mesh),this.live=[]}add(t,e,i,n,r,a,o,l){this.live.length>=Hu&&this.live.shift();let c=l.life*(.8+Math.random()*.4);this.live.push({k:t,x:e,y:i,z:n,vx:r,vy:a,vz:o,s:l.size,g:l.grow||0,l:c,L:c,c:l.color,a:l.alpha??1,gr:l.gravity||0,dr:l.drag||0,st:l.stretch||.03,r:Math.random()*6.28,rv:l.spin??(Math.random()-.5)*2,q:Math.random(),floor:l.floor,fade:l.fadeIn||0})}update(t){let e=0,i=[];for(let n of this.live){if(n.l-=t,n.l<=0)continue;let r=Math.exp(-n.dr*t);n.vx*=r,n.vz*=r,n.vy=n.vy*r-n.gr*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.s+=n.g*t,n.r+=n.rv*t,n.floor!==void 0&&n.y<n.floor&&(n.y=n.floor,n.vy*=-.35,n.vx*=.7,n.vz*=.7),i.push(n);let a=e*4,o=n.l/n.L,l=n.a*Math.min(1,o*1.8)*(n.fade?Math.min(1,(1-o)/n.fade):1);this.aP.set([n.x,n.y,n.z,n.s],a),this.aV.set([n.vx,n.vy,n.vz,n.st],a),this.aC.set([n.c[0],n.c[1],n.c[2],l],a),this.aK.set([n.k,n.r,n.q,0],a),e++}this.live=i,this.g.instanceCount=e;for(let n of["aP","aV","aC","aK"])this.g.attributes[n].needsUpdate=!0}clear(){this.live=[]}},Ga=class{constructor(t,e=1400){this.max=e,this.p=new Float32Array(e*12),this.a=new Float32Array(e*4);let i=this.g=new se;i.setAttribute("position",new ne(this.p,3)),i.setAttribute("al",new ne(this.a,1));let n=[];for(let a=0;a<e;a++)n.push(a*4,a*4+1,a*4+2,a*4+1,a*4+3,a*4+2);i.setIndex(n);let r=new oe({transparent:!0,depthWrite:!1,side:Zt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.014,a);}"});this.mesh=new ut(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,t.add(this.mesh),this.n=0,this.last=new Map}mark(t,e,i,n,r,a,o,l){let c=this.last.get(t),h=[e-r*o,i,n-a*o,e+r*o,i,n+a*o];if(!(c&&Math.hypot(c.x-e,c.z-n)<.5)){if(c&&Math.hypot(c.x-e,c.z-n)<4){let u=this.n++%this.max;this.p.set([...c.e,...h],u*12),this.a.set([c.al,c.al,l,l],u*4),this.g.attributes.position.needsUpdate=this.g.attributes.al.needsUpdate=!0}this.last.set(t,{x:e,z:n,e:h,al:c?l:0})}}lift(t){this.last.delete(t)}clear(){this.p.fill(0),this.a.fill(0),this.last.clear(),this.g.attributes.position.needsUpdate=this.g.attributes.al.needsUpdate=!0}};var Yv=[[1,1,1],[.35,1.5,5],[5,2.2,.35],[4.5,.7,5]],le=s=>(Math.random()-.5)*2*s,Wa=class{constructor(t,e){this.place=e,this.sparks=new Va(t),this.skids=new Ga(t),this.tick=0}clear(){this.sparks.clear(),this.skids.clear()}back(t,e,i=0){let n=t.at,r=t.u,a=Math.cos(n.yaw),o=-Math.sin(n.yaw),l=Math.sin(n.yaw),c=Math.cos(n.yaw),h=r.ry+i;return[n.x+a*e*.82+l*h,n.y,n.z+o*e*.82+c*h,l,c,a,o]}drive(t,e,i){this.tick+=e;let n=Math.min(3,Math.floor(this.tick/.016));n&&(this.tick-=n*.016),this.tick>.1&&(this.tick=0);for(let r of t){let a=r.car;if(!r.at||a.rescue>0){this.skids.lift(a.id+"a"),this.skids.lift(a.id+"b");continue}if(!(Math.hypot(r.at.x-i.x,r.at.z-i.z)<75))continue;let l=!a.air&&(a.drift||a.spin>0||a.input.brake>0&&a.v>12);for(let c of[1,-1]){let h=a.id+(c>0?"a":"b");if(!l||a.rough){this.skids.lift(h);continue}let[u,d,f,,,g,v]=this.back(r,c);this.skids.mark(h,u,a.track.height(a.s,a.d+c*0)+.022,f,g,v,.12,.5)}for(let c=0;c<n;c++)this.step(r,a)}}step(t,e){let i=this.sparks,n=Yv[e.level];for(let r of[1,-1]){let[a,o,l,c,h,u,d]=this.back(t,r),f=-c*e.v,g=-h*e.v,v=c*e.v,p=h*e.v;if(e.drift&&!e.air){if(Math.random()<.55&&i.add(wt.smoke,a,o+.18,l,v*.35+le(1),.9+Math.random(),p*.35+le(1),{size:.28,grow:1.9,life:.55,color:[.92,.9,.9],alpha:.26,drag:2}),e.level)for(let m=0;m<2;m++)i.add(wt.spark,a,o+.08,l,v*.72+u*r*2.4+le(3),2+Math.random()*4.5,p*.72+d*r*2.4+le(3),{size:.034,life:.32,color:n,gravity:16,stretch:.016});e.level&&Math.random()<.6&&i.add(wt.flame,a,o+.1,l,v*.9,.5,p*.9,{size:.24,grow:-.6,life:.16,color:n.map(m=>m*.35),alpha:.8})}if(e.boost>0||e.comet>0){let m=e.comet>0?[5,3.2,.6]:e.boostPow>1.3?[4.5,1.2,4.5]:[.8,2.2,6],x=t.at.x+u*r*.22-c*1.9,S=t.at.z+d*r*.22-h*1.9;i.add(wt.flame,x,o+.42,S,v*.86+le(.8),le(.5),p*.86+le(.8),{size:.26,grow:-.7,life:.17,color:m,alpha:.95}),Math.random()<.4&&i.add(wt.spark,x,o+.4,S,v*.72+le(3),1+le(2.5),p*.72+le(3),{size:.022,life:.28,color:m,gravity:9,stretch:.011})}if(e.rough&&e.v>6&&Math.random()<.6){let m=e.boost>0?1.4:1;i.add(wt.dust,a,o+.1,l,v*.35+le(1.6),1.2+Math.random()*1.8,p*.35+le(1.6),{size:.3*m,grow:1.7,life:.65,color:[.62,.52,.36],alpha:.42,drag:2}),Math.random()<.35&&i.add(wt.paper,a,o+.1,l,v*.3+le(2),3+le(1.5),p*.3+le(2),{size:.045,life:.6,color:[.16,.25,.05],gravity:12,spin:12})}}if(e.drafting&&e.draft>.35&&Math.random()<.6){let r=t.at,a=Math.sin(r.yaw),o=Math.cos(r.yaw),l=(Math.random()<.5?-1:1)*(1.5+Math.random()*.8);i.add(wt.streak,r.x-o*l+a*2,r.y+.3+Math.random()*1.3,r.z+a*l+o*2,a*e.v*.55,0,o*e.v*.55,{size:.02,life:.26,color:[.9,1,1.1],alpha:.2,stretch:.035})}e.spin>0&&Math.random()<.35&&i.add(wt.star,t.at.x+le(.8),t.at.y+1.7,t.at.z+le(.8),le(2),1.5,le(2),{size:.16,life:.55,color:[1.6,1.1,.15],spin:6})}burst(t,e,i,n,r,a,o,l){for(let c=0;c<e;c++){let h=Math.random()*6.283,u=a*(.35+Math.random()*.65);this.sparks.add(t,i,n,r,Math.cos(h)*u,o*(.3+Math.random()*.9),Math.sin(h)*u,typeof l=="function"?l(c):l)}}ring(t,e,i,n,r,a=.45){this.sparks.add(wt.ring,t,e,i,0,0,0,{size:.6,grow:n,life:a,color:r.map(o=>o*.5),alpha:.55,spin:0})}event(t,e){let i=e?.at||{x:0,y:0,z:0,v:0,yaw:0},n=t.x??i.x,r=t.y??i.y,a=t.z??i.z,o=()=>({size:.07,life:1.3,color:[[1.2,.1,.12],[1.3,.8,.05],[.05,.4,1.2],[.1,.8,.3],[1,1,1]][Math.floor(Math.random()*5)],gravity:5,drag:1.6,spin:9});if(t.type==="box"&&(this.burst(wt.paper,20,n,r+1,a,7,5,o),this.burst(wt.star,6,n,r+1,a,5,4,{size:.2,life:.5,color:[1.6,1.3,.3],gravity:6})),t.type==="bolt"&&this.burst(wt.star,5,n,r+.9,a,3.5,3.5,{size:.13,life:.4,color:[1.8,1.2,.2],gravity:5}),t.type==="hit"&&(e.kick(-5),this.burst(wt.star,9,n,r+.8,a,6,5,{size:.2,life:.6,color:[1.8,1.1,.12],gravity:9}),this.burst(wt.dust,9,n,r+.2,a,6,1,{size:.3,grow:1.7,life:.5,color:[.8,.78,.74],alpha:.3,drag:3}),this.ring(n,r+.35,a,12,[3,1.8,.4],.3)),t.type==="land"){let c=Math.min(1.4,t.hard/12);e.kick(-6*c),this.ring(n,r+.3,a,15*c,[1.4,1.3,1.1]),this.burst(wt.dust,Math.round(18*c),n,r+.15,a,9*c,1.3,{size:.45,grow:2.6,life:.7,color:[.78,.74,.68],alpha:.4,drag:2.5}),this.burst(wt.spark,Math.round(26*c),n,r+.1,a,13,5,{size:.035,life:.5,color:[6,3,.8],gravity:20,floor:r+.03})}if(t.type==="wall"){let c=Math.min(26,5+t.into*1.3);e.kick(-Math.min(3,t.into*.2));for(let h=0;h<c;h++)this.sparks.add(wt.spark,n+t.nx*.95,r+.3+Math.random()*.4,a+t.nz*.95,Math.sin(i.yaw)*i.v*.5-t.nx*5+le(4),2+Math.random()*4,Math.cos(i.yaw)*i.v*.5-t.nz*5+le(4),{size:.035,life:.45,color:[6,3.2,1],gravity:18})}if(t.type==="bump"&&(e?.kick(-1.6),this.burst(wt.spark,12,n,r,a,7,4,{size:.03,life:.35,color:[5,3,1],gravity:16}),t.rel>5&&this.burst(wt.star,4,n,r+.4,a,5,3,{size:.18,life:.4,color:[1.6,1.4,.6]})),t.type==="boost"&&(e.kick(2.4),(t.kind==="start"||t.kind==="nitro"||t.kind==="pad"||t.kind.startsWith("drift"))&&this.ring(n,r+.4,a,9,t.kind==="drift3"?[3,.6,3.4]:[.5,1.8,3.4],.3)),t.type==="use"&&e.actor.act("throw",.5),t.type==="hop"&&e.kick(1.6),t.type==="trick"&&(e.style=Math.abs(e.car.input.steer)>.3?0:1+Math.floor(Math.random()*2),e.actor.act("cheer",.75),this.burst(wt.star,9,n,r+.8,a,5,3,{size:.2,life:.55,color:[.4,1.4,2.4]})),t.type==="smash"){let c=t.kind==="snowball",h={snowball:[1,1.05,1.15],bale:[1,.72,.2],orange:[1.4,.55,.05],tumble:[.7,.5,.25],ghost:[.7,.8,1.4],drone:[2,.4,1.4]}[t.kind]||[.6,.5,.42];this.burst(wt.paper,34,n,r+1,a,9,7,()=>({size:.06+Math.random()*.1,life:1,color:h.map(u=>u*(.5+Math.random()*.6)),gravity:11,spin:9})),this.burst(c?wt.smoke:wt.dust,12,n,r+.7,a,6,2,{size:.6,grow:2.2,life:.8,color:h,alpha:.5,drag:2})}if(t.type==="splash"&&this.place==="orbit")return;let l=this.place==="magma";if(t.type==="splash"){for(let c=0;c<70;c++){let h=Math.random()*6.28,u=Math.random()*5;this.sparks.add(wt.water,n+le(1),.1,a+le(1),Math.cos(h)*u,6+Math.random()*11,Math.sin(h)*u,{size:.35,grow:.5,life:1.1,color:l?[5,1.3,.12]:[.95,1,1.05],alpha:.75,gravity:17})}this.ring(n,.15,a,12,l?[5,1.5,.2]:[1,1.3,1.5],.9)}if(t.type==="use"&&t.item==="horn"){for(let c of[22,34,46])this.ring(n,r+.5,a,c,[3,2.2,.4],.5);this.burst(wt.dust,26,n,r+.2,a,18,1.5,{size:.5,grow:3,life:.6,color:[.85,.8,.7],alpha:.4,drag:2})}t.type==="use"&&t.item==="comet"&&(this.ring(n,r+.5,a,20,[5,3,.5]),e.kick(7)),t.type==="airbag"&&(this.ring(n,r+.6,a,12,[.5,2,3.2]),this.burst(wt.smoke,12,n,r+.7,a,6,3,{size:.5,grow:2,life:.5,color:[.8,.95,1.05],alpha:.5,drag:3})),(t.type==="pop"||t.type==="bounce")&&this.burst(wt.spark,t.type==="pop"?24:9,n,r+.3,a,8,5,{size:.035,life:.4,color:[5,3,.9],gravity:14}),t.type==="pop"&&this.burst(wt.smoke,8,n,r+.3,a,4,2,{size:.5,grow:2,life:.5,color:[.35,.34,.34],alpha:.5})}confetti(t,e,i,n=120){for(let r=0;r<n;r++){let a=[[1.2,.1,.12],[1.3,.8,.05],[.05,.4,1.2],[.1,.8,.3],[1.1,1.1,1.1]][r%5];this.sparks.add(wt.paper,t+le(9),e+Math.random()*3,i+le(6),le(3),Math.random()*3,le(3),{size:.09,life:4,color:a,gravity:2.4,drag:1.4,spin:le(9)})}}};var Os={sit:1,heli:1,ship:78,cones:1},Zv={porto:{...Os,birds:1,sea:1,flags:1},cove:{...Os,birds:1,sea:1,flags:1},harvest:{...Os,birds:2762276},thunder:{...Os,sit:0},frost:{heli:1,ship:120,cones:1},canyon:{...Os,birds:3811874,ship:110,big:2.2},neon:{ship:105,cones:1},temple:{...Os,birds:16734762,ship:0},hollow:{birds:1511967,big:.8},magma:{heli:1},orbit:{},snack:{heli:1,cones:1,birds:2893346,big:.45}},Ee=new xe,tn=s=>(Math.random()-.5)*2*s,Kv=new I(0,1,0),qa=class{constructor(t,e,i,n,r,a){let o=this.on=Zv[i.id]||{};Object.assign(this,{scene:t,m:e,t:i,fx:n,amount:a,yachts:r}),this.q=new I,this.mid=i.point((i.lip+i.land)/2,0),this.birds(),o.sea&&this.sea(),this.air(),o.flags&&this.bunting(),this.coneRow(),this.nextLeap=3}many(t,e,i=this.m.mats.world,n=!1){let r=new Qe(t,i,e);return r.frustumCulled=!1,r.castShadow=n,r.receiveShadow=!0,this.scene.add(r),r}one(t,e=this.scene){let i=new ut(t,this.m.mats.world);return e.add(i),i}birds(){let t=this.m.world.gull.clone(),e=De({color:this.on.birds===1||!this.on.birds?16777215:this.on.birds,roughness:.8,side:Zt});e.onBeforeCompile=a=>{Le(a),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; attribute vec4 aCol; varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=pow(aCol.rgb,vec3(2.2)); float ph=instanceMatrix[3][0]*.37+float(gl_InstanceID)*2.1, w=abs(position.x), rest=smoothstep(-.3,.5,sin(uTime*.6+ph)); float a=sin(uTime*9.+ph)*mix(.15,1.,rest)*.55+.12; transformed.y+=w*a+max(0.,w-.42)*sin(uTime*9.+ph-.9)*.5*rest;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <color_fragment>","diffuseColor.rgb*=vB;")},e.customProgramCacheKey=()=>"gull";let i=this.nb=this.on.birds?Math.round(44*this.amount):0,n=this.t,r=n.home?[[-20,14,60,38],[-262,20,40,30],[150,26,30,45],[-380,30,-60,40]]:[.1,.35,.6,.85].map(a=>{let o=n.point(n.len*a,14);return[o.x,n.get("y",n.len*a)+16,o.z,34]});if(this.gull=this.many(t,Math.max(1,i),e),this.gull.count=i,this.flock=Array.from({length:i},(a,o)=>{let l=r[o%4];return{cx:l[0],y:l[1]+Math.random()*12,cz:l[2],R:l[3]*(.5+Math.random()),a:Math.random()*6.28,s:(.16+Math.random()*.14)*(o%2?1:-1)}}),this.sitters=[],this.on.sit)for(let a of n.home?[this.t.land+62,this.t.start+88,300,790,940]:[this.t.land+62,300,720])for(let o=0;o<Math.round(7*this.amount);o++){let l=this.t.point(a+tn(5),tn(5));this.sitters.push({hx:l.x,hy:l.y+.1,hz:l.z,x:l.x,y:l.y+.1,z:l.z,vx:0,vy:0,vz:0,up:0,yaw:Math.random()*6})}this.pigeon=this.many(t,Math.max(1,this.sitters.length),e,!0)}sea(){this.boats=this.many(this.m.world.yacht,Math.max(1,this.yachts.length)),this.boats.count=this.yachts.length,this.course=this.t.home?[-70,84,200,34]:[-40,-150,230,34],this.pod=Array.from({length:4},()=>({o:this.one(this.m.world.dolphin),t:-1})),this.pod.forEach(t=>{t.o.visible=!1}),this.runner=this.one(this.m.world.speedboat),this.runnerA=0}air(){this.heli=new ie,this.one(this.m.world.chopper,this.heli),this.blades=this.one(this.m.world.rotor,this.heli),this.blades.position.y=1.35,this.tail=this.one(this.m.world.rotor,this.heli),this.tail.scale.setScalar(.2),this.tail.position.set(.12,1.1,-4.75),this.tail.rotation.z=Math.PI/2,this.scene.add(this.heli),this.heli.visible=!!this.on.heli,this.hp=new I(0,40,0),this.hv=new I,this.ship=this.one(this.m.world.airship),this.ship.visible=!!this.on.ship;let t=document.createElement("canvas");t.width=1024,t.height=192;let e=t.getContext("2d");e.fillStyle="#12182a",e.fillRect(0,0,1024,192),e.fillStyle="#ffd21f",e.font='italic 900 160px "Barlow Condensed", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("KURB KINGS",512,104);let i=new Se(t);i.colorSpace=Kt;for(let n of[1,-1]){let r=new ut(new ke(14,2.6),De({map:i,roughness:.6}));r.position.set(4.34*n,0,1),r.rotation.y=n*Math.PI/2,this.ship.add(r)}}bunting(){let t=[],e=[],i=[],n=["#e3122c","#ffd21f","#1565ff","#ffffff","#12a150"].map(h=>new ht(h)),r=this.t,a=r.get("y",r.start)-3,o=(r.home?[420,455,490,538,570]:[]).map(h=>{let u=r.point(h,-(r.get("wallL",h)+1)),d=r.point(h+4,r.get("wallR",h+4)+1);return[[u.x,u.y+8.2,u.z],[d.x,d.y+8.6,d.z]]});for(let h=-112;h<112;h+=15){let u=r.point(r.near(h,0),13.6),d=r.point(r.near(h+15,0),13.6);o.push([[u.x,7.4+a,u.z],[d.x,7.4+a,d.z]])}o.forEach(([h,u],d)=>{let f=Math.hypot(h[0]-u[0],h[2]-u[2]),g=Math.round(f/.85),v=p=>[h[0]+(u[0]-h[0])*p,h[1]+(u[1]-h[1])*p-Math.sin(Math.PI*p)*f*.07,h[2]+(u[2]-h[2])*p];for(let p=0;p<g;p++){let m=v(p/g),x=v((p+.8)/g),S=[(m[0]+x[0])/2,(m[1]+x[1])/2-.72,(m[2]+x[2])/2],M=n[(p+d)%5];t.push(...m,...x,...S),i.push(0,0,1);for(let R=0;R<3;R++)e.push(M.r,M.g,M.b);let P=v((p+1)/g),T=.03;t.push(...m,...P,P[0],P[1]-T,P[2],...m,P[0],P[1]-T,P[2],m[0],m[1]-T,m[2]);for(let R=0;R<6;R++)i.push(0),e.push(.1,.1,.1)}});let l=new se;l.setAttribute("position",new Dt(t,3)),l.setAttribute("color",new Dt(e,3)),l.setAttribute("sw",new Dt(i,1)),l.computeVertexNormals();let c=new Xe({vertexColors:!0,side:Zt,roughness:.8});c.onBeforeCompile=h=>{Le(h),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute float sw; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float q=uTime*5.+position.x*1.3+position.z*1.1; transformed+=vec3(sin(q),.22*sin(q*1.7),cos(q*.9))*sw*.26;`)},c.customProgramCacheKey=()=>"flags",this.scene.add(new ut(l,c))}coneRow(){let t=this.t;this.cones=[];for(let e=216;this.on.cones&&e<t.lip-60;e+=5.4){let i=t.get("curve",e);if(Math.abs(i)<.017)continue;let n=i>0?1:-1,r=t.point(e,n*(t.get("half",e)+1.5));this.cones.push({hx:r.x,hy:r.y-.03,hz:r.z,x:r.x,y:r.y,z:r.z,vx:0,vy:0,vz:0,a:0,b:0,wa:0,wb:0,off:0})}this.coneMesh=this.many(this.m.world.cone,Math.max(1,this.cones.length),this.m.mats.world,!0),this.coneMesh.count=this.cones.length}update(t,e,i,n,r){if(!i.length)return;this.moveBirds(t,i),this.on.sea&&this.moveSea(t,e,n,r),this.moveAir(t,e,n,i),this.moveCones(t,i,r);let a=i[n.cars.indexOf(n.focus)]?.at;a&&mt.uCheer.value.set(a.x,a.z,Math.min(1,a.v/30),0)}moveBirds(t,e){this.flock.forEach((i,n)=>{i.a+=i.s*t,Ee.position.set(i.cx+Math.cos(i.a)*i.R,i.y+Math.sin(i.a*2.3+n)*2,i.cz+Math.sin(i.a)*i.R),Ee.rotation.set(0,-i.a+(i.s>0?0:Math.PI),-.35*Math.sign(i.s),"YXZ"),Ee.scale.setScalar(1.25*(this.on.big||1)),Ee.updateMatrix(),this.gull.setMatrixAt(n,Ee.matrix)}),this.gull.instanceMatrix.needsUpdate=!0,this.sitters.forEach((i,n)=>{if(i.up)i.up-=t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.vy+=(2-i.vy)*t,i.yaw=Math.atan2(i.vx,i.vz),i.up<=0&&Object.assign(i,{up:0,x:i.hx,y:i.hy,z:i.hz});else for(let r of e)if(r.at&&Math.hypot(r.at.x-i.x,r.at.z-i.z)<17){i.up=9;let a=r.at.yaw+tn(1.4);i.vx=Math.sin(a)*(11+Math.random()*7),i.vz=Math.cos(a)*(11+Math.random()*7),i.vy=6+Math.random()*4;break}Ee.position.set(i.x,i.y,i.z),Ee.rotation.set(i.up?-.25:0,i.yaw,0,"YXZ"),Ee.scale.set(i.up?.85:.22,.85,.85),Ee.updateMatrix(),this.pigeon.setMatrixAt(n,Ee.matrix)}),this.pigeon.instanceMatrix.needsUpdate=!0}moveSea(t,e,i,n){this.yachts.forEach((v,p)=>{let m=p>6?e*.018*(p%2?1:-1):0,x=16+p*2;Ee.position.set(v.x+(m?Math.cos(m+p)*x-Math.cos(p)*x:0),-.05+Math.sin(e*1.1+p)*.14,v.z+(m?Math.sin(m+p)*x-Math.sin(p)*x:0)),Ee.rotation.set(Math.sin(e*.9+p*2)*.035,m?-m-p+(p%2?0:Math.PI):v.yaw,Math.sin(e*1.3+p)*.07+(m?.1:0),"YXZ"),Ee.scale.setScalar(1),Ee.updateMatrix(),this.boats.setMatrixAt(p,Ee.matrix)}),this.boats.instanceMatrix.needsUpdate=!0;let r=this.runnerA+=t*.11,[a,o,l,c]=this.course,h=a+Math.cos(r)*l,u=o+Math.sin(r)*c,d=this.runner,f=Math.atan2(-Math.sin(r)*l,Math.cos(r)*c);d.position.set(h,.18+Math.abs(Math.sin(e*4.3))*.3,u),d.rotation.set(-.13+Math.sin(e*4.3)*.05,f,-.12,"YXZ");for(let v of[1,-1])Math.random()<t*34&&this.fx.sparks.add(wt.water,h-Math.sin(f)*2.6+Math.cos(f)*v*.8,.15,u-Math.cos(f)*2.6-Math.sin(f)*v*.8,Math.cos(f)*v*3,2.4+Math.random()*2,-Math.sin(f)*v*3,{size:.35,grow:1.1,life:1,color:[1,1.02,1.05],alpha:.6,gravity:6});let g=this.t.gap(this.t.lip,i.focus.s);this.nextLeap-=t,(g>0&&g<12&&this.nextLeap<0||this.nextLeap<-14)&&(this.nextLeap=5,this.pod.forEach((v,p)=>{v.t=-p*.16-.05,v.in=!1,v.s=.9+Math.random()*.35})),this.pod.forEach((v,p)=>{if(v.t===-1||(v.t+=t,v.t<0))return;let m=1.9,x=v.t/m,S=this.mid,M=this.t.home,P=A=>M?-272+p*9+A*20:S.x+S.tz*15+S.tx*(p*9-24+A*20),T=A=>-1.6+Math.sin(Math.PI*A)*(9+p%2*2),R=A=>M?58+p%2*6-A*4:S.z-S.tx*(15+p%2*5)+S.tz*(p*9-24+A*20);if(v.in||(v.in=!0,this.splash(P(.08),R(.08),n)),x>=1){v.t=-1,v.o.visible=!1,this.splash(P(.95),R(.95),n);return}v.o.visible=!0,v.o.position.set(P(x),T(x),R(x)),this.q.set(P(x+.02),T(x+.02),R(x+.02)),v.o.up.copy(Kv),v.o.lookAt(this.q),v.o.rotateZ(Math.sin(x*3.1)*.6),v.o.scale.setScalar(v.s*2.1),Math.random()<t*40&&this.fx.sparks.add(wt.water,P(x),T(x),R(x),tn(1),0,tn(1),{size:.13,grow:.1,life:.6,color:[1,1,1.05],alpha:.8,gravity:11})})}splash(t,e,i){for(let n=0;n<26;n++){let r=Math.random()*6.28,a=Math.random()*3.4;this.fx.sparks.add(wt.water,t,.1,e,Math.cos(r)*a,3+Math.random()*6,Math.sin(r)*a,{size:.3,grow:.5,life:.9,color:[.97,1.02,1.06],alpha:.75,gravity:15})}this.fx.ring(t,.25,e,4,[.8,1,1.1],.7),i?.("dolphin",t,e)}moveAir(t,e,i,n){let r=i.time<0?i.focus:i.order[0],a=this.t.point(r.s+34,0),o=this.t.get("y",r.s);this.q.set(a.x+Math.sin(e*.4)*9+a.tz*15,o+19+Math.sin(e*.7)*2,a.z+Math.cos(e*.4)*9-a.tx*15).sub(this.hp),this.q.length()>260&&this.hp.add(this.q),this.hv.addScaledVector(this.q,t*1.5).multiplyScalar(Math.exp(-t*1.5)),this.hp.addScaledVector(this.hv,t);let l=this.heli,c=this.hv.length();l.position.copy(this.hp);let h=n[i.cars.indexOf(r)]?.at,u=h?Math.atan2(h.x-this.hp.x,h.z-this.hp.z):0;this.hy=(this.hy??u)+Math.atan2(Math.sin(u-(this.hy??u)),Math.cos(u-(this.hy??u)))*Math.min(1,t*2),l.rotation.set(.1+Math.min(.25,c*.007),this.hy,Math.sin(e*.9)*.07,"YXZ"),this.blades.rotation.y=e*31,this.tail.rotation.x=e*40;let d=e*.021+1;this.ship.position.set(-90+Math.cos(d)*190,(this.on.ship||78)+Math.sin(e*.3)*2,(this.t.home?30:this.t.point(this.t.lip,0).z*.5)+Math.sin(d)*120),this.ship.rotation.y=Math.atan2(-Math.sin(d)*190,Math.cos(d)*120)}moveCones(t,e,i){let n=!1;this.cones.forEach((r,a)=>{if(r.off)r.off-=t,r.off<=0?Object.assign(r,{off:0,x:r.hx,y:r.hy,z:r.hz,a:0,b:0,pop:0}):(r.y>r.hy||r.vy>.3)&&(r.vy-=20*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.a+=r.wa*t,r.b+=r.wb*t,r.y<r.hy+.12&&r.vy<0&&(r.y=r.hy+.12,r.vy*=-.4,r.vx*=.6,r.vz*=.6,r.wa*=.6,r.wb*=.6,Math.abs(r.vy)<1&&(r.vy=0,r.y=r.hy+.16,r.a=Math.PI/2)));else for(let o of e){let l=o.at;if(!(!l||l.v<4||Math.abs(l.x-r.x)>1.5||Math.abs(l.z-r.z)>1.5)){r.off=11,r.vx=Math.sin(l.yaw)*l.v*(.5+Math.random()*.4)+tn(4),r.vz=Math.cos(l.yaw)*l.v*(.5+Math.random()*.4)+tn(4),r.vy=5+Math.random()*5,r.wa=tn(16),r.wb=tn(16),i?.("cone",r.x,r.z);break}}r.pop=Math.min(1,(r.pop??1)+t*4),!(!r.off&&r.pop>=1&&r.set)&&(r.set=!r.off&&r.pop>=1,n=!0,Ee.position.set(r.x,r.y,r.z),Ee.rotation.set(r.a,r.b,0),Ee.scale.setScalar(1.25*r.pop),Ee.updateMatrix(),this.coneMesh.setMatrixAt(a,Ee.matrix))}),n&&(this.coneMesh.instanceMatrix.needsUpdate=!0)}};var Wn=new xe,te=s=>(Math.random()-.5)*2*s,Jv={snowball:"snowball",tumble:"tumble",bale:"bale",boulder:"boulder",ghost:"ghost",crab:"crab",drone:"drone",asteroid:"asteroid",orange:"orange",paw:"paw"},Vu={orange:1.9,paw:1.35,boulder:1.75,asteroid:1.7,tumble:1.15,ghost:1,bale:1.25,drone:1.35,crab:1.1},Xa=class{constructor(t,e,i,n,r){Object.assign(this,{scene:t,m:e,t:i,fx:n,w:r}),this.haz=[],this.q=new I,this.kind=r.look.things;let a=this["make_"+this.kind];a&&a.call(this),this.flares=(r.lists.torch||[]).map(o=>[o.x,o.y+2.5,o.z])}many(t,e){let i=new Qe(this.m.world[t],this.m.mats.world,e);return i.frustumCulled=!1,this.scene.add(i),i}place(t,e,i,n,r,a=0,o=1,l=0,c=0){Wn.position.set(i,n,r),Wn.rotation.set(l,a,c,"YXZ"),Wn.scale.setScalar(o),Wn.updateMatrix(),t.setMatrixAt(e,Wn.matrix),t.instanceMatrix.needsUpdate=!0}make_harvest(){this.sails=this.many("sails",Math.max(1,this.w.mills.length)),this.sails.count=this.w.mills.length}make_frost(){this.cars=this.many("gondola",8)}make_hollow(){this.spirits=Array.from({length:16},(t,e)=>{let i=this.t.len*(e+.5)/16,n=(e%2?1:-1)*(17+e*7%16),r=this.t.point(i,n);return{x:r.x,z:r.z,y:Math.max(this.t.get("y",i),this.w.land.height(r.x,r.z))+1.2,a:e}}),this.ghosts=this.many("ghost",16)}make_neon(){this.lanes=Array.from({length:46},(t,e)=>({x:e%2,k:e*61%700-430,y:46+e*17%50,v:(e%4<2?1:-1)*(22+e%7*4),o:e*37})),this.sky=this.many("skycar",46)}make_orbit(){this.lanes=Array.from({length:10},(t,e)=>({x:e%2,k:e*97%600-360,y:60+e*23%60,v:(e%4<2?1:-1)*40,o:e*91})),this.rock=new ut(this.m.world.asteroid,this.m.mats.world),this.rock.scale.setScalar(60),this.scene.add(this.rock)}make_magma(){this.top=[-20,112,-190];let t=new ut(new gn(24,30).rotateX(-Math.PI/2),new qe({color:new ht(7,1.6,.15)}));t.position.set(-20,104,-190),this.scene.add(t),this.next=2}make_snack(){let t=n=>{let r=new ut(this.m.world[n],this.m.mats.world);return this.scene.add(r),r};t("room").position.set(-50,0,-185);let e=this.cat=new ie,i=this.w.land.height(-60,-520);this.body=t("catbody"),this.head=t("cathead"),e.add(this.body,this.head),e.position.set(-60,i-8,-520),e.scale.setScalar(58),this.scene.add(e),this.look=0,this.slots=(this.w.lists.toaster||[]).map((n,r)=>({o:n,i:r,up:0})),this.bread=this.many("toast",Math.max(1,this.slots.length*2)),this.bread.count=this.slots.length*2,this.cups=[...this.w.lists.mug_0||[],...this.w.lists.mug_1||[]]}move_snack(t,e,i,n){let r=n.focus,a=this.cat,o=Math.max(-1.1,Math.min(1.1,Math.atan2(r.x-a.position.x,r.z-a.position.z)));this.look+=(o-this.look)*Math.min(1,t*1.6),this.head.position.set(Math.sin(this.look)*.12,3.35+Math.sin(e*1.1)*.03,.55),this.head.rotation.set(.32+Math.sin(e*.7)*.04,this.look,Math.sin(e*.5)*.1,"YXZ"),this.body.scale.set(1,1+Math.sin(e*1.1)*.008,1);for(let l of this.slots){let c=(e*.16+l.i*.37)%1,h=c<.2?Math.sin(c/.2*Math.PI)*26:0,u=c<.2?9:9-11*Math.min(1,(c-.2)*8)*(c<.9?1:(1-c)*10),d=l.o.size||1;for(let f of[0,1]){let g=(f?3.6:-3.6)*d;this.place(this.bread,l.i*2+f,l.o.x+Math.sin(l.o.yaw)*g,l.o.y+(8+u*.6+h*(f?1:.82))*d,l.o.z+Math.cos(l.o.yaw)*g,l.o.yaw,d,h?c*5*Math.PI*2*(f?1:-1):0)}}for(let l of this.cups)Math.abs(l.x-i.position.x)+Math.abs(l.z-i.position.z)<170&&Math.random()<t*3.5&&this.fx.sparks.add(wt.smoke,l.x+te(4),l.y+19,l.z+te(4),te(1),4,te(1),{size:2.2,grow:2.2,life:2.6,color:[1,.97,.92],alpha:.16,drag:.3,gravity:-.5})}update(t,e,i,n,r){if(!t)return;let a=this["move_"+this.kind];a&&a.call(this,t,e,n,i),this.torches(t,n),this.hazards(i,t,e,n,r)}move_harvest(t,e){this.w.mills.forEach((i,n)=>this.place(this.sails,n,i.x+Math.sin(i.yaw)*3.4,i.y+12.2,i.z+Math.cos(i.yaw)*3.4,i.yaw,1,0,e*.5+n))}move_frost(t,e){let i=this.w.lift;if(!(i.length<2))for(let n=0;n<8;n++){let r=n%2?1:-1,a=((e*.045*r+n/4)%1+1)%1*(i.length-1),o=Math.min(i.length-2,Math.floor(a)),l=a-o,c=i[o],h=i[o+1],u=Math.atan2(h[0]-c[0],h[2]-c[2]);this.place(this.cars,n,c[0]+(h[0]-c[0])*l+Math.cos(u)*2.4*r,c[1]+(h[1]-c[1])*l-Math.sin(Math.PI*l)*2.2,c[2]+(h[2]-c[2])*l-Math.sin(u)*2.4*r,u,1,Math.sin(e*1.1+n)*.05)}}move_hollow(t,e,i){this.spirits.forEach((n,r)=>{let a=n.x+Math.sin(e*.5+n.a)*4,o=n.z+Math.cos(e*.37+n.a*2)*4;this.place(this.ghosts,r,a,n.y+Math.sin(e*1.3+n.a)*.6,o,Math.atan2(i.position.x-a,i.position.z-o),.9+r%3*.3,.1)})}move_neon(t,e){this.lanes.forEach((i,n)=>{let r=((e*i.v+i.o*11)%900+900)%900-510;i.x?this.place(this.sky,n,r,i.y,i.k-120,i.v>0?Math.PI/2:-Math.PI/2,1.5):this.place(this.sky,n,i.k,i.y+6,r-60,i.v>0?0:Math.PI,1.5)})}move_orbit(t,e){this.rock.position.set(-620,40,420),this.rock.rotation.set(e*.02,e*.03,0)}move_magma(t,e,i){let[n,r,a]=this.top,o=this.fx.sparks;if(Math.random()<t*5&&o.add(wt.smoke,n+te(8),r+4,a+te(8),4+te(3),11+Math.random()*6,te(3),{size:11,grow:9,life:6,color:[.13,.09,.09],alpha:.5,drag:.1,gravity:-.4}),Math.random()<t*26&&o.add(wt.spark,n+te(9),r,a+te(9),te(10),16+Math.random()*15,te(10),{size:.55,life:2.6,color:[8,2.2,.2],gravity:11,stretch:.03}),(this.next-=t)<0){this.next=9+Math.random()*7;for(let l=0;l<90;l++){let c=Math.random()*6.28,h=6+Math.random()*18;o.add(wt.spark,n,r,a,Math.cos(c)*h,25+Math.random()*30,Math.sin(c)*h,{size:.9,life:4,color:[9,2.5,.25],gravity:13,stretch:.04})}this.boom=!0}}move_thunder(t){if(Math.random()<t*9){let e=Math.random()*this.t.len,i=this.t.get("curve",e)>0?-1:1,n=this.t.point(e,i*24);this.fx.sparks.add(wt.star,n.x,n.y+3+Math.random()*5,n.z,0,0,0,{size:.9,grow:-2,life:.16,color:[5,5,6]})}}torches(t,e){if(this.flares.length)for(let i of this.flares)Math.abs(i[0]-e.position.x)+Math.abs(i[2]-e.position.z)<80&&Math.random()<t*16&&this.fx.sparks.add(wt.flame,i[0]+te(.1),i[1],i[2]+te(.1),te(.3),1.6+Math.random(),te(.3),{size:.36,grow:-.5,life:.4,color:[4,1.5,.25],alpha:.9})}mesh(t){if(t.kind==="paw"){let i=new ie,n=new ut(this.m.world.paw,this.m.mats.world),r=new ut(new gn(3.4,30).rotateX(-Math.PI/2),new qe({color:1705224,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return n.castShadow=!0,n.scale.setScalar(Vu.paw),r.position.y=.05,r.renderOrder=2,i.add(n,r),i.userData={arm:n,mark:r,y:40},this.scene.add(i),i}if(t.jet){let i=new ie,n=De({color:1841175,roughness:.6,metalness:.6,emissive:16730640,emissiveIntensity:0}),r=new ut(new ha(1.5,.16,8,28).rotateX(Math.PI/2),n),a=new ut(new gn(1.5,28).rotateX(-Math.PI/2),n);return a.position.y=.05,r.position.y=.03,i.add(r,a),i.userData.heat=n,this.scene.add(i),i}let e=new ut(this.m.world[Jv[t.kind]],this.m.mats.world);return e.castShadow=e.receiveShadow=!0,e.scale.setScalar(Vu[t.kind]||1),e.rotation.order="YXZ",this.scene.add(e),e}hazards(t,e,i,n,r){let a=t.hazards?.list||[];if(this.now!==t){this.now=t;for(let l of this.haz)this.scene.remove(l);this.haz=t.parade?[]:a.map(l=>this.mesh(l))}let o=this.fx.sparks;a.forEach((l,c)=>{let h=this.haz[c];if(!h)return;let u=this.t.yaw(l.s),d=Math.hypot(l.x-n.position.x,l.z-n.position.z)<130;if(h.position.set(l.x,l.y,l.z),l.jet||(h.visible=Math.hypot(l.x-n.position.x,l.z-n.position.z)>l.r+1.2),l.kind==="paw"){let v=h.userData,p=l.heat>.9?0:l.heat>0?20:46;l.heat>.9&&!l.on&&(r?.("smash",l.x,l.z),d&&this.fx.burst(wt.dust,14,l.x,l.y+.2,l.z,8,1.5,{size:.6,grow:2.2,life:.6,color:[1,.95,.88],alpha:.4,drag:2.5})),l.on=l.heat>.9,v.y+=(p-v.y)*Math.min(1,e*(l.on?30:5)),v.arm.position.y=v.y,v.arm.visible=v.y<44,v.arm.rotation.y=this.cat?Math.atan2(l.x-this.cat.position.x,l.z-this.cat.position.z):0,v.mark.material.opacity=l.heat>0?.5:0,v.mark.scale.setScalar(l.heat>.9?1:.3+l.heat*2.2);return}if(l.jet){if(h.userData.heat.emissiveIntensity=l.heat*5,!d)return;if(l.heat>.9){l.on||r?.("fire",l.x,l.z);for(let v=0;v<e*90;v++)o.add(wt.flame,l.x+te(.9),l.y+.2,l.z+te(.9),te(1),9+Math.random()*6,te(1),{size:.9,grow:1.2,life:.5,color:Math.random()<.5?[6,2,.25]:[5,.9,.1],alpha:.85,gravity:2})}else l.heat>0&&Math.random()<e*30&&o.add(wt.smoke,l.x+te(1),l.y+.2,l.z+te(1),0,3,0,{size:.4,grow:1.5,life:.7,color:[.5,.3,.2],alpha:.5});l.on=l.heat>.9;return}let f=u+Math.PI/2*-1*l.way,g=l.kind==="bale"?1.5:1.9;["orange","snowball","boulder","asteroid","tumble","bale"].includes(l.kind)?(h.position.y=l.y+(l.kind==="tumble"?1.3+Math.abs(Math.sin(i*3+c))*1.1:g*.95),Wn.rotation.set(0,l.kind==="bale"?u-Math.PI/2:u,0),h.quaternion.setFromEuler(Wn.rotation).multiply(this.spin(l.roll,l.kind==="bale")),d&&Math.random()<e*20&&o.add(l.kind==="snowball"?wt.smoke:wt.dust,l.x+te(1),l.y+.15,l.z+te(1),te(1),1,te(1),{size:.35,grow:1.3,life:.5,color:l.kind==="snowball"?[1,1.05,1.15]:[.6,.48,.34],alpha:.35,drag:2})):l.kind==="ghost"?(h.position.y=l.y+.25+Math.sin(i*2.4+c)*.3,h.rotation.set(.12,f,Math.sin(i*1.7)*.12),d&&Math.random()<e*14&&o.add(wt.smoke,l.x+te(.7),l.y+.4,l.z+te(.7),te(.4),.6,te(.4),{size:.5,grow:.8,life:.8,color:[.5,.6,1],alpha:.28})):l.kind==="crab"?(h.rotation.set(0,u+Math.PI,Math.sin(i*13)*.08),h.position.y=l.y+Math.abs(Math.sin(i*13))*.12):(h.rotation.set(0,f,0),h.position.y=l.y+.05)})}spin(t,e){return(this.turn||=new Ke).setFromAxisAngle(e?new I(1,0,0):new I(0,0,1),t)}};var Gu=[[0,1.5,0],[-3.3,1,.25],[3.3,.7,.35],[6.2,0,2.6]],Wu=["#ffd21f","#dfe4ea","#d98a4a"],$a=class{constructor(t,e){this.track=e,this.g=new ie,this.g.visible=!1,t.add(this.g),this.s=e.start+24;let i=e.point(this.s,-1);this.at=new I(i.x,i.y,i.z),this.g.position.copy(this.at),this.g.rotation.y=e.yaw(this.s)+Math.PI,Gu.slice(0,3).forEach(([n,r,a],o)=>{let l=document.createElement("canvas");l.width=256,l.height=128;let c=l.getContext("2d");c.fillStyle=Wu[o],c.fillRect(0,0,256,128),c.fillStyle="#12182a",c.font='italic 900 130px "Barlow Condensed", sans-serif',c.textAlign="center",c.textBaseline="middle",c.fillText(o+1,124,72);let h=new Se(l);h.colorSpace=Kt;let u=De({color:Wu[o],roughness:.5}),d=De({color:"#1d2640",roughness:.7}),f=new ut(new ai(3.1,r,4.6),[u,u,d,d,De({map:h,roughness:.5}),u]);f.position.set(n,r/2,a),f.castShadow=f.receiveShadow=!0,this.g.add(f)})}race(t){let e=new xn({track:this.track.id,solo:!0}),i=t.find(a=>a.you),n=t.slice(0,3);i&&i.place>3&&n.push(i),e.cars=n.map((a,o)=>new Is(this.track,a.who,o,()=>{})),e.human=null,e.focus=e.cars[0],e.order=[...e.cars],e.brains=[],e.time=9,e.items.boxes=[],e.hazards.list=[],e.items.bolts=[],e.parade=!0;let r=this.g.rotation.y;return e.cars.forEach((a,o)=>{let[l,c,h]=Gu[o];a.x=this.at.x+Math.cos(r)*l+Math.sin(r)*h,a.z=this.at.z-Math.sin(r)*l+Math.cos(r)*h,a.y=this.at.y+c,a.yaw=r,a.s=this.s,a.d=0,a.base=c,a.emit=()=>{}}),this.g.visible=!0,this.boom=.3,this.n=0,e}update(t,e,i,n,r){if(!this.g.visible||(e.forEach((u,d)=>{d<3&&u.actor.left<.2&&u.actor.act("cheer",2+d*.4)}),this.boom-=t,this.boom>0))return;this.boom=.35+Math.random()*.75,this.n++;let a=r.position,o=new I(0,0,-1).applyQuaternion(r.quaternion),l=new I(-o.z,0,o.x),c=a.clone().addScaledVector(o,52).addScaledVector(l,(Math.random()-.35)*46);c.y=a.y+15+Math.random()*11;let h=[[7,1.2,.8],[7,4.5,.6],[.8,2.6,7],[1,6,1.8],[6,1.2,6]][this.n%5];for(let u=0;u<64;u++){let d=Math.random()*2-1,f=Math.random()*6.283,g=Math.sqrt(1-d*d),v=13+Math.random()*2;i.sparks.add(wt.spark,c.x,c.y,c.z,g*Math.cos(f)*v,d*v,g*Math.sin(f)*v,{size:.17,life:1.4,color:h,gravity:6,drag:1.1,stretch:.05})}i.sparks.add(wt.flame,c.x,c.y,c.z,0,0,0,{size:3,grow:9,life:.22,color:h,alpha:.7});for(let u=0;u<9;u++)i.sparks.add(wt.smoke,c.x,c.y,c.z,(Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14,{size:1,grow:2.4,life:1.8,color:h.map(d=>.25+Math.min(1,d*.16)),alpha:.45,drag:1.6,gravity:.6});n("firework"),this.n%3===1&&i.confetti(this.at.x,this.at.y+7,this.at.z,60)}hide(){this.g.visible=!1}};var qu=()=>new I,Fi=(s,t,e)=>s+(t-s)*e,Ya=class{constructor(t,e){this.track=t,this.set=e,this.cam=new Pe(70,1.78,.2,5e3),this.shake=0,this.yaw=0,this.pos=qu(),this.aim=qu(),this.fov=70,this.mode="chase",this.t=0,this.speed=0,this.punch=0,this.shot=0,this.h=0}cut(t){this.mode=t,this.t=0,this.fresh=!0}bump(t){this.set.shake&&(this.shake=Math.min(1.1,this.shake+t))}update(t,e,i){this.t+=e;let n=t?.at;if(!n)return;let r=t.car;this.mode==="chase"?this.chase(t,n,r,e,i):this.mode==="intro"?this.intro():this.mode==="side"?this.side(n,r,e):this.mode==="podium"?this.orbit(n,e,7.4,2.9,.3,this.offset):this.mode==="prize"?this.prize(e):this.mode==="show"&&this.orbit(n,e,this.wide?6.4:5.2,1.35,.22,this.offset),this.shake*=Math.exp(-e*5.5);let a=this.shake*this.shake*.34,o=performance.now()/1e3;a>4e-4&&(this.cam.position.x+=Math.sin(o*71)*a,this.cam.position.y+=Math.sin(o*83+1)*a,this.cam.rotateZ(Math.sin(o*59)*a*.1)),this.punch*=Math.exp(-e*3.2),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld()}chase(t,e,i,n,r){let a=Math.min(1,Math.max(0,e.v)/56),o=i.boost>0||i.comet>0?1:0,l=this.fresh?1:Math.min(1,n*(i.air&&!i.hopped?3:7.5)),c=i.yaw-(i.drift?this.lean=Fi(this.lean||0,i.drift*.13,Math.min(1,n*5)):this.lean=Fi(this.lean||0,0,Math.min(1,n*5)));this.yaw+=Math.atan2(Math.sin(c-this.yaw),Math.cos(c-this.yaw))*l,this.h=this.fresh?e.y:Fi(this.h,e.y,Math.min(1,n*(i.air?5:13)));let h=i.air&&!i.hopped?1:0;this.big=Fi(this.fresh?0:this.big,h,Math.min(1,n*3)),this.far=Fi(this.fresh?5.3:this.far,5.15+a*.55+o*.9+this.big*1.9,Math.min(1,n*4));let u=r?this.yaw+Math.PI:this.yaw,d=this.far,f=Math.sin(u),g=Math.cos(u),v=2.35+this.big*.5;this.cam.position.set(e.x-f*d,this.h+v,e.z-g*d);let p=this.track.project(this.cam.position.x,this.cam.position.z,i.s),m=this.track.height(p.s,Math.max(-9,Math.min(9,p.d)))+.9;this.cam.position.y<m&&!this.track.inGap(p.s)&&(this.cam.position.y=m),this.cam.up.set(0,1,0),this.cam.lookAt(e.x+f*4.2,this.h+1.02-this.big*.5,e.z+g*4.2),this.cam.rotateZ((i.rate||0)*.007*a*(r?0:1));let x=this.set.fov;this.fov=Fi(this.fresh?x:this.fov,x+a*7+o*13+this.big*5,Math.min(1,n*5)),this.cam.fov=this.fov,this.speed=Fi(this.speed,this.set.blur?Math.max(0,a-.62)*.9+o*.75:0,Math.min(1,n*6)),this.fresh=!1}intro(){let t=this.track.home?[{a:[-330,30,150],b:[-210,17,112],la:[-262,4,20],lb:[-262,5,40],f:50},{a:[150,48,-40],b:[98,36,-60],la:[60,22,-190],lb:[20,24,-210],f:52},{a:[27,4.1,5.5],b:[9,4.6,4.5],la:[-8,3.9,-2.5],lb:[-16,3.9,-.5],f:48}]:this.shots||=this.scout(),e=2.1,i=Math.min(2,Math.floor(this.t/e)),n=t[i],r=Math.min(1,this.t/e-i),a=r*.9+.1*r*r;this.cam.position.set(...n.a.map((o,l)=>Fi(o,n.b[l],a))),this.cam.up.set(0,1,0),this.cam.lookAt(...n.la.map((o,l)=>Fi(o,n.lb[l],a))),this.cam.fov=n.f,this.speed=0,this.introDone=this.t>=e*3}scout(){let t=this.track,e=t.point((t.lip+t.land)/2,0),i=t.get("y",t.lip),n=[e.tz,-e.tx],r=(g,v,p)=>[e.x+n[0]*g+e.tx*v,i+p,e.z+n[1]*g+e.tz*v],a=t.point(t.lip-300,0),o=t.point(t.lip-230,0),l=t.get("y",t.lip-300),c=[t.x.reduce((g,v)=>g+v)/t.n,t.z.reduce((g,v)=>g+v)/t.n],h=Math.hypot(c[0]-a.x,c[1]-a.z)||1,u=(c[0]-a.x)/h,d=(c[1]-a.z)/h,f=t.get("y",t.start)-3;return[{a:r(58,-46,9),b:r(50,6,4),la:r(0,-8,3),lb:r(0,12,2),f:54},{a:[a.x-u*6,l+30,a.z-d*6],b:[a.x+u*8,l+24,a.z+d*8],la:[o.x,l+2,o.z],lb:[o.x+e.tx*20,l,o.z+e.tz*20],f:58},{a:[27,4.1+f,5.5],b:[9,4.6+f,4.5],la:[-8,3.9+f,-2.5],lb:[-16,3.9+f,-.5],f:48}]}side(t,e,i){let n=this.track,r=this.spot?n.gap(e.s,this.spot.s):99;if(!this.spot||r>26||r<-90||this.t>7||this.fresh){this.t=0,this.shot=(this.shot+1)%5;let o=e.s+34,l=this.shot%2?1:-1,c=this.shot,h=n.point(o,l*((l>0?n.get("wallR",o):n.get("wallL",o))-(c===2?2.4:.9)));if(this.spot={s:n.mod(o),x:h.x,y:n.get("y",o)+[1,2.6,.55,5.5,1.5][c],z:h.z,f:[46,38,62,44,34][c],chase:c===3},n.inGap(o)){let u=n.point((n.lip+n.land)/2,0);this.spot=n.home?{...this.spot,x:-262,z:74,y:6,f:50}:{...this.spot,x:u.x+u.tz*34,z:u.z-u.tx*34,y:n.get("y",n.lip)-1,f:52}}this.fresh=!0}let a=this.spot;if(a.chase){let o=e.yaw+Math.PI*.82+Math.sin(this.t*.4)*.25;this.cam.position.set(t.x+Math.sin(o)*-7,t.y+2,t.z+Math.cos(o)*-7)}else this.cam.position.set(a.x,a.y,a.z);this.aim.lerp(new I(t.x,t.y+.8,t.z),this.fresh?1:Math.min(1,i*9)),this.fresh=!1,this.cam.up.set(0,1,0),this.cam.lookAt(this.aim),this.cam.fov=Fi(this.cam.fov,a.f,1),this.speed=0}prize(){let t=this.stage,e=Math.min(1,this.t/3),i=1-(1-e)**3,n=t.yaw+.3-i*.22+Math.sin(this.t*.25)*.05,r=17-i*2.6,a=5-i*2.1;this.cam.position.set(t.x+Math.sin(n)*r,t.y+a,t.z+Math.cos(n)*r),this.cam.up.set(0,1,0),this.cam.lookAt(t.x,t.y+2,t.z),this.offset&&this.cam.translateX(this.offset[0]),this.cam.fov=46,this.speed=0}orbit(t,e,i,n,r,a){let o=this.mode==="show"?t.yaw-.72+Math.sin(this.t*r)*.35:t.yaw+.62+this.t*r;this.cam.position.set(t.x+Math.sin(o)*i,t.y+n,t.z+Math.cos(o)*i),this.cam.up.set(0,1,0),this.cam.lookAt(t.x,t.y+.78,t.z),a&&(this.cam.translateX(a[0]),this.cam.translateY(a[1])),this.cam.fov=38,this.speed=0}};function Xu(s,t,e){let n={},r=new Pe(27,1,.1,20),a=new Te(160,160),o=new Uint8Array(25600*4),l=document.createElement("canvas");l.width=l.height=160;let c=l.getContext("2d"),h=new ks(s,{glow:3,msaa:4});h.size(160,160);let u=mt.uFarOn.value,d=h.draw.bind(h);h.draw=(f,g)=>d(f,g||a),mt.uFarOn.value=0;for(let f of vn){let g=new Ui;g.background=new ht(f.paint[0]).lerp(new ht("#ffffff"),.22),g.environment=e;let v=new Ss(16769722,4);v.position.set(-1.5,2,2.4),g.add(v,new ws(16777215,14201996,1.1));let p=Qi({colors:f.paint}),m=new ut(t.folk["head_"+f.id],p),x=new ut(t.folk["body_"+f.id],p);m.position.y=.42,m.rotation.y=-.34,g.add(m,x);let S=f.id==="zizi"||f.id==="nami"?.09:0;r.position.set(0,.55+S,2.25+S*3),r.lookAt(0,.48+S,0),r.updateMatrixWorld(),mt.uCamW.value.copy(r.matrixWorld),h.render(g,r),s.readRenderTargetPixels(a,0,0,160,160,o);let M=c.createImageData(160,160);for(let P=0;P<160;P++)M.data.set(o.subarray((159-P)*160*4,(160-P)*160*4),P*160*4);c.putImageData(M,0,0),n[f.id]=l.toDataURL("image/webp",.9),p.dispose()}return mt.uFarOn.value=u,a.dispose(),n}var pi=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`,Me="#12182a",Za=(s,t)=>`<g transform="translate(${s})"><rect x="-9" y="17" width="18" height="36" rx="5" fill="${t}" stroke="${Me}" stroke-width="3.5"/><rect x="-5" y="9" width="10" height="8" fill="#c9d1da" stroke="${Me}" stroke-width="3"/><path d="M3 24-5 37h5l-2 10 8-14H1z" fill="#ffd21f" stroke="${Me}" stroke-width="1.6" stroke-linejoin="round"/></g>`,Mn={nitro:pi(Za(32,"#1f7bff")),nitro3:pi(Za(15,"#1f7bff")+Za(49,"#1f7bff")+Za(32,"#e3122c")),tyre:pi(`<circle cx="32" cy="32" r="25" fill="#23252c" stroke="${Me}" stroke-width="3"/><circle cx="32" cy="32" r="13.5" fill="#dfe4ea" stroke="${Me}" stroke-width="3"/><path d="M32 32V20M32 32l11.400-3.700M32 32l7 9.700M32 32l-7 9.700M32 32l-11.400-3.700" stroke="${Me}" stroke-width="3.5"/><circle cx="32" cy="32" r="4" fill="#e3122c"/>`),hornet:pi(`<ellipse cx="20" cy="20" rx="13" ry="7" transform="rotate(28 20 20)" fill="#d9f1ff" stroke="${Me}" stroke-width="3"/><ellipse cx="44" cy="20" rx="13" ry="7" transform="rotate(-28 44 20)" fill="#d9f1ff" stroke="${Me}" stroke-width="3"/><path d="M32 18c9 0 14 8 14 18S39 58 32 60c-7-2-14-14-14-24s5-18 14-18z" fill="#ffc21a" stroke="${Me}" stroke-width="3.500"/><path d="M19 33h26M20 43h24M25 52h14" stroke="${Me}" stroke-width="5"/><circle cx="27" cy="25" r="2.600" fill="${Me}"/><circle cx="37" cy="25" r="2.600" fill="${Me}"/>`),oil:pi(`<path d="M8 46c0-6 9-5 12-9s-2-8 5-10 9 4 15 3 13 2 13 8 5 7 4 12-13 8-25 8S8 53 8 46z" fill="#1b1c26" stroke="${Me}" stroke-width="3"/><path d="M19 46c3-4 9-3 13-6" stroke="#7d8cff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M39 6c6 8 8 11 8 15a8 8 0 0 1-16 0c0-4 2-7 8-15z" fill="#2b2d3a" stroke="${Me}" stroke-width="3"/>`),airbag:pi(`<path d="M32 6c9 6 17 7 22 7 0 22-6 36-22 45C16 49 10 35 10 13c5 0 13-1 22-7z" fill="#22b8e8" stroke="${Me}" stroke-width="3.500"/><path d="M32 13v37c-11-7-15-17-15.500-31C22 18.500 27 16.500 32 13z" fill="#bdeeff"/>`),horn:pi(`<path d="M10 25h11L44 10v44L21 39H10z" fill="#e3122c" stroke="${Me}" stroke-width="3.500" stroke-linejoin="round"/><path d="M50 22c4 6 4 14 0 20M56 15c7 10 7 24 0 34" stroke="#ffd21f" stroke-width="4.500" fill="none" stroke-linecap="round"/>`),comet:pi(`<path d="M4 58c8-2 12-9 17-14l8 8C23 57 14 62 4 58z" fill="#ff7a1a"/><path d="M58 6c-16-1-30 9-38 27l11 11C49 36 59 22 58 6z" fill="#fff6e0" stroke="${Me}" stroke-width="3.500"/><path d="M58 6c-5 0-10 1-14.500 3l11.500 11.500C57 16 58 11 58 6z" fill="#e3122c" stroke="${Me}" stroke-width="3"/><circle cx="39" cy="25" r="5.500" fill="#1f7bff" stroke="${Me}" stroke-width="3"/><path d="M21 31 9 35l8 6zM33 43l-4 12-6-8z" fill="#ffd21f" stroke="${Me}" stroke-width="3" stroke-linejoin="round"/>`),nut:pi(`<path d="M32 5 55 18.500v27L32 59 9 45.500v-27z" fill="#ffc21a" stroke="${Me}" stroke-width="4"/><circle cx="32" cy="32" r="11" fill="${Me}"/>`),pause:pi('<path d="M20 14v36M44 14v36" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>'),brake:pi('<path d="M14 24l18 18 18-18" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),look:pi('<path d="M50 44c0-16-8-24-24-24h-12m12-12L13 20l13 12" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')},Bs={nitro:"Nitro",nitro3:"Triple nitro",tyre:"Spare tyre",hornet:"Hornet drone",oil:"Oil slick",airbag:"Airbag",horn:"Air horn",comet:"Comet"},$u={nitro:"One burst of speed",nitro3:"Three bursts of speed",tyre:"Fires ahead and bounces off walls. Hold look back to throw it behind",hornet:"Flies to the car in front of you",oil:"Drops behind you",airbag:"Blocks the next hit",horn:"Knocks away everyone nearby",comet:"Full speed and nothing can hit you"};var Oi=s=>{let t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstChild};var Yu='<h1 class="mark">KURB<span>KINGS</span></h1><div class="kerb"></div>',Mc=s=>`${s}${["th","st","nd","rd"][s%10>3||s>10&&s<14?0:s%10]}`,_c=[["level","Difficulty","How fast and how mean the other drivers are",Object.entries(xa).map(([s,t])=>[s,t.label])],["laps","Race length","A lap takes about half a minute",[[3,"3 laps"],[5,"5 laps"]]],["quality","Picture quality","Lower it if the game stutters. It reloads the track",[["low","Low"],["medium","Medium"],["high","High"]]],["fps","Frame rate","A limit saves battery and keeps laptops cool",[[30,"30"],[60,"60"],[0,"No limit"]]],["fov","Field of view","How wide the camera sees",55,85,1],["steer","Steering strength","Lower is gentler, higher is sharper",.5,1.5,.1],["music","Music volume","",0,1,.05],["sound","Sound volume","Engines, hits and the crowd",0,1,.05],["help","Steering help","Follows bends a little and straightens the car when you let go","yn"],["slow","Slow motion on the big jump","A short dramatic moment in the air","yn"],["shake","Camera shake","Turn off if it bothers you","yn"],["blur","Speed blur","Blurs the edges when you go fast","yn"],["counter","Show frame rate","A small number at the top","yn"]],Ka=class{constructor(t,e){this.root=t,this.g=e,this.page=null,this.back=null,t.addEventListener("pointerover",i=>{i.target.closest("button")&&i.pointerType==="mouse"&&e.sound.play("hover")})}show(t,e=null){this.root.querySelectorAll(".screen").forEach(i=>i.remove()),this.page=t,this.back=e,t&&(this.root.append(t),(t.querySelector("[autofocus]")||t.querySelector("button"))?.focus({preventScroll:!0}))}on(t,e){for(let[i,n]of Object.entries(e))t.querySelectorAll(i).forEach(r=>r.addEventListener("click",()=>{this.g.sound.start(),this.g.sound.play(/back|no/.test(i)?"back":"click"),n(r)}));return t}start(){let t=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<900,e=this.g.save.settings.device||(t?"phone":"computer"),i=(n,r)=>`<button class="btn ${n===e?"main":""}" ${n===e?"autofocus":""} data-d="${n}">${r}</button>`;this.show(this.on(Oi(`<div class="screen">${Yu}<p class="ask">Phone or computer?</p><div class="row">${e==="phone"?i("phone","Phone or tablet")+i("computer","Computer"):i("computer","Computer")+i("phone","Phone or tablet")}</div></div>`),{"[data-d]":n=>this.g.chooseDevice(n.dataset.d)}))}main(){let t=this.g.save.records;this.show(this.on(Oi(`<div class="screen">${Yu}<div class="list two"><button class="btn main" autofocus id="race">Race</button><button class="btn" id="trial">Time trial</button><button class="btn" id="how">How to play</button><button class="btn" id="set">Settings</button><button class="btn" id="quit">Quit to all games</button></div><p class="best">Tracks won <b>${Object.values(t.cups).filter(e=>e===1).length} of ${Ei.length}</b> &nbsp; Wins <b>${t.wins}</b></p></div>`),{"#race":()=>this.g.tracks(!1),"#trial":()=>this.g.tracks(!0),"#how":()=>this.help(()=>this.main()),"#set":()=>this.settings(()=>this.main()),"#quit":()=>this.sure("Leave the game?","You go back to the page with all the games.","Leave",()=>{location.href="../"},()=>this.main())}))}tracks(t,e){let i=this.g.save,n=this.on(Oi(`<div class="screen tracks"><div class="head"><h2>${t?"Time trial":"Pick a track"}</h2><p class="say" aria-live="polite"></p><button class="btn small" id="back">Back</button></div><div class="grid">${Ei.map(o=>{let l=lu(i.records.cups[o.id]),c=i.of(o.id).lap;return`<button class="track" data-track="${o.id}" ${o.id===e?"autofocus":""} aria-label="${o.name}. ${o.blurb} Difficulty ${o.stars} of 3.${l?` Your best result: ${l}.`:""}"><img alt="" src="assets/tracks/${o.id}.webp" width="480" height="270"><span class="tn">${o.name}</span><span class="ti"><span class="stars">${[1,2,3].map(h=>`<i class="${h<=o.stars?"on":""}"></i>`).join("")}</span><span>${c?Ti(c):""}</span></span>${l?`<span class="cup ${l}">${i.records.cups[o.id]}</span>`:""}</button>`}).join("")}</div></div>`),{"#back":()=>this.g.toMenu(),"[data-track]":o=>this.g.choose(o.dataset.track,t)}),r=o=>{let l=Ji[o?.dataset.track];l&&(n.querySelector(".say").textContent=l.blurb)};for(let o of["focusin","pointerover"])n.addEventListener(o,l=>r(l.target.closest(".track")));this.show(n,()=>this.g.toMenu());let a=n.querySelector("[autofocus]");a?.scrollIntoView({block:"nearest"}),r(a)}pick(t,e){let i=this.g.save.settings,n=this.on(Oi(`<div class="screen pick"><div class="head"><h2>Pick your driver</h2><p class="where">${Ji[this.g.track.id].name}</p></div><div class="who" aria-live="polite"></div><div class="faces">${vn.map(a=>`<button class="face" data-id="${a.id}" aria-label="${a.name}, ${a.animal}" style="--c:${a.paint[0]};background-image:url(${this.g.faces[a.id]||""})"><span>${a.name}</span></button>`).join("")}</div><div class="foot"><button class="btn small" id="back">Back</button>${t?"":this.seg("level",_c[0][3],i.level)}${this.seg("laps",_c[1][3],i.laps)}<button class="btn main" id="ok">${t?"Start":"Race"}</button></div></div>`),{"#back":()=>this.g.tracks(t),"#ok":()=>this.g.startRace({trial:t}),"[data-id]":a=>r(a.dataset.id)}),r=(a,o)=>{let l=vn.find(h=>h.id===a);n.querySelectorAll(".face").forEach(h=>h.setAttribute("aria-pressed",h.dataset.id===a));let c=(h,u)=>`<div class="stat"><span>${h}</span><span class="pips" role="img" aria-label="${u} of 5">${[1,2,3,4,5].map(d=>`<i class="${d<=u?"on":""}"></i>`).join("")}</span></div>`;n.querySelector(".who").innerHTML=`<h3>${l.name}</h3><div class="car">${l.car}</div><p>${l.line}</p>${c("Top speed",l.top)}${c("Pick-up",l.accel)}${c("Cornering",l.grip)}${c("Weight",l.weight)}`,this.g.preview(a),o||n.querySelector("#ok").focus({preventScroll:!0})};this.wire(n),this.show(n,()=>this.g.tracks(t)),r(e,!0),n.querySelector("#ok").focus({preventScroll:!0})}seg(t,e,i){return`<span class="seg" role="group" data-set="${t}">${e.map(([n,r])=>`<button data-v="${n}" aria-pressed="${n===i}">${r}</button>`).join("")}</span>`}wire(t){t.querySelectorAll(".seg").forEach(e=>e.addEventListener("click",i=>{let n=i.target.closest("button");if(!n)return;let r=n.dataset.v,a=e.dataset.set;(a==="laps"||a==="fps")&&(r=+r),(r==="yes"||r==="no")&&(r=r==="yes"),this.g.change(a,r),this.g.sound.play("click"),e.querySelectorAll("button").forEach(o=>o.setAttribute("aria-pressed",o===n))})),t.querySelectorAll("input[type=range]").forEach(e=>e.addEventListener("input",()=>this.g.change(e.dataset.set,+e.value)))}settings(t,e=!1){let i=this.g.save.settings,n=_c.filter(o=>!e||!["level","laps","quality"].includes(o[0])),r=o=>Array.isArray(o[3])?this.seg(o[0],o[3],i[o[0]]):o[3]==="yn"?this.seg(o[0],[["yes","On"],["no","Off"]],i[o[0]]?"yes":"no"):`<input type="range" aria-label="${o[1]}" data-set="${o[0]}" min="${o[3]}" max="${o[4]}" step="${o[5]}" value="${i[o[0]]}">`,a=this.on(Oi(`<div class="screen ${e?"dim":""}"><div class="sheet"><h2>Settings</h2><div class="scroll">${n.map(o=>`<div class="set"><b>${o[1]}</b><small>${o[2]}</small><span class="ctl">${r(o)}</span></div>`).join("")}</div><div class="row" style="margin-top:16px"><button class="btn small" id="back" autofocus>Done</button><button class="btn small" id="reset">Reset all</button></div></div></div>`),{"#back":t,"#reset":()=>this.sure("Reset all settings?","Your records stay.","Reset",()=>{this.g.resetSettings(),this.settings(t,e)},()=>this.settings(t,e))});this.wire(a),this.show(a,t)}help(t,e=!1){let i=this.g.phone,n=(...a)=>a.map(o=>`<kbd>${o}</kbd>`).join(" "),r=i?[["Left thumb","Slide to steer. The car drives forward by itself"],["Drift","Hold while steering to slide round a bend"],["Item","Use what you picked up"],["Arrow down","Brake"],["Curved arrow","Look behind"]]:[[n("W","\u2191"),"Drive"],[n("A","D")+" "+n("\u2190","\u2192"),"Steer"],[n("S","\u2193"),"Brake and reverse"],[n("Space"),"Hold to drift. Tap in the air for a trick"],[n("E","Enter"),"Use item"],[n("C"),"Look behind"],[n("Esc"),"Pause"]];this.show(this.on(Oi(`<div class="screen ${e?"dim":""}"><div class="sheet wide"><h2>How to play</h2><div class="scroll"><div><div class="keys">${r.map(([a,o])=>`<span>${i?`<b>${a}</b>`:a}</span><span>${o}</span>`).join("")}</div><p class="tips"><b>Drift for speed.</b> Sparks turn blue, then orange, then pink. Let go for a boost.</p><p class="tips"><b>Start fast.</b> ${i?"Touch Drift":"Press drive"} as the 1 appears, not before.</p><p class="tips"><b>Trick the jumps.</b> ${i?"Tap Drift":"Tap Space"} in the air and you land with a boost.</p><p class="tips"><b>Golden nuts</b> raise your top speed. <b>Follow closely</b> behind a car to slingshot past.</p>${i?"":'<p class="tips">A gamepad works too: right trigger drives, left trigger brakes, bumpers drift, X or Y uses an item.</p>'}</div><div class="items">${Object.keys(Bs).map(a=>`${Mn[a]}<span>${Bs[a]}<small>${$u[a]}</small></span>`).join("")}</div></div><div style="margin-top:16px"><button class="btn small" id="back" autofocus>Done</button></div></div></div>`),{"#back":t}),t)}sure(t,e,i,n,r){this.show(this.on(Oi(`<div class="screen dim"><div class="sheet"><h2>${t}</h2><p>${e}</p><div class="row" style="margin-top:20px"><button class="btn" id="no" autofocus>Cancel</button><button class="btn" id="yes">${i}</button></div></div></div>`),{"#yes":n,"#no":r}),r)}pause(t){let e=()=>this.pause(t);this.show(this.on(Oi(`<div class="screen dim"><h2 class="big" style="font-size:84px">Paused</h2><p class="best">${t}</p><div class="list two"><button class="btn main" autofocus id="go">Resume</button><button class="btn" id="set">Settings</button><button class="btn" id="how">How to play</button><button class="btn" id="re">Restart</button><button class="btn" id="menu">Main menu</button></div></div>`),{"#go":()=>this.g.resume(),"#set":()=>this.settings(e,!0),"#how":()=>this.help(e,!0),"#re":()=>this.sure("Restart the race?","You lose this run.","Restart",()=>this.g.restart(),e),"#menu":()=>this.sure("Go to the main menu?","You lose this run.","Leave race",()=>this.g.toMenu(),e)}),()=>this.g.resume())}end({rows:t,me:e,time:i,best:n,broke:r,trial:a}){let o=Ei.findIndex(u=>u.id===this.g.track.id),l=Ei[(o+1)%Ei.length],c=a?`<div class="table">${e.laps.map((u,d)=>`<div class="${u===n?"you":""}"><span class="n">${d+1}</span><span></span><span>Lap</span><span>${Ti(u)}</span></div>`).join("")}</div>`:`<div class="table">${t.map(u=>`<div class="${u.you?"you":""}"><span class="n">${u.place}</span><img alt="" src="${this.g.faces[u.who.id]||""}" style="--c:${u.who.paint[0]}"><span>${u.who.name}</span><span>${Ti(u.time)}</span></div>`).join("")}</div>`,h=u=>u?' <span class="new">New record</span>':"";this.show(this.on(Oi(`<div class="screen end"><div><div class="big place">${a?Ti(i):Mc(t.find(u=>u.you).place)}</div><p class="best" style="margin-top:14px">Race <b>${Ti(i)}</b>${h(r.race)}</p><p class="best">Best lap <b>${Ti(n)}</b>${h(r.lap)}</p></div>${c}<div class="row"><button class="btn main" autofocus id="nx">Next: ${l.name}</button><button class="btn" id="re">Race again</button><button class="btn" id="pick">All tracks</button><button class="btn" id="menu">Main menu</button></div></div>`),{"#re":()=>this.g.restart(),"#nx":()=>this.g.next(),"#pick":()=>this.g.tracks(a),"#menu":()=>this.g.toMenu()}),()=>this.g.toMenu())}error(t){this.show(this.on(Oi(`<div class="screen"><div class="sheet"><h2>The game could not start</h2><p>${t}</p><div class="row" style="margin-top:20px"><button class="btn main" id="go">Try again</button></div></div></div>`),{"#go":()=>location.reload()}))}move(t){let e=this.page?.querySelector(".grid");e&&Math.abs(t)===1&&this.rowKey&&e.contains(document.activeElement)&&(t*=Math.max(1,getComputedStyle(e).gridTemplateColumns.split(" ").length));let i=[...this.page?.querySelectorAll("button, input, a")||[]].filter(a=>a.offsetParent);if(!i.length)return;let r=i.indexOf(document.activeElement)+t;i[this.rowKey&&e?Math.max(0,Math.min(i.length-1,r)):(r+i.length)%i.length].focus(),this.g.sound.play("hover")}};var Zu=Object.keys(Bs),br=s=>document.querySelector(s),Ja=class{constructor(t,e){this.g=e,t.insertAdjacentHTML("beforeend",`<div id="hud" class="hide"><div id="bars" class="hide"></div><div id="slot"></div><div id="slotkey"></div><div id="rank"></div><div id="laps"><b></b><span></span><small></small></div><canvas id="map" width="380" height="300"></canvas><div id="speed"><div id="nuts">${Mn.nut}<span>0</span></div><b>0</b><small>km/h</small><div id="gauge"><i></i></div></div><div id="msg" role="status"></div><div id="count"></div><div id="warn" class="hide">Wrong way</div><div id="tip" class="hide"></div><div id="fps" class="hide"></div><div id="skip" class="hide"></div></div><div id="touch" class="hide"><div id="steer"></div><div id="ringpad"><i></i></div><button class="tb" id="tlook" aria-label="Look behind">${Mn.look}</button><button class="tb" id="tbrake" aria-label="Brake">${Mn.brake}</button><button class="tb" id="titem" aria-label="Use item"></button><button class="tb" id="tdrift">Drift</button><button class="tb" id="tpause" aria-label="Pause">${Mn.pause}</button></div>`),this.e=Object.fromEntries(["hud","slot","slotkey","rank","laps","map","speed","nuts","gauge","msg","count","warn","tip","fps","skip","bars","touch","titem","ringpad"].map(i=>[i,br("#"+i)])),this.last={},this.seen=new Set,this.touchSetup()}put(t,e,i){return this.last[t]===i?!1:(this.last[t]=i,e.textContent=i,!0)}show(t){this.e.hud.classList.toggle("hide",!t),this.e.touch.classList.toggle("hide",!t||!this.g.phone),document.body.classList.toggle("racing",t)}reset(t){this.last={},this.e.msg.className="",this.e.msg.textContent="",this.e.count.textContent="",this.e.count.className="",this.e.warn.classList.add("hide"),this.tip(""),this.drawMap(t.track),this.e.slot.innerHTML="",this.e.titem.innerHTML="",this.item=void 0,this.e.rank.classList.toggle("hide",t.solo)}finish(){this.tip("");for(let t of["slot","slotkey","map","speed","warn","touch"])this.e[t].style.visibility="hidden"}intro(t){this.e.warn.style.visibility="";for(let e of["slot","slotkey","rank","laps","map","speed"])this.e[e].style.visibility=t?"hidden":"";this.e.bars.classList.toggle("hide",!t),this.e.skip.classList.toggle("hide",!t),this.e.skip.textContent=this.g.phone?"Tap to skip":"Press any key to skip",this.e.touch.style.visibility=t?"hidden":""}bounce(t){let e=this.e[t];e.classList.remove("hop"),e.offsetWidth,e.classList.add("hop")}say(t){let e=this.e.msg;e.textContent=t,e.className="",e.offsetWidth,e.className="show"}countdown(t){let e=this.e.count;e.textContent=t,e.className="",e.offsetWidth,e.className="tick"}tip(t,e=0){this.e.tip.innerHTML=t,this.e.tip.classList.toggle("hide",!t),this.tipT=e}teach(t,e,i=4.5){this.seen.has(t)||this.tipT>0||(this.seen.add(t),this.tipKey=t,this.tip(e,i))}update(t,e,i){let n=this.e,r=t.laps,[a,o,l]=n.laps.children;if(!t.solo&&this.put("rank",n.rank,"")|0,!t.solo&&this.rankNow!==e.rank+"/"+!!this.last.r){let u=Mc(e.rank);n.rank.innerHTML=`${e.rank}<small>${u.slice(-2)}</small>`,n.rank.className=e.rank===1?"first pop":"pop",this.rankNow=e.rank+"/"+!!this.last.r}this.put("lap",a,`Lap ${Math.max(1,Math.min(r,e.lap))}/${r}`),this.put("time",o,Ti(Math.max(1e-4,e.done||t.time))==="\u2013"?"0:00.00":Ti(Math.max(1e-4,e.done||t.time))),this.put("bl",l,e.laps.length?`Best ${Ti(Math.min(...e.laps))}`:"");let c=Math.round(Math.abs(e.v)*5.2);this.put("kmh",n.speed.querySelector("b"),c),this.put("nuts",n.nuts.lastElementChild,e.bolts);let h=Math.min(1,Math.abs(e.v)/58);n.gauge.firstChild.style.transform=`scaleX(${h.toFixed(3)})`,n.gauge.classList.toggle("hot",e.boost>0||e.comet>0),n.speed.classList.toggle("fast",e.boost>0||e.comet>0),this.slot(e),n.warn.classList.toggle("hide",!(e.wrong>.9)),this.tipT>0&&((this.tipT-=i)<=0||this.tipKey==="item"&&!e.item)&&this.tip(""),this.mapDots(t,e)}slot(t){let e=this.e,i=t.roll>0,n=i?Zu[Math.floor(performance.now()/75)%Zu.length]:t.item,r=n+(i?"r":"")+t.count;if(r===this.item)return;i&&this.g.sound.play("roll"),this.item=r;let a=n?Mn[n==="nitro3"&&t.count===1?"nitro":n]:"";e.slot.innerHTML=a,e.titem.innerHTML=a,e.slot.className=n?i?"rolling":"full":"none",e.slotkey.innerHTML=n&&!i?`<b>${Bs[n]}${t.count>1?" \xD7"+t.count:""}</b>${this.g.padUsed?"X":"E"} to use`:""}drawMap(t){let e=1e9,i=-1e9,n=1e9,r=-1e9;for(let d=0;d<t.n;d++)e=Math.min(e,t.x[d]),i=Math.max(i,t.x[d]),n=Math.min(n,t.z[d]),r=Math.max(r,t.z[d]);let a=Math.min(340/(i-e),260/(r-n));this.mp=(d,f)=>[190+(d-(e+i)/2)*a,150+(f-(n+r)/2)*a];let o=this.base=document.createElement("canvas");o.width=380,o.height=300;let l=o.getContext("2d");l.lineJoin="round";let c=()=>{l.beginPath();for(let d=0;d<=t.n;d+=3)l[d?"lineTo":"moveTo"](...this.mp(t.x[d%t.n],t.z[d%t.n]));l.closePath()};c(),l.strokeStyle="#12182a",l.lineWidth=19,l.stroke(),c(),l.strokeStyle="#fff6e0",l.lineWidth=9,l.stroke();let h=t.point(t.start,-14),u=t.point(t.start,14);l.beginPath(),l.moveTo(...this.mp(h.x,h.z)),l.lineTo(...this.mp(u.x,u.z)),l.strokeStyle="#e3122c",l.lineWidth=8,l.stroke()}mapDots(t,e){if((this.mt=(this.mt||0)+1)%3)return;let i=this.e.map.getContext("2d");i.clearRect(0,0,380,300),i.drawImage(this.base,0,0);for(let n of[...t.cars.filter(r=>r!==e),e]){let[r,a]=this.mp(n.x,n.z),o=n===e?15:10;i.beginPath(),i.arc(r,a,o,0,7),i.fillStyle=n.who.paint[0],i.fill(),i.lineWidth=n===e?6:4,i.strokeStyle=n===e?"#ffd21f":"#12182a",i.stroke()}}touchSetup(){let t=this.g.input.touch,e=br("#steer"),i=this.e.ringpad.firstChild,n=null,r=0,a=l=>{t.steer=l,i.style.transform=`translateX(${l*38}px)`};e.addEventListener("pointerdown",l=>{n=l.pointerId,r=l.clientX;try{e.setPointerCapture(n)}catch{}a(0)}),e.addEventListener("pointermove",l=>{if(l.pointerId!==n)return;let c=l.clientX-r,h=Math.max(-1,Math.min(1,c/52));Math.abs(c)>74&&(r=l.clientX-Math.sign(c)*74),a(Math.sign(h)*Math.abs(h)**1.25)});let o=l=>{l.pointerId===n&&(n=null,a(0))};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o);for(let[l,c]of[["#tdrift","drift"],["#tbrake","brake"],["#tlook","look"]]){let h=br(l),u=d=>f=>{if(f.preventDefault(),t[c]=d,h.classList.toggle("on",d),d)try{h.setPointerCapture(f.pointerId)}catch{}};h.addEventListener("pointerdown",u(!0)),h.addEventListener("pointerup",u(!1)),h.addEventListener("pointercancel",u(!1))}br("#titem").addEventListener("pointerdown",l=>{l.preventDefault(),this.g.input.tap.add("item")}),br("#tpause").addEventListener("click",()=>this.g.pause())}};var jv=(s,t)=>{let e=s.race.human,i=t.x??t.car?.x??e.x,n=t.z??t.car?.z??e.z,r=Math.hypot(i-e.x,n-e.z);return r>60?0:1/(1+r*.09)};function Ku(s,t,e){let i=s.sound,n=s.race.human,r=t.car===n,a=s.dir,o=jv(s,t);switch(t.type){case"beep":i.play("beep"),s.hud.countdown(t.n);break;case"go":i.play("go"),s.hud.countdown("GO!"),s.music.play(s.trial?1:0);break;case"boost":r?(i.play("boost",.9),a.bump(.22),a.punch=Math.max(a.punch,.9),t.kind==="start"&&s.hud.say("Perfect start!"),t.kind==="draft"&&s.hud.say("Slingshot!")):o>.3&&i.play("boost",o*.3);break;case"flood":i.play("sad"),s.hud.say("Too much gas!");break;case"hop":r&&i.play("hop");break;case"charge":r&&i.play("charge",t.level);break;case"fly":r&&s.race.track.gap(t.car.s,s.race.track.lip)>-3&&Math.abs(s.race.track.gap(t.car.s,s.race.track.lip))<6&&(i.play("fly"),a.punch=1.2,s.save.settings.slow&&!s.race.over&&(s.slowFor=.62),i.cheer=.14);break;case"trick":r&&i.play("trick");break;case"land":if(r){let l=Math.min(1.2,t.hard/12);i.play("land",l),a.bump(.75*l)}else o>.25&&i.play("land",o*.4);break;case"wall":if(r){let l=Math.min(1,t.into/14);i.play("wall",.35+l*.65),a.bump(.25+l*.5)}break;case"bump":if(o>.3){let l=r||t.other===n;i.play("bump",(l?1:.4)*o),l&&a.bump(Math.min(.5,.15+t.rel*.03))}break;case"hit":r?(i.play(t.kind==="ghost"?"boo":"hit"),a.bump(1),a.punch=2,s.freeze=.07):(o>.25&&i.play("hit",o),t.by===n&&(s.views[s.race.cars.indexOf(n)].actor.act("cheer",.8),s.hud.say("Got "+t.car.who.name+"!"),a.bump(.2)));break;case"box":r&&i.play("box");break;case"item":r&&i.play("item");break;case"bolt":r&&(i.play("bolt"),s.hud.bounce("nuts"));break;case"airbag":o>.3&&i.play("airbag");break;case"pop":o>.25&&i.play("pop");break;case"bounce":o>.35&&i.play("bump",.5*o);break;case"use":if(r||o>.4){let l={tyre:"tyre",hornet:"hornet",oil:"oil",airbag:"airbagUp",horn:"horn",comet:"comet"}[t.item];l&&i.play(l),t.item==="horn"&&a.bump(r?.7:.4)}break;case"splash":{let[l,c]={magma:["sizzle","Too hot!"],orbit:["lost","Lost in space!"],frost:["splash","Brrr!"],snack:["splash","Spilt milk!"]}[s.track.id]||["splash","Splash!"];r?(i.play(l),s.hud.say(c),s.slowFor=0):o>.25&&i.play(l);break}case"smash":o>.2&&i.play("smash",o),r&&a.bump(.4);break;case"rank":r&&!s.race.over&&i.play(t.to<t.from?"up":"down");break;case"lap":r&&(t.lap===s.race.laps?(i.play("last"),s.hud.say("Final lap!"),s.music.finalLap()):(i.play("lap"),s.hud.say(`Lap ${t.lap}`),s.music.heat=1));break;case"finish":if(r){let l=t.place===1||s.trial;i.play(l||t.place<=3?"win":"lose"),s.music.stop(),s.hud.say(s.trial?"Finish!":l?"You win!":"Finish!"),s.dir.cut("podium"),e.actor.act("cheer",9),s.slowFor=.5;let c=s.race.track.point(s.race.track.start+16);s.fx.confetti(c.x,c.y+6,c.z,l?220:120),s.input.clear(),s.hud.finish()}break}}function Ju(s){let t=s.race,e=t.human,i=s.hud,n=t.track,r=s.phone;if(t.time<0||t.over)return;let a=o=>s.padUsed?"":`<kbd>${o}</kbd>`;t.time>3&&Math.abs(n.get("curve",e.s+30))>.014&&e.v>20&&i.teach("drift",r?"Hold Drift while you steer, then let go for a boost":`Hold ${a("Space")} while you steer, then let go for a boost`,5),e.item&&i.teach("item",r?"Tap the round item button to use it":`Press ${a("E")} to use your item`,4),n.gap(n.lip,e.s)>0&&n.gap(n.lip,e.s)<75&&i.teach("jump",r?"Tap Drift in the air for a trick boost":`Tap ${a("Space")} in the air for a trick boost`,3.5)}var bc=null;try{bc=window.localStorage}catch{bc=null}var wc=class{constructor(){this.save=new Sa(bc);let t=this.save.records;Ji[t.track]||(t.track="porto"),this.track=wa(t.track),this.sawIntro=new Set,this.input=new Ea(window),this.sound=new Ta,this.music=new Aa(this.sound),this.faces={},this.views=[],this.mode="load",this.time=0,this.acc=0,this.scale=1,this.freeze=0,this.slowFor=0,this.driver=hr[this.save.records.driver]?this.save.records.driver:"zizi";let e=document.getElementById("ui");this.hud=new Ja(e,this),this.menus=new Ka(e,this),this.phone=!1,this.input.onKey=i=>this.key(i),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.mode==="race"&&this.pause(),this.sound.ctx?.suspend()):this.sound.ctx?.resume()}),addEventListener("pointerdown",()=>{this.mode==="intro"&&(this.skip=!0)})}async load(){let t=this.save.settings;this.q={...Lu[t.quality]};let e=document.getElementById("view"),i;try{i=new la({canvas:e,powerPreference:"high-performance",antialias:!1})}catch{throw new Error("Your browser could not start 3D graphics. Try Chrome or Edge, and check that hardware acceleration is on.")}i.toneMapping=Li,i.shadowMap.enabled=!0,i.shadowMap.type=Hl,i.info.autoReset=!1,this.r=i,e.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.mode="lost",this.menus.error("The graphics card stopped for a moment.")}),await Promise.all([600,800,900].map(n=>document.fonts.load(`${n>600?"italic ":""}${n} 20px "Barlow Condensed"`))),this.post=new ks(i,this.q),await this.settle(),this.faces=Xu(i,this.models,this.scene.environment),this.change("sound",t.sound),this.change("steer",t.steer),this.demo(),this.resize(),i.compile(this.scene,this.dir.cam),this.frame(.016),this.curtain(!1),this.menus.start(),this.lastT=performance.now(),this.r.setAnimationLoop(n=>this.loop(n))}async settle(){let t=this.save.settings,e=this.track;this.world=await Uu(this.r,e,this.q,(n,r)=>{document.querySelector("#bar i").style.transform=`scaleX(${n})`,document.querySelector("#load p").textContent=r});let i=this.world;if(this.models={cars:i.cars,folk:i.folk,world:i.world,mats:i.mats},this.scene=i.scene,this.props=new Ha(this.scene,this.models,e),this.fx=new Wa(this.scene,e.id),this.life=new qa(this.scene,this.models,e,this.fx,i.yachts,t.quality==="low"?.5:1),this.places=new Xa(this.scene,this.models,e,this.fx,i),this.podium=new $a(this.scene,e),this.dir=new Ya(e,t),this.post.last.uniforms.expo.value=i.look.expo,this.music.tune=i.look.music,this.beam=null,i.look.night){let n=this.beam=new fa(16773071,620*i.look.night,75,.56,.7,1.7);this.scene.add(n,n.target)}}curtain(t,e=""){if(t){document.getElementById("load")?.remove();let n=document.createElement("div");n.id="load",n.innerHTML=`<h2 class="big">${e}</h2><div id="bar"><i></i></div><p role="status">Loading</p>`,document.body.append(n);return}let i=document.getElementById("load");i&&(i.querySelector("#bar i").style.transform="scaleX(1)",i.style.opacity=0,setTimeout(()=>i.remove(),520))}async enter(t){if(t===this.track.id)return!0;if(this.mode==="load")return!1;let e=this.track;this.mode="load",this.menus.show(null),this.hud.show(!1),this.sound.hush(),this.curtain(!0,Ji[t].name),await new Promise(i=>setTimeout(i,40)),this.clear(),this.world.free(),this.r.renderLists.dispose(),this.race=null,this.track=wa(t);try{await this.settle()}catch(i){console.warn(i.message),this.track=e;try{await this.settle()}catch{return this.menus.error("The track could not be loaded. Check your connection."),!1}this.missed=!0}return this.save.records.track=this.track.id,this.save.write(),this.demo(),this.resize(),this.r.compile(this.scene,this.dir.cam),this.frame(.016),this.lastT=performance.now(),this.curtain(!1),this.music.on&&this.music.play(0),!0}tracks(t){this.trial=t,this.mode!=="menu"&&this.demo(),this.menus.tracks(t,this.track.id)}async choose(t,e){if(await this.enter(t)){if(this.missed){this.missed=!1,this.menus.tracks(e,this.track.id),this.hud.say("No connection");return}this.pick(e)}}async next(){let t=Ei.findIndex(i=>i.id===this.track.id),e=this.trial;await this.enter(Ei[(t+1)%Ei.length].id)&&this.startRace({trial:e})}resize(){if(!this.post)return;let t=Math.min(devicePixelRatio||1,this.phone?1.5:2)*this.q.scale,e=Math.min(1,2560/(innerWidth*t)),i=Math.max(320,Math.round(innerWidth*t*e)),n=Math.max(180,Math.round(innerHeight*t*e));this.r.setSize(i,n,!1),this.post.size(i,n),this.dir.cam.aspect=innerWidth/innerHeight,this.dir.cam.updateProjectionMatrix()}chooseDevice(t){this.phone=t==="phone",document.body.classList.toggle("phone",this.phone),this.input.touch.on=this.phone;let e=!this.save.settings.device;this.save.set("device",t),this.phone&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),this.resize(),this.music.play(0),e&&this.phone&&this.save.settings.quality==="high"&&this.change("quality","low"),this.menus.main()}change(t,e){let i=this.save.settings,n=i[t];e=this.save.set(t,e),this.dir&&(this.dir.set=this.save.settings),(t==="music"||t==="sound")&&this.sound.levels(this.save.settings.music,this.save.settings.sound),(t==="steer"||t==="help")&&this.wheel(),t==="counter"&&this.hud.e.fps.classList.toggle("hide",!e),t==="quality"&&e!==n&&this.reload()}wheel(){let t=this.race?.human,e=this.save.settings;t&&!this.race.auto&&(t.sens=.6+.4*e.steer,t.bite=e.steer,t.assist=e.help)}reload(){let t=new URL(location.href);document.getElementById("ui").style.opacity=0,setTimeout(()=>location.replace(t.pathname),60)}resetSettings(){let t=this.save.settings.quality;this.save.reset();let e=this.save.settings;for(let i of["sound","steer","help","counter"])this.change(i,e[i]);t!==e.quality&&this.reload()}clear(){for(let t of this.views)t.free();this.views=[],this.props?.clear(),this.fx?.clear()}stage(t){this.clear(),this.podium?.hide(),this.race=t,this.views=t.cars.map(e=>new Ba(e,this.models,this.scene,this.q.far3d)),this.view=this.views[t.cars.indexOf(t.focus)],this.acc=0,this.freeze=0,this.slowFor=0,this.scale=1}demo(){this.stage(new xn({track:this.track.id,player:this.driver,level:"hard",seed:Math.random()*1e6|0,demo:!0,laps:99})),this.race.time=-.5;for(let t=0;t<420;t++)this.race.update();this.race.drain(),this.views.forEach(t=>{t.snap(),t.snap()}),this.mode="menu",this.dir.cut("side"),this.dir.spot=null,this.hud.show(!1),this.sound.hush()}toMenu(){this.demo(),this.menus.main(),this.music.play(0,!this.music.on||this.music.bpm!==this.music.tune.bpm)}pick(t){this.trial=t,this.mode!=="pick"&&(this.mode="pick",this.hud.show(!1),this.sound.hush()),this.music.on||this.music.play(0),this.menus.pick(t,this.driver)}preview(t){this.driver=t,this.save.records.driver=t,this.save.write();let e=new xn({track:this.track.id,player:t,solo:!0,seed:3}),i=e.human;this.stage(e),i.place(this.track.start-46,-1),this.view.still=!0,this.view.drop=2.4,this.view.onDrop=()=>{this.fx.event({type:"land",hard:9},this.view),this.view.actor.act("cheer",1.1),this.sound.play("land",.5)},this.view.snap(),this.view.snap(),this.dir.cut("show"),this.dir.offset=this.phone?[-1.25,-.3]:innerWidth<1100?[-.9,-.3]:[-.95,-.62],this.dir.wide=innerWidth/innerHeight<1.5}startRace({trial:t}={}){this.trial=t??this.trial;let e=this.save.settings;this.menus.show(null),this.stage(new xn({track:this.track.id,player:this.driver,level:e.level,laps:e.laps,seed:Math.random()*1e9|0,solo:this.trial})),this.wheel(),this.hud.reset(this.race),this.hud.show(!0),this.sound.start(),this.sound.setCars(this.trial?1:4),this.input.clear(),this.input.active=!0,this.ended=0,this.skip=!1,this.dir.offset=null,this.music.stop(),this.sawIntro.has(this.track.id)?this.grid():(this.sawIntro.add(this.track.id),this.mode="intro",this.dir.cut("intro"),this.hud.intro(!0))}grid(){this.mode="race",this.hud.intro(!1),this.dir.cut("chase"),this.input.clear(),this.hud.teach("go",this.phone?"The car drives by itself. Slide your left thumb to steer":"Hold <kbd>W</kbd> to drive, <kbd>A</kbd> <kbd>D</kbd> to steer",6)}restart(){this.startRace({})}pause(){if(this.mode!=="race"||this.race.over)return;this.mode="pause",this.sound.hush(),this.input.clear(),this.input.active=!1;let t=this.race.human;this.hud.show(!1),this.menus.pause(`Lap ${Math.max(1,t.lap)} of ${this.race.laps}${this.trial?"":`, place ${t.rank} of ${this.race.cars.length}`}`)}resume(){this.menus.show(null),this.mode="race",this.hud.show(!0),this.input.clear(),this.input.active=!0,this.lastT=performance.now()}finish(){let t=this.race,e=t.human,i=Math.min(...e.laps),n=this.save.finish({track:this.track.id,mode:this.trial?"trial":t.level,laps:t.laps,time:e.done,best:i,place:e.finish});this.mode="end",this.hud.show(!1),this.input.active=!1;let r=t.results();this.prize(r),this.menus.end({rows:r,me:e,time:e.done,best:i,broke:n,trial:this.trial})}prize(t){this.sound.hush(),this.stage(this.podium.race(t)),this.podium.g.visible=!0,this.dir.stage={x:this.podium.at.x,y:this.podium.at.y,z:this.podium.at.z,yaw:this.podium.g.rotation.y},this.dir.cut("prize"),this.dir.offset=this.phone?[0]:[-3.9],this.music.play(1)}key(t){if(this.mode==="intro")return this.skip=!0,!0;if(t.code==="Escape"||t.code==="KeyP")return this.mode==="race"?this.pause():this.menus.back&&(this.sound.play("back"),this.menus.back()),!0;if(this.mode==="race"||!this.menus.page||t.target?.type==="range")return!1;let e={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[t.code];return e?(this.menus.rowKey=/Up|Down/.test(t.code),this.menus.move(e),!0):!1}loop(t){let e=this.save.settings.fps;if(e&&t-this.lastT<1e3/e-1.5)return;let i=Math.min(.1,(t-this.lastT)/1e3);this.lastT=t,!(i<=0)&&(this.fpsN=(this.fpsN||0)+1,this.fpsT=(this.fpsT||0)+i,this.fpsT>.5&&(this.save.settings.counter&&(this.hud.e.fps.textContent=`${Math.round(this.fpsN/this.fpsT)} frames a second`),this.fpsN=this.fpsT=0),this.mode==="race"&&!document.hidden&&this.ease(e),this.frame(i),this.music.tick())}ease(t){let e=performance.now(),i=this.pace||={t:e,n:0,low:0};if(i.n++,e-i.t<1500)return;let n=i.n*1e3/(e-i.t);if(i.t=e,i.n=0,n<12||i.stop){i.low=0;return}if(i.was){n<i.was*1.08&&(this.q.scale=i.scale,this.resize(),i.stop=!0),i.was=0,i.low=0;return}i.low=n<(t===30?26:48)?i.low+1:0,!(i.low<2||this.q.scale<=.5)&&(i.was=n,i.scale=this.q.scale,this.q.scale=Math.max(.5,this.q.scale*.8),this.q.detail-=25,this.resize())}frame(t){if(this.mode==="lost"||this.mode==="load"&&!this.race)return;let e=this.mode!=="pause",i=this.input.read();if(i.pause&&this.mode==="race")return this.pause();let n=0;if(e)if(this.time+=t,this.freeze>0)this.freeze-=t;else{let l=this.slowFor>0?.42:1;this.slowFor-=t,this.scale+=(l-this.scale)*Math.min(1,t*(l<1?16:7)),n=t*this.scale}if(this.mode!=="pick"&&this.mode!=="intro"){this.acc+=n;let l=0;for(;this.acc>=Ne&&l++<7;)this.acc-=Ne,this.advance(i),i.item=!1;l>=7&&(this.acc=0)}this.mode==="intro"&&(this.dir.introDone||this.skip)&&(this.dir.introDone=!1,this.grid());let r=this.acc/Ne;for(let l of this.views)l.draw(r,n||1e-4,this.time,this.views);this.dir.update(this.view,e?t:0,this.mode==="race"&&i.back);let a=this.dir.cam;for(let l of this.views)l.detail(a.position);this.view&&this.world.sun.follow(this.mode==="intro"?a.position:this.focusPoint(a)),this.world.update(this.time,a,this.wind()),this.props.sync(this.race,this.time,n),this.fx.drive(this.views,n,a.position),this.life.update(n,this.time,this.views,this.race,(l,c,h)=>this.near(l,c,h)),this.places.update(n,this.time,this.race,a,(l,c,h)=>this.near(l,c,h)),this.places.boom&&(this.places.boom=!1,this.mode==="race"&&this.sound.play("fire",.6)),this.beam&&this.shine(),this.podium.update(n,this.views,this.fx,l=>this.sound.play(l),a),this.fx.sparks.update(n),this.mode==="race"&&(this.hud.update(this.race,this.race.human,t),this.sound.drive(this.race,this.race.human,a,t),this.race.over&&(this.ended+=t)>3.2&&this.finish());let o=this.post.last.uniforms;o.speed.value=this.dir.speed,o.punch.value=this.dir.punch,o.time.value=this.time,this.r.info.reset(),this.post.render(this.scene,a)}wind(){let t=this.view?.car,e=this.gust||=new I;return t&&this.dir.mode==="chase"?e.set(Math.sin(t.yaw)*t.v,t.vy||0,Math.cos(t.yaw)*t.v):e.set(0,0,0)}shine(){let t=this.view.at,e=Math.sin(t.yaw),i=Math.cos(t.yaw);this.beam.position.set(t.x+e*1.4,t.y+1.1,t.z+i*1.4),this.beam.target.position.set(t.x+e*16,t.y-.4,t.z+i*16),this.beam.target.updateMatrixWorld()}focusPoint(t){let e=this.view.at,i=this.dir.mode==="chase"?9:0;return new I(e.x+Math.sin(e.yaw)*i,e.y,e.z+Math.cos(e.yaw)*i)}near(t,e,i){if(this.mode!=="race")return;let n=this.race.human,r=Math.hypot(e-n.x,i-n.z);r<55&&this.sound.play(t,1/(1+r*.05))}advance(t){let e=this.race;if(!e.parade){e.update(this.mode==="race"?t:null);for(let i of this.views)i.snap();for(let i of e.drain()){let n=i.car?this.views[e.cars.indexOf(i.car)]:null;this.fx.event(i,n),this.mode==="race"&&Ku(this,i,n)}this.mode==="race"&&Ju(this)}}},ju=window.game=new wc;ju.load().catch(s=>{console.error(s),document.getElementById("load")?.remove(),ju.menus.error(s.message?.length<160?s.message:"Something went wrong while loading.")});})();
