(()=>{var lu=0,tc=1,cu=2;var sh=1,fl=2,Ui=3,_i=0,Be=1,ue=2,Ji=0,Gn=1,ec=2,ic=3,nc=4,pl=5,fn=100,hu=101,uu=102,du=103,fu=104,pu=200,ml=201,mu=202,gu=203,eo=204,Ns=205,vu=206,xu=207,_u=208,yu=209,Mu=210,bu=211,Su=212,wu=213,Eu=214,io=0,no=1,so=2,Yn=3,ro=4,ao=5,oo=6,lo=7,rh=0,Tu=1,Au=2,xi=0,Ru=1,Cu=2,Iu=3,Pu=4,Lu=5,Du=6,Uu=7;var ah=300,$n=301,Zn=302,Fs=303,co=304,Xr=306,Os=1e3,gn=1001,ho=1002,Xe=1003,Nu=1004;var rr=1005;var Ee=1006,wa=1007;var ci=1008;var hi=1009,oh=1010,lh=1011,zs=1012,gl=1013,vn=1014,Fe=1015,fi=1016,vl=1017,xl=1018,Jn=1020,ch=35902,hh=1021,uh=1022,qe=1023,dh=1024,fh=1025,Wn=1026,Kn=1027,En=1028,_l=1029,ph=1030,yl=1031;var Ml=1033,Rr=33776,Cr=33777,Ir=33778,Pr=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,vo=37492,xo=37496,_o=37808,yo=37809,Mo=37810,bo=37811,So=37812,wo=37813,Eo=37814,To=37815,Ao=37816,Ro=37817,Co=37818,Io=37819,Po=37820,Lo=37821,Lr=36492,Do=36494,Uo=36495,mh=36283,No=36284,Fo=36285,Oo=36286;var Dr=2300,zo=2301,Ea=2302,sc=2400,rc=2401,ac=2402;var Fu=3200,Ou=3201;var gh=0,zu=1,Zi="",oe="srgb",os="srgb-linear",Yr="linear",Jt="srgb";var An=7680;var oc=519,ku=512,Bu=513,Hu=514,Vs=515,Vu=516,Gu=517,Wu=518,qu=519,lc=35044,vh=35048;var cc="300 es",Fi=2e3,Ur=2001,Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ta=Math.PI/180,ko=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function Xu(n,t){return(n%t+t)%t}function Aa(n,t,e){return(1-e)*n+e*t}function Es(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ke(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ft=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],v=s[0],m=s[3],f=s[6],b=s[1],E=s[4],M=s[7],I=s[2],T=s[5],A=s[8];return r[0]=a*v+o*b+l*I,r[3]=a*m+o*E+l*T,r[6]=a*f+o*M+l*A,r[1]=c*v+h*b+u*I,r[4]=c*m+h*E+u*T,r[7]=c*f+h*M+u*A,r[2]=d*v+p*b+g*I,r[5]=d*m+p*E+g*T,r[8]=d*f+p*M+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ra.makeScale(t,e)),this}rotate(t){return this.premultiply(Ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new Lt;function xh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yu(){let n=Nr("canvas");return n.style.display="block",n}var hc={};function Ls(n){n in hc||(hc[n]=!0,console.warn(n))}function $u(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Zu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ju(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Vt={enabled:!0,workingColorSpace:os,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Jt&&(n.r=Oi(n.r),n.g=Oi(n.g),n.b=Oi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Jt&&(n.r=qn(n.r),n.g=qn(n.g),n.b=qn(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zi?Yr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var uc=[.64,.33,.3,.6,.15,.06],dc=[.2126,.7152,.0722],fc=[.3127,.329],pc=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Vt.define({[os]:{primaries:uc,whitePoint:fc,transfer:Yr,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:dc,workingColorSpaceConfig:{unpackColorSpace:oe},outputColorSpaceConfig:{drawingBufferColorSpace:oe}},[oe]:{primaries:uc,whitePoint:fc,transfer:Jt,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:dc,outputColorSpaceConfig:{drawingBufferColorSpace:oe}}});var Rn,Bo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rn===void 0&&(Rn=Nr("canvas")),Rn.width=t.width,Rn.height=t.height;let i=Rn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Rn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Oi(e[i]/255)*255):e[i]=Oi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ku=0,Fr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ca(s[a].image)):r.push(Ca(s[a]))}else r=Ca(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ju=0,Pe=class n extends Ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=gn,s=gn,r=Ee,a=ci,o=qe,l=hi,c=n.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Gs(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=ah;Pe.DEFAULT_ANISOTROPY=1;var ie=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(p+1)/2,I=(f+1)/2,T=(h+d)/4,A=(u+v)/4,N=(g+m)/4;return E>M&&E>I?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=T/i,r=A/i):M>I?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=N/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=A/r,s=N/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends Ki{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Pe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_e=class extends Ho{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},jn=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*v,b=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let I=Math.sqrt(E),T=Math.atan2(I,f*b);m=Math.sin(m*T)/I,o=Math.sin(o*T)/I}let M=o*b;if(l=l*m+d*M,c=c*m+p*M,h=h*m+g*M,u=u*m+v*M,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ia=new U,gc=new yi,Ye=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ar.copy(i.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),or.subVectors(this.max,Ts),Cn.subVectors(t.a,Ts),In.subVectors(t.b,Ts),Pn.subVectors(t.c,Ts),Gi.subVectors(In,Cn),Wi.subVectors(Pn,In),an.subVectors(Cn,Pn);let e=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-an.z,an.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,an.z,0,-an.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-an.y,an.x,0];return!Pa(e,Cn,In,Pn,or)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,Cn,In,Pn,or))?!1:(lr.crossVectors(Gi,Wi),e=[lr.x,lr.y,lr.z],Pa(e,Cn,In,Pn,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ci=[new U,new U,new U,new U,new U,new U,new U,new U],ai=new U,ar=new Ye,Cn=new U,In=new U,Pn=new U,Gi=new U,Wi=new U,an=new U,Ts=new U,or=new U,lr=new U,on=new U;function Pa(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){on.fromArray(n,r);let o=s.x*Math.abs(on.x)+s.y*Math.abs(on.y)+s.z*Math.abs(on.z),l=t.dot(on),c=e.dot(on),h=i.dot(on);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qu=new Ye,As=new U,La=new U,xn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(As,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(La)),this.expandByPoint(As.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new U,Da=new U,cr=new U,qi=new U,Ua=new U,hr=new U,Na=new U,Go=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Da.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(Da);let r=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=qi.dot(this.direction),l=-qi.dot(cr),c=qi.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Da).addScaledVector(cr,d),p}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,i,s,r){Ua.subVectors(e,t),hr.subVectors(i,t),Na.crossVectors(Ua,hr);let a=this.direction.dot(Na),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qi.subVectors(this.origin,t);let l=o*this.direction.dot(hr.crossVectors(qi,hr));if(l<0)return null;let c=o*this.direction.dot(Ua.cross(qi));if(c<0||l+c>a)return null;let h=-o*qi.dot(Na);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,g,v,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,g,v,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ln.setFromMatrixColumn(t,0).length(),r=1/Ln.setFromMatrixColumn(t,1).length(),a=1/Ln.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(td,t,ed)}lookAt(t,e,i){let s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Xi.crossVectors(i,Ge),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Xi.crossVectors(i,Ge)),Xi.normalize(),ur.crossVectors(Ge,Xi),s[0]=Xi.x,s[4]=ur.x,s[8]=Ge.x,s[1]=Xi.y,s[5]=ur.y,s[9]=Ge.y,s[2]=Xi.z,s[6]=ur.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],b=i[3],E=i[7],M=i[11],I=i[15],T=s[0],A=s[4],N=s[8],S=s[12],y=s[1],R=s[5],V=s[9],k=s[13],q=s[2],J=s[6],G=s[10],Q=s[14],H=s[3],nt=s[7],ct=s[11],_t=s[15];return r[0]=a*T+o*y+l*q+c*H,r[4]=a*A+o*R+l*J+c*nt,r[8]=a*N+o*V+l*G+c*ct,r[12]=a*S+o*k+l*Q+c*_t,r[1]=h*T+u*y+d*q+p*H,r[5]=h*A+u*R+d*J+p*nt,r[9]=h*N+u*V+d*G+p*ct,r[13]=h*S+u*k+d*Q+p*_t,r[2]=g*T+v*y+m*q+f*H,r[6]=g*A+v*R+m*J+f*nt,r[10]=g*N+v*V+m*G+f*ct,r[14]=g*S+v*k+m*Q+f*_t,r[3]=b*T+E*y+M*q+I*H,r[7]=b*A+E*R+M*J+I*nt,r[11]=b*N+E*V+M*G+I*ct,r[15]=b*S+E*k+M*Q+I*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+v*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],b=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,E=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,M=h*v*c-g*u*c+g*o*p-a*v*p-h*o*f+a*u*f,I=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,T=e*b+i*E+s*M+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=b*A,t[1]=(v*d*r-u*m*r-v*s*p+i*m*p+u*s*f-i*d*f)*A,t[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*f+i*l*f)*A,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*A,t[4]=E*A,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*A,t[8]=M*A,t[9]=(g*u*r-h*v*r-g*i*p+e*v*p+h*i*f-e*u*f)*A,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*f+e*o*f)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*A,t[12]=I*A,t[13]=(h*v*s-g*u*s+g*i*d-e*v*d-h*i*m+e*u*m)*A,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,v=a*h,m=a*u,f=o*u,b=l*c,E=l*h,M=l*u,I=i.x,T=i.y,A=i.z;return s[0]=(1-(v+f))*I,s[1]=(p+M)*I,s[2]=(g-E)*I,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(d+f))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+E)*A,s[9]=(m-b)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ln.set(s[0],s[1],s[2]).length(),a=Ln.set(s[4],s[5],s[6]).length(),o=Ln.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let c=1/r,h=1/a,u=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Fi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,g;if(o===Fi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ur)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Fi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,p=(i+s)*h,g,v;if(o===Fi)g=(a+r)*u,v=-2*u;else if(o===Ur)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ln=new U,oi=new Wt,td=new U(0,0,0),ed=new U(1,1,1),Xi=new U,ur=new U,Ge=new U,vc=new Wt,xc=new yi,ti=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},id=0,_c=new U,Dn=new yi,Pi=new Wt,dr=new U,Rs=new U,nd=new U,sd=new yi,yc=new U(1,0,0),Mc=new U(0,1,0),bc=new U(0,0,1),Sc={type:"added"},rd={type:"removed"},Un={type:"childadded",child:null},Fa={type:"childremoved",child:null},Te=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new ti,i=new yi,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Lt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dn.setFromAxisAngle(t,e),this.quaternion.multiply(Dn),this}rotateOnWorldAxis(t,e){return Dn.setFromAxisAngle(t,e),this.quaternion.premultiply(Dn),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dr.copy(t):dr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Rs,dr,this.up):Pi.lookAt(dr,Rs,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Dn.setFromRotationMatrix(Pi),this.quaternion.premultiply(Dn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sc),Un.child=t,this.dispatchEvent(Un),Un.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rd),Fa.child=t,this.dispatchEvent(Fa),Fa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sc),Un.child=t,this.dispatchEvent(Un),Un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Te.DEFAULT_UP=new U(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new U,Li=new U,Oa=new U,Di=new U,Nn=new U,Fn=new U,wc=new U,za=new U,ka=new U,Ba=new U,Ha=new ie,Va=new ie,Ga=new ie,pn=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){li.subVectors(s,e),Li.subVectors(i,e),Oa.subVectors(t,e);let a=li.dot(li),o=li.dot(Li),l=li.dot(Oa),c=Li.dot(Li),h=Li.dot(Oa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ha.setScalar(0),Va.setScalar(0),Ga.setScalar(0),Ha.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,i),Ga.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ha,r.x),a.addScaledVector(Va,r.y),a.addScaledVector(Ga,r.z),a}static isFrontFacing(t,e,i,s){return li.subVectors(i,e),Li.subVectors(t,e),li.cross(Li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),li.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Nn.subVectors(s,i),Fn.subVectors(r,i),za.subVectors(t,i);let l=Nn.dot(za),c=Fn.dot(za);if(l<=0&&c<=0)return e.copy(i);ka.subVectors(t,s);let h=Nn.dot(ka),u=Fn.dot(ka);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Nn,a);Ba.subVectors(t,r);let p=Nn.dot(Ba),g=Fn.dot(Ba);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Fn,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return wc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(wc,o);let f=1/(m+v+d);return a=v*f,o=d*f,e.copy(i).addScaledVector(Nn,a).addScaledVector(Fn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Wa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Vt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Vt.workingColorSpace){if(t=Xu(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Wa(a,r,t+1/3),this.g=Wa(a,r,t),this.b=Wa(a,r,t-1/3)}return Vt.toWorkingColorSpace(this,s),this}setStyle(t,e=oe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oe){let i=_h[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oe){return Vt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ne(Ie.r*255,0,255))*65536+Math.round(Ne(Ie.g*255,0,255))*256+Math.round(Ne(Ie.b*255,0,255))}getHexString(t=oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.fromWorkingColorSpace(Ie.copy(this),e);let i=Ie.r,s=Ie.g,r=Ie.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=oe){Vt.fromWorkingColorSpace(Ie.copy(this),t);let e=Ie.r,i=Ie.g,s=Ie.b;return t!==oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(fr);let i=Aa(Yi.h,fr.h,e),s=Aa(Yi.s,fr.s,e),r=Aa(Yi.l,fr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new wt;wt.NAMES=_h;var ad=0,_n=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Gs(),this.name="",this.blending=Gn,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=Ns,this.blendEquation=fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Yn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=An,this.stencilZFail=An,this.stencilZPass=An,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gn&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==eo&&(i.blendSrc=this.blendSrc),this.blendDst!==Ns&&(i.blendDst=this.blendDst),this.blendEquation!==fn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==An&&(i.stencilFail=this.stencilFail),this.stencilZFail!==An&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==An&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ei=class extends _n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new U,pr=new Ft,ne=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lc,this.updateRanges=[],this.gpuType=Fe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ke(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Es(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Es(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Es(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lc&&(t.usage=this.usage),t}};var zr=class extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var kr=class extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var le=class extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},od=0,Qe=new Wt,qa=new Te,On=new U,We=new Ye,Cs=new Ye,be=new U,ge=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xh(t)?kr:zr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Lt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,i){return Qe.makeTranslation(t,e,i),this.applyMatrix4(Qe),this}scale(t,e,i){return Qe.makeScale(t,e,i),this.applyMatrix4(Qe),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(On).negate(),this.translate(On.x,On.y,On.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ye);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];We.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(We.min,Cs.min),We.expandByPoint(be),be.addVectors(We.max,Cs.max),We.expandByPoint(be)):(We.expandByPoint(Cs.min),We.expandByPoint(Cs.max))}We.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)be.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)be.fromBufferAttribute(o,c),l&&(On.fromBufferAttribute(t,c),be.add(On)),s=Math.max(s,i.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<i.count;N++)o[N]=new U,l[N]=new U;let c=new U,h=new U,u=new U,d=new Ft,p=new Ft,g=new Ft,v=new U,m=new U;function f(N,S,y){c.fromBufferAttribute(i,N),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[N].add(v),o[S].add(v),o[y].add(v),l[N].add(m),l[S].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,S=b.length;N<S;++N){let y=b[N],R=y.start,V=y.count;for(let k=R,q=R+V;k<q;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let E=new U,M=new U,I=new U,T=new U;function A(N){I.fromBufferAttribute(s,N),T.copy(I);let S=o[N];E.copy(S),E.sub(I.multiplyScalar(I.dot(S))).normalize(),M.crossVectors(T,S);let R=M.dot(l[N])<0?-1:1;a.setXYZW(N,E.x,E.y,E.z,R)}for(let N=0,S=b.length;N<S;++N){let y=b[N],R=y.start,V=y.count;for(let k=R,q=R+V;k<q;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new ne(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ec=new Wt,ln=new Go,mr=new xn,Tc=new U,gr=new U,vr=new U,xr=new U,Xa=new U,_r=new U,Ac=new U,yr=new U,At=class extends Te{constructor(t=new ge,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xa.fromBufferAttribute(u,t),a?_r.addScaledVector(Xa,h):_r.addScaledVector(Xa.sub(e),h))}e.add(_r)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere),mr.applyMatrix4(r),ln.copy(t.ray).recast(t.near),!(mr.containsPoint(ln.origin)===!1&&(ln.intersectSphere(mr,Tc)===null||ln.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(Ec.copy(r).invert(),ln.copy(t.ray).applyMatrix4(Ec),!(i.boundingBox!==null&&ln.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ln)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=b,I=E;M<I;M+=3){let T=o.getX(M),A=o.getX(M+1),N=o.getX(M+2);s=Mr(this,f,t,i,c,h,u,T,A,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let b=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);s=Mr(this,a,t,i,c,h,u,b,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=b,I=E;M<I;M+=3){let T=M,A=M+1,N=M+2;s=Mr(this,f,t,i,c,h,u,T,A,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let b=m,E=m+1,M=m+2;s=Mr(this,a,t,i,c,h,u,b,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ld(n,t,e,i,s,r,a,o){let l;if(t.side===Be?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===_i,o),l===null)return null;yr.copy(o),yr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yr);return c<e.near||c>e.far?null:{distance:c,point:yr.clone(),object:n}}function Mr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,gr),n.getVertexPosition(l,vr),n.getVertexPosition(c,xr);let h=ld(n,t,e,i,gr,vr,xr,Ac);if(h){let u=new U;pn.getBarycoord(Ac,gr,vr,xr,u),s&&(h.uv=pn.getInterpolatedAttribute(s,o,l,c,u,new Ft)),r&&(h.uv1=pn.getInterpolatedAttribute(r,o,l,c,u,new Ft)),a&&(h.normal=pn.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};pn.getNormal(gr,vr,xr,d.normal),h.face=d,h.barycoord=u}return h}var zi=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(v,m,f,b,E,M,I,T,A,N,S){let y=M/A,R=I/N,V=M/2,k=I/2,q=T/2,J=A+1,G=N+1,Q=0,H=0,nt=new U;for(let ct=0;ct<G;ct++){let _t=ct*R-k;for(let Ut=0;Ut<J;Ut++){let Qt=Ut*y-V;nt[v]=Qt*b,nt[m]=_t*E,nt[f]=q,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[f]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Ut/A),u.push(1-ct/N),Q+=1}}for(let ct=0;ct<N;ct++)for(let _t=0;_t<A;_t++){let Ut=d+_t+J*ct,Qt=d+_t+J*(ct+1),X=d+(_t+1)+J*(ct+1),tt=d+(_t+1)+J*ct;l.push(Ut,Qt,tt),l.push(Qt,X,tt),H+=6}o.addGroup(p,H,S),p+=H,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ue(n){let t={};for(let e=0;e<n.length;e++){let i=Qn(n[e]);for(let s in i)t[s]=i[s]}return t}function cd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var hd={clone:Qn,merge:Ue},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends _n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qn(t.uniforms),this.uniformsGroups=cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ji=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new U,Rc=new Ft,Cc=new Ft,we=class extends ji{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Rc,Cc),e.subVectors(Cc,Rc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ta*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zn=-90,kn=1,ks=class extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new we(zn,kn,t,e);s.layers=this.layers,this.add(s);let r=new we(zn,kn,t,e);r.layers=this.layers,this.add(r);let a=new we(zn,kn,t,e);a.layers=this.layers,this.add(a);let o=new we(zn,kn,t,e);o.layers=this.layers,this.add(o);let l=new we(zn,kn,t,e);l.layers=this.layers,this.add(l);let c=new we(zn,kn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Br=class extends Pe{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$n,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bs=class extends _e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Br(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ee}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:Qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:Ji});r.uniforms.tEquirect.value=e;let a=new At(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=Ee),new ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ya=new U,fd=new U,pd=new Lt,Ni=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ya.subVectors(i,e).cross(fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ya),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pd.getNormalMatrix(t),s=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cn=new xn,br=new U,Hs=class{constructor(t=new Ni,e=new Ni,i=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],b=s[13],E=s[14],M=s[15];if(i[0].setComponents(l-r,d-c,m-p,M-f).normalize(),i[1].setComponents(l+r,d+c,m+p,M+f).normalize(),i[2].setComponents(l+a,d+h,m+g,M+b).normalize(),i[3].setComponents(l-a,d-h,m-g,M-b).normalize(),i[4].setComponents(l-o,d-u,m-v,M-E).normalize(),e===Fi)i[5].setComponents(l+o,d+u,m+v,M+E).normalize();else if(e===Ur)i[5].setComponents(o,u,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cn)}intersectsSprite(t){return cn.center.set(0,0,0),cn.radius=.7071067811865476,cn.applyMatrix4(t.matrixWorld),this.intersectsSphere(cn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function md(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Oe=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let b=f*d-a;for(let E=0;E<c;E++){let M=E*u-r;g.push(M,-b,0),v.push(0,0,1),m.push(E/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let E=b+c*f,M=b+c*(f+1),I=b+1+c*(f+1),T=b+1+c*f;p.push(E,M,T),p.push(M,I,T)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bd=`#ifdef USE_AOMAP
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
#endif`,Sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wd=`#ifdef USE_BATCHING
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
#endif`,Ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kd=`#define PI 3.141592653589793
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
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$d=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sf=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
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
#endif`,mf=`struct PhysicalMaterial {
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
}`,gf=`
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_f=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tf=`#if defined( USE_POINTS_UV )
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
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,If=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kf=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`#include <common>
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
}`,Sp=`#if DEPTH_PACKING == 3200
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
}`,wp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`uniform float scale;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#define LAMBERT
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
}`,Dp=`#define LAMBERT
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
}`,Up=`#define MATCAP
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
}`,Np=`#define MATCAP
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
}`,Fp=`#define NORMAL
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
}`,Op=`#define NORMAL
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
}`,zp=`#define PHONG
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
}`,kp=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,Hp=`#define STANDARD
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
}`,Vp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Wp=`uniform float size;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,Yp=`uniform vec3 color;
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
}`,$p=`uniform float rotation;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:gd,alphahash_pars_fragment:vd,alphamap_fragment:xd,alphamap_pars_fragment:_d,alphatest_fragment:yd,alphatest_pars_fragment:Md,aomap_fragment:bd,aomap_pars_fragment:Sd,batching_pars_vertex:wd,batching_vertex:Ed,begin_vertex:Td,beginnormal_vertex:Ad,bsdfs:Rd,iridescence_fragment:Cd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Pd,clipping_planes_pars_fragment:Ld,clipping_planes_pars_vertex:Dd,clipping_planes_vertex:Ud,color_fragment:Nd,color_pars_fragment:Fd,color_pars_vertex:Od,color_vertex:zd,common:kd,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Vd,displacementmap_vertex:Gd,emissivemap_fragment:Wd,emissivemap_pars_fragment:qd,colorspace_fragment:Xd,colorspace_pars_fragment:Yd,envmap_fragment:$d,envmap_common_pars_fragment:Zd,envmap_pars_fragment:Jd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:cf,envmap_vertex:jd,fog_vertex:Qd,fog_pars_vertex:tf,fog_fragment:ef,fog_pars_fragment:nf,gradientmap_pars_fragment:sf,lightmap_pars_fragment:rf,lights_lambert_fragment:af,lights_lambert_pars_fragment:of,lights_pars_begin:lf,lights_toon_fragment:hf,lights_toon_pars_fragment:uf,lights_phong_fragment:df,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:vf,lights_fragment_end:xf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:Mf,logdepthbuf_vertex:bf,map_fragment:Sf,map_pars_fragment:wf,map_particle_fragment:Ef,map_particle_pars_fragment:Tf,metalnessmap_fragment:Af,metalnessmap_pars_fragment:Rf,morphinstance_vertex:Cf,morphcolor_vertex:If,morphnormal_vertex:Pf,morphtarget_pars_vertex:Lf,morphtarget_vertex:Df,normal_fragment_begin:Uf,normal_fragment_maps:Nf,normal_pars_fragment:Ff,normal_pars_vertex:Of,normal_vertex:zf,normalmap_pars_fragment:kf,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:Vf,iridescence_pars_fragment:Gf,opaque_fragment:Wf,packing:qf,premultiplied_alpha_fragment:Xf,project_vertex:Yf,dithering_fragment:$f,dithering_pars_fragment:Zf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:Kf,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:Qf,shadowmap_vertex:tp,shadowmask_pars_fragment:ep,skinbase_vertex:ip,skinning_pars_vertex:np,skinning_vertex:sp,skinnormal_vertex:rp,specularmap_fragment:ap,specularmap_pars_fragment:op,tonemapping_fragment:lp,tonemapping_pars_fragment:cp,transmission_fragment:hp,transmission_pars_fragment:up,uv_pars_fragment:dp,uv_pars_vertex:fp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:vp,backgroundCube_vert:xp,backgroundCube_frag:_p,cube_vert:yp,cube_frag:Mp,depth_vert:bp,depth_frag:Sp,distanceRGBA_vert:wp,distanceRGBA_frag:Ep,equirect_vert:Tp,equirect_frag:Ap,linedashed_vert:Rp,linedashed_frag:Cp,meshbasic_vert:Ip,meshbasic_frag:Pp,meshlambert_vert:Lp,meshlambert_frag:Dp,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:Fp,meshnormal_frag:Op,meshphong_vert:zp,meshphong_frag:kp,meshphysical_vert:Bp,meshphysical_frag:Hp,meshtoon_vert:Vp,meshtoon_frag:Gp,points_vert:Wp,points_frag:qp,shadow_vert:Xp,shadow_frag:Yp,sprite_vert:$p,sprite_frag:Zp},et={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},vi={basic:{uniforms:Ue([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Ue([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new wt(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Ue([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Ue([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Ue([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new wt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Ue([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Ue([et.points,et.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Ue([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Ue([et.common,et.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Ue([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Ue([et.sprite,et.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:Ue([et.common,et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:Ue([et.lights,et.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};vi.physical={uniforms:Ue([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var Sr={r:0,b:0,g:0},hn=new ti,Jp=new Wt;function Kp(n,t,e,i,s,r,a){let o=new wt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let E=b.isScene===!0?b.background:null;return E&&E.isTexture&&(E=(b.backgroundBlurriness>0?e:t).get(E)),E}function v(b){let E=!1,M=g(b);M===null?f(o,l):M&&M.isColor&&(f(M,1),E=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,E){let M=g(E);M&&(M.isCubeTexture||M.mapping===Xr)?(h===void 0&&(h=new At(new zi(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:Qn(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hn.copy(E.backgroundRotation),hn.x*=-1,hn.y*=-1,hn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hn.y*=-1,hn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(hn)),h.material.toneMapped=Vt.getTransfer(M.colorSpace)!==Jt,(u!==M||d!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new At(new Oe(2,2),new de({name:"BackgroundMaterial",uniforms:Qn(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(M.colorSpace)!==Jt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,E){b.getRGB(Sr,yh(n)),i.buffers.color.setClear(Sr.r,Sr.g,Sr.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(b,E=1){o.set(b),l=E,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:v,addToRenderList:m}}function jp(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,R,V,k,q){let J=!1,G=u(k,V,R);r!==G&&(r=G,c(r.object)),J=p(y,k,V,q),J&&g(y,k,V,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(y,R,V,k),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,R,V){let k=V.wireframe===!0,q=i[y.id];q===void 0&&(q={},i[y.id]=q);let J=q[R.id];J===void 0&&(J={},q[R.id]=J);let G=J[k];return G===void 0&&(G=d(l()),J[k]=G),G}function d(y){let R=[],V=[],k=[];for(let q=0;q<e;q++)R[q]=0,V[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:V,attributeDivisors:k,object:y,attributes:{},index:null}}function p(y,R,V,k){let q=r.attributes,J=R.attributes,G=0,Q=V.getAttributes();for(let H in Q)if(Q[H].location>=0){let ct=q[H],_t=J[H];if(_t===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor)),ct===void 0||ct.attribute!==_t||_t&&ct.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function g(y,R,V,k){let q={},J=R.attributes,G=0,Q=V.getAttributes();for(let H in Q)if(Q[H].location>=0){let ct=J[H];ct===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let _t={};_t.attribute=ct,ct&&ct.data&&(_t.data=ct.data),q[H]=_t,G++}r.attributes=q,r.attributesNum=G,r.index=k}function v(){let y=r.newAttributes;for(let R=0,V=y.length;R<V;R++)y[R]=0}function m(y){f(y,0)}function f(y,R){let V=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;V[y]=1,k[y]===0&&(n.enableVertexAttribArray(y),k[y]=1),q[y]!==R&&(n.vertexAttribDivisor(y,R),q[y]=R)}function b(){let y=r.newAttributes,R=r.enabledAttributes;for(let V=0,k=R.length;V<k;V++)R[V]!==y[V]&&(n.disableVertexAttribArray(V),R[V]=0)}function E(y,R,V,k,q,J,G){G===!0?n.vertexAttribIPointer(y,R,V,q,J):n.vertexAttribPointer(y,R,V,k,q,J)}function M(y,R,V,k){v();let q=k.attributes,J=V.getAttributes(),G=R.defaultAttributeValues;for(let Q in J){let H=J[Q];if(H.location>=0){let nt=q[Q];if(nt===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){let ct=nt.normalized,_t=nt.itemSize,Ut=t.get(nt);if(Ut===void 0)continue;let Qt=Ut.buffer,X=Ut.type,tt=Ut.bytesPerElement,gt=X===n.INT||X===n.UNSIGNED_INT||nt.gpuType===gl;if(nt.isInterleavedBufferAttribute){let st=nt.data,St=st.stride,Rt=nt.offset;if(st.isInstancedInterleavedBuffer){for(let Nt=0;Nt<H.locationSize;Nt++)f(H.location+Nt,st.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)m(H.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let Nt=0;Nt<H.locationSize;Nt++)E(H.location+Nt,_t/H.locationSize,X,ct,St*tt,(Rt+_t/H.locationSize*Nt)*tt,gt)}else{if(nt.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)f(H.location+st,nt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let st=0;st<H.locationSize;st++)m(H.location+st);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let st=0;st<H.locationSize;st++)E(H.location+st,_t/H.locationSize,X,ct,_t*tt,_t/H.locationSize*st*tt,gt)}}else if(G!==void 0){let ct=G[Q];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(H.location,ct);break;case 3:n.vertexAttrib3fv(H.location,ct);break;case 4:n.vertexAttrib4fv(H.location,ct);break;default:n.vertexAttrib1fv(H.location,ct)}}}}b()}function I(){N();for(let y in i){let R=i[y];for(let V in R){let k=R[V];for(let q in k)h(k[q].object),delete k[q];delete R[V]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;let R=i[y.id];for(let V in R){let k=R[V];for(let q in k)h(k[q].object),delete k[q];delete R[V]}delete i[y.id]}function A(y){for(let R in i){let V=i[R];if(V[y.id]===void 0)continue;let k=V[y.id];for(let q in k)h(k[q].object),delete k[q];delete V[y.id]}}function N(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Qp(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==qe&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let N=A===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==hi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fe&&!N)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:I,maxSamples:T}}function em(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ni,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,E=b*4,M=f.clippingState||null;l.value=M,M=h(g,d,E,p);for(let I=0;I!==E;++I)M[I]=e[I];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,M=p;E!==v;++E,M+=4)a.copy(u[E]).applyMatrix4(b,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function im(n){let t=new WeakMap;function e(a,o){return o===Fs?a.mapping=$n:o===co&&(a.mapping=Zn),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fs||o===co)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Bs(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ts=class extends ji{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vn=4,Ic=[.125,.215,.35,.446,.526,.582],mn=20,$a=new ts,Pc=new wt,Za=null,Ja=0,Ka=0,ja=!1,dn=(1+Math.sqrt(5))/2,Bn=1/dn,Lc=[new U(-dn,Bn,0),new U(dn,Bn,0),new U(-Bn,0,dn),new U(Bn,0,dn),new U(0,dn,-Bn),new U(0,dn,Bn),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Za,Ja,Ka),this._renderer.xr.enabled=ja,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$n||t.mapping===Zn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ee,minFilter:Ee,generateMipmaps:!1,type:fi,format:qe,colorSpace:os,depthBuffer:!1},s=Dc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nm(r)),this._blurMaterial=sm(r,t,e)}return s}_compileMaterial(t){let e=new At(this._lodPlanes[0],t);this._renderer.compile(e,$a)}_sceneToCubeUV(t,e,i,s){let o=new we(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Pc),h.toneMapping=xi,h.autoClear=!1;let p=new ei({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new At(new zi,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Pc),v=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):b===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let E=this._cubeSize;wr(s,b*E,f>2?E:0,E,E),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===$n||t.mapping===Zn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new At(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;wr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,$a)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lc[(s-r-1)%Lc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new At(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mn-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):mn;m>mn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mn}`);let f=[],b=0;for(let A=0;A<mn;++A){let N=A/v,S=Math.exp(-N*N/2);f.push(S),A===0?b+=S:A<m&&(b+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;let M=this._sizeLods[s],I=3*M*(s>E-Vn?s-E+Vn:0),T=4*(this._cubeSize-M);wr(e,I,T,3*M,2*M),l.setRenderTarget(e),l.render(u,$a)}};function nm(n){let t=[],e=[],i=[],s=n,r=n-Vn+1+Ic.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Vn?l=Ic[a-n+Vn-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,b=new Float32Array(v*g*p),E=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,N=T>2?0:-1,S=[A,N,0,A+2/3,N,0,A+2/3,N+1,0,A,N,0,A+2/3,N+1,0,A,N+1,0];b.set(S,v*g*T),E.set(d,m*g*T);let y=[T,T,T,T,T,T];M.set(y,f*g*T)}let I=new ge;I.setAttribute("position",new ne(b,v)),I.setAttribute("uv",new ne(E,m)),I.setAttribute("faceIndex",new ne(M,f)),t.push(I),s>Vn&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Dc(n,t,e){let i=new _e(n,t,e);return i.texture.mapping=Xr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function sm(n,t,e){let i=new Float32Array(mn),s=new U(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:mn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Uc(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Nc(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function bl(){return`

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
	`}function rm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Fs||l===co,h=l===$n||l===Zn;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new es(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new es(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function am(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ls("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function om(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let E=0,M=b.length;E<M;E+=3){let I=b[E+0],T=b[E+1],A=b[E+2];d.push(I,T,T,A,A,I)}}else if(g!==void 0){let b=g.array;v=g.version;for(let E=0,M=b.length/3-1;E<M;E+=3){let I=E+0,T=E+1,A=E+2;d.push(I,T,T,A,A,I)}}else return;let m=new(xh(d)?kr:zr)(d,1);m.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function lm(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),e.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function u(d,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*v[b];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function hm(n,t,e){let i=new WeakMap,s=new ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*I*4*u),A=new jn(T,M,I,u);A.type=Fe,A.needsUpdate=!0;let N=E*4;for(let y=0;y<u;y++){let R=m[y],V=f[y],k=b[y],q=M*I*4*y;for(let J=0;J<R.count;J++){let G=J*N;p===!0&&(s.fromBufferAttribute(R,J),T[q+G+0]=s.x,T[q+G+1]=s.y,T[q+G+2]=s.z,T[q+G+3]=0),g===!0&&(s.fromBufferAttribute(V,J),T[q+G+4]=s.x,T[q+G+5]=s.y,T[q+G+6]=s.z,T[q+G+7]=0),v===!0&&(s.fromBufferAttribute(k,J),T[q+G+8]=s.x,T[q+G+9]=s.y,T[q+G+10]=s.z,T[q+G+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Ft(M,I)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function um(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var yn=class extends Pe{constructor(t,e,i,s,r,a,o,l,c,h=Wn){if(h!==Wn&&h!==Kn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Wn&&(i=vn),i===void 0&&h===Kn&&(i=Jn),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xe,this.minFilter=l!==void 0?l:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bh=new Pe,Fc=new yn(1,1),Sh=new jn,wh=new Vo,Eh=new Br,Oc=[],zc=[],kc=new Float32Array(16),Bc=new Float32Array(9),Hc=new Float32Array(4);function ls(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Oc[s];if(r===void 0&&(r=new Float32Array(s),Oc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Me(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $r(n,t){let e=zc[t];e===void 0&&(e=new Int32Array(t),zc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function dm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2fv(this.addr,t),Me(e,t)}}function pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;n.uniform3fv(this.addr,t),Me(e,t)}}function mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4fv(this.addr,t),Me(e,t)}}function gm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;Hc.set(i),n.uniformMatrix2fv(this.addr,!1,Hc),Me(e,i)}}function vm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;Bc.set(i),n.uniformMatrix3fv(this.addr,!1,Bc),Me(e,i)}}function xm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;kc.set(i),n.uniformMatrix4fv(this.addr,!1,kc),Me(e,i)}}function _m(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2iv(this.addr,t),Me(e,t)}}function Mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3iv(this.addr,t),Me(e,t)}}function bm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4iv(this.addr,t),Me(e,t)}}function Sm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2uiv(this.addr,t),Me(e,t)}}function Em(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3uiv(this.addr,t),Me(e,t)}}function Tm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4uiv(this.addr,t),Me(e,t)}}function Am(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fc.compareFunction=Vs,r=Fc):r=bh,e.setTexture2D(t||r,s)}function Rm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wh,s)}function Cm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Eh,s)}function Im(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Sh,s)}function Pm(n){switch(n){case 5126:return dm;case 35664:return fm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return vm;case 35676:return xm;case 5124:case 35670:return _m;case 35667:case 35671:return ym;case 35668:case 35672:return Mm;case 35669:case 35673:return bm;case 5125:return Sm;case 36294:return wm;case 36295:return Em;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Im}}function Lm(n,t){n.uniform1fv(this.addr,t)}function Dm(n,t){let e=ls(t,this.size,2);n.uniform2fv(this.addr,e)}function Um(n,t){let e=ls(t,this.size,3);n.uniform3fv(this.addr,e)}function Nm(n,t){let e=ls(t,this.size,4);n.uniform4fv(this.addr,e)}function Fm(n,t){let e=ls(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Om(n,t){let e=ls(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zm(n,t){let e=ls(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function km(n,t){n.uniform1iv(this.addr,t)}function Bm(n,t){n.uniform2iv(this.addr,t)}function Hm(n,t){n.uniform3iv(this.addr,t)}function Vm(n,t){n.uniform4iv(this.addr,t)}function Gm(n,t){n.uniform1uiv(this.addr,t)}function Wm(n,t){n.uniform2uiv(this.addr,t)}function qm(n,t){n.uniform3uiv(this.addr,t)}function Xm(n,t){n.uniform4uiv(this.addr,t)}function Ym(n,t,e){let i=this.cache,s=t.length,r=$r(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bh,r[a])}function $m(n,t,e){let i=this.cache,s=t.length,r=$r(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wh,r[a])}function Zm(n,t,e){let i=this.cache,s=t.length,r=$r(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Eh,r[a])}function Jm(n,t,e){let i=this.cache,s=t.length,r=$r(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sh,r[a])}function Km(n){switch(n){case 5126:return Lm;case 35664:return Dm;case 35665:return Um;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Bm;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Gm;case 36294:return Wm;case 36295:return qm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Jm}}var Wo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pm(e.type)}},qo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Km(e.type)}},Xo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Qa=/(\w+)(\])?(\[|\.)?/g;function Vc(n,t){n.seq.push(t),n.map[t.id]=t}function jm(n,t,e){let i=n.name,s=i.length;for(Qa.lastIndex=0;;){let r=Qa.exec(i),a=Qa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vc(e,c===void 0?new Wo(o,n,t):new qo(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Xo(o),Vc(e,u)),e=u}}}var Xn=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);jm(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Gc(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Qm=37297,t0=0;function e0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Wc=new Lt;function i0(n){Vt._getMatrix(Wc,Vt.workingColorSpace,n);let t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(n)){case Yr:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qc(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+e0(n.getShaderSource(t),a)}else return s}function n0(n,t){let e=i0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function s0(n,t){let e;switch(t){case Ru:e="Linear";break;case Cu:e="Reinhard";break;case Iu:e="Cineon";break;case Pu:e="ACESFilmic";break;case Du:e="AgX";break;case Uu:e="Neutral";break;case Lu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Er=new U;function r0(){Vt.getLuminanceCoefficients(Er);let n=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function o0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function l0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ds(n){return n!==""}function Xc(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(n){return n.replace(c0,u0)}var h0=new Map;function u0(n,t){let e=Ct[t];if(e===void 0){let i=h0.get(t);if(i!==void 0)e=Ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Yo(e)}var d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(n){return n.replace(d0,f0)}function f0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zc(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function p0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function m0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $n:case Zn:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function g0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Zn:t="ENVMAP_MODE_REFRACTION";break}return t}function v0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case rh:t="ENVMAP_BLENDING_MULTIPLY";break;case Tu:t="ENVMAP_BLENDING_MIX";break;case Au:t="ENVMAP_BLENDING_ADD";break}return t}function x0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=p0(e),c=m0(e),h=g0(e),u=v0(e),d=x0(e),p=a0(e),g=o0(r),v=s.createProgram(),m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),f.length>0&&(f+=`
`)):(m=[Zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),f=[Zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Ct.tonemapping_pars_fragment:"",e.toneMapping!==xi?s0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,n0("linearToOutputTexel",e.outputColorSpace),r0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),a=Yo(a),a=Xc(a,e),a=Yc(a,e),o=Yo(o),o=Xc(o,e),o=Yc(o,e),a=$c(a),o=$c(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=b+m+a,M=b+f+o,I=Gc(s,s.VERTEX_SHADER,E),T=Gc(s,s.FRAGMENT_SHADER,M);s.attachShader(v,I),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(I).trim(),q=s.getShaderInfoLog(T).trim(),J=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,T);else{let Q=qc(s,I,"vertex"),H=qc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+Q+`
`+H)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||q==="")&&(G=!1);G&&(R.diagnostics={runnable:J,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:q,prefix:f}})}s.deleteShader(I),s.deleteShader(T),N=new Xn(s,v),S=l0(s,v)}let N;this.getUniforms=function(){return N===void 0&&A(this),N};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Qm)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=T,this}var y0=0,$o=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Zo(t),e.set(t,i)),i}},Zo=class{constructor(t){this.id=y0++,this.code=t,this.usedTimes=0}};function M0(n,t,e,i,s,r,a){let o=new Or,l=new $o,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,R,V,k){let q=V.fog,J=k.geometry,G=S.isMeshStandardMaterial?V.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),H=Q&&Q.mapping===Xr?Q.image.height:null,nt=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,_t=ct!==void 0?ct.length:0,Ut=0;J.morphAttributes.position!==void 0&&(Ut=1),J.morphAttributes.normal!==void 0&&(Ut=2),J.morphAttributes.color!==void 0&&(Ut=3);let Qt,X,tt,gt;if(nt){let Zt=vi[nt];Qt=Zt.vertexShader,X=Zt.fragmentShader}else Qt=S.vertexShader,X=S.fragmentShader,l.update(S),tt=l.getVertexShaderID(S),gt=l.getFragmentShaderID(S);let st=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Rt=k.isInstancedMesh===!0,Nt=k.isBatchedMesh===!0,he=!!S.map,Bt=!!S.matcap,me=!!Q,D=!!S.aoMap,Ke=!!S.lightMap,Ot=!!S.bumpMap,zt=!!S.normalMap,Mt=!!S.displacementMap,se=!!S.emissiveMap,yt=!!S.metalnessMap,w=!!S.roughnessMap,x=S.anisotropy>0,F=S.clearcoat>0,Y=S.dispersion>0,Z=S.iridescence>0,W=S.sheen>0,vt=S.transmission>0,rt=x&&!!S.anisotropyMap,ht=F&&!!S.clearcoatMap,Ht=F&&!!S.clearcoatNormalMap,K=F&&!!S.clearcoatRoughnessMap,ut=Z&&!!S.iridescenceMap,bt=Z&&!!S.iridescenceThicknessMap,Et=W&&!!S.sheenColorMap,dt=W&&!!S.sheenRoughnessMap,kt=!!S.specularMap,Dt=!!S.specularColorMap,te=!!S.specularIntensityMap,C=vt&&!!S.transmissionMap,it=vt&&!!S.thicknessMap,B=!!S.gradientMap,$=!!S.alphaMap,lt=S.alphaTest>0,at=!!S.alphaHash,It=!!S.extensions,fe=xi;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Re={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Qt,fragmentShader:X,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:gt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&k._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&k.instanceColor!==null,instancingMorph:Rt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:os,alphaToCoverage:!!S.alphaToCoverage,map:he,matcap:Bt,envMap:me,envMapMode:me&&Q.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:Ke,bumpMap:Ot,normalMap:zt,displacementMap:d&&Mt,emissiveMap:se,normalMapObjectSpace:zt&&S.normalMapType===zu,normalMapTangentSpace:zt&&S.normalMapType===gh,metalnessMap:yt,roughnessMap:w,anisotropy:x,anisotropyMap:rt,clearcoat:F,clearcoatMap:ht,clearcoatNormalMap:Ht,clearcoatRoughnessMap:K,dispersion:Y,iridescence:Z,iridescenceMap:ut,iridescenceThicknessMap:bt,sheen:W,sheenColorMap:Et,sheenRoughnessMap:dt,specularMap:kt,specularColorMap:Dt,specularIntensityMap:te,transmission:vt,transmissionMap:C,thicknessMap:it,gradientMap:B,opaque:S.transparent===!1&&S.blending===Gn&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:lt,alphaHash:at,combine:S.combine,mapUv:he&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:Ke&&v(S.lightMap.channel),bumpMapUv:Ot&&v(S.bumpMap.channel),normalMapUv:zt&&v(S.normalMap.channel),displacementMapUv:Mt&&v(S.displacementMap.channel),emissiveMapUv:se&&v(S.emissiveMap.channel),metalnessMapUv:yt&&v(S.metalnessMap.channel),roughnessMapUv:w&&v(S.roughnessMap.channel),anisotropyMapUv:rt&&v(S.anisotropyMap.channel),clearcoatMapUv:ht&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:dt&&v(S.sheenRoughnessMap.channel),specularMapUv:kt&&v(S.specularMap.channel),specularColorMapUv:Dt&&v(S.specularColorMap.channel),specularIntensityMapUv:te&&v(S.specularIntensityMap.channel),transmissionMapUv:C&&v(S.transmissionMap.channel),thicknessMapUv:it&&v(S.thicknessMap.channel),alphaMapUv:$&&v(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(zt||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!J.attributes.uv&&(he||$),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:St,skinning:k.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ut,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:he&&S.map.isVideoTexture===!0&&Vt.getTransfer(S.map.colorSpace)===Jt,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(S.emissiveMap.colorSpace)===Jt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ue,flipSided:S.side===Be,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function f(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)y.push(R),y.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(y,S),E(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function E(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let y=g[S.type],R;if(y){let V=vi[y];R=hd.clone(V.uniforms)}else R=S.uniforms;return R}function I(S,y){let R;for(let V=0,k=h.length;V<k;V++){let q=h[V];if(q.cacheKey===y){R=q,++R.usedTimes;break}}return R===void 0&&(R=new _0(n,y,S,r),h.push(R)),R}function T(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:I,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:N}}function b0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function S0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Jc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kc(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,p,g,v,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||S0),i.length>1&&i.sort(d||Jc),s.length>1&&s.sort(d||Jc)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function w0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Kc,n.set(i,[a])):s>=r.length?(a=new Kc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function E0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new wt};break;case"SpotLight":e={position:new U,direction:new U,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function T0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var A0=0;function R0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function C0(n){let t=new E0,e=T0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Wt,a=new Wt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,b=0,E=0,M=0,I=0,T=0,A=0;c.sort(R0);for(let S=0,y=c.length;S<y;S++){let R=c[S],V=R.color,k=R.intensity,q=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=V.r*k,u+=V.g*k,d+=V.b*k;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],k);A++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,H=e.get(R);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=R.shadow.matrix,b++}i.directional[p]=G,p++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(V).multiplyScalar(k),G.distance=q,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[v]=G;let Q=R.shadow;if(R.map&&(i.spotLightMap[I]=R.map,I++,Q.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=Q.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=J,M++}v++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(V).multiplyScalar(k),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=G,m++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let Q=R.shadow,H=e.get(R);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=R.shadow.matrix,E++}i.point[g]=G,g++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(k),G.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[f]=G,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.directionalLength!==p||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==m||N.hemiLength!==f||N.numDirectionalShadows!==b||N.numPointShadows!==E||N.numSpotShadows!==M||N.numSpotMaps!==I||N.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,N.directionalLength=p,N.pointLength=g,N.spotLength=v,N.rectAreaLength=m,N.hemiLength=f,N.numDirectionalShadows=b,N.numPointShadows=E,N.numSpotShadows=M,N.numSpotMaps=I,N.numLightProbes=A,i.version=A0++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let E=c[f];if(E.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(E.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function jc(n){let t=new C0(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function I0(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jc(n),t.set(s,[o])):r>=a.length?(o=new jc(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Jo=class extends _n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends _n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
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
}`;function D0(n,t,e){let i=new Hs,s=new Ft,r=new Ft,a=new ie,o=new Jo({depthPacking:Ou}),l=new Ko,c={},h=e.maxTextureSize,u={[_i]:Be,[Be]:_i,[ue]:ue},d=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:P0,fragmentShader:L0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new At(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sh;let f=this.type;this.render=function(T,A,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Ji),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let k=f!==Ui&&this.type===Ui,q=f===Ui&&this.type!==Ui;for(let J=0,G=T.length;J<G;J++){let Q=T[J],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let nt=H.getFrameExtents();if(s.multiply(nt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,H.mapSize.y=r.y)),H.map===null||k===!0||q===!0){let _t=this.type!==Ui?{minFilter:Xe,magFilter:Xe}:{};H.map!==null&&H.map.dispose(),H.map=new _e(s.x,s.y,_t),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let ct=H.getViewportCount();for(let _t=0;_t<ct;_t++){let Ut=H.getViewport(_t);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),V.viewport(a),H.updateMatrices(Q,_t),i=H.getFrustum(),M(A,N,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Ui&&b(H,N),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,R)};function b(T,A){let N=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _e(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,N,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,N,p,v,null)}function E(T,A,N,S){let y=null,R=N.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=N.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=y.uuid,k=A.uuid,q=c[V];q===void 0&&(q={},c[V]=q);let J=q[k];J===void 0&&(J=y.clone(),q[k]=J,A.addEventListener("dispose",I)),y=J}if(y.visible=A.visible,y.wireframe=A.wireframe,S===Ui?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=n.properties.get(y);V.light=N}return y}function M(T,A,N,S,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Ui)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld);let k=t.update(T),q=T.material;if(Array.isArray(q)){let J=k.groups;for(let G=0,Q=J.length;G<Q;G++){let H=J[G],nt=q[H.materialIndex];if(nt&&nt.visible){let ct=E(T,nt,S,y);T.onBeforeShadow(n,T,A,N,k,ct,H),n.renderBufferDirect(N,null,k,ct,T,H),T.onAfterShadow(n,T,A,N,k,ct,H)}}}else if(q.visible){let J=E(T,q,S,y);T.onBeforeShadow(n,T,A,N,k,J,null),n.renderBufferDirect(N,null,k,J,T,null),T.onAfterShadow(n,T,A,N,k,J,null)}}let V=T.children;for(let k=0,q=V.length;k<q;k++)M(V[k],A,N,S,y)}function I(T){T.target.removeEventListener("dispose",I);for(let N in c){let S=c[N],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var U0={[io]:no,[so]:oo,[ro]:lo,[Yn]:ao,[no]:io,[oo]:so,[lo]:ro,[ao]:Yn};function N0(n,t){function e(){let C=!1,it=new ie,B=null,$=new ie(0,0,0,0);return{setMask:function(lt){B!==lt&&!C&&(n.colorMask(lt,lt,lt,lt),B=lt)},setLocked:function(lt){C=lt},setClear:function(lt,at,It,fe,Re){Re===!0&&(lt*=fe,at*=fe,It*=fe),it.set(lt,at,It,fe),$.equals(it)===!1&&(n.clearColor(lt,at,It,fe),$.copy(it))},reset:function(){C=!1,B=null,$.set(-1,0,0,0)}}}function i(){let C=!1,it=!1,B=null,$=null,lt=null;return{setReversed:function(at){if(it!==at){let It=t.get("EXT_clip_control");it?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);let fe=lt;lt=null,this.setClear(fe)}it=at},getReversed:function(){return it},setTest:function(at){at?st(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(at){B!==at&&!C&&(n.depthMask(at),B=at)},setFunc:function(at){if(it&&(at=U0[at]),$!==at){switch(at){case io:n.depthFunc(n.NEVER);break;case no:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case Yn:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case ao:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=at}},setLocked:function(at){C=at},setClear:function(at){lt!==at&&(it&&(at=1-at),n.clearDepth(at),lt=at)},reset:function(){C=!1,B=null,$=null,lt=null,it=!1}}}function s(){let C=!1,it=null,B=null,$=null,lt=null,at=null,It=null,fe=null,Re=null;return{setTest:function(Zt){C||(Zt?st(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(Zt){it!==Zt&&!C&&(n.stencilMask(Zt),it=Zt)},setFunc:function(Zt,si,Ai){(B!==Zt||$!==si||lt!==Ai)&&(n.stencilFunc(Zt,si,Ai),B=Zt,$=si,lt=Ai)},setOp:function(Zt,si,Ai){(at!==Zt||It!==si||fe!==Ai)&&(n.stencilOp(Zt,si,Ai),at=Zt,It=si,fe=Ai)},setLocked:function(Zt){C=Zt},setClear:function(Zt){Re!==Zt&&(n.clearStencil(Zt),Re=Zt)},reset:function(){C=!1,it=null,B=null,$=null,lt=null,at=null,It=null,fe=null,Re=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,b=null,E=null,M=null,I=null,T=null,A=new wt(0,0,0),N=0,S=!1,y=null,R=null,V=null,k=null,q=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=Q>=2);let nt=null,ct={},_t=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),Qt=new ie().fromArray(_t),X=new ie().fromArray(Ut);function tt(C,it,B,$){let lt=new Uint8Array(4),at=n.createTexture();n.bindTexture(C,at),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<B;It++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(it+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return at}let gt={};gt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),gt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),gt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(n.DEPTH_TEST),a.setFunc(Yn),Ot(!1),zt(tc),st(n.CULL_FACE),D(Ji);function st(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function St(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Rt(C,it){return u[C]!==it?(n.bindFramebuffer(C,it),u[C]=it,C===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=it),C===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=it),!0):!1}function Nt(C,it){let B=p,$=!1;if(C){B=d.get(it),B===void 0&&(B=[],d.set(it,B));let lt=C.textures;if(B.length!==lt.length||B[0]!==n.COLOR_ATTACHMENT0){for(let at=0,It=lt.length;at<It;at++)B[at]=n.COLOR_ATTACHMENT0+at;B.length=lt.length,$=!0}}else B[0]!==n.BACK&&(B[0]=n.BACK,$=!0);$&&n.drawBuffers(B)}function he(C){return g!==C?(n.useProgram(C),g=C,!0):!1}let Bt={[fn]:n.FUNC_ADD,[hu]:n.FUNC_SUBTRACT,[uu]:n.FUNC_REVERSE_SUBTRACT};Bt[du]=n.MIN,Bt[fu]=n.MAX;let me={[pu]:n.ZERO,[ml]:n.ONE,[mu]:n.SRC_COLOR,[eo]:n.SRC_ALPHA,[Mu]:n.SRC_ALPHA_SATURATE,[_u]:n.DST_COLOR,[vu]:n.DST_ALPHA,[gu]:n.ONE_MINUS_SRC_COLOR,[Ns]:n.ONE_MINUS_SRC_ALPHA,[yu]:n.ONE_MINUS_DST_COLOR,[xu]:n.ONE_MINUS_DST_ALPHA,[bu]:n.CONSTANT_COLOR,[Su]:n.ONE_MINUS_CONSTANT_COLOR,[wu]:n.CONSTANT_ALPHA,[Eu]:n.ONE_MINUS_CONSTANT_ALPHA};function D(C,it,B,$,lt,at,It,fe,Re,Zt){if(C===Ji){v===!0&&(St(n.BLEND),v=!1);return}if(v===!1&&(st(n.BLEND),v=!0),C!==pl){if(C!==m||Zt!==S){if((f!==fn||M!==fn)&&(n.blendEquation(n.FUNC_ADD),f=fn,M=fn),Zt)switch(C){case Gn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ec:n.blendFunc(n.ONE,n.ONE);break;case ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Gn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ec:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}b=null,E=null,I=null,T=null,A.set(0,0,0),N=0,m=C,S=Zt}return}lt=lt||it,at=at||B,It=It||$,(it!==f||lt!==M)&&(n.blendEquationSeparate(Bt[it],Bt[lt]),f=it,M=lt),(B!==b||$!==E||at!==I||It!==T)&&(n.blendFuncSeparate(me[B],me[$],me[at],me[It]),b=B,E=$,I=at,T=It),(fe.equals(A)===!1||Re!==N)&&(n.blendColor(fe.r,fe.g,fe.b,Re),A.copy(fe),N=Re),m=C,S=!1}function Ke(C,it){C.side===ue?St(n.CULL_FACE):st(n.CULL_FACE);let B=C.side===Be;it&&(B=!B),Ot(B),C.blending===Gn&&C.transparent===!1?D(Ji):D(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let $=C.stencilWrite;o.setTest($),$&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),se(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(C){y!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),y=C)}function zt(C){C!==lu?(st(n.CULL_FACE),C!==R&&(C===tc?n.cullFace(n.BACK):C===cu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),R=C}function Mt(C){C!==V&&(G&&n.lineWidth(C),V=C)}function se(C,it,B){C?(st(n.POLYGON_OFFSET_FILL),(k!==it||q!==B)&&(n.polygonOffset(it,B),k=it,q=B)):St(n.POLYGON_OFFSET_FILL)}function yt(C){C?st(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function w(C){C===void 0&&(C=n.TEXTURE0+J-1),nt!==C&&(n.activeTexture(C),nt=C)}function x(C,it,B){B===void 0&&(nt===null?B=n.TEXTURE0+J-1:B=nt);let $=ct[B];$===void 0&&($={type:void 0,texture:void 0},ct[B]=$),($.type!==C||$.texture!==it)&&(nt!==B&&(n.activeTexture(B),nt=B),n.bindTexture(C,it||gt[C]),$.type=C,$.texture=it)}function F(){let C=ct[nt];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function W(){try{n.texSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function vt(){try{n.texSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ht(){try{n.texStorage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{n.texStorage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ut(){try{n.texImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function bt(){try{n.texImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Et(C){Qt.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Qt.copy(C))}function dt(C){X.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),X.copy(C))}function kt(C,it){let B=c.get(it);B===void 0&&(B=new WeakMap,c.set(it,B));let $=B.get(C);$===void 0&&($=n.getUniformBlockIndex(it,C.name),B.set(C,$))}function Dt(C,it){let $=c.get(it).get(C);l.get(it)!==$&&(n.uniformBlockBinding(it,$,C.__bindingPointIndex),l.set(it,$))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,ct={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,b=null,E=null,M=null,I=null,T=null,A=new wt(0,0,0),N=0,S=!1,y=null,R=null,V=null,k=null,q=null,Qt.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:St,bindFramebuffer:Rt,drawBuffers:Nt,useProgram:he,setBlending:D,setMaterial:Ke,setFlipSided:Ot,setCullFace:zt,setLineWidth:Mt,setPolygonOffset:se,setScissorTest:yt,activeTexture:w,bindTexture:x,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:Z,texImage2D:ut,texImage3D:bt,updateUBOMapping:kt,uniformBlockBinding:Dt,texStorage2D:Ht,texStorage3D:K,texSubImage2D:W,texSubImage3D:vt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:Et,viewport:dt,reset:te}}function Qc(n,t,e,i){let s=F0(i);switch(e){case hh:return n*t;case dh:return n*t;case fh:return n*t*2;case En:return n*t/s.components*s.byteLength;case _l:return n*t/s.components*s.byteLength;case ph:return n*t*2/s.components*s.byteLength;case yl:return n*t*2/s.components*s.byteLength;case uh:return n*t*3/s.components*s.byteLength;case qe:return n*t*4/s.components*s.byteLength;case Ml:return n*t*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Pr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fo:case mo:return Math.max(n,16)*Math.max(t,8)/4;case uo:case po:return Math.max(n,8)*Math.max(t,8)/2;case go:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case bo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case So:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Co:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Io:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Po:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Lr:case Do:case Uo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mh:case No:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fo:case Oo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(n){switch(n){case hi:case oh:return{byteLength:1,components:1};case zs:case lh:case fi:return{byteLength:2,components:1};case vl:case xl:return{byteLength:2,components:4};case vn:case gl:case Fe:return{byteLength:4,components:1};case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function O0(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):Nr("canvas")}function v(w,x,F){let Y=1,Z=yt(w);if((Z.width>F||Z.height>F)&&(Y=F/Math.max(Z.width,Z.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let W=Math.floor(Y*Z.width),vt=Math.floor(Y*Z.height);u===void 0&&(u=g(W,vt));let rt=x?g(W,vt):u;return rt.width=W,rt.height=vt,rt.getContext("2d").drawImage(w,0,0,W,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+W+"x"+vt+")."),rt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){n.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(w,x,F,Y,Z=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let W=x;if(x===n.RED&&(F===n.FLOAT&&(W=n.R32F),F===n.HALF_FLOAT&&(W=n.R16F),F===n.UNSIGNED_BYTE&&(W=n.R8)),x===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.R8UI),F===n.UNSIGNED_SHORT&&(W=n.R16UI),F===n.UNSIGNED_INT&&(W=n.R32UI),F===n.BYTE&&(W=n.R8I),F===n.SHORT&&(W=n.R16I),F===n.INT&&(W=n.R32I)),x===n.RG&&(F===n.FLOAT&&(W=n.RG32F),F===n.HALF_FLOAT&&(W=n.RG16F),F===n.UNSIGNED_BYTE&&(W=n.RG8)),x===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RG8UI),F===n.UNSIGNED_SHORT&&(W=n.RG16UI),F===n.UNSIGNED_INT&&(W=n.RG32UI),F===n.BYTE&&(W=n.RG8I),F===n.SHORT&&(W=n.RG16I),F===n.INT&&(W=n.RG32I)),x===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RGB8UI),F===n.UNSIGNED_SHORT&&(W=n.RGB16UI),F===n.UNSIGNED_INT&&(W=n.RGB32UI),F===n.BYTE&&(W=n.RGB8I),F===n.SHORT&&(W=n.RGB16I),F===n.INT&&(W=n.RGB32I)),x===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),F===n.UNSIGNED_INT&&(W=n.RGBA32UI),F===n.BYTE&&(W=n.RGBA8I),F===n.SHORT&&(W=n.RGBA16I),F===n.INT&&(W=n.RGBA32I)),x===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),x===n.RGBA){let vt=Z?Yr:Vt.getTransfer(Y);F===n.FLOAT&&(W=n.RGBA32F),F===n.HALF_FLOAT&&(W=n.RGBA16F),F===n.UNSIGNED_BYTE&&(W=vt===Jt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function M(w,x){let F;return w?x===null||x===vn||x===Jn?F=n.DEPTH24_STENCIL8:x===Fe?F=n.DEPTH32F_STENCIL8:x===zs&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===vn||x===Jn?F=n.DEPTH_COMPONENT24:x===Fe?F=n.DEPTH_COMPONENT32F:x===zs&&(F=n.DEPTH_COMPONENT16),F}function I(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Xe&&w.minFilter!==Ee?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function T(w){let x=w.target;x.removeEventListener("dispose",T),N(x),x.isVideoTexture&&h.delete(x)}function A(w){let x=w.target;x.removeEventListener("dispose",A),y(x)}function N(w){let x=i.get(w);if(x.__webglInit===void 0)return;let F=w.source,Y=d.get(F);if(Y){let Z=Y[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(w),Object.keys(Y).length===0&&d.delete(F)}i.remove(w)}function S(w){let x=i.get(w);n.deleteTexture(x.__webglTexture);let F=w.source,Y=d.get(F);delete Y[x.__cacheKey],a.memory.textures--}function y(w){let x=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let Z=0;Z<x.__webglFramebuffer[Y].length;Z++)n.deleteFramebuffer(x.__webglFramebuffer[Y][Z]);else n.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)n.deleteFramebuffer(x.__webglFramebuffer[Y]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=w.textures;for(let Y=0,Z=F.length;Y<Z;Y++){let W=i.get(F[Y]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove(F[Y])}i.remove(w)}let R=0;function V(){R=0}function k(){let w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function q(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function J(w,x){let F=i.get(w);if(w.isVideoTexture&&Mt(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){let Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,w,x);return}}e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+x)}function G(w,x){let F=i.get(w);if(w.version>0&&F.__version!==w.version){X(F,w,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+x)}function Q(w,x){let F=i.get(w);if(w.version>0&&F.__version!==w.version){X(F,w,x);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+x)}function H(w,x){let F=i.get(w);if(w.version>0&&F.__version!==w.version){tt(F,w,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+x)}let nt={[Os]:n.REPEAT,[gn]:n.CLAMP_TO_EDGE,[ho]:n.MIRRORED_REPEAT},ct={[Xe]:n.NEAREST,[Nu]:n.NEAREST_MIPMAP_NEAREST,[rr]:n.NEAREST_MIPMAP_LINEAR,[Ee]:n.LINEAR,[wa]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},_t={[ku]:n.NEVER,[qu]:n.ALWAYS,[Bu]:n.LESS,[Vs]:n.LEQUAL,[Hu]:n.EQUAL,[Wu]:n.GEQUAL,[Vu]:n.GREATER,[Gu]:n.NOTEQUAL};function Ut(w,x){if(x.type===Fe&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ee||x.magFilter===wa||x.magFilter===rr||x.magFilter===ci||x.minFilter===Ee||x.minFilter===wa||x.minFilter===rr||x.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,nt[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,nt[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,nt[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ct[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,_t[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Xe||x.minFilter!==rr&&x.minFilter!==ci||x.type===Fe&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Qt(w,x){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",T));let Y=x.source,Z=d.get(Y);Z===void 0&&(Z={},d.set(Y,Z));let W=q(x);if(W!==w.__cacheKey){Z[W]===void 0&&(Z[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Z[W].usedTimes++;let vt=Z[w.__cacheKey];vt!==void 0&&(Z[w.__cacheKey].usedTimes--,vt.usedTimes===0&&S(x)),w.__cacheKey=W,w.__webglTexture=Z[W].texture}return F}function X(w,x,F){let Y=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=n.TEXTURE_3D);let Z=Qt(w,x),W=x.source;e.bindTexture(Y,w.__webglTexture,n.TEXTURE0+F);let vt=i.get(W);if(W.version!==vt.__version||Z===!0){e.activeTexture(n.TEXTURE0+F);let rt=Vt.getPrimaries(Vt.workingColorSpace),ht=x.colorSpace===Zi?null:Vt.getPrimaries(x.colorSpace),Ht=x.colorSpace===Zi||rt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let K=v(x.image,!1,s.maxTextureSize);K=se(x,K);let ut=r.convert(x.format,x.colorSpace),bt=r.convert(x.type),Et=E(x.internalFormat,ut,bt,x.colorSpace,x.isVideoTexture);Ut(Y,x);let dt,kt=x.mipmaps,Dt=x.isVideoTexture!==!0,te=vt.__version===void 0||Z===!0,C=W.dataReady,it=I(x,K);if(x.isDepthTexture)Et=M(x.format===Kn,x.type),te&&(Dt?e.texStorage2D(n.TEXTURE_2D,1,Et,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,Et,K.width,K.height,0,ut,bt,null));else if(x.isDataTexture)if(kt.length>0){Dt&&te&&e.texStorage2D(n.TEXTURE_2D,it,Et,kt[0].width,kt[0].height);for(let B=0,$=kt.length;B<$;B++)dt=kt[B],Dt?C&&e.texSubImage2D(n.TEXTURE_2D,B,0,0,dt.width,dt.height,ut,bt,dt.data):e.texImage2D(n.TEXTURE_2D,B,Et,dt.width,dt.height,0,ut,bt,dt.data);x.generateMipmaps=!1}else Dt?(te&&e.texStorage2D(n.TEXTURE_2D,it,Et,K.width,K.height),C&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,K.width,K.height,ut,bt,K.data)):e.texImage2D(n.TEXTURE_2D,0,Et,K.width,K.height,0,ut,bt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Dt&&te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,Et,kt[0].width,kt[0].height,K.depth);for(let B=0,$=kt.length;B<$;B++)if(dt=kt[B],x.format!==qe)if(ut!==null)if(Dt){if(C)if(x.layerUpdates.size>0){let lt=Qc(dt.width,dt.height,x.format,x.type);for(let at of x.layerUpdates){let It=dt.data.subarray(at*lt/dt.data.BYTES_PER_ELEMENT,(at+1)*lt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,at,dt.width,dt.height,1,ut,It)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,dt.width,dt.height,K.depth,ut,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,B,Et,dt.width,dt.height,K.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?C&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,dt.width,dt.height,K.depth,ut,bt,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,B,Et,dt.width,dt.height,K.depth,0,ut,bt,dt.data)}else{Dt&&te&&e.texStorage2D(n.TEXTURE_2D,it,Et,kt[0].width,kt[0].height);for(let B=0,$=kt.length;B<$;B++)dt=kt[B],x.format!==qe?ut!==null?Dt?C&&e.compressedTexSubImage2D(n.TEXTURE_2D,B,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,B,Et,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?C&&e.texSubImage2D(n.TEXTURE_2D,B,0,0,dt.width,dt.height,ut,bt,dt.data):e.texImage2D(n.TEXTURE_2D,B,Et,dt.width,dt.height,0,ut,bt,dt.data)}else if(x.isDataArrayTexture)if(Dt){if(te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,Et,K.width,K.height,K.depth),C)if(x.layerUpdates.size>0){let B=Qc(K.width,K.height,x.format,x.type);for(let $ of x.layerUpdates){let lt=K.data.subarray($*B/K.data.BYTES_PER_ELEMENT,($+1)*B/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,K.width,K.height,1,ut,bt,lt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,bt,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,K.width,K.height,K.depth,0,ut,bt,K.data);else if(x.isData3DTexture)Dt?(te&&e.texStorage3D(n.TEXTURE_3D,it,Et,K.width,K.height,K.depth),C&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,bt,K.data)):e.texImage3D(n.TEXTURE_3D,0,Et,K.width,K.height,K.depth,0,ut,bt,K.data);else if(x.isFramebufferTexture){if(te)if(Dt)e.texStorage2D(n.TEXTURE_2D,it,Et,K.width,K.height);else{let B=K.width,$=K.height;for(let lt=0;lt<it;lt++)e.texImage2D(n.TEXTURE_2D,lt,Et,B,$,0,ut,bt,null),B>>=1,$>>=1}}else if(kt.length>0){if(Dt&&te){let B=yt(kt[0]);e.texStorage2D(n.TEXTURE_2D,it,Et,B.width,B.height)}for(let B=0,$=kt.length;B<$;B++)dt=kt[B],Dt?C&&e.texSubImage2D(n.TEXTURE_2D,B,0,0,ut,bt,dt):e.texImage2D(n.TEXTURE_2D,B,Et,ut,bt,dt);x.generateMipmaps=!1}else if(Dt){if(te){let B=yt(K);e.texStorage2D(n.TEXTURE_2D,it,Et,B.width,B.height)}C&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,bt,K)}else e.texImage2D(n.TEXTURE_2D,0,Et,ut,bt,K);m(x)&&f(Y),vt.__version=W.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function tt(w,x,F){if(x.image.length!==6)return;let Y=Qt(w,x),Z=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+F);let W=i.get(Z);if(Z.version!==W.__version||Y===!0){e.activeTexture(n.TEXTURE0+F);let vt=Vt.getPrimaries(Vt.workingColorSpace),rt=x.colorSpace===Zi?null:Vt.getPrimaries(x.colorSpace),ht=x.colorSpace===Zi||vt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Ht=x.isCompressedTexture||x.image[0].isCompressedTexture,K=x.image[0]&&x.image[0].isDataTexture,ut=[];for(let $=0;$<6;$++)!Ht&&!K?ut[$]=v(x.image[$],!0,s.maxCubemapSize):ut[$]=K?x.image[$].image:x.image[$],ut[$]=se(x,ut[$]);let bt=ut[0],Et=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),kt=E(x.internalFormat,Et,dt,x.colorSpace),Dt=x.isVideoTexture!==!0,te=W.__version===void 0||Y===!0,C=Z.dataReady,it=I(x,bt);Ut(n.TEXTURE_CUBE_MAP,x);let B;if(Ht){Dt&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,it,kt,bt.width,bt.height);for(let $=0;$<6;$++){B=ut[$].mipmaps;for(let lt=0;lt<B.length;lt++){let at=B[lt];x.format!==qe?Et!==null?Dt?C&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,at.width,at.height,Et,at.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,kt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?C&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,at.width,at.height,Et,dt,at.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,kt,at.width,at.height,0,Et,dt,at.data)}}}else{if(B=x.mipmaps,Dt&&te){B.length>0&&it++;let $=yt(ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,it,kt,$.width,$.height)}for(let $=0;$<6;$++)if(K){Dt?C&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ut[$].width,ut[$].height,Et,dt,ut[$].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,kt,ut[$].width,ut[$].height,0,Et,dt,ut[$].data);for(let lt=0;lt<B.length;lt++){let It=B[lt].image[$].image;Dt?C&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,It.width,It.height,Et,dt,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,kt,It.width,It.height,0,Et,dt,It.data)}}else{Dt?C&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Et,dt,ut[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,kt,Et,dt,ut[$]);for(let lt=0;lt<B.length;lt++){let at=B[lt];Dt?C&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,Et,dt,at.image[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,kt,Et,dt,at.image[$])}}}m(x)&&f(n.TEXTURE_CUBE_MAP),W.__version=Z.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function gt(w,x,F,Y,Z,W){let vt=r.convert(F.format,F.colorSpace),rt=r.convert(F.type),ht=E(F.internalFormat,vt,rt,F.colorSpace),Ht=i.get(x),K=i.get(F);if(K.__renderTarget=x,!Ht.__hasExternalTextures){let ut=Math.max(1,x.width>>W),bt=Math.max(1,x.height>>W);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,W,ht,ut,bt,x.depth,0,vt,rt,null):e.texImage2D(Z,W,ht,ut,bt,0,vt,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),zt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Z,K.__webglTexture,0,Ot(x)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Z,K.__webglTexture,W),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(w,x,F){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){let Y=x.depthTexture,Z=Y&&Y.isDepthTexture?Y.type:null,W=M(x.stencilBuffer,Z),vt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=Ot(x);zt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,W,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,W,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,W,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,w)}else{let Y=x.textures;for(let Z=0;Z<Y.length;Z++){let W=Y[Z],vt=r.convert(W.format,W.colorSpace),rt=r.convert(W.type),ht=E(W.internalFormat,vt,rt,W.colorSpace),Ht=Ot(x);F&&zt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,ht,x.width,x.height):zt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht,ht,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ht,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let Z=Y.__webglTexture,W=Ot(x);if(x.depthTexture.format===Wn)zt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(x.depthTexture.format===Kn)zt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Rt(w){let x=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",Z)};Y.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=Y}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");St(x.__webglFramebuffer,w)}else if(F){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=n.createRenderbuffer(),st(x.__webglDepthbuffer[Y],w,!1);else{let Z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,W)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),st(x.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Z)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(w,x,F){let Y=i.get(w);x!==void 0&&gt(Y.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Rt(w)}function he(w){let x=w.texture,F=i.get(w),Y=i.get(x);w.addEventListener("dispose",A);let Z=w.textures,W=w.isWebGLCubeRenderTarget===!0,vt=Z.length>1;if(vt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=x.version,a.memory.textures++),W){F.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[rt]=[];for(let ht=0;ht<x.mipmaps.length;ht++)F.__webglFramebuffer[rt][ht]=n.createFramebuffer()}else F.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)F.__webglFramebuffer[rt]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(vt)for(let rt=0,ht=Z.length;rt<ht;rt++){let Ht=i.get(Z[rt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&zt(w)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let rt=0;rt<Z.length;rt++){let ht=Z[rt];F.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[rt]);let Ht=r.convert(ht.format,ht.colorSpace),K=r.convert(ht.type),ut=E(ht.internalFormat,Ht,K,ht.colorSpace,w.isXRRenderTarget===!0),bt=Ot(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,ut,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,F.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),st(F.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Ut(n.TEXTURE_CUBE_MAP,x);for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)gt(F.__webglFramebuffer[rt][ht],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else gt(F.__webglFramebuffer[rt],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(x)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let rt=0,ht=Z.length;rt<ht;rt++){let Ht=Z[rt],K=i.get(Ht);e.bindTexture(n.TEXTURE_2D,K.__webglTexture),Ut(n.TEXTURE_2D,Ht),gt(F.__webglFramebuffer,w,Ht,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,0),m(Ht)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(rt=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Ut(rt,x),x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)gt(F.__webglFramebuffer[ht],w,x,n.COLOR_ATTACHMENT0,rt,ht);else gt(F.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,rt,0);m(x)&&f(rt),e.unbindTexture()}w.depthBuffer&&Rt(w)}function Bt(w){let x=w.textures;for(let F=0,Y=x.length;F<Y;F++){let Z=x[F];if(m(Z)){let W=b(w),vt=i.get(Z).__webglTexture;e.bindTexture(W,vt),f(W),e.unbindTexture()}}}let me=[],D=[];function Ke(w){if(w.samples>0){if(zt(w)===!1){let x=w.textures,F=w.width,Y=w.height,Z=n.COLOR_BUFFER_BIT,W=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(w),rt=x.length>1;if(rt)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[ht]);let Ht=i.get(x[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ht,0)}n.blitFramebuffer(0,0,F,Y,0,0,F,Y,Z,n.NEAREST),l===!0&&(me.length=0,D.length=0,me.push(n.COLOR_ATTACHMENT0+ht),w.depthBuffer&&w.resolveDepthBuffer===!1&&(me.push(W),D.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,vt.__webglColorRenderbuffer[ht]);let Ht=i.get(x[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Ot(w){return Math.min(s.maxSamples,w.samples)}function zt(w){let x=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Mt(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function se(w,x){let F=w.colorSpace,Y=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==os&&F!==Zi&&(Vt.getTransfer(F)===Jt?(Y!==qe||Z!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function yt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=V,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=Nt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=zt}function z0(n,t){function e(i,s=Zi){let r,a=Vt.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return n.BYTE;if(i===lh)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===gl)return n.INT;if(i===vn)return n.UNSIGNED_INT;if(i===Fe)return n.FLOAT;if(i===fi)return n.HALF_FLOAT;if(i===hh)return n.ALPHA;if(i===uh)return n.RGB;if(i===qe)return n.RGBA;if(i===dh)return n.LUMINANCE;if(i===fh)return n.LUMINANCE_ALPHA;if(i===Wn)return n.DEPTH_COMPONENT;if(i===Kn)return n.DEPTH_STENCIL;if(i===En)return n.RED;if(i===_l)return n.RED_INTEGER;if(i===ph)return n.RG;if(i===yl)return n.RG_INTEGER;if(i===Ml)return n.RGBA_INTEGER;if(i===Rr||i===Cr||i===Ir||i===Pr)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uo||i===fo||i===po||i===mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===go||i===vo||i===xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===go||i===vo)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_o||i===yo||i===Mo||i===bo||i===So||i===wo||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===Io||i===Po||i===Lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_o)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===So)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===To)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ro)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Co)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Io)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Po)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lr||i===Do||i===Uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Lr)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mh||i===No||i===Fo||i===Oo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var jo=class extends we{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xe=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},k0={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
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

}`,Qo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Pe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new de({vertexShader:B0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new Oe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tl=class extends Ki{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=new Qo,m=e.getContextAttributes(),f=null,b=null,E=[],M=[],I=new Ft,T=null,A=new we;A.viewport=new ie;let N=new we;N.viewport=new ie;let S=[A,N],y=new jo,R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=E[X];return tt===void 0&&(tt=new Us,E[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=E[X];return tt===void 0&&(tt=new Us,E[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=E[X];return tt===void 0&&(tt=new Us,E[X]=tt),tt.getHandSpace()};function k(X){let tt=M.indexOf(X.inputSource);if(tt===-1)return;let gt=E[tt];gt!==void 0&&(gt.update(X.inputSource,X.frame,c||a),gt.dispatchEvent({type:X.type,data:X.inputSource}))}function q(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",J);for(let X=0;X<E.length;X++){let tt=M[X];tt!==null&&(M[X]=null,E[X].disconnect(tt))}R=null,V=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,b=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",q),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new _e(p.framebufferWidth,p.framebufferHeight,{format:qe,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,gt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Kn:Wn,gt=m.stencil?Jn:vn);let St={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new _e(d.textureWidth,d.textureHeight,{format:qe,type:hi,depthTexture:new yn(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(X){for(let tt=0;tt<X.removed.length;tt++){let gt=X.removed[tt],st=M.indexOf(gt);st>=0&&(M[st]=null,E[st].disconnect(gt))}for(let tt=0;tt<X.added.length;tt++){let gt=X.added[tt],st=M.indexOf(gt);if(st===-1){for(let Rt=0;Rt<E.length;Rt++)if(Rt>=M.length){M.push(gt),st=Rt;break}else if(M[Rt]===null){M[Rt]=gt,st=Rt;break}if(st===-1)break}let St=E[st];St&&St.connect(gt)}}let G=new U,Q=new U;function H(X,tt,gt){G.setFromMatrixPosition(tt.matrixWorld),Q.setFromMatrixPosition(gt.matrixWorld);let st=G.distanceTo(Q),St=tt.projectionMatrix.elements,Rt=gt.projectionMatrix.elements,Nt=St[14]/(St[10]-1),he=St[14]/(St[10]+1),Bt=(St[9]+1)/St[5],me=(St[9]-1)/St[5],D=(St[8]-1)/St[0],Ke=(Rt[8]+1)/Rt[0],Ot=Nt*D,zt=Nt*Ke,Mt=st/(-D+Ke),se=Mt*-D;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(se),X.translateZ(Mt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),St[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let yt=Nt+Mt,w=he+Mt,x=Ot-se,F=zt+(st-se),Y=Bt*he/w*yt,Z=me*he/w*yt;X.projectionMatrix.makePerspective(x,F,Y,Z,yt,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function nt(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,gt=X.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),y.near=N.near=A.near=tt,y.far=N.far=A.far=gt,(R!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,V=y.far),A.layers.mask=X.layers.mask|2,N.layers.mask=X.layers.mask|4,y.layers.mask=A.layers.mask|N.layers.mask;let st=X.parent,St=y.cameras;nt(y,st);for(let Rt=0;Rt<St.length;Rt++)nt(St[Rt],st);St.length===2?H(y,A,N):y.projectionMatrix.copy(A.projectionMatrix),ct(X,y,st)};function ct(X,tt,gt){gt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(gt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ko*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let _t=null;function Ut(X,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){let gt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let st=!1;gt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Rt=0;Rt<gt.length;Rt++){let Nt=gt[Rt],he=null;if(p!==null)he=p.getViewport(Nt);else{let me=u.getViewSubImage(d,Nt);he=me.viewport,Rt===0&&(t.setRenderTargetTextures(b,me.colorTexture,d.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(b))}let Bt=S[Rt];Bt===void 0&&(Bt=new we,Bt.layers.enable(Rt),Bt.viewport=new ie,S[Rt]=Bt),Bt.matrix.fromArray(Nt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Nt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(he.x,he.y,he.width,he.height),Rt===0&&(y.matrix.copy(Bt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Bt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let Rt=u.getDepthInformation(gt[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,s.renderState)}}for(let gt=0;gt<E.length;gt++){let st=M[gt],St=E[gt];st!==null&&St!==void 0&&St.update(st,tt,c||a)}_t&&_t(X,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Qt=new Mh;Qt.setAnimationLoop(Ut),this.setAnimationLoop=function(X){_t=X},this.dispose=function(){}}},un=new ti,V0=new Wt;function G0(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,yh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,E,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Be&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Be&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),E=b.envMap,M=b.envMapRotation;E&&(m.envMap.value=E,un.copy(M),un.x*=-1,un.y*=-1,un.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(un.y*=-1,un.z*=-1),m.envMapRotation.value.setFromMatrix4(V0.makeRotationFromEuler(un)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=E*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Be&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W0(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,E){let M=E.program;i.uniformBlockBinding(b,M)}function c(b,E){let M=s[b.id];M===void 0&&(g(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",m));let I=E.program;i.updateUBOMapping(b,I);let T=t.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function h(b){let E=u();b.__bindingPointIndex=E;let M=n.createBuffer(),I=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,I,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,M),M}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let E=s[b.id],M=b.uniforms,I=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let T=0,A=M.length;T<A;T++){let N=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,y=N.length;S<y;S++){let R=N[S];if(p(R,T,S,I)===!0){let V=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],q=0;for(let J=0;J<k.length;J++){let G=k[J],Q=v(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,V+q,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,q),q+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,E,M,I){let T=b.value,A=E+"_"+M;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let N=I[A];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return I[A]=T,!0}else if(N.equals(T)===!1)return N.copy(T),!0}return!1}function g(b){let E=b.uniforms,M=0,I=16;for(let A=0,N=E.length;A<N;A++){let S=Array.isArray(E[A])?E[A]:[E[A]];for(let y=0,R=S.length;y<R;y++){let V=S[y],k=Array.isArray(V.value)?V.value:[V.value];for(let q=0,J=k.length;q<J;q++){let G=k[q],Q=v(G),H=M%I,nt=H%Q.boundary,ct=H+nt;M+=nt,ct!==0&&I-ct<Q.storage&&(M+=I-ct),V.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=Q.storage}}}let T=M%I;return T>0&&(M+=I-T),b.__size=M,b.__cache={},this}function v(b){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){let E=b.target;E.removeEventListener("dispose",m);let M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Hr=class{constructor(t={}){let{canvas:e=Yu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,b=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oe,this.toneMapping=xi,this.toneMappingExposure=1;let M=this,I=!1,T=0,A=0,N=null,S=-1,y=null,R=new ie,V=new ie,k=null,q=new wt(0),J=0,G=e.width,Q=e.height,H=1,nt=null,ct=null,_t=new ie(0,0,G,Q),Ut=new ie(0,0,G,Q),Qt=!1,X=new Hs,tt=!1,gt=!1,st=new Wt,St=new Wt,Rt=new U,Nt=new ie,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function me(){return N===null?H:1}let D=i;function Ke(_,P){return e.getContext(_,P)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",at,!1),D===null){let P="webgl2";if(D=Ke(P,_),D===null)throw Ke(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ot,zt,Mt,se,yt,w,x,F,Y,Z,W,vt,rt,ht,Ht,K,ut,bt,Et,dt,kt,Dt,te,C;function it(){Ot=new am(D),Ot.init(),Dt=new z0(D,Ot),zt=new tm(D,Ot,t,Dt),Mt=new N0(D,Ot),zt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),se=new cm(D),yt=new b0,w=new O0(D,Ot,Mt,yt,zt,Dt,se),x=new im(M),F=new rm(M),Y=new md(D),te=new jp(D,Y),Z=new om(D,Y,se,te),W=new um(D,Z,Y,se),Et=new hm(D,zt,w),K=new em(yt),vt=new M0(M,x,F,Ot,zt,te,K),rt=new G0(M,yt),ht=new w0,Ht=new I0(Ot),bt=new Kp(M,x,F,Mt,W,p,l),ut=new D0(M,W,zt),C=new W0(D,se,zt,Mt),dt=new Qp(D,Ot,se),kt=new lm(D,Ot,se),se.programs=vt.programs,M.capabilities=zt,M.extensions=Ot,M.properties=yt,M.renderLists=ht,M.shadowMap=ut,M.state=Mt,M.info=se}it();let B=new tl(M,D);this.xr=B,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let _=Ot.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ot.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(_){_!==void 0&&(H=_,this.setSize(G,Q,!1))},this.getSize=function(_){return _.set(G,Q)},this.setSize=function(_,P,O=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=_,Q=P,e.width=Math.floor(_*H),e.height=Math.floor(P*H),O===!0&&(e.style.width=_+"px",e.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(G*H,Q*H).floor()},this.setDrawingBufferSize=function(_,P,O){G=_,Q=P,H=O,e.width=Math.floor(_*O),e.height=Math.floor(P*O),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(R)},this.getViewport=function(_){return _.copy(_t)},this.setViewport=function(_,P,O,z){_.isVector4?_t.set(_.x,_.y,_.z,_.w):_t.set(_,P,O,z),Mt.viewport(R.copy(_t).multiplyScalar(H).round())},this.getScissor=function(_){return _.copy(Ut)},this.setScissor=function(_,P,O,z){_.isVector4?Ut.set(_.x,_.y,_.z,_.w):Ut.set(_,P,O,z),Mt.scissor(V.copy(Ut).multiplyScalar(H).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(_){Mt.setScissorTest(Qt=_)},this.setOpaqueSort=function(_){nt=_},this.setTransparentSort=function(_){ct=_},this.getClearColor=function(_){return _.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(_=!0,P=!0,O=!0){let z=0;if(_){let L=!1;if(N!==null){let j=N.texture.format;L=j===Ml||j===yl||j===_l}if(L){let j=N.texture.type,ot=j===hi||j===vn||j===zs||j===Jn||j===vl||j===xl,ft=bt.getClearColor(),pt=bt.getClearAlpha(),Tt=ft.r,Pt=ft.g,mt=ft.b;ot?(g[0]=Tt,g[1]=Pt,g[2]=mt,g[3]=pt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Tt,v[1]=Pt,v[2]=mt,v[3]=pt,D.clearBufferiv(D.COLOR,0,v))}else z|=D.COLOR_BUFFER_BIT}P&&(z|=D.DEPTH_BUFFER_BIT),O&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),Ht.dispose(),yt.dispose(),x.dispose(),F.dispose(),W.dispose(),te.dispose(),C.dispose(),vt.dispose(),B.dispose(),B.removeEventListener("sessionstart",Xl),B.removeEventListener("sessionend",Yl),rn.stop()};function $(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let _=se.autoReset,P=ut.enabled,O=ut.autoUpdate,z=ut.needsUpdate,L=ut.type;it(),se.autoReset=_,ut.enabled=P,ut.autoUpdate=O,ut.needsUpdate=z,ut.type=L}function at(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function It(_){let P=_.target;P.removeEventListener("dispose",It),fe(P)}function fe(_){Re(_),yt.remove(_)}function Re(_){let P=yt.get(_).programs;P!==void 0&&(P.forEach(function(O){vt.releaseProgram(O)}),_.isShaderMaterial&&vt.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,O,z,L,j){P===null&&(P=he);let ot=L.isMesh&&L.matrixWorld.determinant()<0,ft=ru(_,P,O,z,L);Mt.setMaterial(z,ot);let pt=O.index,Tt=1;if(z.wireframe===!0){if(pt=Z.getWireframeAttribute(O),pt===void 0)return;Tt=2}let Pt=O.drawRange,mt=O.attributes.position,Gt=Pt.start*Tt,ee=(Pt.start+Pt.count)*Tt;j!==null&&(Gt=Math.max(Gt,j.start*Tt),ee=Math.min(ee,(j.start+j.count)*Tt)),pt!==null?(Gt=Math.max(Gt,0),ee=Math.min(ee,pt.count)):mt!=null&&(Gt=Math.max(Gt,0),ee=Math.min(ee,mt.count));let re=ee-Gt;if(re<0||re===1/0)return;te.setup(L,z,ft,O,pt);let ze,qt=dt;if(pt!==null&&(ze=Y.get(pt),qt=kt,qt.setIndex(ze)),L.isMesh)z.wireframe===!0?(Mt.setLineWidth(z.wireframeLinewidth*me()),qt.setMode(D.LINES)):qt.setMode(D.TRIANGLES);else if(L.isLine){let xt=z.linewidth;xt===void 0&&(xt=1),Mt.setLineWidth(xt*me()),L.isLineSegments?qt.setMode(D.LINES):L.isLineLoop?qt.setMode(D.LINE_LOOP):qt.setMode(D.LINE_STRIP)}else L.isPoints?qt.setMode(D.POINTS):L.isSprite&&qt.setMode(D.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)qt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))qt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let xt=L._multiDrawStarts,Ri=L._multiDrawCounts,Xt=L._multiDrawCount,ri=pt?Y.get(pt).bytesPerElement:1,Tn=yt.get(z).currentProgram.getUniforms();for(let Ve=0;Ve<Xt;Ve++)Tn.setValue(D,"_gl_DrawID",Ve),qt.render(xt[Ve]/ri,Ri[Ve])}else if(L.isInstancedMesh)qt.renderInstances(Gt,re,L.count);else if(O.isInstancedBufferGeometry){let xt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ri=Math.min(O.instanceCount,xt);qt.renderInstances(Gt,re,Ri)}else qt.render(Gt,re)};function Zt(_,P,O){_.transparent===!0&&_.side===ue&&_.forceSinglePass===!1?(_.side=Be,_.needsUpdate=!0,sr(_,P,O),_.side=_i,_.needsUpdate=!0,sr(_,P,O),_.side=ue):sr(_,P,O)}this.compile=function(_,P,O=null){O===null&&(O=_),f=Ht.get(O),f.init(P),E.push(f),O.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(f.pushLight(L),L.castShadow&&f.pushShadow(L))}),_!==O&&_.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(f.pushLight(L),L.castShadow&&f.pushShadow(L))}),f.setupLights();let z=new Set;return _.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let j=L.material;if(j)if(Array.isArray(j))for(let ot=0;ot<j.length;ot++){let ft=j[ot];Zt(ft,O,L),z.add(ft)}else Zt(j,O,L),z.add(j)}),E.pop(),f=null,z},this.compileAsync=function(_,P,O=null){let z=this.compile(_,P,O);return new Promise(L=>{function j(){if(z.forEach(function(ot){yt.get(ot).currentProgram.isReady()&&z.delete(ot)}),z.size===0){L(_);return}setTimeout(j,10)}Ot.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let si=null;function Ai(_){si&&si(_)}function Xl(){rn.stop()}function Yl(){rn.start()}let rn=new Mh;rn.setAnimationLoop(Ai),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(_){si=_,B.setAnimationLoop(_),_===null?rn.stop():rn.start()},B.addEventListener("sessionstart",Xl),B.addEventListener("sessionend",Yl),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(P),P=B.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,P,N),f=Ht.get(_,E.length),f.init(P),E.push(f),St.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),X.setFromProjectionMatrix(St),gt=this.localClippingEnabled,tt=K.init(this.clippingPlanes,gt),m=ht.get(_,b.length),m.init(),b.push(m),B.enabled===!0&&B.isPresenting===!0){let j=M.xr.getDepthSensingMesh();j!==null&&Sa(j,P,-1/0,M.sortObjects)}Sa(_,P,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(nt,ct),Bt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Bt&&bt.addToRenderList(m,_),this.info.render.frame++,tt===!0&&K.beginShadows();let O=f.state.shadowsArray;ut.render(O,_,P),tt===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,L=m.transmissive;if(f.setupLights(),P.isArrayCamera){let j=P.cameras;if(L.length>0)for(let ot=0,ft=j.length;ot<ft;ot++){let pt=j[ot];Zl(z,L,_,pt)}Bt&&bt.render(_);for(let ot=0,ft=j.length;ot<ft;ot++){let pt=j[ot];$l(m,_,pt,pt.viewport)}}else L.length>0&&Zl(z,L,_,P),Bt&&bt.render(_),$l(m,_,P);N!==null&&(w.updateMultisampleRenderTarget(N),w.updateRenderTargetMipmap(N)),_.isScene===!0&&_.onAfterRender(M,_,P),te.resetDefaultState(),S=-1,y=null,E.pop(),E.length>0?(f=E[E.length-1],tt===!0&&K.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Sa(_,P,O,z){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)O=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)f.pushLight(_),_.castShadow&&f.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||X.intersectsSprite(_)){z&&Nt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(St);let ot=W.update(_),ft=_.material;ft.visible&&m.push(_,ot,ft,O,Nt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||X.intersectsObject(_))){let ot=W.update(_),ft=_.material;if(z&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Nt.copy(_.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Nt.copy(ot.boundingSphere.center)),Nt.applyMatrix4(_.matrixWorld).applyMatrix4(St)),Array.isArray(ft)){let pt=ot.groups;for(let Tt=0,Pt=pt.length;Tt<Pt;Tt++){let mt=pt[Tt],Gt=ft[mt.materialIndex];Gt&&Gt.visible&&m.push(_,ot,Gt,O,Nt.z,mt)}}else ft.visible&&m.push(_,ot,ft,O,Nt.z,null)}}let j=_.children;for(let ot=0,ft=j.length;ot<ft;ot++)Sa(j[ot],P,O,z)}function $l(_,P,O,z){let L=_.opaque,j=_.transmissive,ot=_.transparent;f.setupLightsView(O),tt===!0&&K.setGlobalState(M.clippingPlanes,O),z&&Mt.viewport(R.copy(z)),L.length>0&&nr(L,P,O),j.length>0&&nr(j,P,O),ot.length>0&&nr(ot,P,O),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Zl(_,P,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new _e(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?fi:hi,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let j=f.state.transmissionRenderTarget[z.id],ot=z.viewport||R;j.setSize(ot.z,ot.w);let ft=M.getRenderTarget();M.setRenderTarget(j),M.getClearColor(q),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear(),Bt&&bt.render(O);let pt=M.toneMapping;M.toneMapping=xi;let Tt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),tt===!0&&K.setGlobalState(M.clippingPlanes,z),nr(_,O,z),w.updateMultisampleRenderTarget(j),w.updateRenderTargetMipmap(j),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let mt=0,Gt=P.length;mt<Gt;mt++){let ee=P[mt],re=ee.object,ze=ee.geometry,qt=ee.material,xt=ee.group;if(qt.side===ue&&re.layers.test(z.layers)){let Ri=qt.side;qt.side=Be,qt.needsUpdate=!0,Jl(re,O,z,ze,qt,xt),qt.side=Ri,qt.needsUpdate=!0,Pt=!0}}Pt===!0&&(w.updateMultisampleRenderTarget(j),w.updateRenderTargetMipmap(j))}M.setRenderTarget(ft),M.setClearColor(q,J),Tt!==void 0&&(z.viewport=Tt),M.toneMapping=pt}function nr(_,P,O){let z=P.isScene===!0?P.overrideMaterial:null;for(let L=0,j=_.length;L<j;L++){let ot=_[L],ft=ot.object,pt=ot.geometry,Tt=z===null?ot.material:z,Pt=ot.group;ft.layers.test(O.layers)&&Jl(ft,P,O,pt,Tt,Pt)}}function Jl(_,P,O,z,L,j){_.onBeforeRender(M,P,O,z,L,j),_.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),L.onBeforeRender(M,P,O,z,_,j),L.transparent===!0&&L.side===ue&&L.forceSinglePass===!1?(L.side=Be,L.needsUpdate=!0,M.renderBufferDirect(O,P,z,L,_,j),L.side=_i,L.needsUpdate=!0,M.renderBufferDirect(O,P,z,L,_,j),L.side=ue):M.renderBufferDirect(O,P,z,L,_,j),_.onAfterRender(M,P,O,z,L,j)}function sr(_,P,O){P.isScene!==!0&&(P=he);let z=yt.get(_),L=f.state.lights,j=f.state.shadowsArray,ot=L.state.version,ft=vt.getParameters(_,L.state,j,P,O),pt=vt.getProgramCacheKey(ft),Tt=z.programs;z.environment=_.isMeshStandardMaterial?P.environment:null,z.fog=P.fog,z.envMap=(_.isMeshStandardMaterial?F:x).get(_.envMap||z.environment),z.envMapRotation=z.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,Tt===void 0&&(_.addEventListener("dispose",It),Tt=new Map,z.programs=Tt);let Pt=Tt.get(pt);if(Pt!==void 0){if(z.currentProgram===Pt&&z.lightsStateVersion===ot)return jl(_,ft),Pt}else ft.uniforms=vt.getUniforms(_),_.onBeforeCompile(ft,M),Pt=vt.acquireProgram(ft,pt),Tt.set(pt,Pt),z.uniforms=ft.uniforms;let mt=z.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(mt.clippingPlanes=K.uniform),jl(_,ft),z.needsLights=ou(_),z.lightsStateVersion=ot,z.needsLights&&(mt.ambientLightColor.value=L.state.ambient,mt.lightProbe.value=L.state.probe,mt.directionalLights.value=L.state.directional,mt.directionalLightShadows.value=L.state.directionalShadow,mt.spotLights.value=L.state.spot,mt.spotLightShadows.value=L.state.spotShadow,mt.rectAreaLights.value=L.state.rectArea,mt.ltc_1.value=L.state.rectAreaLTC1,mt.ltc_2.value=L.state.rectAreaLTC2,mt.pointLights.value=L.state.point,mt.pointLightShadows.value=L.state.pointShadow,mt.hemisphereLights.value=L.state.hemi,mt.directionalShadowMap.value=L.state.directionalShadowMap,mt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,mt.spotShadowMap.value=L.state.spotShadowMap,mt.spotLightMatrix.value=L.state.spotLightMatrix,mt.spotLightMap.value=L.state.spotLightMap,mt.pointShadowMap.value=L.state.pointShadowMap,mt.pointShadowMatrix.value=L.state.pointShadowMatrix),z.currentProgram=Pt,z.uniformsList=null,Pt}function Kl(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=Xn.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function jl(_,P){let O=yt.get(_);O.outputColorSpace=P.outputColorSpace,O.batching=P.batching,O.batchingColor=P.batchingColor,O.instancing=P.instancing,O.instancingColor=P.instancingColor,O.instancingMorph=P.instancingMorph,O.skinning=P.skinning,O.morphTargets=P.morphTargets,O.morphNormals=P.morphNormals,O.morphColors=P.morphColors,O.morphTargetsCount=P.morphTargetsCount,O.numClippingPlanes=P.numClippingPlanes,O.numIntersection=P.numClipIntersection,O.vertexAlphas=P.vertexAlphas,O.vertexTangents=P.vertexTangents,O.toneMapping=P.toneMapping}function ru(_,P,O,z,L){P.isScene!==!0&&(P=he),w.resetTextureUnits();let j=P.fog,ot=z.isMeshStandardMaterial?P.environment:null,ft=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:os,pt=(z.isMeshStandardMaterial?F:x).get(z.envMap||ot),Tt=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Pt=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),mt=!!O.morphAttributes.position,Gt=!!O.morphAttributes.normal,ee=!!O.morphAttributes.color,re=xi;z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(re=M.toneMapping);let ze=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,qt=ze!==void 0?ze.length:0,xt=yt.get(z),Ri=f.state.lights;if(tt===!0&&(gt===!0||_!==y)){let je=_===y&&z.id===S;K.setState(z,_,je)}let Xt=!1;z.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==Ri.state.version||xt.outputColorSpace!==ft||L.isBatchedMesh&&xt.batching===!1||!L.isBatchedMesh&&xt.batching===!0||L.isBatchedMesh&&xt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&xt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&xt.instancing===!1||!L.isInstancedMesh&&xt.instancing===!0||L.isSkinnedMesh&&xt.skinning===!1||!L.isSkinnedMesh&&xt.skinning===!0||L.isInstancedMesh&&xt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&xt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&xt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&xt.instancingMorph===!1&&L.morphTexture!==null||xt.envMap!==pt||z.fog===!0&&xt.fog!==j||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==K.numPlanes||xt.numIntersection!==K.numIntersection)||xt.vertexAlphas!==Tt||xt.vertexTangents!==Pt||xt.morphTargets!==mt||xt.morphNormals!==Gt||xt.morphColors!==ee||xt.toneMapping!==re||xt.morphTargetsCount!==qt)&&(Xt=!0):(Xt=!0,xt.__version=z.version);let ri=xt.currentProgram;Xt===!0&&(ri=sr(z,P,L));let Tn=!1,Ve=!1,Ss=!1,ae=ri.getUniforms(),gi=xt.uniforms;if(Mt.useProgram(ri.program)&&(Tn=!0,Ve=!0,Ss=!0),z.id!==S&&(S=z.id,Ve=!0),Tn||y!==_){Mt.buffers.depth.getReversed()?(st.copy(_.projectionMatrix),Zu(st),Ju(st),ae.setValue(D,"projectionMatrix",st)):ae.setValue(D,"projectionMatrix",_.projectionMatrix),ae.setValue(D,"viewMatrix",_.matrixWorldInverse);let Hi=ae.map.cameraPosition;Hi!==void 0&&Hi.setValue(D,Rt.setFromMatrixPosition(_.matrixWorld)),zt.logarithmicDepthBuffer&&ae.setValue(D,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ae.setValue(D,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,Ve=!0,Ss=!0)}if(L.isSkinnedMesh){ae.setOptional(D,L,"bindMatrix"),ae.setOptional(D,L,"bindMatrixInverse");let je=L.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),ae.setValue(D,"boneTexture",je.boneTexture,w))}L.isBatchedMesh&&(ae.setOptional(D,L,"batchingTexture"),ae.setValue(D,"batchingTexture",L._matricesTexture,w),ae.setOptional(D,L,"batchingIdTexture"),ae.setValue(D,"batchingIdTexture",L._indirectTexture,w),ae.setOptional(D,L,"batchingColorTexture"),L._colorsTexture!==null&&ae.setValue(D,"batchingColorTexture",L._colorsTexture,w));let ws=O.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&Et.update(L,O,ri),(Ve||xt.receiveShadow!==L.receiveShadow)&&(xt.receiveShadow=L.receiveShadow,ae.setValue(D,"receiveShadow",L.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(gi.envMap.value=pt,gi.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&P.environment!==null&&(gi.envMapIntensity.value=P.environmentIntensity),Ve&&(ae.setValue(D,"toneMappingExposure",M.toneMappingExposure),xt.needsLights&&au(gi,Ss),j&&z.fog===!0&&rt.refreshFogUniforms(gi,j),rt.refreshMaterialUniforms(gi,z,H,Q,f.state.transmissionRenderTarget[_.id]),Xn.upload(D,Kl(xt),gi,w)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Xn.upload(D,Kl(xt),gi,w),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ae.setValue(D,"center",L.center),ae.setValue(D,"modelViewMatrix",L.modelViewMatrix),ae.setValue(D,"normalMatrix",L.normalMatrix),ae.setValue(D,"modelMatrix",L.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let je=z.uniformsGroups;for(let Hi=0,Vi=je.length;Hi<Vi;Hi++){let Ql=je[Hi];C.update(Ql,ri),C.bind(Ql,ri)}}return ri}function au(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function ou(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(_,P,O){yt.get(_.texture).__webglTexture=P,yt.get(_.depthTexture).__webglTexture=O;let z=yt.get(_);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=O===void 0,z.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,P){let O=yt.get(_);O.__webglFramebuffer=P,O.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(_,P=0,O=0){N=_,T=P,A=O;let z=!0,L=null,j=!1,ot=!1;if(_){let pt=yt.get(_);if(pt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(D.FRAMEBUFFER,null),z=!1;else if(pt.__webglFramebuffer===void 0)w.setupRenderTarget(_);else if(pt.__hasExternalTextures)w.rebindTextures(_,yt.get(_.texture).__webglTexture,yt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let mt=_.depthTexture;if(pt.__boundDepthTexture!==mt){if(mt!==null&&yt.has(mt)&&(_.width!==mt.image.width||_.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(_)}}let Tt=_.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(ot=!0);let Pt=yt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Pt[P])?L=Pt[P][O]:L=Pt[P],j=!0):_.samples>0&&w.useMultisampledRTT(_)===!1?L=yt.get(_).__webglMultisampledFramebuffer:Array.isArray(Pt)?L=Pt[O]:L=Pt,R.copy(_.viewport),V.copy(_.scissor),k=_.scissorTest}else R.copy(_t).multiplyScalar(H).floor(),V.copy(Ut).multiplyScalar(H).floor(),k=Qt;if(Mt.bindFramebuffer(D.FRAMEBUFFER,L)&&z&&Mt.drawBuffers(_,L),Mt.viewport(R),Mt.scissor(V),Mt.setScissorTest(k),j){let pt=yt.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,pt.__webglTexture,O)}else if(ot){let pt=yt.get(_.texture),Tt=P||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,pt.__webglTexture,O||0,Tt)}S=-1},this.readRenderTargetPixels=function(_,P,O,z,L,j,ot){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=yt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){Mt.bindFramebuffer(D.FRAMEBUFFER,ft);try{let pt=_.texture,Tt=pt.format,Pt=pt.type;if(!zt.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-z&&O>=0&&O<=_.height-L&&D.readPixels(P,O,z,L,Dt.convert(Tt),Dt.convert(Pt),j)}finally{let pt=N!==null?yt.get(N).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(_,P,O,z,L,j,ot){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=yt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){let pt=_.texture,Tt=pt.format,Pt=pt.type;if(!zt.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=_.width-z&&O>=0&&O<=_.height-L){Mt.bindFramebuffer(D.FRAMEBUFFER,ft);let mt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,mt),D.bufferData(D.PIXEL_PACK_BUFFER,j.byteLength,D.STREAM_READ),D.readPixels(P,O,z,L,Dt.convert(Tt),Dt.convert(Pt),0);let Gt=N!==null?yt.get(N).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,Gt);let ee=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await $u(D,ee,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,mt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,j),D.deleteBuffer(mt),D.deleteSync(ee),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,P=null,O=0){_.isTexture!==!0&&(Ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,_=arguments[1]);let z=Math.pow(2,-O),L=Math.floor(_.image.width*z),j=Math.floor(_.image.height*z),ot=P!==null?P.x:0,ft=P!==null?P.y:0;w.setTexture2D(_,0),D.copyTexSubImage2D(D.TEXTURE_2D,O,0,0,ot,ft,L,j),Mt.unbindTexture()},this.copyTextureToTexture=function(_,P,O=null,z=null,L=0){_.isTexture!==!0&&(Ls("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,_=arguments[1],P=arguments[2],L=arguments[3]||0,O=null);let j,ot,ft,pt,Tt,Pt,mt,Gt,ee,re=_.isCompressedTexture?_.mipmaps[L]:_.image;O!==null?(j=O.max.x-O.min.x,ot=O.max.y-O.min.y,ft=O.isBox3?O.max.z-O.min.z:1,pt=O.min.x,Tt=O.min.y,Pt=O.isBox3?O.min.z:0):(j=re.width,ot=re.height,ft=re.depth||1,pt=0,Tt=0,Pt=0),z!==null?(mt=z.x,Gt=z.y,ee=z.z):(mt=0,Gt=0,ee=0);let ze=Dt.convert(P.format),qt=Dt.convert(P.type),xt;P.isData3DTexture?(w.setTexture3D(P,0),xt=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(w.setTexture2DArray(P,0),xt=D.TEXTURE_2D_ARRAY):(w.setTexture2D(P,0),xt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let Ri=D.getParameter(D.UNPACK_ROW_LENGTH),Xt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ri=D.getParameter(D.UNPACK_SKIP_PIXELS),Tn=D.getParameter(D.UNPACK_SKIP_ROWS),Ve=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,re.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,re.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,pt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pt);let Ss=_.isDataArrayTexture||_.isData3DTexture,ae=P.isDataArrayTexture||P.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let gi=yt.get(_),ws=yt.get(P),je=yt.get(gi.__renderTarget),Hi=yt.get(ws.__renderTarget);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,je.__webglFramebuffer),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Vi=0;Vi<ft;Vi++)Ss&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(_).__webglTexture,L,Pt+Vi),_.isDepthTexture?(ae&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(P).__webglTexture,L,ee+Vi),D.blitFramebuffer(pt,Tt,j,ot,mt,Gt,j,ot,D.DEPTH_BUFFER_BIT,D.NEAREST)):ae?D.copyTexSubImage3D(xt,L,mt,Gt,ee+Vi,pt,Tt,j,ot):D.copyTexSubImage2D(xt,L,mt,Gt,ee+Vi,pt,Tt,j,ot);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ae?_.isDataTexture||_.isData3DTexture?D.texSubImage3D(xt,L,mt,Gt,ee,j,ot,ft,ze,qt,re.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(xt,L,mt,Gt,ee,j,ot,ft,ze,re.data):D.texSubImage3D(xt,L,mt,Gt,ee,j,ot,ft,ze,qt,re):_.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,L,mt,Gt,j,ot,ze,qt,re.data):_.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,L,mt,Gt,re.width,re.height,ze,re.data):D.texSubImage2D(D.TEXTURE_2D,L,mt,Gt,j,ot,ze,qt,re);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ri),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ri),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ve),L===0&&P.generateMipmaps&&D.generateMipmap(xt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(_,P,O=null,z=null,L=0){return _.isTexture!==!0&&(Ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,z=arguments[1]||null,_=arguments[2],P=arguments[3],L=arguments[4]||0),Ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,P,O,z,L)},this.initRenderTarget=function(_){yt.get(_).__webglFramebuffer===void 0&&w.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?w.setTextureCube(_,0):_.isData3DTexture?w.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?w.setTexture2DArray(_,0):w.setTexture2D(_,0),Mt.unbindTexture()},this.resetState=function(){T=0,A=0,N=null,Mt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};var Mi=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Mn=class extends Pe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Xe,h=Xe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=class extends ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hn=new Wt,th=new Wt,Tr=[],eh=new Ye,q0=new Wt,Is=new At,Ps=new xn,Qi=class extends At{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,q0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ye),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hn),eh.copy(t.boundingBox).applyMatrix4(Hn),this.boundingBox.union(eh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hn),Ps.copy(t.boundingSphere).applyMatrix4(Hn),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(i),t.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hn),th.multiplyMatrices(i,Hn),Is.matrixWorld=th,Is.raycast(t,Tr);for(let a=0,o=Tr.length;a<o;a++){let l=Tr[a];l.instanceId=r,l.object=this,e.push(l)}Tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mn(new Float32Array(s*this.count),s,this.count,En,Fe));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var He=class extends Pe{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vr=class n extends ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ns=class n extends ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){let b=[],E=f/i,M=0;f===0&&a===0?M=.5/e:f===i&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let T=I/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+E*o),u.y=t*Math.cos(a+E*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+E*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+M,1-E),b.push(c++)}h.push(b)}for(let f=0;f<i;f++)for(let b=0;b<e;b++){let E=h[f][b+1],M=h[f][b],I=h[f+1][b],T=h[f+1][b+1];(f!==0||a>0)&&p.push(E,M,T),(f!==i-1||l<Math.PI)&&p.push(M,I,T)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ui=class extends _n{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bn=class extends ui{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ar(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function X0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ss=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends ss{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rc:r=t,o=2*e-i;break;case ac:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:a=t,l=2*i-e;break;case ac:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,E=(-1-p)*m+(1.5+p)*v+.5*g,M=p*m-p*v;for(let I=0;I!==o;++I)r[I]=f*a[h+I]+b*a[c+I]+E*a[l+I]+M*a[u+I];return r}},il=class extends ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},nl=class extends ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&X0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=zo;var Sn=class extends di{constructor(t,e,i){super(t,e,i)}};Sn.prototype.ValueTypeName="bool";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=Dr;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends di{};sl.prototype.ValueTypeName="color";var rl=class extends di{};rl.prototype.ValueTypeName="number";var al=class extends ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)yi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gr=class extends di{InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends di{constructor(t,e,i){super(t,e,i)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=Dr;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends di{};ol.prototype.ValueTypeName="vector";var ll=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Y0=new ll,cl=class{constructor(t){this.manager=t!==void 0?t:Y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},rs=class extends Wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},to=new Wt,ih=new U,nh=new U,hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ih.setFromMatrixPosition(t.matrixWorld),e.position.copy(ih),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),to.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(to),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(to)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ul=class extends hl{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qr=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Sl="\\[\\]\\.:\\/",$0=new RegExp("["+Sl+"]","g"),wl="[^"+Sl+"]",Z0="[^"+Sl.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",wl),K0=/(WCOD+)?/.source.replace("WCOD",Z0),j0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),tg=new RegExp("^"+J0+K0+j0+Q0+"$"),eg=["material","materials","bones","map"],dl=class{constructor(t,e,i){let s=i||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($0,"")}static parseTrackName(t){let e=tg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=dl;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Le=.016666666666666666,Th=8,Yt={top:40,accel:19,brake:46,reverse:9,drag:7,steer:1.45,steerLow:2.3,driftBase:.85,driftAdd:1.05,first:11,rest:2.6,back:15,settle:26,help:2.6,helpGrip:.7,offroad:.52,kerb:.97,radius:1.22,gravity:24,bolt:.32,maxBolts:10},ii={top:56,accel:70,pad:1.05,leap:1.5,start:1.2,draft:.9,trick:.8,nitro:1.5},cs={levels:[.8,1.75,2.9],boosts:[.55,1,1.7],minSpeed:15,hop:2.1},hs={spin:1.15,safe:2.2,keep:.25,bolts:3,rescue:2.2},$e={roll:1.1,boxBack:2.2,tyreSpeed:66,tyreLife:7,tyreBounces:5,hornetSpeed:62,hornetLife:12,oilLife:45,airbag:9,hornRadius:15,cometTime:4.6,cometTop:66},El={oil:[34,9,0],airbag:[26,11,3],tyre:[22,20,6],horn:[10,10,5],nitro:[8,24,18],hornet:[0,20,20],nitro3:[0,6,28],comet:[0,0,20]},Zr={easy:{speed:.865,react:1.6,drift:.5,band:.06,aggro:.35,label:"Easy"},normal:{speed:.965,react:.9,drift:.85,band:.05,aggro:.7,label:"Normal"},hard:{speed:1.012,react:.45,drift:1,band:.045,aggro:1,label:"Hard"}},Jr={laps:3,countdown:3.9,points:[15,12,10,8,6,4,2,1]};var Ws=[[-118,0,3,8.5],[0,0,3,9],[112,-2,3,9],[172,-22,4,8.5],[202,-72,7.5,8],[182,-126,12.5,7.5],[124,-146,17,7.5],[72,-138,20,7.5],[32,-164,23,7.5],[20,-214,26.5,7.5],[-26,-244,29,8],[-76,-224,30,8],[-98,-176,29,7.5],[-142,-150,28,7.5],[-192,-168,28.5,8],[-244,-188,27,8],[-298,-164,23,8],[-332,-106,18,8],[-346,-42,13,8],[-338,14,9.5,8.5],[-302,42,7.5,9],[-250,44,5,9.5],[-198,36,3.6,9.5],[-154,10,3,9]],ig=2,ng=(n,t,e,i,s)=>.5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s),De=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function sg(){let n=[],t=Ws.length;for(let i=0;i<t;i++)for(let s=0;s<64;s++){let r=[Ws[(i+t-1)%t],Ws[i],Ws[(i+1)%t],Ws[(i+2)%t]];n.push([0,1,2,3].map(a=>ng(r[0][a],r[1][a],r[2][a],r[3][a],s/64)))}let e=[0];for(let i=1;i<=n.length;i++){let s=n[i-1],r=n[i%n.length];e.push(e[i-1]+Math.hypot(r[0]-s[0],r[1]-s[1]))}return{fine:n,at:e,len:e[n.length]}}var Kr=class{constructor(){let{fine:t,at:e,len:i}=sg(),s=Math.round(i/ig);this.n=s,this.len=i,this.step=i/s;for(let r of["x","z","y","half","tx","tz","curve","bank","wallL","wallR","line"])this[r]=new Float32Array(s);for(let r=0,a=0;r<s;r++){let o=r*this.step;for(;e[a+1]<o;)a++;let l=t[a],c=t[(a+1)%t.length],h=(o-e[a])/(e[a+1]-e[a]);this.x[r]=l[0]+(c[0]-l[0])*h,this.z[r]=l[1]+(c[1]-l[1])*h,this.y[r]=l[2]+(c[2]-l[2])*h,this.half[r]=l[3]+(c[3]-l[3])*h}this.shape(),this.marks(),this.edges(),this.raceLine()}wrap(t){return(t%this.n+this.n)%this.n}blur(t,e){let i=new Float32Array(this.n);for(let s=0;s<this.n;s++){let r=0;for(let a=-e;a<=e;a++)r+=t[this.wrap(s+a)];i[s]=r/(2*e+1)}return i}shape(){let{n:t}=this,e=new Float32Array(t);for(let s=0;s<t;s++){let r=this.wrap(s-1),a=this.wrap(s+1),o=this.x[a]-this.x[r],l=this.z[a]-this.z[r],c=Math.hypot(o,l);this.tx[s]=o/c,this.tz[s]=l/c}for(let s=0;s<t;s++){let r=this.wrap(s-1),a=this.wrap(s+1);e[s]=(this.tx[r]*this.tz[a]-this.tz[r]*this.tx[a])/(2*this.step)}this.curve=this.blur(e,3),this.y=this.blur(this.y,5);let i=this.blur(e,9);for(let s=0;s<t;s++)this.bank[s]=Math.max(-.1,Math.min(.1,-i[s]*2.6))}near(t,e){let i=1e9,s=0;for(let r=0;r<this.n;r++){let a=(this.x[r]-t)**2+(this.z[r]-e)**2;a<i&&(i=a,s=r)}return s*this.step}marks(){this.start=this.near(20,0),this.lip=this.near(-284,43.5),this.land=this.lip+42-42%this.step,this.gallery=[this.near(-322,-128),this.near(-345,-28)],this.town=[this.near(196,-100),this.near(20,-200)],this.pads=[[this.lip-25,0,9],[this.near(-60,0),-3.5,3.2],[this.near(-172,-160),3.5,3.2],[this.near(160,-140),-3,3],[this.near(-50,-240),0,3.2]].map(([r,a,o])=>({s:r,d:a,w:o,len:9})),this.boxRows=[this.near(92,0),this.near(52,-148),this.near(-118,-160),this.near(-262,-184),this.land+42];let t=[],e=(r,a,o,l)=>{for(let c=0;c<a;c++)t.push([r+c*5,o+(l-o)*c/(a-1)])};e(this.near(50,0),6,4,4),e(this.near(190,-50),7,-5,-5),e(this.near(100,-144),6,3,-3),e(this.near(10,-230),6,-4,-4),e(this.near(-88,-200),6,4,4),e(this.near(-210,-176),6,0,4),e(this.near(-340,-70),7,-4,4),e(this.near(-160,14),6,-4,2),this.bolts=t;let i=Math.round(this.lip/this.step),s=this.y[this.wrap(i)];for(let r=-14;r<=0;r++){let a=(r+14)/14;this.y[this.wrap(i+r)]=this.y[this.wrap(i+r)]*(1-a)+s*a+4.1*a*a}for(let r=i-24;r<i+44;r++)this.bank[this.wrap(r)]*=0}edges(){for(let t=0;t<this.n;t++){let e=t*this.step,i=this.half[t],s=this.curve[t],r=e>this.town[0]&&e<this.town[1],a=e>this.gallery[0]-14&&e<this.gallery[1]+14,o=e>this.lip-40&&e<this.land+30,l=r?2.2:5.5,c=l;a?l=c=1.6:o?l=c=.9:(s<-.012&&(l+=1.5),s>.012&&(c+=1.5)),(e<190||e>this.len-110)&&(l=3.2,c=2.4),this.wallL[t]=i+l,this.wallR[t]=i+c}this.wallL=this.blur(this.wallL,5),this.wallR=this.blur(this.wallR,5)}raceLine(){let{n:t}=this,e=new Float32Array(t),i=new Float32Array(t),s=new Float32Array(t);for(let r=0;r<900;r++){for(let a=0;a<t;a++)i[a]=this.x[a]-this.tz[a]*e[a],s[a]=this.z[a]+this.tx[a]*e[a];for(let a=0;a<t;a++){let l=this.wrap(a-4),c=this.wrap(a+4),h=(i[l]+i[c])/2-i[a],u=(s[l]+s[c])/2-s[a],d=this.half[a]-2.2;e[a]=Math.max(-d,Math.min(d,e[a]+.45*(-this.tz[a]*h+this.tx[a]*u)))}}this.line=this.blur(e,3)}get(t,e){let i=e/this.step,s=Math.floor(i),r=i-s,a=this[t];return a[this.wrap(s)]*(1-r)+a[this.wrap(s+1)]*r}mod(t){return(t%this.len+this.len)%this.len}gap(t,e){let i=this.mod(t-e);return i>this.len/2?i-this.len:i}inGap(t){let e=this.mod(t);return e>this.lip&&e<this.land}point(t,e=0){let i=this.get("tx",t),s=this.get("tz",t);return{x:this.get("x",t)-s*e,z:this.get("z",t)+i*e,tx:i,tz:s,y:this.height(t,e)}}height(t,e){return this.get("y",t)+this.get("bank",t)*e}ground(t,e){return this.inGap(t)?-60:this.height(t,e)}yaw(t){return Math.atan2(this.get("tx",t),this.get("tz",t))}project(t,e,i){let s=Math.round(i/this.step),r=1e9,a=s;for(let h=s-9;h<=s+9;h++){let u=this.wrap(h),d=(this.x[u]-t)**2+(this.z[u]-e)**2;d<r&&(r=d,a=h)}let o=a*this.step;for(let h=0;h<2;h++){let u=this.get("tx",o),d=this.get("tz",o);o+=(t-this.get("x",o))*u+(e-this.get("z",o))*d}let l=this.get("tx",o),c=this.get("tz",o);return{s:this.mod(o),d:-(t-this.get("x",o))*c+(e-this.get("z",o))*l}}};var tn=[{id:"zizi",name:"Zizi",animal:"Fennec fox",body:"corsa",car:"Saetta GT",number:7,paint:["#d3120f","#fff4df","#ffc21a"],top:4,accel:3,grip:3,weight:2,line:"Never brakes. Rarely apologises."},{id:"otto",name:"Otto",animal:"Brown bear",body:"hammer",car:"Hammer 427",number:27,paint:["#f07a08","#15171c","#ffffff"],top:5,accel:2,grip:2,weight:5,line:"Big paws, bigger engine."},{id:"pesto",name:"Pesto",animal:"Tree frog",body:"pike",car:"Pike RS",number:64,paint:["#12a150","#f6f2e4","#ffe14a"],top:2,accel:5,grip:5,weight:1,line:"Sticks to every corner."},{id:"duke",name:"Duke",animal:"Bulldog",body:"baron",car:"Baron 250",number:12,paint:["#0b4a3a","#f3c13a","#f5ecd2"],top:4,accel:3,grip:2,weight:4,line:"Old money, old grudges."},{id:"nami",name:"Nami",animal:"Shark",body:"vanta",car:"Vanta LM",number:1,paint:["#1565ff","#eaf3ff","#ff3d2e"],top:5,accel:2,grip:3,weight:3,line:"Smells a slipstream a mile off."},{id:"mochi",name:"Mochi",animal:"Tiger",body:"kaze",car:"Kaze R",number:86,paint:["#f4f5f7","#e3122c","#15171c"],top:3,accel:4,grip:4,weight:2,line:"Sideways is a direction."},{id:"flip",name:"Flip",animal:"Penguin",body:"corsa",car:"Saetta Notte",number:99,paint:["#1b1d24","#16d3d8","#ff8a1f"],top:3,accel:4,grip:3,weight:2,line:"Still cannot fly. Keeps trying."},{id:"ruby",name:"Ruby",animal:"Red panda",body:"kaze",car:"Kaze Rosa",number:55,paint:["#ff4fa0","#ffffff","#4a1d8f"],top:3,accel:3,grip:5,weight:2,line:"Sweet until the lights go out."}],qs=Object.fromEntries(tn.map(n=>[n.id,n])),Xs=(n,t)=>1+(n-3)*t;var Ys=(n,t,e)=>Math.max(t,Math.min(e,n)),Ah=()=>({throttle:0,brake:0,steer:0,drift:!1,item:!1,back:!1}),jr=class{constructor(t,e,i,s){Object.assign(this,{track:t,who:e,slot:i,emit:s,id:i}),this.topMul=Xs(e.top,.016),this.accMul=Xs(e.accel,.09),this.gripMul=Xs(e.grip,.045),this.mass=Xs(e.weight,.16);let r=t.start-7-i*5.2,a=i%2?3.3:-3.3;this.input=Ah(),this.place(r,a),this.prog=-7-i*5.2,this.rank=i+1,Object.assign(this,{lap:0,laps:[],lapStart:0,done:0,bolts:0,item:null,count:0,roll:0,wrong:0,airTime:0,trick:0,stuck:0,falls:0,hits:0,best:this.prog})}place(t,e){let i=this.track.point(t,e);Object.assign(this,{x:i.x,z:i.z,y:i.y,s:this.track.mod(t),d:e,yaw:this.track.yaw(t),v:0,vy:0,px:0,pz:0,air:!1,drift:0,charge:0,slide:0,steer:0,rate:0,boost:0,boostPow:0,spin:0,safe:0,airbag:0,comet:0,draft:0,rescue:0,level:0,pressed:!1,slopeV:0,rough:!1})}get hx(){return Math.sin(this.yaw)}get hz(){return Math.cos(this.yaw)}addBoost(t,e){t>this.boost&&(this.boost=t,this.boostPow=Math.max(this.boostPow,t)),this.emit("boost",this,{kind:e,t})}hit(t,e){if(this.safe>0||this.comet>0||this.rescue>0||this.done)return!1;if(this.airbag>0)return this.airbag=0,this.safe=.6,this.emit("airbag",this),!1;this.spin=hs.spin,this.safe=hs.safe,this.v*=hs.keep,this.boost=0,this.endDrift(!1),this.hits++;let i=Math.min(this.bolts,hs.bolts);return this.bolts-=i,this.emit("hit",this,{kind:t,by:e,lost:i}),!0}endDrift(t){t&&this.level>0&&this.addBoost(cs.boosts[this.level-1],"drift"+this.level),this.drift=0,this.charge=0,this.level=0}update(t=Le){for(let i of["safe","airbag","spin","boost","comet"])this[i]=Math.max(0,this[i]-t);if(this.rescue>0)return this.doRescue(t);let e=this.spin>0?Ah():this.input;this.turnWheel(e.steer,t),this.doDrift(e,t),this.doSpeed(e,t),this.doTurn(t),this.move(t),this.doHeight(t),this.doWalls()}turnWheel(t,e){t*this.steer<0&&(this.steer*=.35);let i=Math.abs(t)<Math.abs(this.steer)?Yt.back:Math.abs(this.steer)<.55?Yt.first:Yt.rest;this.steer+=Ys(t-this.steer,-i*e,i*e)}doRescue(t){this.rescue-=t,this.rescue<=0&&(this.place(this.track.land+7,Ys(this.d,-4,4)),this.safe=2,this.emit("back",this))}doDrift(t,e){let i=t.drift&&!this.pressed;if(this.pressed=t.drift,i&&this.air&&!this.trick&&this.airTime>.06&&(this.trick=Math.abs(t.steer)>.3?Math.sign(t.steer):1,this.emit("trick",this)),i&&!this.air&&this.v>cs.minSpeed&&!this.spin&&(this.vy=cs.hop,this.air=!0,this.airTime=0,this.hopped=!0,this.emit("hop",this)),!this.drift&&t.drift&&Math.abs(t.steer)>.3&&this.v>cs.minSpeed&&!this.trick&&(!this.air||this.hopped)&&(this.drift=Math.sign(t.steer),this.charge=0,this.level=0,this.emit("drift",this)),!this.drift)return;if(!t.drift||this.v<11)return this.endDrift(t.drift===!1&&this.v>=11);this.air||(this.charge+=e*(.72+.42*this.steer*this.drift));let s=cs.levels.filter(r=>this.charge>=r).length;s>this.level&&(this.level=s,this.emit("charge",this,{level:s}))}topSpeed(){let t=(Yt.top+this.bolts*Yt.bolt)*this.topMul*(this.pace||1);return this.comet>0?66:this.boost>0?ii.top+this.bolts*.15:(this.rough?t*=Yt.offroad:this.onKerb&&(t*=Yt.kerb),t)}doSpeed(t,e){let i=this.topSpeed(),s=this.boost>0||this.comet>0;if(this.boost<=0&&(this.boostPow=0),this.air&&!s){this.v-=1.5*e;return}if(s)this.v=Math.min(i,this.v+ii.accel*e);else if(t.brake>0&&this.v>.5)this.v=Math.max(0,this.v-Yt.brake*t.brake*e);else if(t.brake>0)this.v=Math.max(-Yt.reverse,this.v-14*e);else if(t.throttle>0){let r=1-Math.max(0,this.v)/(i+.01);r>0&&(this.v+=Yt.accel*this.accMul*t.throttle*Math.min(1,.16+r*1.25)*e)}else this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),Yt.drag*e);this.v>i&&(this.v=Math.max(i,this.v-(this.rough?34:15)*e)),Math.abs(this.steer)>.6&&!this.drift&&!s&&this.v>30&&(this.v-=1.5*e/this.gripMul)}turnRate(){let t=Math.abs(this.v),e=this.gripMul;if(this.drift)return this.drift*Math.max(.05,Yt.driftBase+Yt.driftAdd*this.steer*this.drift)*(this.sens||1)*e*Math.min(1,t/26);let i=Ys((t-10)/26,0,1);return this.steer*(this.sens||1)*(Yt.steerLow+(Yt.steer-Yt.steerLow)*i)*e*Math.min(1,t/8)*(this.v<0?-1:1)}helping(){if(!this.assist||this.drift||this.spin>0||this.v<10)return 0;let t=this.track,e=t.get("curve",this.s+this.v*.12)*this.v,i=t.get("tx",this.s+4),s=t.get("tz",this.s+4),r=Math.atan2(this.hx*s-this.hz*i,this.hx*i+this.hz*s);if(Math.abs(r)>1)return 0;let a=e*this.input.steer<0?0:1,o=1-Math.min(1,Math.abs(this.input.steer)*1.6);return e*Yt.helpGrip*a*(.35+.65*o)+Ys(r*Yt.help,-.5,.5)*o}doTurn(t){let e=(this.turnRate()+this.helping())*(this.air&&!this.hopped?.35:1);this.rate+=(e-this.rate)*(1-Math.exp(-t*Yt.settle)),Math.abs(this.v)<1&&(this.rate=e),this.yaw-=this.rate*t;let i=this.drift?this.drift*(.42+.16*this.steer*this.drift):Ys(e*.07,-.12,.12);this.slide+=(i-this.slide)*Math.min(1,t*8)}move(t){this.ox=this.x,this.oz=this.z,this.x+=(this.hx*this.v+this.px)*t,this.z+=(this.hz*this.v+this.pz)*t;let e=Math.exp(-t*5);if(this.px*=e,this.pz*=e,this.air&&!this.hopped&&this.airTime>.15&&Math.abs(this.d)>4.5){let o=(Math.abs(this.d)-4.5)*Math.sign(this.d)*t*2.2,l=this.track.get("tx",this.s),c=this.track.get("tz",this.s);this.x+=c*o,this.z-=l*o}let i=this.track.project(this.x,this.z,this.s),s=this.track.gap(i.s,this.s);this.prog+=s,this.s=i.s,this.d=i.d;let r=this.track.get("half",i.s),a=Math.abs(i.d)-r;this.rough=a>.9&&!this.air,this.onKerb=a>-.3&&a<=.9&&!this.air}doHeight(t){let e=this.track.ground(this.s,this.d);if(!this.air){let i=(e-this.y)/t,s=this.slopeV-Yt.gravity*t;i<s-2.2?(this.air=!0,this.hopped=!1,this.airTime=0,this.vy=Math.min(13,this.slopeV),this.emit("fly",this)):(this.y=e,this.slopeV+=(i-this.slopeV)*.5)}if(this.air){if(this.airTime+=t,this.vy-=Yt.gravity*t,this.y+=this.vy*t,this.y<-.6){this.falls++,this.emit("splash",this),this.rescue=hs.rescue,this.v=0,this.endDrift(!1),this.trick=0,this.air=!1;return}this.y<=e&&e>-50&&this.landed(e)}}landed(t){if(this.y<t-2.5){this.y=-.7;return}let e=-this.vy;this.y=t,this.air=!1,this.vy=0,this.slopeV=0,this.airTime>.35&&(this.emit("land",this,{hard:e,time:this.airTime}),this.trick&&this.addBoost(ii.trick*Math.min(1.8,.6+this.airTime),"trick")),this.trick=0,this.hopped=!1}doWalls(){if(this.rescue>0)return;let t=this.track,e=this.d>0?t.get("wallR",this.s):t.get("wallL",this.s),i=Math.abs(this.d)-(e-1.05);if(i<=0)return;let s=Math.sign(this.d),r=t.get("tx",this.s),a=t.get("tz",this.s),o=-a*s,l=r*s;this.x-=o*i,this.z-=l*i,this.d-=s*i;let c=(this.hx*o+this.hz*l)*this.v+this.px*o+this.pz*l;if(c<.5)return;let h=Math.sign(this.hx*r+this.hz*a)||1,u=Math.atan2(r*h,a*h),d=Math.atan2(Math.sin(u-this.yaw),Math.cos(u-this.yaw));this.yaw+=d*(c>8?.4:.12),this.rate*=.5,this.v*=1-Math.min(.34,Math.max(0,c-2)*.013);let p=Math.min(8,c*.42);this.px=-o*p,this.pz=-l*p,c>12&&this.endDrift(!1),c>2.5&&this.emit("wall",this,{into:c,nx:o,nz:l})}};var Tl=Object.keys(El);function rg(n,t,e=Th){let i=e>1?(n-1)/(e-1):0,s=Tl.map(a=>{let[o,l,c]=El[a];return i<.5?o+(l-o)*i*2:l+(c-l)*(i-.5)*2}),r=t()*s.reduce((a,o)=>a+o,0);for(let a=0;a<Tl.length;a++)if(r-=s[a],r<=0)return Tl[a];return"nitro"}var Qr=class{constructor(t){this.race=t,this.shots=[],this.oils=[],this.next=1;let e=t.track;this.boxes=e.boxRows.flatMap(i=>{let s=e.get("half",i);return[-.66,-.22,.22,.66].map(r=>({s:e.mod(i),d:r*s,off:0,...this.at(i,r*s)}))}),this.bolts=e.bolts.map(([i,s])=>({s:e.mod(i),d:s,off:0,...this.at(i,s)}))}at(t,e){let i=this.race.track.point(t,e);return{x:i.x,y:i.y,z:i.z}}update(t){for(let e of this.boxes)e.off=Math.max(0,e.off-t);for(let e of this.bolts)e.off=Math.max(0,e.off-t);for(let e of this.race.cars)e.rescue>0||(this.collect(e),this.pads(e),this.rollItem(e,t));this.moveShots(t),this.checkOil(t)}collect(t){let{race:e}=this;for(let i of this.boxes)!i.off&&Math.abs(i.x-t.x)<2&&Math.abs(i.z-t.z)<2&&Math.abs(i.y-t.y)<2.6&&(i.off=$e.boxBack,e.emit("box",t,{x:i.x,y:i.y,z:i.z}),!t.item&&t.roll<=0&&!t.done&&(t.roll=$e.roll));for(let i of this.bolts)!i.off&&Math.abs(i.x-t.x)<1.7&&Math.abs(i.z-t.z)<1.7&&Math.abs(i.y-t.y)<2&&(i.off=9,t.bolts<Yt.maxBolts&&t.bolts++,e.emit("bolt",t))}pads(t){if(!t.air)for(let e of this.race.track.pads)Math.abs(this.race.track.gap(t.s,e.s))<e.len/2&&Math.abs(t.d-e.d)<e.w&&(t.padAt!==e||t.boost<.4)&&(t.padAt=e,t.addBoost(e.w>6?ii.leap:ii.pad,"pad"))}rollItem(t,e){t.roll<=0||(t.roll-=e,!(t.roll>0)&&(t.item=this.race.solo?"nitro":rg(t.rank,this.race.rnd,this.race.cars.length),t.count=t.item==="nitro3"?3:1,t.itemAge=0,this.race.emit("item",t,{item:t.item})))}use(t,e){if(!t.item||t.spin>0||t.rescue>0||t.done)return;let i=t.item,{race:s}=this;--t.count<=0&&(t.item=null),s.emit("use",t,{item:i}),i==="nitro"||i==="nitro3"?t.addBoost(ii.nitro,"nitro"):i==="airbag"?t.airbag=$e.airbag:i==="comet"?(t.comet=$e.cometTime,t.endDrift(!1)):i==="horn"?this.horn(t):i==="oil"?this.oils.push({id:this.next++,...this.at(t.s,t.d),s:t.s,d:t.d,x:t.x-t.hx*3.4,z:t.z-t.hz*3.4,life:$e.oilLife,by:t,arm:.5}):this.shoot(t,i,e)}shoot(t,e,i){let s=i&&e==="tyre"?-1:1;this.shots.push({id:this.next++,kind:e,by:t,x:t.x+t.hx*3*s,z:t.z+t.hz*3*s,y:t.y+.5,yaw:t.yaw+(s<0?Math.PI:0),s:t.s,d:t.d,life:e==="tyre"?$e.tyreLife:$e.hornetLife,left:$e.tyreBounces,age:0,target:e==="hornet"?this.race.ahead(t):null})}horn(t){for(let e of this.race.cars)if(e!==t&&Math.hypot(e.x-t.x,e.z-t.z)<$e.hornRadius){let i=e.x-t.x,s=e.z-t.z,r=Math.hypot(i,s)||1;e.hit("horn",t)&&(e.px+=i/r*12,e.pz+=s/r*12)}this.shots=this.shots.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)>$e.hornRadius||(this.race.emit("pop",null,{x:e.x,y:e.y,z:e.z}),!1))}moveShots(t){let e=this.race.track;for(let i of this.shots){i.life-=t,i.age+=t;let s=i.kind==="tyre"?$e.tyreSpeed:$e.hornetSpeed;i.kind==="hornet"&&this.steerHornet(i,t),i.x+=Math.sin(i.yaw)*s*t,i.z+=Math.cos(i.yaw)*s*t;let r=e.project(i.x,i.z,i.s);i.s=r.s,i.d=r.d;let a=e.ground(i.s,i.d);i.y=i.kind==="hornet"?Math.max(a,e.height(i.s,i.d))+1.3:a<-50?i.y-9*t:a+.45,i.y<-.6&&(i.life=0),i.kind==="tyre"&&this.bounce(i),this.strike(i)}this.shots=this.shots.filter(i=>i.life>0)}steerHornet(t,e){let i=this.race.track,s=t.target,r;if(s&&!s.done&&i.gap(s.s,t.s)<26&&i.gap(s.s,t.s)>-8)r=Math.atan2(s.x-t.x,s.z-t.z);else{let o=i.point(t.s+14,i.get("line",t.s+14));r=Math.atan2(o.x-t.x,o.z-t.z)}let a=Math.atan2(Math.sin(r-t.yaw),Math.cos(r-t.yaw));t.yaw+=Math.max(-5*e,Math.min(5*e,a))}bounce(t){let e=this.race.track,i=(t.d>0?e.get("wallR",t.s):e.get("wallL",t.s))-.5;if(Math.abs(t.d)<i)return;let s=Math.sign(t.d),r=e.yaw(t.s),a=Math.atan2(Math.sin(t.yaw-r),Math.cos(t.yaw-r)),o=e.point(t.s,s*(i-.1));t.yaw=r-a,t.x=o.x,t.z=o.z,t.d=s*i,t.left--,this.race.emit("bounce",null,{x:t.x,y:t.y,z:t.z}),t.left<0&&(t.life=0,this.race.emit("pop",null,{x:t.x,y:t.y,z:t.z}))}strike(t){for(let e of this.race.cars)e===t.by&&t.age<.6||e.rescue>0||t.life<=0||Math.hypot(e.x-t.x,e.z-t.z)<1.9&&Math.abs(e.y-t.y)<2.6&&(e.hit(t.kind,t.by),t.life=0,this.race.emit("pop",e,{x:t.x,y:t.y,z:t.z}))}checkOil(t){for(let e of this.oils){e.life-=t,e.arm-=t;for(let i of this.race.cars)e.life>0&&!i.air&&!i.rescue&&(i!==e.by||e.arm<=0)&&Math.hypot(i.x-e.x,i.z-e.z)<1.9&&(i.hit("oil",e.by),e.life=0)}this.oils=this.oils.filter(e=>e.life>0)}};var us=(n,t,e)=>Math.max(t,Math.min(e,n)),ag=n=>Math.atan2(Math.sin(n),Math.cos(n)),$s=class{constructor(t,e,i){this.race=t,this.car=e,this.lv=Zr[i];let s=t.rnd;this.lane=(s()-.5)*2.6,this.skill=this.lv.drift*(.8+s()*.3),this.mood=1-e.slot*.004+(s()-.5)*.02,this.wait=1+s()*2,this.shift=0,this.driftFor=0,this.startBoost=s()<this.lv.drift*.75,this.wander=s()*9}update(t){let e=this.car,i=this.race.track,s=e.input;s.item=!1,s.back=!1,s.brake=0,s.throttle=1,e.pace=this.pace(),this.wander+=t*.35,this.dodge(t);let r=9+Math.max(0,e.v)*.42,a=e.s+r,o=i.get("half",a)-1.7,l=this.jumping()?us(e.d,-4,4)*.7:us(i.get("line",a)*.9+this.lane+Math.sin(this.wander)*.9+this.shift,-o,o),c=i.point(a,l),h=-ag(Math.atan2(c.x-e.x,c.z-e.z)-e.yaw),u=h*2*Math.max(8,e.v)/r;this.steer(u,t),this.unstick(t),this.useItem(t)}jumping(){let t=this.race.track.gap(this.race.track.lip,this.car.s);return t>-50&&t<55}pace(){let t=this.race.human,e=this.car;if(!t||t.done)return this.lv.speed*this.mood;let i=us((t.prog-e.prog)/110,-1,1);return this.lv.speed*this.mood*(1+i*this.lv.band)}steer(t,e){let i=this.car,s=i.input,r=i.gripMul,a=Yt.steer*r;if(i.drift){this.driftFor+=e,s.steer=us((t*i.drift/r-Yt.driftBase)/Yt.driftAdd,-1,1)*i.drift,(t*i.drift<.36||this.driftFor>3.4||this.jumping())&&(s.drift=!1);return}s.steer=us(t/a,-1,1),s.drift=!1,this.driftFor=0,Math.abs(t)>a*.64&&i.v>24&&!i.air&&!this.jumping()&&this.race.rnd()<this.skill*.12?s.drift=!0:Math.abs(t)>a*1.5&&i.v>30&&(s.brake=.5),i.air&&!i.hopped&&i.airTime>.2&&!i.trick&&this.race.rnd()<this.skill*.04&&(s.drift=!0)}dodge(t){let e=this.car,i=this.race.track,s=0;for(let r of this.race.cars){if(r===e||r.rescue>0)continue;let a=i.gap(r.s,e.s);a>1&&a<15&&Math.abs(r.d-e.d)<2.4&&r.v<e.v+1&&(s+=(e.d>=r.d?1:-1)*2.8)}for(let r of this.race.items.oils){let a=i.gap(r.s,e.s);a>1&&a<32&&Math.abs(r.d-e.d)<2.2&&(s+=(e.d>=r.d?1:-1)*3.2)}this.shift+=(us(s,-4,4)-this.shift)*Math.min(1,t*3)}unstick(t){let e=this.car;this.race.time<1||e.spin>0||e.rescue>0||(e.stuck=e.v<4?e.stuck+t:0,e.stuck>1.2&&(e.input.brake=1,e.input.throttle=0,e.input.steer*=-1,e.stuck>2.2&&(e.stuck=-1)))}useItem(t){let e=this.car,i=this.race,s=i.track;if(!e.item){this.wait=this.lv.react*(.5+i.rnd()*1.8);return}if(this.wait-=t,this.wait>0)return;let r=Math.abs(s.get("curve",e.s+20)),a=l=>s.gap(l.s,e.s),o=!1;e.item.startsWith("nitro")?o=r<.008||e.v<24:e.item==="tyre"?o=i.cars.some(l=>l!==e&&a(l)>4&&a(l)<30&&Math.abs(l.d-e.d)<2.5&&r<.01)&&i.rnd()<this.lv.aggro*.2:e.item==="hornet"?o=e.rank>1&&i.rnd()<this.lv.aggro*.03:e.item==="oil"?o=i.cars.some(l=>l!==e&&a(l)<-4&&a(l)>-24)&&i.rnd()<this.lv.aggro*.1:e.item==="horn"?o=i.cars.some(l=>l!==e&&Math.abs(a(l))<10)&&i.rnd()<this.lv.aggro*.06:o=i.rnd()<.03,o&&(e.input.item=!0,this.wait=this.lv.react+i.rnd())}};function Al(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var og,Rl=()=>og||=new Kr,ds=class{constructor({player:t="zizi",level:e="normal",seed:i=1,solo:s=!1,assist:r=!1,laps:a=Jr.laps,demo:o=!1}={}){this.track=Rl(),this.rnd=Al(i),this.level=e,this.solo=s,this.laps=a,this.time=-Jr.countdown,this.events=[],this.over=!1,this.demo=o,this.beat=4,this.held=0;let l=tn.filter(h=>h.id!==t);for(let h=l.length-1;h>0;h--){let u=Math.floor(this.rnd()*(h+1));[l[h],l[u]]=[l[u],l[h]]}let c=s?[qs[t]]:[...l.slice(0,5),qs[t],...l.slice(5)];this.cars=c.map((h,u)=>new jr(this.track,h,u,(d,p,g)=>this.emit(d,p,g))),this.human=o?null:this.cars.find(h=>h.who.id===t),this.focus=this.human||this.cars[this.cars.length-3]||this.cars[0],this.human&&(this.human.assist=r),this.items=new Qr(this),this.brains=this.cars.filter(h=>h!==this.human).map(h=>new $s(this,h,e)),this.order=[...this.cars]}emit(t,e,i){this.events.push({type:t,car:e,...i})}drain(){let t=this.events;return this.events=[],t}ahead(t){return this.order[this.order.indexOf(t)-1]||null}takeOver(){this.human&&!this.auto&&(this.human.assist=!1,this.human.sens=1,this.auto=new $s(this,this.human,"normal"),this.auto.wait=99)}update(t){let e=this.time;if(this.time+=Le,this.human&&t&&!this.auto&&Object.assign(this.human.input,t),this.time<0)return this.countdown(t);e<0&&this.launch();for(let i of this.brains)i.update(Le);this.auto&&(this.auto.update(Le),this.human.input.item=!1);for(let i of this.cars)i.input.item&&this.items.use(i,i.input.back),i.input.item=!1;for(let i of this.cars)i.update(Le);this.bumps(),this.items.update(Le),this.slipstream(),this.laptimes(),this.rankings(),this.wrongWay()}countdown(t){let e=Math.ceil(-this.time);e<this.beat&&e<=3&&(this.beat=e,this.emit("beep",null,{n:e})),this.held=t?.throttle>0?this.held+Le:0}launch(){this.emit("go");for(let t of this.brains)t.startBoost&&t.car.addBoost(ii.start*(.5+this.rnd()*.5),"start");this.human&&(this.held>.15&&this.held<1.25?this.human.addBoost(ii.start,"start"):this.held>2.6&&(this.human.spin=.9,this.emit("flood",this.human)))}bumps(){let t=Yt.radius*2;for(let e=0;e<this.cars.length;e++)for(let i=e+1;i<this.cars.length;i++){let s=this.cars[e],r=this.cars[i];if(s.rescue>0||r.rescue>0||Math.abs(s.y-r.y)>1.6)continue;let a=r.x-s.x,o=r.z-s.z,l=Math.hypot(a,o);if(l>=t||l<1e-4)continue;let c=a/l,h=o/l,u=r.mass/(s.mass+r.mass),d=t-l;s.x-=c*d*u,s.z-=h*d*u,r.x+=c*d*(1-u),r.z+=h*d*(1-u),s.comet>0&&r.hit("comet",s),r.comet>0&&s.hit("comet",r);let p=(s.hx*s.v-r.hx*r.v)*c+(s.hz*s.v-r.hz*r.v)*h;if(p<.4)continue;let g=Math.min(8,2.2+p*.5);s.px-=c*g*u*1.5,s.pz-=h*g*u*1.5,r.px+=c*g*(1-u)*1.5,r.pz+=h*g*(1-u)*1.5,p>1.5&&this.time-(s.bumpAt||-9)>.25&&(s.bumpAt=this.time,this.emit("bump",s,{other:r,rel:p,x:s.x+c*l/2,y:s.y+.5,z:s.z+h*l/2}))}}slipstream(){for(let t of this.cars){let e=t.v>28&&!t.boost&&!t.spin&&this.cars.some(i=>{if(i===t||i.v<24)return!1;let s=i.x-t.x,r=i.z-t.z,a=s*t.hx+r*t.hz,o=Math.abs(s*t.hz-r*t.hx);return a>3&&a<17&&o<1.5});t.drafting=e,t.draft=e?t.draft+Le:Math.max(0,t.draft-Le*2),t.draft>1.35&&(t.draft=0,t.addBoost(ii.draft,"draft"))}}laptimes(){for(let t of this.cars){let e=Math.floor(t.prog/this.track.len)+1;t.done||e<=t.lap||(t.lap>0&&t.laps.push(this.time-t.lapStart),t.lap=e,t.lapStart=e===1?0:this.time,e>this.laps?(t.lap=this.laps,t.done=this.time,t.finish=this.cars.filter(i=>i.done).length,this.emit("finish",t,{place:t.finish}),t===this.human&&(this.takeOver(),this.over=!0)):e>1&&this.emit("lap",t,{lap:e,time:t.laps[t.laps.length-1]}))}}rankings(){this.order.sort((t,e)=>t.done&&e.done?t.done-e.done:t.done?-1:e.done?1:e.prog-t.prog),this.order.forEach((t,e)=>{t.rank!==e+1&&t===this.focus&&this.time>2&&this.emit("rank",t,{from:t.rank,to:e+1}),t.rank=e+1})}wrongWay(){let t=this.human;if(!t)return;let e=this.track,i=t.hx*e.get("tx",t.s)+t.hz*e.get("tz",t.s);t.wrong=i<-.3&&t.v>3?t.wrong+Le:0}results(){return this.order.map((t,e)=>({place:e+1,who:t.who,you:t===this.human,time:t.done||this.time+Math.max(0,this.laps*this.track.len-t.prog)/38,real:!!t.done,points:Jr.points[e]}))}};var Rh="kerb-kings-1",Il={level:"easy",laps:3,quality:"high",fps:0,fov:66,steer:1,help:!0,music:.55,sound:.8,slow:!0,shake:!0,blur:!0,counter:!1,device:""},Ch={level:["easy","normal","hard"],laps:[3,5],quality:["low","medium","high"],fps:[0,60,30],device:["","computer","phone"]},Cl={fov:[55,85],steer:[.5,1.5],music:[0,1],sound:[0,1]};function Ih(n){let t={...Il};if(!n||typeof n!="object")return t;for(let e of Object.keys(Il)){let i=n[e];Ch[e]?Ch[e].includes(i)&&(t[e]=i):Cl[e]?typeof i=="number"&&i>=Cl[e][0]&&i<=Cl[e][1]&&(t[e]=i):typeof i=="boolean"&&(t[e]=i)}return t}var ta=n=>typeof n=="number"&&n>5&&n<3600,ea=class{constructor(t){this.store=t;let e={};try{e=JSON.parse(t?.getItem(Rh)||"{}")||{}}catch{e={}}this.settings=Ih(e.settings),this.records={lap:ta(e.records?.lap)?e.records.lap:0,race:{},wins:Number.isInteger(e.records?.wins)&&e.records.wins>=0?e.records.wins:0,driver:typeof e.records?.driver=="string"?e.records.driver.slice(0,12):"zizi"};for(let[i,s]of Object.entries(e.records?.race||{}))/^(easy|normal|hard|trial)-[35]$/.test(i)&&ta(s)&&(this.records.race[i]=s)}write(){try{this.store?.setItem(Rh,JSON.stringify({settings:this.settings,records:this.records}))}catch{}}set(t,e){return this.settings=Ih({...this.settings,[t]:e}),this.write(),this.settings[t]}reset(){let t=this.settings.device;this.settings={...Il,device:t},this.write()}finish({mode:t,laps:e,time:i,best:s,place:r}){let a=this.records,o=`${t}-${e}`,l={lap:ta(s)&&(!a.lap||s<a.lap),race:ta(i)&&(!a.race[o]||i<a.race[o])};return l.lap&&(a.lap=s),l.race&&(a.race[o]=i),r===1&&t!=="trial"&&a.wins++,this.write(),l}},pi=n=>{if(!n)return"\u2013";let t=Math.floor(n/60),e=n-t*60;return`${t}:${e.toFixed(2).padStart(5,"0")}`};var Ph={KeyW:"go",ArrowUp:"go",KeyS:"brake",ArrowDown:"brake",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"drift",ShiftLeft:"drift",ShiftRight:"drift",KeyE:"item",Enter:"item",KeyC:"look"},ia=class{constructor(t){this.down=new Set,this.tap=new Set,this.touch={on:!1,steer:0,drift:!1,brake:!1,look:!1},this.onKey=null,this.pads={},t.addEventListener("keydown",e=>{if(this.onKey?.(e)){e.preventDefault();return}let i=Ph[e.code];!i||e.ctrlKey||e.metaKey||e.altKey||(this.active&&e.preventDefault(),e.repeat||(this.down.add(e.code),this.tap.add(i)))}),t.addEventListener("keyup",e=>this.down.delete(e.code)),t.addEventListener("blur",()=>this.clear()),this.win=t}clear(){this.down.clear(),this.tap.clear(),Object.assign(this.touch,{steer:0,drift:!1,brake:!1,look:!1})}has(t){for(let e of this.down)if(Ph[e]===t)return!0;return!1}pad(){let t=[...this.win.navigator.getGamepads?.()||[]].find(r=>r&&r.connected);if(!t)return null;let e=r=>t.buttons[r]?.value>.3,i=Math.abs(t.axes[0])>.14?t.axes[0]:0,s={steer:e(14)?-1:e(15)?1:i,go:t.buttons[7]?.value>.15||e(0),brake:t.buttons[6]?.value>.15||e(1),drift:e(5)||e(4),item:e(2)||e(3),look:e(11),start:e(9)};return s.itemTap=s.item&&!this.pads.item,s.startTap=s.start&&!this.pads.start,this.pads=s,s}read(){let t=this.pad(),e=this.touch,i=(this.has("right")?1:0)-(this.has("left")?1:0),s=i||(t?.steer??0)||(e.on?e.steer:0),r=this.tap.has("item")||t?.itemTap||!1;return this.tap.clear(),{throttle:this.has("go")||t?.go||e.on&&!e.brake?1:0,brake:this.has("brake")||t?.brake||e.on&&e.brake?1:0,steer:Math.max(-1,Math.min(1,s)),drift:this.has("drift")||!!t?.drift||e.on&&e.drift,item:r,back:this.has("look")||!!t?.look||e.on&&e.look,pause:t?.startTap||!1}}};var na=class{constructor(){this.ctx=null,this.vol={music:.5,sound:.8},this.cars=[]}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),i=e.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=9,i.attack.value=.003,i.release.value=.2,this.out=e.createGain(),this.out.gain.value=.9,this.out.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.out),this.mus=e.createGain(),this.mus.connect(this.out),this.levels(this.vol.music,this.vol.sound);let s=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=s.getChannelData(0),a=0;for(let c=0;c<r.length;c++)r[c]=Math.random()*2-1;this.white=s;let o=this.pink=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)a=(a+.02*(Math.random()*2-1))/1.02,l[c]=a*3.5;this.bed={skid:this.loop(this.white,"bandpass",1500,2.2),wind:this.loop(this.pink,"lowpass",700,.5),rough:this.loop(this.pink,"lowpass",260,.8),crowd:this.loop(this.white,"bandpass",950,.55),sea:this.loop(this.pink,"lowpass",420,.3),jet:this.loop(this.white,"bandpass",620,.8)},e.state!=="running"&&e.resume().catch(()=>{})}levels(t,e){if(this.vol={music:t,sound:e},!this.ctx)return;let i=this.ctx.currentTime;this.mus.gain.setTargetAtTime(t*t*.62,i,.05),this.sfx.gain.setTargetAtTime(e*e,i,.05)}loop(t,e,i,s){let r=this.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();return a.buffer=t,a.loop=!0,o.type=e,o.frequency.value=i,o.Q.value=s,l.gain.value=0,a.connect(o),o.connect(l),l.connect(this.sfx),a.start(0,Math.random()),{f:o.frequency,g:l.gain}}motor(t){let e=this.ctx,i=[],s=e.createGain(),r=e.createWaveShaper(),a=e.createBiquadFilter(),o=e.createGain(),l=e.createStereoPanner?e.createStereoPanner():null,c=new Float32Array(257);for(let h=0;h<257;h++){let u=h/128-1;c[h]=Math.tanh(u*2.6)}r.curve=c,a.type="lowpass",a.frequency.value=500,a.Q.value=1.4,o.gain.value=0;for(let[h,u,d]of[["sawtooth",1,.34],["sawtooth",1.507,.16],["square",.5,.26],["triangle",2.01,.14]]){let p=e.createOscillator(),g=e.createGain();p.type=h,g.gain.value=d,p.connect(g),g.connect(s),p.start(),i.push([p,u])}return s.connect(r),r.connect(a),a.connect(o),l?(o.connect(l),l.connect(this.sfx)):o.connect(this.sfx),{o:i,lp:a,g:o,pan:l,pitch:t,rpm:.2,gear:1,stop(){i.forEach(([h])=>h.stop()),o.disconnect()}}}setCars(t){this.ctx&&(this.cars.forEach(e=>e.stop()),this.cars=Array.from({length:t},()=>this.motor(1)))}rev(t,e,i,s,r,a,o,l=1){let c=this.ctx.currentTime,h=[0,11,19,28,37,60],u=1;for(;u<5&&e>h[u];)u++;let d=Math.min(1.1,.3+.7*(e-h[u-1]*.55)/(h[u]-h[u-1]*.55))*(i?1:.86)+(s?.12:0);t.rpm+=(d-t.rpm)*(u!==t.gear?.5:.2),t.gear=u;let p=(38+t.rpm*128)*o*l;for(let[g,v]of t.o)g.frequency.setTargetAtTime(p*v,c,.018);t.lp.frequency.setTargetAtTime(320+t.rpm*1500+(i?700:0)+(s?1500:0),c,.03),t.g.gain.setTargetAtTime(r,c,.04),t.pan&&t.pan.pan.setTargetAtTime(a,c,.05)}drive(t,e,i,s){if(!this.ctx||!this.cars.length)return;let r=this.ctx.currentTime,a=(m,f,b)=>{this.bed[m].g.setTargetAtTime(f,r,.06),b&&this.bed[m].f.setTargetAtTime(b,r,.06)},o=t.time<0&&e.input.throttle?22+Math.sin(r*13)*3:Math.max(e.v,4);this.rev(this.cars[0],o,e.input.throttle,e.boost>0,e.rescue>0?0:.15,0,1.06-e.who.weight*.055);let l=t.cars.filter(m=>m!==e&&!m.rescue).map(m=>({c:m,d:Math.hypot(m.x-e.x,m.z-e.z)})).sort((m,f)=>m.d-f.d),c=-Math.cos(e.yaw),h=Math.sin(e.yaw);for(let m=1;m<this.cars.length;m++){let f=l[m-1];if(!f||f.d>70){this.cars[m].g.gain.setTargetAtTime(0,r,.05);continue}let b=((f.c.x-e.x)*c+(f.c.z-e.z)*h)/(f.d+3);this.rev(this.cars[m],Math.max(f.c.v,6),1,f.c.boost>0,.13/(1+f.d*.17),b*.8,1.1-f.c.who.weight*.07,1+Math.max(-.08,Math.min(.08,(e.v-f.c.v)*.003)))}let u=Math.abs(e.v),d=!e.air&&(e.drift||e.spin>0)?1:0;a("skid",d?.085:0,1250+u*12+e.level*130),a("wind",Math.min(.5,(u/56)**2*.34+(e.air&&!e.hopped?.3:0)),380+u*15),a("rough",e.rough&&u>4?.6:e.onKerb&&u>6?.35:0,e.onKerb?130:260),a("jet",e.boost>0||e.comet>0?.13:0,e.comet>0?1100:760);let p=t.track.mod(e.s),g=Math.exp(-(((p-130)/95)**2)),v=Math.exp(-(((p-t.track.land-20)/60)**2));a("crowd",.03+g*.1+v*.07+(this.cheer=Math.max(0,(this.cheer||0)-s*.12)),900+Math.sin(r*1.7)*130),a("sea",.12+.05*Math.sin(r*.7))}hush(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of this.cars)e.g.gain.setTargetAtTime(0,t,.05);for(let e of Object.values(this.bed))e.g.setTargetAtTime(0,t,.08)}tone(t,e,i,{type:s="sine",vol:r=.2,at:a=0,attack:o=.004,pan:l=0}={}){let c=this.ctx,h=c.currentTime+a,u=c.createOscillator(),d=c.createGain();u.type=s,u.frequency.setValueAtTime(t,h),u.frequency.exponentialRampToValueAtTime(Math.max(20,e),h+i),d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(r,h+o),d.gain.exponentialRampToValueAtTime(5e-4,h+i),u.connect(d),d.connect(this.sfx),u.start(h),u.stop(h+i+.02)}noise(t,{f0:e=1e3,f1:i=1e3,q:s=.8,type:r="bandpass",vol:a=.3,at:o=0,attack:l=.003,soft:c=!1}={}){let h=this.ctx,u=h.currentTime+o,d=h.createBufferSource(),p=h.createBiquadFilter(),g=h.createGain();d.buffer=c?this.pink:this.white,d.loop=!0,p.type=r,p.Q.value=s,p.frequency.setValueAtTime(e,u),p.frequency.exponentialRampToValueAtTime(Math.max(30,i),u+t),g.gain.setValueAtTime(0,u),g.gain.linearRampToValueAtTime(a,u+l),g.gain.exponentialRampToValueAtTime(5e-4,u+t),d.connect(p),p.connect(g),g.connect(this.sfx),d.start(u,Math.random()),d.stop(u+t+.02)}play(t,e=1){!this.ctx||!Lh[t]||Lh[t](this,e)}},bi=(n,t,e,i)=>t.forEach((s,r)=>n.tone(s,s,i.len||.14,{type:"triangle",vol:.14,...i,at:r*e})),Lh={hover:n=>n.tone(620,700,.05,{type:"triangle",vol:.05}),click:n=>{n.tone(520,880,.08,{type:"square",vol:.06}),n.noise(.05,{f0:3e3,vol:.06})},back:n=>n.tone(620,330,.1,{type:"square",vol:.06}),beep:n=>{n.tone(440,440,.32,{type:"square",vol:.1}),n.tone(441,441,.32,{type:"sawtooth",vol:.06})},go:n=>{n.tone(880,880,.75,{type:"square",vol:.11}),n.tone(1320,1320,.75,{type:"sawtooth",vol:.05})},boost:(n,t)=>{n.noise(.55,{f0:400,f1:3400,vol:.28*t,q:.7}),n.tone(120,460,.32,{type:"sawtooth",vol:.11*t}),n.tone(60,40,.25,{vol:.3*t})},hop:n=>n.tone(210,340,.08,{type:"triangle",vol:.12}),charge:(n,t)=>bi(n,[520,700,940].slice(t-1,t+1).concat(1100+t*160),.05,{len:.1,vol:.1,type:"square"}),box:n=>{n.noise(.22,{f0:5200,f1:2400,vol:.2,q:1.5}),bi(n,[1568,2093,2637],.035,{len:.16,vol:.07})},roll:n=>n.tone(980+Math.random()*500,1100,.045,{type:"square",vol:.035}),item:n=>bi(n,[784,1046,1318,1568],.055,{len:.18,vol:.1}),bolt:n=>{n.tone(1180,1180,.07,{type:"square",vol:.05}),n.tone(1760,1760,.26,{type:"triangle",vol:.12,at:.05})},hit:n=>{n.noise(.35,{f0:1600,f1:200,vol:.5,q:.5}),n.tone(160,42,.35,{vol:.5}),bi(n,[900,760,620,500,400],.11,{len:.16,vol:.07,type:"square"})},bump:(n,t)=>{n.noise(.12,{f0:900,f1:300,vol:.3*t}),n.tone(150,60,.13,{vol:.34*t})},wall:(n,t)=>{n.noise(.26,{f0:2600,f1:700,vol:.26*t,q:1.1}),n.tone(110,46,.2,{vol:.4*t})},land:(n,t)=>{n.tone(95,34,.34,{vol:.62*t}),n.noise(.3,{f0:700,f1:160,vol:.36*t,q:.5}),n.noise(.25,{f0:4200,f1:1800,vol:.1*t,at:.03})},fly:n=>{n.noise(1,{f0:500,f1:1500,vol:.16,q:.6,attack:.15}),n.tone(300,620,.5,{type:"triangle",vol:.06})},trick:n=>bi(n,[659,880,1174],.05,{len:.14,vol:.1}),splash:n=>{n.noise(.9,{f0:1400,f1:300,vol:.55,q:.4}),n.noise(.5,{f0:3800,f1:1500,vol:.2,at:.08})},tyre:n=>{n.noise(.25,{f0:500,f1:1400,vol:.28}),n.tone(240,120,.2,{vol:.25})},hornet:n=>{for(let t=0;t<3;t++)n.tone(210+t*7,320+t*9,.6,{type:"sawtooth",vol:.06})},oil:n=>{n.tone(420,130,.22,{vol:.28}),n.tone(300,90,.2,{vol:.22,at:.1})},airbagUp:n=>{n.noise(.3,{f0:300,f1:1800,vol:.2,soft:!0}),n.tone(330,660,.3,{vol:.12})},airbag:n=>{n.noise(.2,{f0:1200,f1:300,vol:.4}),n.tone(700,180,.28,{vol:.25})},horn:n=>{for(let t of[233,294,349,466])n.tone(t,t*.985,.85,{type:"sawtooth",vol:.1,attack:.02});n.noise(.5,{f0:300,f1:120,vol:.3,soft:!0})},comet:n=>{n.noise(1.2,{f0:300,f1:4200,vol:.34,q:.6,attack:.05}),bi(n,[392,523,659,784,1046],.07,{len:.25,vol:.1,type:"sawtooth"})},pop:n=>{n.noise(.16,{f0:2e3,f1:500,vol:.28}),n.tone(260,70,.14,{vol:.25})},lap:n=>bi(n,[784,988,1174,1568],.08,{len:.28,vol:.12}),last:n=>bi(n,[784,784,784,1046,1174,1568],.1,{len:.24,vol:.13,type:"square"}),win:n=>{bi(n,[523,659,784,1046,784,1046,1318,1568],.13,{len:.5,vol:.14}),n.cheer=.3},lose:n=>bi(n,[523,494,440,392],.18,{len:.4,vol:.12}),up:n=>n.tone(700,1050,.1,{type:"triangle",vol:.09}),down:n=>n.tone(520,340,.12,{type:"triangle",vol:.08}),sad:n=>n.tone(300,140,.5,{type:"sawtooth",vol:.1})};var Zs=n=>440*2**((n-69)/12),lg=[[40,[64,67,71]],[40,[64,67,71]],[45,[64,69,72]],[45,[64,69,72]],[48,[64,67,72]],[43,[62,67,71]],[45,[64,69,72]],[47,[63,66,71]]],cg=[[45,[64,69,72]],[47,[63,66,71]],[40,[64,67,71]],[48,[64,67,72]],[45,[64,69,72]],[47,[63,66,71]],[48,[64,67,72]],[47,[63,66,69]]],hg=[[0,76,2],[3,79,2],[6,83,3],[10,81,1],[12,79,2],[14,78,2],[16,79,4],[22,76,2],[24,74,2],[26,76,4],[32,81,2],[35,84,2],[38,88,3],[42,86,1],[44,84,2],[46,83,2],[48,84,3],[51,81,5],[64,79,2],[67,76,2],[70,79,2],[72,84,4],[78,83,2],[80,83,3],[83,79,3],[86,74,2],[88,79,6],[96,81,2],[99,84,2],[102,81,2],[104,76,6],[112,78,2],[114,83,2],[116,87,4],[122,83,4]],ug=[[0,88,6],[8,84,2],[10,86,2],[12,88,4],[16,87,6],[24,83,6],[32,83,3],[35,79,3],[38,83,2],[40,88,6],[48,84,3],[51,79,3],[54,84,2],[56,91,6],[64,88,6],[72,84,2],[74,86,2],[76,88,4],[80,90,6],[88,87,6],[96,91,3],[99,88,3],[102,84,2],[104,88,6],[112,87,4],[116,83,4],[120,90,4],[124,87,4]],sa=class{constructor(t){this.s=t,this.step=0,this.on=!1,this.heat=0,this.bpm=152,this.key=0}play(t=0,e=!0){this.heat=t,this.s.ctx&&(e&&(this.step=0,this.key=0,this.bpm=152,this.next=this.s.ctx.currentTime+.08),this.on=!0)}stop(){this.on=!1}finalLap(){this.bpm=168,this.key=1,this.heat=3}tick(){let t=this.s.ctx;if(!(!t||!this.on||t.state!=="running"))for((!this.next||this.next<t.currentTime-.3)&&(this.next=t.currentTime+.05);this.next<t.currentTime+.16;)this.beat(this.next,this.step++),this.next+=60/this.bpm/4}v(t,e,i,s,r,a,o){let l=this.s.ctx,c=l.createOscillator(),h=l.createGain(),u=l.createBiquadFilter();return c.type=s,c.frequency.setValueAtTime(e,t),o&&c.frequency.exponentialRampToValueAtTime(o,t+i),u.type="lowpass",u.frequency.setValueAtTime(a,t),u.frequency.exponentialRampToValueAtTime(Math.max(200,a*.45),t+i),h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(r,t+.006),h.gain.setValueAtTime(r,t+Math.max(.01,i*.55)),h.gain.exponentialRampToValueAtTime(6e-4,t+i),c.connect(u),u.connect(h),h.connect(this.s.mus),c.start(t),c.stop(t+i+.02),c}hiss(t,e,i,s,r="highpass"){let a=this.s.ctx,o=a.createBufferSource(),l=a.createBiquadFilter(),c=a.createGain();o.buffer=this.s.white,l.type=r,l.frequency.value=i,c.gain.setValueAtTime(s,t),c.gain.exponentialRampToValueAtTime(6e-4,t+e),o.connect(l),l.connect(c),c.connect(this.s.mus),o.start(t,Math.random()),o.stop(t+e+.02)}beat(t,e){let i=e%16,s=Math.floor(e/16),r=Math.floor(s/8)%4,a=r===2,o=(a?cg:lg)[s%8],l=this.key,c=60/this.bpm/4,h=this.heat,u=s%8===7&&i>=10;(i===0||i===6||i===8||h>1&&i===14)&&(this.v(t,150,.17,"sine",.75,900,42),this.hiss(t,.02,3e3,.1)),(i===4||i===12||u)&&(this.hiss(t,.15,1500,u?.2+(i-10)*.02:.3,"bandpass"),this.v(t,220,.1,"triangle",.25,2e3,130)),(i%2===0||h>1)&&this.hiss(t,i%4===2?.09:.03,7500,i%4===2?.1:.055),e%128===0&&this.hiss(t,1.3,5e3,.15);let d=[0,null,0,12,null,0,7,null,0,null,0,12,null,10,7,5][i];if(d!==null){let g=Zs(o[0]+l+d-0);this.v(t,g,c*1.5,"sawtooth",.24,760),this.v(t,g,c*1.5,"square",.1,420)}if(i===2||i===5||i===10||i===13&&s%2)for(let g of o[1])this.v(t,Zs(g+l),c*(i===5?1.9:1.1),"sawtooth",.055,2600);h>0&&i%2===0&&this.v(t,Zs(o[1][i/2%3]+12+l),c*.9,"square",.022,2400);let p=e%128;if(r===1||a||h>1||r===3&&h>0){for(let[g,v,m]of a?ug:hg)if(g===p){let f=this.v(t,Zs(v+l),c*m*.97,"square",.062,3600),b=this.v(t,Zs(v+l)*1.005,c*m*.97,"sawtooth",.045,3e3),E=this.s.ctx;if(m>3){let M=E.createOscillator(),I=E.createGain();M.frequency.value=6,I.gain.setValueAtTime(0,t),I.gain.linearRampToValueAtTime(7,t+c*2.5),M.connect(I),I.connect(f.frequency),I.connect(b.frequency),M.start(t),M.stop(t+c*m)}}}}};var dg={p:[Uint16Array,4,!0],n:[Int8Array,4,!0],c:[Uint8Array,4,!0],m:[Uint8Array,4,!0],u:[Uint16Array,2,!0]},fg={p:"position",n:"normal",c:"aCol",m:"aMat",u:"uv"};async function pg(n){let t=await fetch(n);if(!t.ok)throw new Error(`${n}: ${t.status}`);let e=new Uint8Array(await t.arrayBuffer());return e[0]!==31||e[1]!==139?e.buffer:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function Dh(n){let t=await pg(n),e=new DataView(t).getUint32(0,!0),{parts:i}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let[a,o]of Object.entries(i)){let l=new ge,c=new Float32Array(o.n*3),h=new Uint16Array(t,s+o.a.p[0],o.a.p[1]);for(let u=0;u<o.n;u++)for(let d=0;d<3;d++)c[u*3+d]=o.lo[d]+h[u*4+d]/65535*o.span[d];l.setAttribute("position",new ne(c,3));for(let u of["n","c","m","u"])if(o.a[u]){let[d,p,g]=dg[u];l.setAttribute(fg[u],new ne(new d(t,s+o.a[u][0],o.a[u][1]),p,g))}l.setIndex(new ne(new(o.wide?Uint32Array:Uint16Array)(t,s+o.a.i[0],o.a.i[1]),1)),l.computeBoundingSphere(),l.computeBoundingBox(),l.userData=o,r[a]=l}return r}var ra=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("Could not load "+n)),i.src=n});var ki=new U(-.46,.6,.62).normalize(),$t={uFar:{value:null},uFarM:{value:new Wt},uFarOn:{value:0},uTime:{value:0},uShade:{value:null},uShadeBox:{value:new ie(0,0,1,1)},uHaze:{value:new wt(.5,.66,.84)},uCamW:{value:new Wt}},mg=`
uniform highp sampler2DShadow uFar; uniform mat4 uFarM; uniform float uFarOn; uniform mat4 uCamW; uniform vec3 uHaze;
float farSun(vec3 vp, vec3 vn){ if(uFarOn<.5) return 1.; vec3 w=(uCamW*vec4(vp,1.)).xyz+(uCamW*vec4(vn,0.)).xyz*.22; vec4 q=uFarM*vec4(w,1.); vec3 p=q.xyz*.5+.5; if(p.x<=0.||p.x>=1.||p.y<=0.||p.y>=1.) return 1.; p.z-=.0009; float t=0.; const float e=.00034;
 t+=texture(uFar,p); t+=texture(uFar,p+vec3(e,e*.4,0.)); t+=texture(uFar,p+vec3(-e*.4,e,0.)); t+=texture(uFar,p+vec3(-e,-e*.4,0.)); t+=texture(uFar,p+vec3(e*.4,-e,0.)); return t*.2; }
`;function Ze(n){Object.assign(n.uniforms,{uFar:$t.uFar,uFarM:$t.uFarM,uFarOn:$t.uFarOn,uCamW:$t.uCamW,uHaze:$t.uHaze,uTime:$t.uTime}),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+mg).replace("#include <lights_fragment_begin>",Ct.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= farSun( -vViewPosition, normal );")).replace("#include <fog_fragment>",`{ if(!(gl_FragColor.r+gl_FragColor.g+gl_FragColor.b<1e4)) gl_FragColor.rgb=uHaze*.25; gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(40.)); float hd=length(vViewPosition); vec3 hv=(uCamW*vec4(normalize(-vViewPosition),0.)).xyz; float hz=1.-exp(-max(0.,hd-30.)*.00085); vec3 sunD=vec3(${ki.toArray().map(t=>t.toFixed(4)).join(",")}); gl_FragColor.rgb=mix(gl_FragColor.rgb,uHaze+vec3(.5,.34,.16)*pow(max(0.,dot(hv,sunD)),6.),hz); }`)}function Uh(n){let t=new yn(4,4,Fe);t.compareFunction=Vs,t.minFilter=t.magFilter=Ee;let e=new _e(4,4,{depthTexture:t});n.setRenderTarget(e),n.clear(),n.setRenderTarget(null),$t.uFar.value=t,$t.uFarOn.value=0}var aa=class{constructor(t,e){this.scene=t;let i=this.light=new as(16769204,5.2);i.castShadow=!0,i.shadow.mapSize.setScalar(e.carShadow);let s=i.shadow.camera;s.left=s.bottom=-24,s.right=s.top=24,s.near=1,s.far=160,i.shadow.bias=-.001,i.shadow.normalBias=.045,i.shadow.radius=2.2,t.add(i,i.target,new rs(16771535,14201996,.85))}follow(t){let e=this.light,i=48/e.shadow.mapSize.x;e.target.position.set(Math.round(t.x/i)*i,t.y,Math.round(t.z/i)*i),e.position.copy(e.target.position).addScaledVector(ki,80),e.target.updateMatrixWorld()}bake(t,e,i){let s=new ts(-1,1,1,-1,1,1600),r=i.getCenter(new U);s.position.copy(r).addScaledVector(ki,800),s.lookAt(r),s.updateMatrixWorld();let a=new U,o=new Ye,l=s.matrixWorldInverse;for(let v=0;v<8;v++)o.expandByPoint(a.set(v&1?i.max.x:i.min.x,v&2?i.max.y:i.min.y,v&4?i.max.z:i.min.z).applyMatrix4(l));Object.assign(s,{left:o.min.x,right:o.max.x,bottom:o.min.y,top:o.max.y,near:Math.max(1,-o.max.z-20),far:-o.min.z+20}),s.updateProjectionMatrix();let c=new yn(e,e,Fe);c.compareFunction=Vs,c.minFilter=c.magFilter=Ee;let h=new _e(e,e,{depthTexture:c,format:En}),u=[],d=[],p=new ei({side:ue});this.scene.traverse(v=>{if(v.isMesh){if(!v.userData.still){v.visible&&(d.push(v),v.visible=!1);return}u.push([v,v.material]),v.material=v.material.userData.leaf||p}});let g=[t.shadowMap.autoUpdate,this.scene.background];t.shadowMap.autoUpdate=!1,this.scene.background=null,t.setRenderTarget(h),t.clear(),t.render(this.scene,s),t.setRenderTarget(null),[t.shadowMap.autoUpdate,this.scene.background]=g;for(let[v,m]of u)v.material=m;for(let v of d)v.visible=!0;$t.uFar.value=c,$t.uFarM.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),$t.uFarOn.value=1,this.far?.dispose(),this.far=h}};var Pl=["plaster","blocks","rock","grass","asphalt","pavers","planks"],gg=[1,.3,.42,.11,.26,.2,.34,.5],Ll={uCol:{value:null},uNor:{value:null}};async function Nh(n,t=()=>{}){let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d",{willReadFrequently:!0});for(let[s,r]of[["uCol","col"],["uNor","nor"]]){let a=new Uint8Array(n*n*4*Pl.length);(await Promise.all(Pl.map(c=>ra(`assets/tex/${c}_${r}.webp`).then(h=>(t(),h))))).forEach((c,h)=>{i.drawImage(c,0,0,n,n),a.set(i.getImageData(0,0,n,n).data,h*n*n*4)});let l=new jn(a,n,n,Pl.length);l.format=qe,l.type=hi,r==="col"&&(l.colorSpace=oe),l.wrapS=l.wrapT=Os,l.minFilter=ci,l.magFilter=Ee,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,Ll[s].value?.dispose(),Ll[s].value=l}}var fs=`
uniform highp sampler2DArray uCol,uNor; uniform sampler2D uShade; uniform vec4 uShadeBox; varying vec3 vW; varying vec3 vWN;
vec3 mean(float l){ return l<1.5?vec3(.235,.215,.160):l<2.5?vec3(.50,.42,.315):l<3.5?vec3(.29,.24,.18):l<4.5?vec3(.13,.20,.025):l<5.5?vec3(.165,.155,.16):l<6.5?vec3(.24,.16,.10):vec3(.05,.035,.028); }
vec3 detail(vec2 q,float l){ return texture(uCol,vec3(q,l-1.)).rgb; }
vec3 bend(vec3 n,vec2 q,float l,float k){ vec3 t=texture(uNor,vec3(q,l-1.)).xyz*2.-1.; t.xy*=k; vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition); vec2 u=dFdx(q),v=dFdy(q); vec3 p=cross(b,n),r=cross(n,a); vec3 T=p*u.x+r*v.x,B=p*u.y+r*v.y; float m=max(dot(T,T),dot(B,B)); if(m<1e-12) return n; float s=inversesqrt(m); return normalize(T*(t.x*s)+B*(t.y*s)+n*t.z); }
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float cloudy(vec2 p){return vn(p)*.55+vn(p*2.3+7.)*.3+vn(p*5.1+3.)*.15;}
float standing(){ vec2 q=(vW.xz-uShadeBox.xy)/uShadeBox.zw; return (q.x<0.||q.y<0.||q.x>1.||q.y>1.)?1.:mix(1.,texture2D(uShade,q).r,smoothstep(.4,.9,vWN.y)); }
`,ps=()=>({...Ll,uShade:$t.uShade,uShadeBox:$t.uShadeBox}),ms=n=>n.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 w=vec4(transformed,1.); vec3 wn=objectNormal;
#ifdef USE_INSTANCING
w=instanceMatrix*w; wn=mat3(instanceMatrix)*wn;
#endif
vW=(modelMatrix*w).xyz; vWN=normalize(mat3(modelMatrix)*wn); }`);function oa({bob:n=!1,tint:t=n,double:e=!1}={}){let i=new ui({roughness:1,metalness:1,side:e?ue:_i});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,ps()),Ze(s),s.vertexShader=ms(s.vertexShader).replace("#include <common>",`#include <common>
attribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; varying vec4 vM; varying vec3 vP; varying vec3 vON; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=vec4(pow(aCol.rgb,vec3(2.2)),aCol.a); vM=aMat; vP=position; vON=normal;
 #ifdef USE_INSTANCING
 vP+=vec3(instanceMatrix[3][0],instanceMatrix[3][1],instanceMatrix[3][2])*vec3(.37,0.,.61);
 ${n?"float ph=instanceMatrix[3][0]*3.1+instanceMatrix[3][2]*1.7; float j=max(0.,sin(uTime*7.+ph))*(.5+.5*sin(ph*5.)); transformed.y+=j*.28; transformed.x+=sin(uTime*3.5+ph)*.05*position.y;":""}
 #endif
 #ifdef USE_INSTANCING_COLOR
 if(aMat.z*12.75>2.5&&aMat.z*12.75<3.5&&aCol.r>.99) vC.rgb=instanceColor;
 #endif`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC; varying vec4 vM; varying vec3 vP; varying vec3 vON;${fs} float lay; vec2 tq;`).replace("#include <color_fragment>",`lay=floor(vM.z*12.75+.5); if(lay>2.5&&lay<3.5&&vC.a>=0.&&${t?"true":"false"}) lay=0.; vec3 an=abs(vON); tq=an.y>.6?vP.xz:an.x>an.z?vP.zy:vP.xy; float sc=${gg.map((r,a)=>`lay<${a}.5?${r.toFixed(2)}:`).join("")}1.; tq*=sc; vec3 base=vC.rgb; if(lay>.5) base*=mix(vec3(1.),detail(tq,lay)/mean(lay),.85); if(lay>.5&&lay<1.5){ float g=cloudy(vP.xz*.35+vP.y*.23); base*=.86+.26*g; } diffuseColor.rgb=base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(lay>.5) normal=bend(normal,tq,lay,1.);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vC.rgb*vM.w*5.;").replace("#include <aomap_fragment>","float ao=vC.a*standing(); reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*mix(ao,1.,.4);")},i.customProgramCacheKey=()=>"world"+n+t,i}function Fh(n){let t=new ui({map:n,alphaTest:.42,side:ue,roughness:.75,metalness:0,envMapIntensity:.75});return t.alphaToCoverage=!0,t.onBeforeCompile=e=>{Object.assign(e.uniforms,ps()),Ze(e),e.vertexShader=ms(e.vertexShader).replace("#include <common>",`#include <common>
attribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=aCol; vec3 o=vec3(0.);
#ifdef USE_INSTANCING
o=vec3(instanceMatrix[3][0],0.,instanceMatrix[3][2]);
#endif
float wp=uTime*1.6+o.x*.13+o.z*.09; transformed+=vec3(sin(wp+position.y*.5),.35*sin(wp*2.3+position.x*2.),cos(wp*.8+position.z*.6))*aMat.w*.11;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;${fs}`).replace("#include <map_fragment>","vec4 L=texture2D(map,vMapUv); diffuseColor.a=L.a; float tn=vC.g*vC.g*1.75; diffuseColor.rgb=L.rgb*tn*(.86+.28*vn(vW.xz*.06));").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <aomap_fragment>",`vec3 sv=normalize((viewMatrix*vec4(${ki.toArray().map(i=>i.toFixed(4)).join(",")},0.)).xyz); float thru=pow(max(0.,dot(normalize(-vViewPosition),sv)),3.)*.9+.16; reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.2,1.25,.55)*thru*farSun(-vViewPosition,normal)*min(1.,tn); reflectedLight.indirectDiffuse*=min(1.,.35+tn*.8);`)},t.customProgramCacheKey=()=>"leaf",t.userData.leaf=new ei({map:n,alphaTest:.5,side:ue}),t}var vg=`
varying vec2 vUv; uniform vec3 sun; uniform float env;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n(p);p=p*2.03+vec3(3.1,1.7,5.3);a*=.5;}return s;}
float puff(vec3 d){ float e=d.y; if(e<.015) return 0.; vec3 q=vec3(d.x,0.,d.z)/length(d.xz); float band=smoothstep(.02,.10,e)*(1.-smoothstep(.30,.62,e)); float base=fbm(vec3(q*3.2)+vec3(0.,e*5.5,0.)); float hi=fbm(vec3(q*9.)+vec3(4.,e*15.,2.)); float f=base*.72+hi*.34; return smoothstep(.53,.66,f-.10*(1.-band))*band; }
void main(){ float ph=(vUv.x-.5)*6.2831853, th=vUv.y*3.14159265; vec3 d=vec3(cos(ph)*sin(th),-cos(th),sin(ph)*sin(th)); float e=max(d.y,0.), s=max(dot(d,sun),0.);
 vec3 c=mix(vec3(.46,.66,.90),vec3(.05,.19,.56),pow(e,.55)); c=mix(c,vec3(.86,.84,.78),exp(-e*9.)*.55); c+=vec3(1.,.72,.4)*(pow(s,9.)*.28+pow(s,90.)*.7);
 float cl=puff(d); if(cl>.001){ float up=puff(normalize(d+sun*.05)), up2=puff(normalize(d+sun*.11)); float lit=clamp(1.1-.55*up-.4*up2,0.,1.); vec3 cc=mix(vec3(.50,.58,.72),vec3(1.55,1.42,1.22),lit); cc+=vec3(1.,.7,.4)*pow(s,6.)*.7*(1.-cl); c=mix(c,cc,cl*.96); }
 float w=fbm(vec3(d.xz/(e+.18)*1.4,7.)); c=mix(c,vec3(1.1,1.08,1.05),smoothstep(.52,.85,w)*.30*smoothstep(.25,.6,e));
 if(d.y<0.){ vec3 g=mix(vec3(.16,.25,.30),vec3(.24,.22,.17),step(0.,-d.z)); c=mix(vec3(.55,.66,.76),g,smoothstep(0.,-.14,d.y)); }
 if(env>.5){ c+=vec3(1.,.82,.58)*smoothstep(.9965,.9992,s)*26.; } else c+=vec3(1.,.86,.62)*smoothstep(.9990,.9996,s)*14.;
 gl_FragColor=vec4(c,1.); }`;function Oh(n,t=2048){let e=new de({fragmentShader:vg,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{sun:{value:ki},env:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!1}),i=new Mi,s=new At(new Oe(2,2),e);s.frustumCulled=!1,i.add(s);let r=new ji,a=(c,h)=>{let u=new _e(c,c/2,{type:fi,minFilter:ci,generateMipmaps:!0});return u.texture.mapping=Fs,u.texture.anisotropy=4,e.uniforms.env.value=h,n.setRenderTarget(u),n.render(i,r),n.setRenderTarget(null),u},o=a(t,0),l=a(1024,1);return{background:o.texture,light:l.texture}}function Dl(n,t,e,i,s=[]){let r=new es(n),a=t.background,o;if(i){t.background=e.light,s.forEach(h=>{h.visible=!1});let l=new Bs(256,{type:fi}),c=new ks(.5,2500,l);c.position.copy(i),c.update(n,t),s.forEach(h=>{h.visible=!0}),o=r.fromCubemap(l.texture).texture,t.background=a,l.dispose()}else o=r.fromEquirectangular(e.light).texture;return r.dispose(),o}var la=[[1500,90],[420,84],[250,52],[200,24],[160,16],[0,15.5],[-120,16.5],[-160,32],[-186,53],[-236,57],[-239,20],[-231,-8],[-246,-34],[-272,-34],[-287,-8],[-287,60],[-318,63],[-356,36],[-371,-44],[-360,-116],[-333,-196],[-350,-300],[-440,-430],[-700,-640],[-1500,-760],[-1500,-1500],[1500,-1500]],ca=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},xg=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=De(n-e),r=De(t-i);return(ca(e,i)*(1-s)+ca(e+1,i)*s)*(1-r)+(ca(e,i+1)*(1-s)+ca(e+1,i+1)*s)*r},gs=(n,t,e=4)=>{let i=.5,s=0;for(let r=0;r<e;r++)s+=i*xg(n,t),n=n*2.03+5.3,t=t*2.03+1.7,i*=.5;return s};function vs(n,t){let e=1e9,i=!1;for(let s=0,r=la.length-1;s<la.length;r=s++){let[a,o]=la[r],[l,c]=la[s],h=l-a,u=c-o,d=Math.max(0,Math.min(1,((n-a)*h+(t-o)*u)/(h*h+u*u)));e=Math.min(e,Math.hypot(n-a-h*d,t-o-u*d)),o>t!=c>t&&n<(l-a)*(t-o)/(c-o)+a&&(i=!i)}return i?e:-e}var zh=(n,t,e,i,s)=>{let r=[];for(let o=e;o<=i+.01;o+=s)r.push(o);let a=s;for(let o=e;o>n;)a*=1.16,o-=a,r.unshift(Math.max(n,o));a=s;for(let o=r[r.length-1];o<t;)a*=1.16,o+=a,r.push(Math.min(t,o));return r},ha=class{constructor(t,e=3){this.track=t,this.xs=zh(-1500,1500,-410,260,e),this.zs=zh(-1400,1500,-330,110,e);let i=this.xs.length,s=this.zs.length;this.h=new Float32Array(i*s),this.mix=new Float32Array(i*s*3),this.knots=[];for(let r=0;r<t.n;r+=8)this.knots.push([t.x[r],t.z[r],Math.min(t.y[r],r*t.step>t.lip-30&&r*t.step<t.land?6:99)]);for(let r=0;r<s;r++)for(let a=0;a<i;a++)this.cell(a,r,r*i+a)}road(t,e){let i=this.track,s=1e9,r=0;for(let o=0;o<i.n;o+=2){let l=(i.x[o]-t)**2+(i.z[o]-e)**2;l<s&&(s=l,r=o)}let a=i.project(t,e,r*i.step);return{dist:Math.sqrt(s),s:a.s,d:a.d}}base(t,e,i){if(i<0){let u=this.isle(t,e);return Math.max(-Math.min(16,1+-i*.22),u)}let s=0,r=0;for(let[u,d,p]of this.knots){let g=(u-t)**2+(d-e)**2,v=1/(g*Math.sqrt(g)+300);s+=v,r+=v*p}r/=s;let a=Math.max(0,-e-235+Math.max(0,-t-150)*.1),o=Math.max(0,t-235),l=De((Math.min(a,400)+Math.min(o,300))/260);r+=(gs(t*.018,e*.018)-.46)*(5+22*l)+a*.34*(.55+gs(t*.006+9,e*.006)*1.3)+o*.3*(.4+gs(t*.008+3,e*.008+4)*1.3);let c=r-2;r-=(a*.34*.9+o*.2)*(1-De(i/260))*(t<-200||t>240?1:0),r=Math.max(r,3+c*.1);let h=1-Math.abs(gs(t*.0045+2,e*.0045,3)*2-1);return r+=Math.max(0,a-60)*h*h*.3*De(i/260),r}isle(t,e){let i=-99;for(let[s,r,a,o]of[[-820,520,210,95],[560,980,260,120],[-280,1180,170,60]]){let l=Math.hypot(t-s,e-r)/a;l<1.15&&(i=Math.max(i,o*(1-l*l)*(.5+gs(t*.011,e*.011,5))-3))}return i}cell(t,e,i){let s=this.xs[t],r=this.zs[e],a=vs(s,r),o=this.track,l=this.base(s,r,a),c=0;if(s>-430&&s<270&&r>-330&&r<120){let h=this.road(s,r),u=h.d>0?o.get("wallR",h.s):o.get("wallL",h.s),d=h.s>o.gallery[0]-10&&h.s<o.gallery[1]+10,p=h.s>o.lip-3&&h.s<o.land+1;if(d&&h.d<0&&(l+=17*De((-h.d-u-1)/12)*De((h.s-o.gallery[0]+10)/20)*De((o.gallery[1]+10-h.s)/20)),a>0&&!p&&(l=Math.max(l,1.6)),a>0&&r>-60&&s>-210&&s<190){let g=De((60+r)/22);l=l*(1-g)+2.9*g,c=De((70+r)/16)*De((s+138)/18)}if(p)Math.abs(h.d)<40&&a<4&&(l=Math.min(l,-3));else{let g=De((h.dist-u-2.5)/(a<0?3:15)),v=o.height(h.s,Math.max(-u-2,Math.min(u+2,h.d)))-.45;(a>-2||g<.5)&&(l=v*(1-g)+l*g),h.s>o.town[0]-20&&h.s<o.town[1]+10&&(c=Math.max(c,1-De((h.dist-u-6)/10)))}}a>=0&&a<5&&l<6&&(l=l*De(a/1.5)+-.8*(1-De(a/1.5))),this.h[i]=l,this.mix[i*3]=c,this.mix[i*3+1]=a,this.mix[i*3+2]=gs(s*.03,r*.03)}find(t,e){let i=0,s=t.length-2;for(;i<s;){let r=i+s+1>>1;t[r]<=e?i=r:s=r-1}return i}height(t,e){let i=this.find(this.xs,t),s=this.find(this.zs,e),r=this.xs.length,a=Math.max(0,Math.min(1,(t-this.xs[i])/(this.xs[i+1]-this.xs[i]))),o=Math.max(0,Math.min(1,(e-this.zs[s])/(this.zs[s+1]-this.zs[s]))),l=s*r+i;return(this.h[l]*(1-a)+this.h[l+1]*a)*(1-o)+(this.h[l+r]*(1-a)+this.h[l+r+1]*a)*o}slope(t,e){return Math.hypot(this.height(t+1.5,e)-this.height(t-1.5,e),this.height(t,e+1.5)-this.height(t,e-1.5))/3}};function kh(n){let{xs:t,zs:e,h:i,mix:s}=n,r=t.length,a=e.length,o=new Float32Array(r*a*3),l=[];for(let d=0;d<a;d++)for(let p=0;p<r;p++){let g=d*r+p;if(o[g*3]=t[p],o[g*3+1]=i[g],o[g*3+2]=e[d],p&&d&&Math.max(i[g],i[g-1],i[g-r],i[g-r-1])>-9){let v=g-r-1,m=g-r,f=g-1;l.push(v,f,m,m,f,g)}}let c=new ge;c.setAttribute("position",new ne(o,3)),c.setAttribute("aMix",new ne(s,3)),c.setIndex(l),c.computeVertexNormals();let h=new ui({roughness:.95,metalness:0});h.onBeforeCompile=d=>{Object.assign(d.uniforms,ps()),Ze(d),d.vertexShader=ms(d.vertexShader).replace("#include <common>",`#include <common>
attribute vec3 aMix; varying vec3 vX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vX=aMix;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vX;${fs} float kR; vec2 qr; float kP;`).replace("#include <color_fragment>",`vec3 wn=normalize(vWN), an=abs(wn); float far=smoothstep(60.,260.,length(vViewPosition)); qr=(an.y>.75?vW.xz:an.x>an.z?vW.zy:vW.xy)*.085; vec2 qg=vW.xz*.24; float mac=cloudy(vW.xz*.045), mid=cloudy(vW.xz*.31);
 kR=smoothstep(.80,.66,wn.y+(mid-.5)*.16); float shore=(1.-smoothstep(1.,9.,vX.y+mid*4.))*smoothstep(4.5,1.5,vW.y); kR=max(kR,shore*.9); kP=smoothstep(.45,.55,vX.x+(mid-.5)*.2)*(1.-kR);
 vec3 gr=detail(qg,4.); gr=mix(gr,detail(qg*.19,4.),.45); gr*=mix(vec3(.86,.92,.80),vec3(1.5,1.22,1.1),smoothstep(.35,.7,mac)); gr=mix(gr,vec3(.10,.13,.045),far*.45); vec3 bare=detail(vW.xz*.16,3.)*vec3(1.05,.86,.62); gr=mix(gr,bare,smoothstep(.66,.78,mid*.6+mac*.45)*.7);
 vec3 rk=mix(detail(qr,3.),detail(qr*.31+.4,3.),.45)*vec3(1.32,1.16,1.)*(.8+.45*mac); rk*=mix(1.,.55,smoothstep(1.3,.2,vW.y)); vec3 pv=detail(vW.xz*.20,6.)*vec3(1.75,1.75,1.75)*(.85+.3*mid);
 diffuseColor.rgb=mix(mix(gr,rk,kR),pv,kP);`).replace("#include <normal_fragment_maps>","normal=kP>.5?bend(normal,vW.xz*.20,6.,1.):kR>.5?bend(normal,qr,3.,1.5):bend(normal,qg,4.,.8);").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=standing(); reflectedLight.indirectSpecular*=standing()*.5;")},h.customProgramCacheKey=()=>"land";let u=new At(c,h);return u.receiveShadow=!0,u.userData.still=!0,u}function _g(n,t){let i=new Float32Array(262144);for(let r=0;r<512;r++)for(let a=0;a<512;a++)i[r*512+a]=n.height(t.x+(a+.5)/512*t.z,t.y+(r+.5)/512*t.w);let s=new Mn(i,512,512,En,Fe);return s.minFilter=s.magFilter=Ee,s.needsUpdate=!0,s}function Bh(n,t){let e=new ie(-470,-360,800,800),i=new Oe(6e3,6e3,1,1);i.rotateX(-Math.PI/2);let s=new de({transparent:!1,uniforms:{...$t,uSky:{value:t},uFloor:{value:_g(n,e)},uBox:{value:e},uSun:{value:ki}},vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vW; uniform sampler2D uSky,uFloor; uniform vec4 uBox; uniform vec3 uSun,uHaze; uniform float uTime,uFarOn; uniform highp sampler2DShadow uFar; uniform mat4 uFarM;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float wave(vec2 p){float t=uTime*.9; mat2 r=mat2(.8,.6,-.6,.8); float s=0.,a=.5; p*=.16; for(int i=0;i<5;i++){ s+=a*(1.-abs(vn(p+vec2(t*.35,t*.22)*(1.+float(i)*.35))*2.-1.)); p=r*p*2.1+3.7; a*=.46; } return s;}
vec3 sky(vec3 d){ vec2 u=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5); return textureLod(uSky,u,2.5).rgb; }
void main(){ vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW); vec2 p=vW.xz; float e=.09+dist*.0035, k=1./(1.+dist*.006); float w0=wave(p),wx=wave(p+vec2(e,0.)),wz=wave(p+vec2(0.,e)); vec3 N=normalize(vec3(-(wx-w0)/e*.62*k,1.,-(wz-w0)/e*.62*k));
 vec2 q=(p-uBox.xy)/uBox.zw; float fl=(q.x<0.||q.y<0.||q.x>1.||q.y>1.)?-16.:texture2D(uFloor,q).r; float dp=max(0.,-fl);
 float F=.02+.98*pow(1.-max(0.,dot(N,V)),5.); F=mix(F,min(F,.55),.6); vec3 R=reflect(-V,N); R.y=abs(R.y)+.02; vec3 rf=sky(normalize(R));
 vec3 deep=vec3(.008,.075,.155), mid=vec3(.015,.27,.36), shal=vec3(.17,.62,.60); vec3 c=mix(shal,mid,smoothstep(.3,3.6,dp)); c=mix(c,deep,smoothstep(3.,14.,dp)); c*=.72+.55*w0;
 float sh=1.; if(uFarOn>.5){ vec3 s=(uFarM*vec4(vW,1.)).xyz*.5+.5; if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.){ s.z-=.0012; sh=texture(uFar,s+vec3(N.xz*.0006,0.)); } } c*=mix(.5,1.,sh); vec3 o=mix(c,rf,F);
 o+=vec3(1.,.82,.55)*pow(max(0.,dot(normalize(uSun+V),N)),420.)*14.*sh;
 float edge=dp+ (vn(p*.55+uTime*.25)-.5)*1.1+sin(uTime*.9+vn(p*.07)*12.)*.22; float foam=smoothstep(1.35,.25,edge)*smoothstep(.34,.62,vn(p*2.6+uTime*.3)*.55+vn(p*6.1-uTime*.2)*.45+(.9-edge)*.35); foam+=smoothstep(.80,.92,w0)*.28*smoothstep(260.,20.,dist); o=mix(o,vec3(1.05,1.03,.98)*mix(.55,1.,sh),clamp(foam,0.,1.)*.9);
 float hz=1.-exp(-max(0.,dist-30.)*.00085); o=mix(o,uHaze+vec3(.5,.34,.16)*pow(max(0.,dot(-V,uSun)),6.),hz); gl_FragColor=vec4(o,1.); }`}),r=new At(i,s);return r.frustumCulled=!1,r.renderOrder=-1,r}var Hh=n=>{let t=parseInt(n.slice(1),16);return[t>>16,t>>8&255,t&255].map(e=>e)},Ks=class{constructor(t){this.t=t,this.p=[],this.c=[],this.m=[],this.i=[],this.u=[]}run(t,e,i,s,r=!1){let a=null,o=Math.max(1,Math.round((e-t)/i));for(let l=0;l<=o;l++){let c=t+(e-t)*l/o,h=s(c,l);if(!h){a=null;continue}let u=this.p.length/3;for(let[d,p,g,v=0,m=.85,f=0]of h){let b=this.t.point(c,d);this.p.push(b.x,b.y+p,b.z),this.c.push(...Hh(g),255),this.m.push(m*255,f*255,v*20,0)}if(a!==null)for(let d=0;d<h.length-1;d++){let p=a+d,g=u+d;r?this.i.push(p,g,p+1,p+1,g,g+1):this.i.push(p,p+1,g,p+1,g+1,g)}a=u}return this}mesh(t){let e=new ge;e.setAttribute("position",new le(this.p,3)),e.setAttribute("aCol",new ne(new Uint8Array(this.c),4,!0)),e.setAttribute("aMat",new ne(new Uint8Array(this.m),4,!0)),e.setIndex(this.i);let i=e.toNonIndexed();i.computeVertexNormals();let s=new At(i,t);return s.receiveShadow=!0,s.userData.still=!0,s}};function yg(n){let t=new ui({roughness:.9,metalness:0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,ps(),{uStart:{value:n.start},uLip:{value:n.lip},uLand:{value:n.land}}),Ze(e),e.vertexShader=ms(e.vertexShader).replace("#include <common>",`#include <common>
attribute vec4 aR; varying vec4 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vR; uniform float uStart,uLip,uLand;${fs} float rub, pnt; float box(float a,float b,float x,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`).replace("#include <color_fragment>",`float d=vR.y, S=vR.x, hw=vR.w; vec2 q=vW.xz*.27; float n1=cloudy(vW.xz*.11), n2=cloudy(vW.xz*.9); vec3 a=detail(q,5.); a=mix(a,detail(q*.27+.3,5.),.4); a*=vec3(.66,.67,.70)*(.82+.36*n1);
 float pat=step(.62,vn(vec2(floor(S/17.)*3.7,1.3)))*step(.5,vn(vec2(floor(S/17.)*9.1,4.)))*box(-hw*.9,-.6,d,.02); a*=1.-.16*pat; rub=exp(-pow((d-vR.z)/2.3,2.))*(.62+.5*n2); float t1=exp(-pow((d-vR.z-.85)/.34,2.))+exp(-pow((d-vR.z+.85)/.34,2.)); a*=1.-.44*rub-.16*min(1.,t1)*n2;
 float fw=fwidth(d), w=max(.012,fw*.6), ed=abs(d); pnt=box(hw-.38,hw-.20,ed,w); float ds=S-uStart; float fs=max(.02,fwidth(S)*.6);
 if(abs(ds)<1.25){ vec2 c=floor(vec2(d,ds)/.62+.0001); pnt=max(pnt*0.,mod(c.x+c.y,2.)); a=mix(a,vec3(.018),.9); }
 float gr=(-ds-4.4)/5.2, gi=floor(gr); if(gr>0.&&gr<8.){ float side=mod(gi,2.)<.5?-3.3:3.3, gx=abs(d-side), gs=fract(gr)*5.2; pnt=max(pnt,box(.0,.13,gs,fs*.6)*step(gx,1.25)); pnt=max(pnt,box(1.12,1.25,gx,w)*step(gs,1.6)); }
 float jl=uLip-S; if(jl>2.&&jl<19.){ float v=fract((jl+ed*.8)/6.5); pnt=max(pnt,box(.0,.30,v,fs*.2)*step(ed,hw-1.2)*.9); }
 if(jl>-.2&&jl<1.3){ pnt=mod(floor(d/.9)+step(.65,jl),2.); a=vec3(.02); }
 float wear=smoothstep(.15,.55,n2*.65+n1*.35)*(1.-.55*rub); vec3 pc=(jl>-.2&&jl<19.)?vec3(1.,.55,.05):vec3(.82,.81,.77); diffuseColor.rgb=mix(a,pc*.82,pnt*mix(.55,1.,wear));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86-.26*rub,.5,pnt*.6);").replace("#include <normal_fragment_maps>","normal=bend(normal,q,5.,.9*(1.-.5*pnt));").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=standing(); reflectedLight.indirectSpecular*=standing()*.75;")},t.customProgramCacheKey=()=>"asphalt",t}function Mg(n){let t=[],e=[],i=[],r=-1,a=n.n*1;for(let c=0;c<=a;c++){let h=c*n.step,u=n.mod(h);if(u>n.lip+.01&&u<n.land-.01){r=-1;continue}let p=n.get("half",h),g=t.length/3;for(let v=0;v<=10;v++){let m=p*(v/10*2-1),f=n.point(h,m);t.push(f.x,f.y,f.z),e.push(h,m,n.get("line",h),p)}if(r>=0)for(let v=0;v<10;v++){let m=r+v,f=g+v;i.push(m,m+1,f,m+1,f+1,f)}r=g}let o=new ge;o.setAttribute("position",new le(t,3)),o.setAttribute("aR",new le(e,4)),o.setIndex(i),o.computeVertexNormals();let l=new At(o,yg(n));return l.receiveShadow=!0,l.userData.still=!0,l}var Ul=[["#0f4fb5","#fff","BRISA"],["#e3122c","#fff","VELOCE"],["#ffc21a","#151515","PORTO SOLE"],["#0d8a5f","#fff","LIMONATA"],["#151515","#ffc21a","KERB KINGS"],["#f6f1e4","#d3262f","GELATI NOVE"],["#6a2bb8","#fff","NOTTE FM"],["#ff6a1a","#fff","TURBO TORTA"]];function Vh(){let n=document.createElement("canvas");n.width=1024,n.height=1024;let t=n.getContext("2d");t.textAlign="center",t.textBaseline="middle",Ul.forEach(([i,s,r],a)=>{let o=a*128;t.fillStyle=i,t.fillRect(0,o,1024,128),t.fillStyle=s,t.globalAlpha=.16;for(let c=-1;c<9;c++)t.beginPath(),t.moveTo(c*130,o+128),t.lineTo(c*130+50,o+128),t.lineTo(c*130+120,o),t.lineTo(c*130+70,o),t.fill();t.globalAlpha=1;let l=104;do t.font=`italic 900 ${l}px "Barlow Condensed", sans-serif`,l-=4;while(t.measureText(r).width>400);t.fillText(r,256,o+70),t.fillText(r,768,o+70)});let e=new He(n);return e.colorSpace=oe,e.anisotropy=8,e}var xs=n=>{let t=new ui(n);return t.onBeforeCompile=Ze,t.customProgramCacheKey=()=>"plain"+Object.keys(n).join(),t};function bg(n,t,e){let i=[],s=[],r=[];for(let[l,c,h,u=.1,d=.82,p=0]of e)for(let g=l,v=0;g<c-4;g+=9,v++)for(let m=0;m<3;m++){let f=(v*5+(h>0?3:0))%Ul.length,b=i.length/3;for(let E of[m,m+1]){let M=g+E*3,I=h*((h>0?n.get("wallR",M):n.get("wallL",M))-.03+p),T=n.point(M,I);for(let A of[u,u+d]){i.push(T.x,T.y+A,T.z);let N=h>0?1-E/3:E/3;s.push(N,1-(f+(A>u?.02:.98))/Ul.length)}}h>0?r.push(b,b+1,b+2,b+1,b+3,b+2):r.push(b,b+2,b+1,b+1,b+2,b+3)}let a=new ge;a.setAttribute("position",new le(i,3)),a.setAttribute("uv",new le(s,2)),a.setIndex(r),a.computeVertexNormals();let o=new At(a,xs({map:t,roughness:.5,side:ue}));return o.receiveShadow=!0,o.userData.still=!0,o}function Sg(n,t){let e=new Ks(n);for(let i of[-1,1])for(let s=0;s<n.n;s++){let r=s*n.step,a=r+n.step/2;if(a>n.lip-46&&a<n.land+26||a>n.start-60&&a<n.start+40||Math.max(...[-10,0,10].map(d=>Math.abs(n.get("curve",a+d))))<.0085)continue;let l=s%2?"#d81e2c":"#f4f1ea",c=n.get("half",r),h=n.get("half",r+n.step),u=d=>{let p=d?h:c,g=[[p-.02,.012],[p+.34,.085],[p+.8,.05],[p+1,-.06]].map(([v,m])=>[v*i,m,l,1,.6]);return i>0?g:g.reverse()};e.run(r,r+n.step,n.step,(d,p)=>u(p))}return e.mesh(t)}var Si=(n,t,e)=>{let i=n.mod(t);return i<196||i>n.len-112||i>n.lip-46&&i<n.lip||i>n.land&&i<n.land+34?"wall":i>n.gallery[0]-10&&i<n.gallery[1]+10?"gallery":i>n.lip-1&&i<n.land+1?null:i>n.town[0]&&i<n.town[1]?"stone":"armco"};function wg(n,t){let e=new Ks(n),i=s=>{let r=Si(n,s,1);return r==="armco"?["#8f9c4c",4,.95]:r==="stone"?["#a8927c",6,.9]:["#a79e92",6,.9]};for(let s=0;s<n.n;s++){let r=s*n.step;if(!Si(n,r+1,1))continue;let[a,o,l]=i(r+1),c=a==="#8f9c4c"?"#7d8f3c":a;for(let h of[-1,1])e.run(r,r+n.step,n.step,u=>{let d=n.get("half",u),p=h>0?n.get("wallR",u):n.get("wallL",u),g=[[d-.1,-.03],[d+.9,-.05],[(d+p)/2+.4,-.02],[p+.9,0],[p+2.6,-.5]].map(([v,m])=>[v*h,m,c,o,l]);return h>0?g:g.reverse()})}return e.mesh(t)}function Eg(n,t){let e=new Ks(n),i=(u,d,p,g,v,m,f,b=m,E=0)=>{e.run(u,d,2,M=>{let I=(p>0?n.get("wallR",M):n.get("wallL",M))+E,T=[[I,-.5,m,f],[I,g,m,f],[I,g,b,f],[I+v,g,b,f],[I+v,g,m,f],[I+v,-2.5,m,f]].map(([A,...N])=>[A*p,...N]);return p>0?T:T.reverse()})},s=0,r=[Si(n,1,1)];for(let u=1;u<=n.n;u++){let d=u===n.n?"end":Si(n,u*n.step+1,1);if(d===r[0])continue;let p=s*n.step,g=u*n.step;if(r[0]==="wall")for(let v of[-1,1])i(p,g,v,1.05,.42,"#d8d4ca",1,"#e8e4da");if(r[0]==="stone")for(let v of[-1,1])i(p,g,v,.95,.5,"#e0d0b4",2,"#efe4cf");s=u,r=[d]}let a=n,[o,l]=a.gallery;i(o-10,l+10,-1,6.4,1.2,"#cdbb9c",2);let c=u=>a.get("wallR",u),h=u=>a.get("wallL",u);i(o-10,l+10,1,.85,.5,"#e0d0b4",2,"#efe4cf"),e.run(o-2,l+2,2,u=>[[c(u)-.1,7,"#d9c8aa",2],[c(u)+1.7,7,"#d9c8aa",2],[c(u)+1.7,5.7,"#cdbb9c",2],[c(u)-.1,5.7,"#cdbb9c",2],[c(u)-.1,7,"#cdbb9c",2]]);for(let u=o-2;u<l-2;u+=7.2){let d=u+3.7;e.run(u,d,1.85,p=>[[-h(p)-.1,6,"#cfc0a6",1],[c(p)+.1,6,"#cfc0a6",1]],!0),e.run(u,d,1.85,p=>[[-h(p)-1.2,7,"#c9b998",1],[c(p)+.1,6.9,"#c9b998",1]]);for(let[p,g]of[[u,!1],[d,!0]])Js(e,p,[[-h(p)-.1,6],[c(p)+.1,6],[c(p)+.1,6.95],[-h(p)-.1,6.95]],"#cfc0a6",1,g)}for(let u=o-1;u<l;u+=7.2){e.run(u,u+1.3,1.3,d=>[[c(d)+.1,-.4,"#d9c8aa",2],[c(d)+.1,6,"#d9c8aa",2]],!0),e.run(u,u+1.3,1.3,d=>[[c(d)+1.5,6,"#d9c8aa",2],[c(d)+1.5,-3,"#d9c8aa",2]],!0);for(let[d,p]of[[u,!1],[u+1.3,!0]])Js(e,d,[[c(d)+.1,-.4],[c(d)+1.5,-.4],[c(d)+1.5,6],[c(d)+.1,6]],"#d9c8aa",2,p)}for(let[u,d]of[[o-2,!1],[l+2,!0]])Js(e,u,[[-h(u)-2.6,-1],[-h(u),-1],[-h(u),7.4],[-h(u)-2.6,7.4]],"#cdbb9c",2,d),Js(e,u,[[-h(u)-.1,5.7],[c(u)+1.7,5.7],[c(u)+1.7,7.5],[-h(u)-.1,7.5]],"#d9c8aa",2,d);for(let[u,d]of[[a.lip,!0],[a.land,!1]]){let p=-h(u)-.5,g=c(u)+.5;Js(e,u,[[p,-14],[g,-14],[g,-.02],[p,-.02]],"#d8c6a6",2,d)}for(let u of[-1,1])for(let[d,p]of[[a.lip-30,a.lip],[a.land,a.land+26]])e.run(d,p,2,g=>{let v=(u>0?c(g):h(g))+.44,m=[[v,1,"#d8c6a6",2],[v,-13,"#d8c6a6",2]].map(([f,...b])=>[f*u,...b]);return u>0?m:m.reverse()});return e.mesh(t)}function Js(n,t,e,i,s,r){let a=n.p.length/3;for(let[o,l]of e){let c=n.t.point(t,o);n.p.push(c.x,n.t.get("y",t)+l,c.z),n.c.push(...Hh(i),255),n.m.push(220,0,s*20,0)}r?n.i.push(a,a+1,a+2,a,a+2,a+3):n.i.push(a,a+2,a+1,a,a+3,a+2)}function Tg(n){return new de({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:n},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;uniform float uTime;void main(){float x=abs(vUv.x-.5)*2.;float n=max(1.,floor(1.));float v=fract(vUv.y*3.+x*.75*1.-uTime*2.4);float c=smoothstep(.0,.05,v)*(1.-smoothstep(.42,.48,v));float e=smoothstep(1.,.93,x)*smoothstep(0.,.03,vUv.y)*smoothstep(1.,.97,vUv.y);float rim=(1.-smoothstep(.90,.97,x)*1.)*e;float edge=smoothstep(.86,.90,x)*e;vec3 k=mix(vec3(.03,.06,.10),mix(vec3(.05,1.1,2.6),vec3(.5,2.6,3.2),c*(1.-x*.5)),max(c*.95,0.));k=mix(k,vec3(.3,2.2,3.),edge);gl_FragColor=vec4(k,e*.95);}"})}function Ag(n,t){let e=[],i=[],s=[];for(let l of n.pads){let h=Math.min(l.w,n.get("half",l.s)-.5),u=l.w>6?4:1;for(let d=0;d<u;d++){let p=l.d-h+2*h*d/u+.1,g=l.d-h+2*h*(d+1)/u-.1,v=e.length/3;for(let m=0;m<=5;m++)for(let[f,b]of[[p,0],[g,1]]){let E=n.point(l.s+(m/5-.5)*l.len,f);e.push(E.x,E.y+.03,E.z),i.push(b,m/5)}for(let m=0;m<5;m++){let f=v+m*2;s.push(f,f+1,f+2,f+1,f+3,f+2)}}}let r=new ge;r.setAttribute("position",new le(e,3)),r.setAttribute("uv",new le(i,2)),r.setIndex(s);let a=Tg(t);a.side=ue;let o=new At(r,a);return o.renderOrder=2,o}function Gh(n,t,e,i){let s=new xe,r=n.len;return s.add(Mg(n),wg(n,t),Sg(n,t),Eg(n,t),Ag(n,i)),s.add(bg(n,e,[[4,192,1],[4,192,-1],[r-108,r-3,1],[r-108,r-3,-1],[n.lip-44,n.lip-3,1],[n.lip-44,n.lip-3,-1],[n.land+2,n.land+32,1],[n.land+2,n.land+32,-1]])),s}var ua=["#e3122c","#1565ff","#ffc21a","#12a150","#ff7a1a","#ffffff","#7b3fe4","#16c3d8","#ff4fa0","#22252c"].map(n=>new wt(n)),da=class{constructor(t,e,i,s,r){Object.assign(this,{track:t,land:e,models:i,mats:s,amount:r}),this.rnd=Al(77),this.list={},this.solid=[],this.spots=[],this.group=new xe}put(t,e,i,s,r=0,a=1,o=null,l=0){let c=new Wt().compose(new U(e,i,s),new yi().setFromEuler(new ti(l,r,0,"YXZ")),Array.isArray(a)?new U(...a):new U(a,a,a));(this.list[t]||=[]).push({m:c,x:e,z:s,color:o})}road(t,e){let i=this.land.road(t,e);return{...i,edge:i.dist-(i.d>0?this.track.get("wallR",i.s):this.track.get("wallL",i.s))}}free(t,e,i){return this.solid.every(s=>Math.hypot(s[0]-t,s[1]-e)>s[2]+i)}take(t,e,i,s=.5){this.solid.push([t,e,i]),this.spots.push([t,e,i*1.15,s])}home(t,e,i,s=null,r=!1){let a=s??Math.floor(this.rnd()*5),o=[5.6,5.2,6.9,5.4,6.2][a];if(!this.free(t,e,o)||this.road(t,e).edge<o-(r?1.6:0)||vs(t,e)<o+1)return!1;let l=1e9,c=-1e9;for(let[h,u]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let d=this.land.height(t+h*o*.75,e+u*o*.75);l=Math.min(l,d),c=Math.max(c,d)}return c-l>5.2?!1:(this.put("house_"+a,t,Math.max(l+.05,c-1.3),e,i),this.take(t,e,o,.35),!0)}town(){let t=this.track,[e,i]=t.town;for(let s of[-1,1])for(let r=e-6;r<i+4;r+=1.5)for(let a of[Math.floor(this.rnd()*5)]){let o=[4.4,4.4,4.9,4.4,4.9][a],l=s>0?t.get("wallR",r):t.get("wallL",r),c=t.point(r,s*(l+o+1.3));this.home(c.x,c.z,Math.atan2(-c.tx*0+c.tz*s,-c.tx*s),a,!0)}for(let s=0;s<1500;s++){let r=20+this.rnd()*260,a=-285+this.rnd()*250;if(this.road(r,a).edge<7)continue;let o=this.road(r,a);this.home(r,a,Math.round((t.yaw(o.s)+(o.d>0?-1:1)*Math.PI/2)/.26)*.26)}for(let s=-150;s<130;s+=3)this.home(s,-42-this.rnd()*4,0);for(let s=0;s<260;s++)this.home(-215+this.rnd()*330,-62-this.rnd()*60,(this.rnd()-.5)*.3)}landmarks(){let t=this.land;this.take(92,-98,11,.3),this.put("church",92,t.height(92,-98)+.4,-98,.25),this.take(-352,42,5,.3);let e=-338,i=50;this.put("lighthouse",e,t.height(e,i),i);let s=this.track.point(this.track.start+1.2,0);this.put("gantry",s.x,s.y,s.z,this.track.yaw(this.track.start));for(let[r,a,o,l,c]of[[-60,120,1,46,0],[150,150,1.1,70,2],[-210,130,.9,38,4],[-420,-20,1.15,60,7],[40,-330,1.2,120,8],[-180,-60,.95,64,3]])this.put("balloon",r,l,a,c,o,ua[c]);for(let[r,a,o]of[[-256,12,2.7],[-270,2,2.9],[-262,-16,1.1],[-246,-8,2.8],[-262,92,1.2],[-214,110,2.1],[-120,62,1.5],[-60,90,1.9],[10,58,1.2],[70,84,2.2],[120,52,1.7],[-30,150,.6],[180,120,2.4],[-330,120,1],[-420,40,.3],[-440,-90,.1]])this.put("yacht",r,-.05,a,o,1)}paddock(){let t=this.track,e=this.amount;for(let i of[-52,-24,4,32]){let s=t.near(i,0),r=t.get("wallL",s),a=-r-1.2;this.put("stand",i,2.95,a),this.take(i,a-4,9,.35),this.take(i-7,a-4,6,.4),this.take(i+7,a-4,6,.4);for(let o=0;o<8;o++)for(let l=0;l<37;l++)this.rnd()<.74*e&&this.put("fan_"+Math.floor(this.rnd()*3),i-11.5+l*.62,2.95+1.3+o*.55-.15,a-o*.95-.35,(this.rnd()-.5)*.7,.92+this.rnd()*.14,ua[Math.floor(this.rnd()*10)])}for(let i=-112;i<130;i+=15){let s=t.near(i,0),r=t.point(s,t.get("wallR",s)+2).z;this.put("palm_"+Math.abs(i)%2,i,2.7,r,this.rnd()*6,.95+this.rnd()*.2),this.spots.push([i,r,1.3,.5]),this.put("lamp",i+7.5,2.9,r+.4,Math.PI),i%2&&this.put("parasol",i+3.8,2.9,r+1.2,this.rnd()*3,1,ua[Math.floor(this.rnd()*5)])}for(let[i,s,r]of[[60,190,-1],[t.len-105,t.len-4,-1],[20,190,1],[t.land+4,t.land+60,1],[t.land+4,t.land+60,-1],[t.lip-44,t.lip-4,-1],[t.town[0],t.town[1],1],[t.town[0],t.town[1],-1]])for(let a=i;a<s;a+=.9){if(this.rnd()>.34*e)continue;let o=r>0?t.get("wallR",a):t.get("wallL",a),l=r*(o+1+this.rnd()*(a>380&&a<620?.15:.7)),c=t.point(a,l);!this.free(c.x,c.z,.2)&&a<200||this.put("fan_"+Math.floor(this.rnd()*3),c.x,c.y-.05,c.z,Math.atan2(-c.tz*-r,c.tx*-r)+(this.rnd()-.5)*.6,.92+this.rnd()*.14,ua[Math.floor(this.rnd()*10)])}}barriers(){let t=this.track;for(let e of[-1,1])for(let i=0;i<t.len;i+=4){if(Si(t,i+2,e)!=="armco"||Si(t,i+4,e)!=="armco"||Si(t,i,e)!=="armco")continue;let s=e>0?t.get("wallR",i+2):t.get("wallL",i+2),r=t.point(i+2,e*(s+.12)),a=t.point(i,e*s),o=t.point(i+4,e*(e>0?t.get("wallR",i+4):t.get("wallL",i+4))),l=Math.atan2(-(o.z-a.z),o.x-a.x)+(e>0?0:Math.PI),c=Math.hypot(o.x-a.x,o.z-a.z);this.put("armco",r.x,r.y-.05,r.z,l+Math.PI*0,[c/4*1.01,1,1]),t.get("curve",i-4)*-e>.016&&i%8}for(let e of[-1,1])for(let i=200;i<t.lip-60;i+=3.2){if(t.get("curve",i-6)*e>-.0165||Si(t,i,e)==="gallery")continue;let r=e>0?t.get("wallR",i):t.get("wallL",i),a=t.point(i,e*(r-.18));this.put("tyres",a.x,a.y-.03,a.z,Math.atan2(-a.tz,a.tx))}}green(){let t=this.land,e=this.rnd,i=(s,r,a)=>this.free(s,r,a)&&vs(s,r)>4;for(let s=0;s<2600;s++){let r=-400+e()*700,a=-460+e()*500;if(this.road(r,a).edge<4.5||!i(r,a,2.2)||t.slope(r,a)>.75||a>-58&&r>-112&&r<190)continue;let l=r>10&&a>-260,c=e();if(c<(l?.1:.34))this.put("pine_"+s%2,r,t.height(r,a)-.2,a,e()*6.28,.8+e()*.55),this.take(r,a,2.6,.45);else if(c<.42)this.put("cypress_"+s%2,r,t.height(r,a)-.1,a,e()*6.28,.75+e()*.5),this.take(r,a,1.3,.4);else if(c<.72){let h=.7+e()*1.1;this.put("bush_"+(e()<.26?1:0),r,t.height(r,a)-.1,a,e()*6.28,h),this.spots.push([r,a,1.3*h,.45])}}for(let[s,r,a]of[[640,800,1],[900,1010,-1]])for(let o=s;o<r;o+=8.5){let l=this.track,c=l.point(o,a*((a>0?l.get("wallR",o):l.get("wallL",o))+3.4));this.road(c.x,c.z).edge<2||!this.free(c.x,c.z,1)||(this.put("cypress_"+Math.round(o)%2,c.x,t.height(c.x,c.z)-.1,c.z,e()*6,.85+e()*.3),this.take(c.x,c.z,1.3,.4))}{let s=this.track,[r,a]=s.gallery;for(let o=r-8;o<a+8;o+=2.1){let l=s.point(o,-(s.get("wallL",o)+.5)),c=s.point(o,s.get("wallR",o)+.9);e()<.75&&this.put(e()<.6?"bush_1":"bush_0",l.x,l.y+6.3,l.z,e()*6,.75+e()*.5),e()<.35&&this.put("bush_1",c.x,c.y+6.9,c.z,e()*6,.55+e()*.3)}}for(let s=0;s<420;s++){let r=-236+e()*120,a=-60+e()*86;if(this.road(r,a).edge<2.5||!i(r,a,1))continue;let l=e(),c=.6+e();this.put(l<.3?"bush_1":"bush_0",r,t.height(r,a)-.1,a,e()*6,c),this.spots.push([r,a,1.3*c,.45])}for(let s=0;s<5200*this.amount;s++){let r=this.track,a=e()*r.len,o=e()<.5?-1:1,l=o>0?r.get("wallR",a):r.get("wallL",a);if(Si(r,a,o)!=="armco")continue;let c=e()<.35,h=r.get("half",a),u=c?h+1.5+e()*Math.max(0,l-h-2.2):l+.6+e()**2*9,d=r.point(a,o*u),p=u>l+1?t.height(d.x,d.z):d.y;if(vs(d.x,d.z)<2||!this.free(d.x,d.z,.3))continue;let g=e();!c&&g<.12?this.put("bush_"+(e()<.4?1:0),d.x,p-.1,d.z,e()*6,.45+e()*.6):this.put("tuft_0",d.x,p-.06,d.z,e()*6,(c?.38:.7)+e()*.5)}for(let s=0;s<1500;s++){let r=-400+e()*660,a=-300+e()*400,o=vs(r,a);if(o<-7||o>3.5||this.road(r,a).edge<3||a>0&&r>-150&&r<165&&o>-.5)continue;let l=.7+e()**3*3.2;this.put("rock_"+s%3,r,t.height(r,a)*.5-.1,a,e()*6,[l,l*(.7+e()*.5),l],null,e()*.5)}}build(){this.landmarks(),this.paddock(),this.town(),this.barriers(),this.green();for(let[t,e]of Object.entries(this.list))for(let i of[t,t+"_leaf"]){let s=this.models[i];if(!s)continue;let r={};for(let o of e)(r[`${Math.floor(o.x/130)},${Math.floor(o.z/130)}`]||=[]).push(o);let a=i.endsWith("_leaf")?this.mats.leaf:t.startsWith("fan")?this.mats.fan:t==="balloon"||t==="parasol"?this.mats.tint:this.mats.world;for(let o of Object.values(r)){let l=new Qi(s,a,o.length);o.forEach((h,u)=>{l.setMatrixAt(u,h.m),h.color&&l.setColorAt(u,h.color)}),l.computeBoundingSphere(),l.receiveShadow=!0,l.userData.still=t!=="balloon",l.userData.small=/tuft|fan|rock|bush|parasol/.test(t),this.group.add(l);let c=this.models[i+"_far"];if(c){let h=new Qi(c,a,o.length);h.instanceMatrix=l.instanceMatrix,h.boundingSphere=l.boundingSphere,h.receiveShadow=!0,h.visible=!1,l.userData.twin=h,this.group.add(h)}}}return this.shade(),this.group}shade(){let e=document.createElement("canvas");e.width=e.height=1024;let i=e.getContext("2d"),s=$t.uShadeBox.value.set(-410,-330,680,680),r=1024/s.z;i.fillStyle="#fff",i.fillRect(0,0,1024,1024);for(let[o,l,c,h]of this.spots){let u=(o-s.x)*r,d=(l-s.y)*r,p=(c+2)*r,g=i.createRadialGradient(u,d,p*.25,u,d,p);g.addColorStop(0,`rgba(0,0,0,${1-h})`),g.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=g,i.fillRect(u-p,d-p,2*p,2*p)}let a=new He(e);a.flipY=!1,$t.uShade.value=a}};var Wh={low:{scale:.75,msaa:0,glow:4,tex:512,far:2048,carShadow:1024,crowd:.25,step:5,sky:1024,small:110,detail:-45,far3d:9},medium:{scale:1,msaa:2,glow:5,tex:512,far:4096,carShadow:1024,crowd:.7,step:3.5,sky:2048,small:230,detail:30,far3d:18},high:{scale:1,msaa:4,glow:5,tex:1024,far:4096,carShadow:2048,crowd:1,step:3,sky:2048,small:420,detail:75,far3d:28}},js=()=>new Promise(n=>setTimeout(n,0));async function qh(n,t,e,i){Uh(n);let s=new Mi;$t.uShade.value=new Mn(new Uint8Array([255,255,255,255]),1,1),$t.uShade.value.needsUpdate=!0;let r=0,a=y=>{r++,i(Math.min(.97,r/27),y)},[o,l,c]=await Promise.all([["world","Building the harbour"],["cars","Warming up engines"],["drivers","Waking the drivers"]].map(([y,R])=>Dh(`assets/${y}.bin.gz`).then(V=>(a(R),V))));await Nh(e.tex,()=>a("Laying the track"));let h=await ra("assets/tex/leaves.webp"),u=new Pe(h);u.colorSpace=oe,u.anisotropy=4,u.flipY=!1,u.needsUpdate=!0,a("Planting pines"),await js();let d=Oh(n,e.sky);s.background=d.background,s.environment=Dl(n,s,d),a("Waiting for good weather"),await js();let p=new ha(t,e.step),g=kh(p);s.add(g),a("Raising the cliffs"),await js();let v={world:oa(),fan:oa({bob:!0}),tint:oa({tint:!0}),leaf:Fh(u)},m=Bh(p,d.background);s.add(m,Gh(t,v.world,Vh(),$t.uTime)),a("Painting kerbs"),await js();let f=new da(t,p,o,v,e.crowd),b=f.build();s.add(b),a("Letting the crowd in"),await js();let E=new aa(s,e);E.bake(n,e.far,new Ye(new U(-420,-4,-330),new U(290,60,110)));let M=t.point(t.start,0),I=Dl(n,s,d,new U(M.x,M.y+2.2,M.z));s.environment=I,s.environmentIntensity=1.3,a("Lighting up");let T=b.children.filter(y=>y.userData.small),A=new U,N=b.children.filter(y=>y.userData.twin),S=b.children.filter(y=>y.userData.still===!1);return{scene:s,sun:E,sky:d,cars:l,folk:c,world:o,mats:v,land:p,things:b,update(y,R){$t.uTime.value=y,$t.uCamW.value.copy(R.matrixWorld),S.forEach((V,k)=>{V.position.y=Math.sin(y*.25+k)*1.6});for(let V of N){let k=A.copy(V.boundingSphere.center).distanceTo(R.position)<e.detail+V.boundingSphere.radius;V.visible=k,V.userData.twin.visible=!k}for(let V of T)V.visible=A.copy(V.boundingSphere.center).distanceTo(R.position)<e.small+V.boundingSphere.radius*.5}}}var Rg="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Nl=(n,t)=>new de({vertexShader:Rg,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Cg="varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float cut;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.);vec3 s=min(texture2D(t,vUv+o*px).rgb,vec3(5.));if(cut>0.){float l=max(s.r,max(s.g,s.b));s*=smoothstep(cut,cut+1.6,l);}c+=s;}gl_FragColor=vec4(c*.25,1.);}",Ig="varying vec2 vUv;uniform sampler2D t;uniform sampler2D b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(t,vUv+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}",Pg=`varying vec2 vUv;uniform sampler2D t,glow;uniform float speed,punch,time,asp,expo,fade;uniform vec2 mid;
vec3 film(vec3 x){ x*=expo; const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777); const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){ vec2 d=vUv-mid; float r=length(d*vec2(asp,1.)); float am=speed*smoothstep(.34,1.05,r)*.045; vec3 c=vec3(0.); float j=h(gl_FragCoord.xy)-.5;
 if(am>.0015){ for(int i=0;i<9;i++){ float f=(float(i)+j)/8.; c+=min(texture2D(t,vUv-d*am*f).rgb,vec3(12.)); } c/=9.; } else c=texture2D(t,vUv).rgb;
  c+=texture2D(glow,vUv).rgb*(.10+punch*.06); c=film(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.16); c=mix(c,c*c*(3.-2.*c),.16); c*=vec3(1.015,1.,.975); c*=1.-.24*smoothstep(.5,1.25,r); c+=(h(gl_FragCoord.xy+fract(time)*61.)-.5)*.006; c*=fade;
 c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c,1.); }`,_s=class{constructor(t,e){this.r=t,this.scene=new Mi,this.quad=new At(new Oe(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.cam=new ji,this.levels=e.glow,this.down=Nl(Cg,{t:{value:null},px:{value:new Ft},cut:{value:0}}),this.up=Nl(Ig,{t:{value:null},b:{value:null},px:{value:new Ft},k:{value:1}}),this.last=Nl(Pg,{t:{value:null},glow:{value:null},speed:{value:0},punch:{value:0},time:{value:0},asp:{value:1},expo:{value:1.22},fade:{value:1},mid:{value:new Ft(.5,.52)}}),this.samples=e.msaa,this.main=new _e(4,4,{type:fi,samples:e.msaa}),this.d=[],this.u=[];for(let i=0;i<6;i++){let s=()=>new _e(4,4,{type:fi,depthBuffer:!1});this.d.push(s()),this.u.push(s())}}size(t,e){this.main.setSize(t,e),this.last.uniforms.asp.value=t/e;for(let i=0;i<6;i++){let s=Math.max(2,t>>i+1),r=Math.max(2,e>>i+1);this.d[i].setSize(s,r),this.u[i].setSize(s,r)}}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let{r:i,d:s,u:r}=this;i.setRenderTarget(this.main),i.render(t,e);let a=this.levels,o=this.main;for(let c=0;c<a;c++)this.down.uniforms.t.value=o.texture,this.down.uniforms.px.value.set(.5/o.width*2,.5/o.height*2),this.down.uniforms.cut.value=c?0:1.15,this.draw(this.down,s[c]),o=s[c];let l=s[a-1];for(let c=a-2;c>=0;c--)this.up.uniforms.t.value=l.texture,this.up.uniforms.b.value=s[c].texture,this.up.uniforms.px.value.set(1/l.width,1/l.height),this.draw(this.up,r[c]),l=r[c];this.last.uniforms.t.value=this.main.texture,this.last.uniforms.glow.value=l.texture,this.draw(this.last,null)}};function en({livery:n=null,colors:t=["#fff","#fff","#fff"],glass:e=!1}={}){let i=new bn({roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1}),s=i.userData.u={uLiv:{value:n},uP:{value:t.map(r=>new wt(r))},uGlow:{value:1},uBrake:{value:0},uFlash:{value:new wt(0,0,0)},uHasLiv:{value:n?1:0}};return e&&(i.transparent=!0,i.depthWrite=!1,i.side=ue),i.onBeforeCompile=r=>{Object.assign(r.uniforms,s),Ze(r),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; varying vec4 vM; varying vec3 vO; varying vec3 vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=vec4(pow(aCol.rgb,vec3(2.2)),aCol.a); vM=aMat; vO=position; vON=normal;
#ifdef USE_INSTANCING_COLOR
if(aMat.z*12.75>2.5) vC.rgb=instanceColor;
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC; varying vec4 vM; varying vec3 vO; varying vec3 vON; uniform sampler2D uLiv; uniform vec3 uP[3]; uniform float uGlow,uBrake,uHasLiv; uniform vec3 uFlash; float slot; float glaze;`).replace("#include <color_fragment>",`float vd=length(vViewPosition); if(uFarOn>.5&&vd<3.4&&fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>(vd-1.9)/1.5) discard; // fade out when right against the lens
 slot=vM.z*12.75; glaze=0.; vec3 base=vC.rgb; float rough=vM.x, metal=vM.y;
 if(slot>.5){ glaze=1.; base=slot<1.5?uP[0]:slot<2.5?uP[1]:uP[2]; if(slot<1.5&&uHasLiv>.5){ vec3 an=abs(normalize(vON)); vec2 q; float len=clamp(vO.z/4.+.5,0.,1.); if(an.x>.62) q=vec2(vO.x>0.?1.-len:len, clamp(vO.y/2.,0.,.985)*.5); else q=vec2(len,.5+clamp(vO.x/4.+.25,.008,.492)); vec4 L=texture2D(uLiv,q); base=mix(base,L.rgb,L.a); } }
 #ifdef USE_INSTANCING_COLOR
 if(slot>2.5) base=vC.rgb;
 #endif
 diffuseColor.rgb=base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rough;").replace("#include <metalnessmap_fragment>","float metalnessFactor=metal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vC.rgb*vM.w*(vC.r>vC.b*6. ? (3.2+uBrake*9.) : 2.4*uGlow) + uFlash;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=glaze;`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vC.a; reflectedLight.indirectSpecular*=mix(vC.a,1.,.25)*mix(vC.a,1.,.25); clearcoatSpecularIndirect*=vC.a; reflectedLight.directDiffuse*=mix(1.,vC.a,.35);").replace("#include <opaque_fragment>",e?`float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.); diffuseColor.a=.16+.7*fr;
#include <opaque_fragment>`:"#include <opaque_fragment>")},i.customProgramCacheKey=()=>"paint"+e,i}var wi=1024,zl=512,nn=n=>(n/4+.5)*wi,Qs=n=>wi-n/2*zl,kl=n=>zl-(n/4+.25)*wi,Ol=(n,t=800)=>`italic ${t} ${n}px "Barlow Condensed", sans-serif`,fa=n=>{let t=parseInt(n.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255},Se=(n,t,e)=>{n.fillStyle=e,n.beginPath(),t.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),n.closePath(),n.fill()},ys=(n,t,e=2.6,i="rgba(6,6,8,.82)")=>{n.strokeStyle=i,n.lineWidth=e,n.lineJoin="round",n.beginPath(),t.forEach(([s,r],a)=>a?n.lineTo(s,r):n.moveTo(s,r)),n.stroke()},mi=n=>n.map(([t,e])=>[nn(t),Qs(e)]),Je=n=>n.map(([t,e])=>[nn(t),kl(e)]);function Xh(n,t,e,i,s,r,a){n.fillStyle=r,n.beginPath(),n.ellipse(t,e,i,i,0,0,7),n.fill(),n.fillStyle=a,n.font=Ol(i*1.55,900),n.textAlign="center",n.textBaseline="middle",n.fillText(s,t-i*.06,e+i*.08)}var Fl=["GELATI NOVE","PORTO SOLE","VELOCE","BRISA","LIMONATA","KERB KINGS"],Yh={corsa(n,[,t,e]){for(let i of[-1,1])Se(n,Je([[2,i*.1],[2,i*.34],[-2,i*.24],[-2,i*.1]]),i>0?t:e);Se(n,mi([[.9,.1],[.7,.22],[-.4,.27],[-1.5,.45],[-1.5,.1]]),t),Se(n,mi([[.9,.2],[-.4,.27],[-1.5,.45],[-1.5,.51],[-.4,.32],[.9,.235]]),e)},baron(n,[,t]){Se(n,Je([[2,-.17],[2,.17],[-2,.17],[-2,-.17]]),t);for(let e of[-1,1])Se(n,Je([[2,e*.21],[2,e*.235],[-2,e*.235],[-2,e*.21]]),t)},hammer(n,[,t,e]){for(let i of[-1,1])Se(n,Je([[2,i*.07],[2,i*.33],[-2,i*.33],[-2,i*.07]]),t),Se(n,Je([[2,i*.36],[2,i*.385],[-2,i*.385],[-2,i*.36]]),e);Se(n,mi([[1.9,.24],[1.9,.29],[-1.9,.29],[-1.9,.24]]),t)},pike(n,[,t,e]){Se(n,mi([[.3,.1],[.7,1.1],[-.05,1.1],[-.5,.1]]),t),Se(n,mi([[-.6,.1],[-.15,1.1],[-.35,1.1],[-.8,.1]]),e),Se(n,Je([[2,-1],[2,1],[1.05,.5],[.9,0],[1.05,-.5]]),t)},vanta(n,[,t,e]){Se(n,mi([[2,.05],[2,.3],[.6,.36],[-.6,.9],[-2,.95],[-2,.05]]),t),Se(n,mi([[2,.3],[.6,.36],[-.6,.9],[-.75,.9],[.55,.31],[2,.26]]),e);for(let i of[-1,1])Se(n,Je([[2,i*.03],[2,i*.26],[.3,i*.1],[.3,i*.03]]),t)},kaze(n,[,t,e]){Se(n,mi([[.9,.1],[.2,.9],[-.5,.9],[.2,.1]]),t),Se(n,mi([[.05,.1],[-.65,.9],[-.9,.9],[-.2,.1]]),e),Se(n,Je([[2,.05],[2,.5],[.3,.9],[-2,.9],[-2,.42],[.3,.4]]),t),Se(n,Je([[2,-.02],[2,.03],[.3,.37],[-2,.39],[-2,.32],[.3,.32]]),e)}};function Lg(n,t){let e=t==="pike"?.34:.4;ys(n,mi([[e,.2],[e+.02,.5],[e-.02,1]])),ys(n,mi([[-.5,1],[-.5,.55],[-.4,.3],[-.28,.2],[e,.2]])),n.fillStyle="rgba(8,8,10,.8)",n.fillRect(nn(-.42),Qs(.6),30,7);for(let i of[-1,1])ys(n,Je([[1.5,i*.42],[1.2,i*.56],[.52,i*.58]]));ys(n,Je([[.52,-.58],[.5,0],[.52,.58]])),ys(n,Je([[1.5,-.42],[1.53,0],[1.5,.42]])),ys(n,Je([[-.72,-.6],[-.72,.6]])),n.fillStyle="rgba(12,12,14,.75)";for(let[i,s]of[[1.3,.46],[1.3,-.46],[.6,.5],[.6,-.5]])n.beginPath(),n.arc(nn(i),kl(s),4,0,7),n.fill()}function $h(n){let t=document.createElement("canvas");t.width=t.height=wi*2;let e=t.getContext("2d"),[i,s,r]=n.paint,a="#121317";e.scale(2,2),e.save(),e.beginPath(),e.rect(0,0,wi,zl),e.clip(),Yh[n.body](e,n.paint),e.restore();let o=document.createElement("canvas");o.width=o.height=wi*2;let l=o.getContext("2d");l.scale(2,2),Yh[n.body](l,n.paint),e.clearRect(0,0,wi,wi),e.drawImage(o,0,0,wi,wi);let c=fa(i)>.75?a:"#fbf7ec",h=fa(i)>.75?"#fff":a;Xh(e,nn(-.04),Qs(.455),43,n.number,c,h),n.body==="vanta"&&(e.save(),e.translate(nn(.98),kl(0)),e.rotate(-Math.PI/2),Xh(e,0,0,56,n.number,c,h),e.restore()),e.textBaseline="middle",e.textAlign="center";let u=Fl[n.number%Fl.length];e.font=Ol(25),e.fillStyle=fa(s)>.5?a:"#fff",e.fillStyle=fa(i)>.5?a:"#fff",e.fillText(u,nn(-1.02)+2,Qs(.155)),e.font=Ol(21),e.fillText(Fl[(n.number+2)%6],nn(.62),Qs(.6)),Lg(e,n.body);let d=new He(t);return d.colorSpace=oe,d.anisotropy=8,d.generateMipmaps=!0,d}var Ms=(n,t,e)=>n+(t-n)*e,Dg=(n,t,e)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n))*e,Ug=["x","y","z","yaw","slide","v","steer"],Ng=new U(0,1,0),tr=new U,Bl=new U,er=new U,Zh=new Wt,Hl;function Fg(){if(Hl)return Hl;let n=document.createElement("canvas");n.width=64,n.height=128;let t=n.getContext("2d");return t.filter="blur(9px)",t.fillStyle="#000",t.beginPath(),t.roundRect(13,14,38,100,10),t.fill(),Hl=new He(n)}function Og(n){let t=document.createElement("canvas");t.width=256,t.height=72;let e=t.getContext("2d");e.fillStyle="#fbf7ec",e.fillRect(0,0,256,72),e.fillStyle="#1f5fd0",e.fillRect(0,0,26,72),e.fillStyle="#15171c",e.font='italic 800 62px "Barlow Condensed", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(`${n.name.toUpperCase()} ${n.number}`,141,39);let i=new He(t);return i.colorSpace=oe,i.anisotropy=4,xs({map:i,roughness:.5})}var zg=()=>new de({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},k:{value:1}},vertexShader:"varying vec3 n,v,p;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v,p;uniform float t,k;void main(){float f=pow(1.-abs(dot(n,v)),2.2);float s=smoothstep(.86,1.,sin(p.y*16.-t*6.))*.3;vec3 c=mix(vec3(.1,1.2,2.2),vec3(1.6,2.4,2.8),f);gl_FragColor=vec4(c,(f*.85+s*.35+.05)*k);}"}),pa=class{constructor(t,e,i,s=24){this.farAt=s,this.swap=[],this.car=t,this.models=e,this.now={},this.was={},this.root=new xe,this.body=new xe,this.root.add(this.body),i.add(this.root),this.scene=i,this.names={get:d=>Object.entries({...e.cars,...e.folk}).find(([,p])=>p===d)?.[0],far:d=>e.cars[d+"_far"]||e.folk[d+"_far"]};let r=t.who,a=e.cars["car_"+r.body],o=this.u=a.userData;this.mat=en({livery:$h(r),colors:r.paint}),this.glass=en({glass:!0});let l=(d,p,g=this.body,v=!0)=>{let m=new At(d,p),f=this.names.get(d);return m.castShadow=v,f&&this.swap.push([m,d,this.names.far(f)]),m.receiveShadow=!0,g.add(m),m};l(a,this.mat);let c=l(e.cars["glass_"+r.body],this.glass,this.body,!1);c.renderOrder=3,this.driver=new xe,this.driver.position.set(...o.seat),this.body.add(this.driver),l(e.folk["body_"+r.id],this.mat,this.driver),this.head=l(e.folk["head_"+r.id],this.mat,this.driver),this.head.position.set(0,.42,.02);let h=new At(new Oe(.47,.13),Og(r)),u={corsa:[1.7,.66],baron:[1.74,.47],hammer:[1.7,.73],pike:[1.42,.62],vanta:[1.74,.68],kaze:[1.69,.7]}[r.body];h.position.set(0,u[1],-u[0]-.042),h.rotation.y=Math.PI,this.body.add(h),this.plate=h,this.wheels=[[1,o.fy,o.r,1],[-1,o.fy,o.r,1],[1,o.ry,o.rr,0],[-1,o.ry,o.rr,0]].map(([d,p,g,v])=>{let m=new xe,f=l(e.cars["wheel_"+o.rim],this.mat,m);return m.position.set(d*.8,g,p),m.scale.setScalar(g),d>0&&(f.rotation.y=Math.PI),this.root.add(m),{k:m,w:f,r:g,front:v,side:d,spin:0}}),this.shadow=new At(new Oe(2.7,5.1).rotateX(-Math.PI/2),new ei({map:Fg(),transparent:!0,depthWrite:!1,opacity:.62,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.shadow.renderOrder=1,i.add(this.shadow),this.shield=new At(new ns(1,32,20),zg()),this.shield.scale.set(1.75,1.35,2.35),this.shield.position.y=.65,this.shield.visible=!1,this.shield.renderOrder=5,this.root.add(this.shield),this.squash=0,this.squashV=0,this.roll=0,this.pitch=0,this.turn=0,this.nod=0,this.trickA=0,this.look=0,this.snap(),this.snap()}snap(){let{now:t,was:e,car:i}=this;for(let s of Ug)e[s]=t[s]??i[s],t[s]=i[s]}kick(t){this.squashV+=t}detail(t){let e=Math.hypot(this.root.position.x-t.x,this.root.position.z-t.z),i=this.light?e>this.farAt-2:e>this.farAt;if(i!==this.light){this.light=i;for(let[s,r,a]of this.swap)a&&(s.geometry=i?a:r)}}draw(t,e,i){let{car:s,now:r,was:a,root:o}=this,l=s.track,c=Math.hypot(r.x-a.x,r.z-a.z)>6,h=c?1:t;o.visible=!(s.rescue>0);let u=Ms(a.x,r.x,h),d=Ms(a.y,r.y,h),p=Ms(a.z,r.z,h),g=Dg(a.yaw,r.yaw,h)-Ms(a.slide,r.slide,h),v=Ms(a.v,r.v,h),m=Ms(a.steer,r.steer,h);this.at={x:u,y:d,z:p,yaw:g,v},o.position.set(u,d,p),this.tilt(g,e),this.spring(e,v,m,i);for(let I of this.wheels){I.spin+=v*e/I.r,I.w.rotation.x=(I.side>0?-1:1)*I.spin,I.k.rotation.y=I.front?-m*.42+(s.drift?s.drift*.5:0):0;let T=s.air&&s.airTime>.1?-.1:Math.sin(I.spin*.31+I.side*2+I.front)*.006*Math.min(1,v/20);I.k.position.y+=(I.r+T-I.k.position.y)*Math.min(1,e*18)}let f=l.ground(s.s,s.d),b=Math.max(0,d-f);this.shadow.visible=o.visible&&f>-50,this.shadow.position.set(u,f+.035,p),this.shadow.quaternion.copy(this.flat||o.quaternion),this.shadow.material.opacity=.62*Math.max(0,1-b/4),this.shadow.scale.setScalar(1+b*.12),this.shield.visible=s.airbag>0,s.airbag>0&&(this.shield.material.uniforms.t.value=i,this.shield.material.uniforms.k.value=Math.min(1,s.airbag/1.2)*(s.airbag<1.5?.6+.4*Math.sin(i*20):1));let E=this.mat.userData.u;E.uBrake.value=s.input.brake>0&&v>1?1:0;let M=s.comet>0?.55+.25*Math.sin(i*30):0;E.uFlash.value.setRGB(M*1.4,M*.9,M*.15),s.safe>0&&!s.spin&&!s.comet&&!s.airbag&&(o.visible=o.visible&&Math.sin(i*34)>-.55)}tilt(t,e){let i=this.car,s=i.track;if(tr.set(Math.sin(t),0,Math.cos(t)),er.copy(Ng),!i.air&&!s.inGap(i.s+1.5)&&!s.inGap(i.s-1.5)){let r=(s.height(i.s+1.4,i.d)-s.height(i.s-1.4,i.d))/2.8,a=s.get("bank",i.s),o=s.get("tx",i.s),l=s.get("tz",i.s);er.set(-r*o+a*l,1,-r*l-a*o).normalize()}else er.addScaledVector(tr,-Math.max(-.35,Math.min(.35,i.vy*.022))).normalize();this.up=this.up?this.up.lerp(er,Math.min(1,e*11)).normalize():er.clone(),Bl.crossVectors(this.up,tr).normalize(),tr.crossVectors(Bl,this.up),Zh.makeBasis(Bl,this.up,tr),this.root.quaternion.setFromRotationMatrix(Zh),this.flat=this.root.quaternion.clone()}spring(t,e,i,s){let r=this.car;this.squashV+=(-this.squash*260-this.squashV*15)*t,this.squash+=this.squashV*t;let a=Math.max(-.28,Math.min(.28,this.squash));this.body.scale.set(1-a*.45,1+a,1-a*.35);let o=(e-(this.lastV??e))/Math.max(t,.001);this.lastV=e;let l=r.drift?r.drift*.1:i*.055*Math.min(1,e/20),c=Math.max(-.07,Math.min(.06,-o*.0022))-(r.boost>0&&!r.air?.045:0);this.roll+=(l-this.roll)*Math.min(1,t*9),this.pitch+=(c-this.pitch)*Math.min(1,t*8);let h=0,u=0;r.spin>0&&(h=(1-(1-(1-r.spin/1.15))**2.4)*Math.PI*4),r.trick&&r.air?this.trickA=Math.min(1,this.trickA+t*1.9):this.trickA=0,this.trickA>0&&(u=(1-(1-this.trickA)**2)*Math.PI*2*r.trick),this.body.rotation.set(this.pitch,h,u+this.roll),this.body.position.y=Math.sin(s*41+r.id)*.0035+(this.trickA>0?Math.sin(this.trickA*Math.PI)*.35:0),this.carry(h,u);let d=-i*.55+(r.drift?r.drift*.35:0)+this.look;this.turn+=(d-this.turn)*Math.min(1,t*9),this.nod+=((r.spin>0?.35:r.boost>0?-.12:0)-this.nod)*Math.min(1,t*7),this.head.rotation.set(this.nod+Math.sin(s*9+r.id)*.012,this.turn,-this.turn*.25-this.roll*.8);let p=1+Math.max(-.1,Math.min(.14,-this.squash*.9));this.head.scale.set(p,2-p,p)}carry(t,e){let i=t||e;if(!i&&!this.carried)return;this.carried=i;let s=this.body;if(!this.rig){this.rig=new xe,this.root.add(this.rig);for(let r of this.wheels)this.rig.add(r.k)}this.rig.rotation.set(0,t,e),this.rig.position.y=i?s.position.y:0}portrait(t){this.shadow.visible=t}free(){this.scene.remove(this.root,this.shadow),this.mat.userData.u.uLiv.value.dispose(),this.mat.dispose(),this.plate.material.map.dispose(),this.plate.material.dispose(),this.glass.dispose(),this.shadow.material.dispose(),this.shadow.geometry.dispose(),this.shield.geometry.dispose(),this.shield.material.dispose()}};var Ei=new Te;function kg(){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.fillStyle="#ffd21f",t.fillRect(0,0,256,256),t.fillStyle="#12182a";for(let i=0;i<8;i++)for(let s of[0,1])(i+s)%2||(t.fillRect(i*32,s*16,32,16),t.fillRect(i*32,224+s*16,32,16),t.fillRect(s*16,i*32,16,32),t.fillRect(224+s*16,i*32,16,32));t.fillStyle="#e3122c",t.beginPath(),t.arc(128,128,76,0,7),t.fill(),t.fillStyle="#fff6e0",t.font='italic 900 128px "Barlow Condensed", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("K",122,136);let e=new He(n);return e.colorSpace=oe,e.anisotropy=4,e}function Bg(n,t){let e=new zi(n,n,n,8,8,8),i=e.attributes.position,s=new U,r=new U,a=n/2-t;for(let o=0;o<i.count;o++)s.fromBufferAttribute(i,o),r.copy(s).clampScalar(-a,a),s.sub(r).normalize().multiplyScalar(t).add(r),i.setXYZ(o,s.x,s.y,s.z);return e.computeVertexNormals(),e}var ma=class{constructor(t,e,i){this.scene=t,this.models=e,this.track=i,this.group=new xe,t.add(this.group),this.gold=en({colors:["#ffb52b","#fff","#fff"]});let s=new bn({map:kg(),roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.05});s.onBeforeCompile=a=>{Ze(a),a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*.28+vec3(.5,.35,.05)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.5);")},this.boxes=new Qi(Bg(1.35,.2),s,40),this.nuts=new Qi(e.world.nut,this.gold,80);for(let a of[this.boxes,this.nuts])a.frustumCulled=!1,a.castShadow=!0,this.group.add(a);this.wasp=en(),this.shots=new Map,this.oils=new Map,this.pop=[],this.oilGeo=new Vr(1,40),this.oilMat=new bn({color:394760,roughness:.06,metalness:.2,clearcoat:1,iridescence:1,iridescenceIOR:1.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),this.oilMat.onBeforeCompile=Ze;let r=this.oilGeo.attributes.position;for(let a=1;a<r.count;a++){let o=Math.atan2(r.getY(a),r.getX(a)),l=1+.14*Math.sin(o*3+1)+.09*Math.sin(o*7);r.setXY(a,r.getX(a)*l,r.getY(a)*l)}this.oilGeo.rotateX(-Math.PI/2),this.gantry()}gantry(){let t=this.track,e=t.start+.62,i=t.point(e,0),s=this.sign=new xe;s.position.set(i.x,i.y,i.z),s.rotation.y=t.yaw(e),this.scene.add(s);let r=document.createElement("canvas");r.width=2048,r.height=256;let a=r.getContext("2d");a.fillStyle="#12182a",a.fillRect(0,0,2048,256);for(let c=0;c<64;c++)a.fillStyle=c%2?"#e3122c":"#fff6e0",a.beginPath(),a.moveTo(c*32,0),a.lineTo(c*32+32,0),a.lineTo(c*32+20,24),a.lineTo(c*32-12,24),a.fill(),a.beginPath(),a.moveTo(c*32,232),a.lineTo(c*32+32,232),a.lineTo(c*32+20,256),a.lineTo(c*32-12,256),a.fill();a.fillStyle="#ffd21f",a.font='italic 900 190px "Barlow Condensed", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText("KERB KINGS",1024,140);let o=new He(r);o.colorSpace=oe,o.anisotropy=8;for(let c of[0,1]){let h=new At(new Oe(15,1.875),xs({map:o,roughness:.5}));h.position.set(0,7.85,c?1.25:-.05),h.rotation.y=c?0:Math.PI,s.add(h)}this.lamps=[];let l=new At(new zi(5.6,1.15,.3),xs({color:1382172,roughness:.6}));l.position.set(0,6.2,-.15),s.add(l);for(let c of[-2.3,2.3]){let h=new At(new zi(.14,1.1,.14),l.material);h.position.set(c,7.1,-.1),s.add(h)}for(let c=0;c<5;c++){let h=new At(new ns(.37,20,14),new ei({color:1311748}));h.scale.z=.5,h.position.set(2-c,6.2,-.32),s.add(h),this.lamps.push(h)}}lights(t){let e=t<0?Math.max(0,Math.min(5,Math.ceil((t+3.1)/.62))):0,i=t>=0&&t<3;this.lamps.forEach((s,r)=>{i?s.material.color.setRGB(.3,6,.8):r<e?s.material.color.setRGB(7,.25,.15):s.material.color.setRGB(.05,.02,.02)})}sync(t,e,i){let s=t.items;this.lights(t.time),s.boxes.forEach((r,a)=>{let o=r.off>0?0:1;r.show=(r.show??1)+(o-(r.show??1))*Math.min(1,i*(o?7:40)),Ei.position.set(r.x,r.y+1.15+Math.sin(e*2.2+a)*.1,r.z),Ei.rotation.set(.45,e*1.5+a,.35),Ei.scale.setScalar(Math.max(1e-4,r.show)),Ei.updateMatrix(),this.boxes.setMatrixAt(a,Ei.matrix)}),this.boxes.count=t.solo?0:s.boxes.length,this.boxes.instanceMatrix.needsUpdate=!0,s.bolts.forEach((r,a)=>{Ei.position.set(r.x,r.y+.78+Math.sin(e*3+a*.6)*.06,r.z),Ei.rotation.set(0,e*3+a*.5,0),Ei.scale.setScalar(r.off>0?1e-4:1),Ei.updateMatrix(),this.nuts.setMatrixAt(a,Ei.matrix)}),this.nuts.count=s.bolts.length,this.nuts.instanceMatrix.needsUpdate=!0,this.match(this.shots,s.shots,r=>{let a=new At(r.kind==="tyre"?this.models.cars.wheel_2:this.models.world.hornet,this.wasp);return a.castShadow=!0,r.kind==="tyre"&&a.scale.setScalar(.5),a},(r,a)=>{r.position.set(a.x,a.y+(a.kind==="hornet"?Math.sin(e*9)*.07:0),a.z),a.kind==="tyre"?(r.rotation.order="YXZ",r.rotation.set(e*30,a.yaw,0)):(r.rotation.order="YXZ",r.rotation.set(.12,a.yaw,Math.sin(e*7)*.15))}),this.match(this.oils,s.oils,()=>{let r=new At(this.oilGeo,this.oilMat);return r.receiveShadow=!0,r.scale.setScalar(.01),r},(r,a)=>{r.position.set(a.x,this.track.height(a.s,a.d)+.03,a.z),r.scale.setScalar(r.scale.x+(1.5-r.scale.x)*Math.min(1,i*9)),r.rotation.y=a.id})}match(t,e,i,s){let r=new Set(e.map(a=>a.id));for(let[a,o]of t)r.has(a)||(this.group.remove(o),t.delete(a));for(let a of e){let o=t.get(a.id);o||(o=i(a),t.set(a.id,o),this.group.add(o)),s(o,a)}}clear(){this.match(this.shots,[],null,null),this.match(this.oils,[],null,null)}};var Kt={smoke:0,spark:1,flame:2,star:3,water:4,paper:5,ring:6,dust:7,streak:8},Jh=1500,ga=class{constructor(t){let e=this.g=new qr;e.setAttribute("position",new le([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let i=(r,a)=>{let o=new is(new Float32Array(Jh*a),a);return o.setUsage(vh),e.setAttribute(r,o),o.array};this.aP=i("aP",4),this.aV=i("aV",4),this.aC=i("aC",4),this.aK=i("aK",4);let s=new de({transparent:!0,depthWrite:!1,blending:pl,blendSrc:ml,blendDst:Ns,side:ue,vertexShader:`attribute vec4 aP,aV,aC,aK; varying vec2 vU; varying vec4 vC; flat varying vec3 vK; void main(){ vU=position.xy; vC=aC; vK=aK.xyz; float ty=aK.x; vec4 c=viewMatrix*vec4(aP.xyz,1.); vec3 p;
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
 if(ty!=6.&&ty!=5.&&ty!=1.&&ty!=8.) a*=smoothstep(1.,.78,r); a*=vC.a; gl_FragColor=vec4(c*a,a*(1.-add)); }`});this.mesh=new At(e,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,t.add(this.mesh),this.live=[]}add(t,e,i,s,r,a,o,l){this.live.length>=Jh&&this.live.shift();let c=l.life*(.8+Math.random()*.4);this.live.push({k:t,x:e,y:i,z:s,vx:r,vy:a,vz:o,s:l.size,g:l.grow||0,l:c,L:c,c:l.color,a:l.alpha??1,gr:l.gravity||0,dr:l.drag||0,st:l.stretch||.03,r:Math.random()*6.28,rv:l.spin??(Math.random()-.5)*2,q:Math.random(),floor:l.floor,fade:l.fadeIn||0})}update(t){let e=0,i=[];for(let s of this.live){if(s.l-=t,s.l<=0)continue;let r=Math.exp(-s.dr*t);s.vx*=r,s.vz*=r,s.vy=s.vy*r-s.gr*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.s+=s.g*t,s.r+=s.rv*t,s.floor!==void 0&&s.y<s.floor&&(s.y=s.floor,s.vy*=-.35,s.vx*=.7,s.vz*=.7),i.push(s);let a=e*4,o=s.l/s.L,l=s.a*Math.min(1,o*1.8)*(s.fade?Math.min(1,(1-o)/s.fade):1);this.aP.set([s.x,s.y,s.z,s.s],a),this.aV.set([s.vx,s.vy,s.vz,s.st],a),this.aC.set([s.c[0],s.c[1],s.c[2],l],a),this.aK.set([s.k,s.r,s.q,0],a),e++}this.live=i,this.g.instanceCount=e;for(let s of["aP","aV","aC","aK"])this.g.attributes[s].needsUpdate=!0}clear(){this.live=[]}},va=class{constructor(t,e=1400){this.max=e,this.p=new Float32Array(e*12),this.a=new Float32Array(e*4);let i=this.g=new ge;i.setAttribute("position",new ne(this.p,3)),i.setAttribute("al",new ne(this.a,1));let s=[];for(let a=0;a<e;a++)s.push(a*4,a*4+1,a*4+2,a*4+1,a*4+3,a*4+2);i.setIndex(s);let r=new de({transparent:!0,depthWrite:!1,side:ue,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.014,a);}"});this.mesh=new At(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,t.add(this.mesh),this.n=0,this.last=new Map}mark(t,e,i,s,r,a,o,l){let c=this.last.get(t),h=[e-r*o,i,s-a*o,e+r*o,i,s+a*o];if(!(c&&Math.hypot(c.x-e,c.z-s)<.5)){if(c&&Math.hypot(c.x-e,c.z-s)<4){let u=this.n++%this.max;this.p.set([...c.e,...h],u*12),this.a.set([c.al,c.al,l,l],u*4),this.g.attributes.position.needsUpdate=this.g.attributes.al.needsUpdate=!0}this.last.set(t,{x:e,z:s,e:h,al:c?l:0})}}lift(t){this.last.delete(t)}clear(){this.p.fill(0),this.a.fill(0),this.last.clear(),this.g.attributes.position.needsUpdate=this.g.attributes.al.needsUpdate=!0}};var Hg=[[1,1,1],[.35,1.5,5],[5,2.2,.35],[4.5,.7,5]],jt=n=>(Math.random()-.5)*2*n,xa=class{constructor(t){this.sparks=new ga(t),this.skids=new va(t),this.tick=0}clear(){this.sparks.clear(),this.skids.clear()}back(t,e,i=0){let s=t.at,r=t.u,a=Math.cos(s.yaw),o=-Math.sin(s.yaw),l=Math.sin(s.yaw),c=Math.cos(s.yaw),h=r.ry+i;return[s.x+a*e*.82+l*h,s.y,s.z+o*e*.82+c*h,l,c,a,o]}drive(t,e,i){this.tick+=e;let s=Math.min(3,Math.floor(this.tick/.016));s&&(this.tick-=s*.016),this.tick>.1&&(this.tick=0);for(let r of t){let a=r.car;if(!r.at||a.rescue>0){this.skids.lift(a.id+"a"),this.skids.lift(a.id+"b");continue}if(!(Math.hypot(r.at.x-i.x,r.at.z-i.z)<75))continue;let l=!a.air&&(a.drift||a.spin>0||a.input.brake>0&&a.v>12);for(let c of[1,-1]){let h=a.id+(c>0?"a":"b");if(!l||a.rough){this.skids.lift(h);continue}let[u,d,p,,,g,v]=this.back(r,c);this.skids.mark(h,u,a.track.height(a.s,a.d+c*0)+.022,p,g,v,.12,.5)}for(let c=0;c<s;c++)this.step(r,a)}}step(t,e){let i=this.sparks,s=Hg[e.level];for(let r of[1,-1]){let[a,o,l,c,h,u,d]=this.back(t,r),p=-c*e.v,g=-h*e.v,v=c*e.v,m=h*e.v;if(e.drift&&!e.air){if(Math.random()<.55&&i.add(Kt.smoke,a,o+.18,l,v*.35+jt(1),.9+Math.random(),m*.35+jt(1),{size:.28,grow:1.9,life:.55,color:[.92,.9,.9],alpha:.26,drag:2}),e.level)for(let f=0;f<2;f++)i.add(Kt.spark,a,o+.08,l,v*.72+u*r*2.4+jt(3),2+Math.random()*4.5,m*.72+d*r*2.4+jt(3),{size:.034,life:.32,color:s,gravity:16,stretch:.016});e.level&&Math.random()<.6&&i.add(Kt.flame,a,o+.1,l,v*.9,.5,m*.9,{size:.24,grow:-.6,life:.16,color:s.map(f=>f*.35),alpha:.8})}if(e.boost>0||e.comet>0){let f=e.comet>0?[5,3.2,.6]:e.boostPow>1.3?[4.5,1.2,4.5]:[.8,2.2,6],b=t.at.x+u*r*.22-c*1.9,E=t.at.z+d*r*.22-h*1.9;i.add(Kt.flame,b,o+.42,E,v*.86+jt(.8),jt(.5),m*.86+jt(.8),{size:.26,grow:-.7,life:.17,color:f,alpha:.95}),Math.random()<.4&&i.add(Kt.spark,b,o+.4,E,v*.72+jt(3),1+jt(2.5),m*.72+jt(3),{size:.022,life:.28,color:f,gravity:9,stretch:.011})}if(e.rough&&e.v>6&&Math.random()<.6){let f=e.boost>0?1.4:1;i.add(Kt.dust,a,o+.1,l,v*.35+jt(1.6),1.2+Math.random()*1.8,m*.35+jt(1.6),{size:.3*f,grow:1.7,life:.65,color:[.62,.52,.36],alpha:.42,drag:2}),Math.random()<.35&&i.add(Kt.paper,a,o+.1,l,v*.3+jt(2),3+jt(1.5),m*.3+jt(2),{size:.045,life:.6,color:[.16,.25,.05],gravity:12,spin:12})}}if(e.drafting&&e.draft>.35&&Math.random()<.6){let r=t.at,a=Math.sin(r.yaw),o=Math.cos(r.yaw),l=(Math.random()<.5?-1:1)*(1.5+Math.random()*.8);i.add(Kt.streak,r.x-o*l+a*2,r.y+.3+Math.random()*1.3,r.z+a*l+o*2,a*e.v*.55,0,o*e.v*.55,{size:.02,life:.26,color:[.9,1,1.1],alpha:.2,stretch:.035})}e.spin>0&&Math.random()<.35&&i.add(Kt.star,t.at.x+jt(.8),t.at.y+1.7,t.at.z+jt(.8),jt(2),1.5,jt(2),{size:.16,life:.55,color:[1.6,1.1,.15],spin:6})}burst(t,e,i,s,r,a,o,l){for(let c=0;c<e;c++){let h=Math.random()*6.283,u=a*(.35+Math.random()*.65);this.sparks.add(t,i,s,r,Math.cos(h)*u,o*(.3+Math.random()*.9),Math.sin(h)*u,typeof l=="function"?l(c):l)}}ring(t,e,i,s,r,a=.45){this.sparks.add(Kt.ring,t,e,i,0,0,0,{size:.6,grow:s,life:a,color:r.map(o=>o*.5),alpha:.55,spin:0})}event(t,e){let i=e?.at||{x:0,y:0,z:0,v:0,yaw:0},s=t.x??i.x,r=t.y??i.y,a=t.z??i.z,o=()=>({size:.07,life:1.3,color:[[1.2,.1,.12],[1.3,.8,.05],[.05,.4,1.2],[.1,.8,.3],[1,1,1]][Math.floor(Math.random()*5)],gravity:5,drag:1.6,spin:9});if(t.type==="box"&&(this.burst(Kt.paper,20,s,r+1,a,7,5,o),this.burst(Kt.star,6,s,r+1,a,5,4,{size:.2,life:.5,color:[1.6,1.3,.3],gravity:6})),t.type==="bolt"&&this.burst(Kt.star,5,s,r+.9,a,3.5,3.5,{size:.13,life:.4,color:[1.8,1.2,.2],gravity:5}),t.type==="hit"&&(e.kick(-5),this.burst(Kt.star,9,s,r+.8,a,6,5,{size:.2,life:.6,color:[1.8,1.1,.12],gravity:9}),this.burst(Kt.dust,9,s,r+.2,a,6,1,{size:.3,grow:1.7,life:.5,color:[.8,.78,.74],alpha:.3,drag:3}),this.ring(s,r+.35,a,12,[3,1.8,.4],.3)),t.type==="land"){let l=Math.min(1.4,t.hard/12);e.kick(-6*l),this.ring(s,r+.3,a,15*l,[1.4,1.3,1.1]),this.burst(Kt.dust,Math.round(18*l),s,r+.15,a,9*l,1.3,{size:.45,grow:2.6,life:.7,color:[.78,.74,.68],alpha:.4,drag:2.5}),this.burst(Kt.spark,Math.round(26*l),s,r+.1,a,13,5,{size:.035,life:.5,color:[6,3,.8],gravity:20,floor:r+.03})}if(t.type==="wall"){let l=Math.min(26,5+t.into*1.3);e.kick(-Math.min(3,t.into*.2));for(let c=0;c<l;c++)this.sparks.add(Kt.spark,s+t.nx*.95,r+.3+Math.random()*.4,a+t.nz*.95,Math.sin(i.yaw)*i.v*.5-t.nx*5+jt(4),2+Math.random()*4,Math.cos(i.yaw)*i.v*.5-t.nz*5+jt(4),{size:.035,life:.45,color:[6,3.2,1],gravity:18})}if(t.type==="bump"&&(e?.kick(-1.6),this.burst(Kt.spark,12,s,r,a,7,4,{size:.03,life:.35,color:[5,3,1],gravity:16}),t.rel>5&&this.burst(Kt.star,4,s,r+.4,a,5,3,{size:.18,life:.4,color:[1.6,1.4,.6]})),t.type==="boost"&&(e.kick(2.4),(t.kind==="start"||t.kind==="nitro"||t.kind==="pad"||t.kind.startsWith("drift"))&&this.ring(s,r+.4,a,9,t.kind==="drift3"?[3,.6,3.4]:[.5,1.8,3.4],.3)),t.type==="hop"&&e.kick(1.6),t.type==="trick"&&this.burst(Kt.star,9,s,r+.8,a,5,3,{size:.2,life:.55,color:[.4,1.4,2.4]}),t.type==="splash"){for(let l=0;l<70;l++){let c=Math.random()*6.28,h=Math.random()*5;this.sparks.add(Kt.water,s+jt(1),.1,a+jt(1),Math.cos(c)*h,6+Math.random()*11,Math.sin(c)*h,{size:.35,grow:.5,life:1.1,color:[.95,1,1.05],alpha:.75,gravity:17})}this.ring(s,.15,a,12,[1,1.3,1.5],.9)}if(t.type==="use"&&t.item==="horn"){for(let l of[22,34,46])this.ring(s,r+.5,a,l,[3,2.2,.4],.5);this.burst(Kt.dust,26,s,r+.2,a,18,1.5,{size:.5,grow:3,life:.6,color:[.85,.8,.7],alpha:.4,drag:2})}t.type==="use"&&t.item==="comet"&&(this.ring(s,r+.5,a,20,[5,3,.5]),e.kick(7)),t.type==="airbag"&&(this.ring(s,r+.6,a,12,[.5,2,3.2]),this.burst(Kt.smoke,12,s,r+.7,a,6,3,{size:.5,grow:2,life:.5,color:[.8,.95,1.05],alpha:.5,drag:3})),(t.type==="pop"||t.type==="bounce")&&this.burst(Kt.spark,t.type==="pop"?24:9,s,r+.3,a,8,5,{size:.035,life:.4,color:[5,3,.9],gravity:14}),t.type==="pop"&&this.burst(Kt.smoke,8,s,r+.3,a,4,2,{size:.5,grow:2,life:.5,color:[.35,.34,.34],alpha:.5})}confetti(t,e,i,s=120){for(let r=0;r<s;r++){let a=[[1.2,.1,.12],[1.3,.8,.05],[.05,.4,1.2],[.1,.8,.3],[1.1,1.1,1.1]][r%5];this.sparks.add(Kt.paper,t+jt(9),e+Math.random()*3,i+jt(6),jt(3),Math.random()*3,jt(3),{size:.09,life:4,color:a,gravity:2.4,drag:1.4,spin:jt(9)})}}};var Kh=()=>new U,Ti=(n,t,e)=>n+(t-n)*e,_a=class{constructor(t,e){this.track=t,this.set=e,this.cam=new we(70,1.78,.2,5e3),this.shake=0,this.yaw=0,this.pos=Kh(),this.aim=Kh(),this.fov=70,this.mode="chase",this.t=0,this.speed=0,this.punch=0,this.shot=0,this.h=0}cut(t){this.mode=t,this.t=0,this.fresh=!0}bump(t){this.set.shake&&(this.shake=Math.min(1.1,this.shake+t))}update(t,e,i){this.t+=e;let s=t?.at;if(!s)return;let r=t.car;this.mode==="chase"?this.chase(t,s,r,e,i):this.mode==="intro"?this.intro():this.mode==="side"?this.side(s,r,e):this.mode==="podium"?this.orbit(s,e,7.4,2.9,.3,this.offset):this.mode==="show"&&this.orbit(s,e,this.wide?6.4:5.2,1.35,.22,this.offset),this.shake*=Math.exp(-e*5.5);let a=this.shake*this.shake*.34,o=performance.now()/1e3;a>4e-4&&(this.cam.position.x+=Math.sin(o*71)*a,this.cam.position.y+=Math.sin(o*83+1)*a,this.cam.rotateZ(Math.sin(o*59)*a*.1)),this.punch*=Math.exp(-e*3.2),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld()}chase(t,e,i,s,r){let a=Math.min(1,Math.max(0,e.v)/56),o=i.boost>0||i.comet>0?1:0,l=this.fresh?1:Math.min(1,s*(i.air&&!i.hopped?3.2:10)),c=i.yaw-(i.drift?this.lean=Ti(this.lean||0,i.drift*.13,Math.min(1,s*5)):this.lean=Ti(this.lean||0,0,Math.min(1,s*5)));this.yaw+=Math.atan2(Math.sin(c-this.yaw),Math.cos(c-this.yaw))*l,this.h=this.fresh?e.y:Ti(this.h,e.y,Math.min(1,s*(i.air?5:13)));let h=i.air&&!i.hopped?1:0;this.big=Ti(this.fresh?0:this.big,h,Math.min(1,s*3)),this.far=Ti(this.fresh?5.3:this.far,5.15+a*.55+o*.9+this.big*1.9,Math.min(1,s*4));let u=r?this.yaw+Math.PI:this.yaw,d=this.far,p=Math.sin(u),g=Math.cos(u),v=2.35+this.big*.5;this.cam.position.set(e.x-p*d,this.h+v,e.z-g*d);let m=this.track.project(this.cam.position.x,this.cam.position.z,i.s),f=this.track.height(m.s,Math.max(-9,Math.min(9,m.d)))+.9;this.cam.position.y<f&&!this.track.inGap(m.s)&&(this.cam.position.y=f),this.cam.up.set(0,1,0),this.cam.lookAt(e.x+p*4.2,this.h+1.02-this.big*.5,e.z+g*4.2),this.cam.rotateZ((i.rate||0)*.011*a*(r?0:1));let b=this.set.fov;this.fov=Ti(this.fresh?b:this.fov,b+a*7+o*13+this.big*5,Math.min(1,s*5)),this.cam.fov=this.fov,this.speed=Ti(this.speed,this.set.blur?Math.max(0,a-.62)*.9+o*.75:0,Math.min(1,s*6)),this.fresh=!1}intro(){let t=[{a:[-330,30,150],b:[-210,17,112],la:[-262,4,20],lb:[-262,5,40],f:50},{a:[150,48,-40],b:[98,36,-60],la:[60,22,-190],lb:[20,24,-210],f:52},{a:[27,4.1,5.5],b:[9,4.6,4.5],la:[-8,3.9,-2.5],lb:[-16,3.9,-.5],f:48}],e=2.1,i=Math.min(2,Math.floor(this.t/e)),s=t[i],r=Math.min(1,this.t/e-i),a=r*.9+.1*r*r;this.cam.position.set(...s.a.map((o,l)=>Ti(o,s.b[l],a))),this.cam.up.set(0,1,0),this.cam.lookAt(...s.la.map((o,l)=>Ti(o,s.lb[l],a))),this.cam.fov=s.f,this.speed=0,this.introDone=this.t>=e*3}side(t,e,i){let s=this.track,r=this.spot?s.gap(e.s,this.spot.s):99;if(!this.spot||r>26||r<-90||this.t>7||this.fresh){this.t=0,this.shot=(this.shot+1)%5;let o=e.s+34,l=this.shot%2?1:-1,c=this.shot,h=s.point(o,l*((l>0?s.get("wallR",o):s.get("wallL",o))-(c===2?2.4:.9)));this.spot={s:s.mod(o),x:h.x,y:s.get("y",o)+[1,2.6,.55,5.5,1.5][c],z:h.z,f:[46,38,62,44,34][c],chase:c===3},s.inGap(o)&&(this.spot={...this.spot,x:-262,z:74,y:6,f:50}),this.fresh=!0}let a=this.spot;if(a.chase){let o=e.yaw+Math.PI*.82+Math.sin(this.t*.4)*.25;this.cam.position.set(t.x+Math.sin(o)*-7,t.y+2,t.z+Math.cos(o)*-7)}else this.cam.position.set(a.x,a.y,a.z);this.aim.lerp(new U(t.x,t.y+.8,t.z),this.fresh?1:Math.min(1,i*9)),this.fresh=!1,this.cam.up.set(0,1,0),this.cam.lookAt(this.aim),this.cam.fov=Ti(this.cam.fov,a.f,1),this.speed=0}orbit(t,e,i,s,r,a){let o=this.mode==="show"?t.yaw-.72+Math.sin(this.t*r)*.35:t.yaw+.62+this.t*r;this.cam.position.set(t.x+Math.sin(o)*i,t.y+s,t.z+Math.cos(o)*i),this.cam.up.set(0,1,0),this.cam.lookAt(t.x,t.y+.78,t.z),a&&(this.cam.translateX(a[0]),this.cam.translateY(a[1])),this.cam.fov=38,this.speed=0}};function jh(n,t,e){let s={},r=new we(27,1,.1,20),a=new _e(160,160),o=new Uint8Array(25600*4),l=document.createElement("canvas");l.width=l.height=160;let c=l.getContext("2d"),h=new _s(n,{glow:3,msaa:4});h.size(160,160);let u=$t.uFarOn.value,d=h.draw.bind(h);h.draw=(p,g)=>d(p,g||a),$t.uFarOn.value=0;for(let p of tn){let g=new Mi;g.background=new wt(p.paint[0]).lerp(new wt("#ffffff"),.22),g.environment=e;let v=new as(16769722,4);v.position.set(-1.5,2,2.4),g.add(v,new rs(16777215,14201996,1.1));let m=en({colors:p.paint}),f=new At(t.folk["head_"+p.id],m),b=new At(t.folk["body_"+p.id],m);f.position.y=.42,f.rotation.y=-.34,g.add(f,b);let E=p.id==="zizi"||p.id==="nami"?.09:0;r.position.set(0,.55+E,2.25+E*3),r.lookAt(0,.48+E,0),r.updateMatrixWorld(),$t.uCamW.value.copy(r.matrixWorld),h.render(g,r),n.readRenderTargetPixels(a,0,0,160,160,o);let M=c.createImageData(160,160);for(let I=0;I<160;I++)M.data.set(o.subarray((159-I)*160*4,(160-I)*160*4),I*160*4);c.putImageData(M,0,0),s[p.id]=l.toDataURL("image/webp",.9),m.dispose()}return $t.uFarOn.value=u,a.dispose(),s}var ni=n=>`<svg viewBox="0 0 64 64" aria-hidden="true">${n}</svg>`,pe="#12182a",ya=(n,t)=>`<g transform="translate(${n})"><rect x="-9" y="17" width="18" height="36" rx="5" fill="${t}" stroke="${pe}" stroke-width="3.5"/><rect x="-5" y="9" width="10" height="8" fill="#c9d1da" stroke="${pe}" stroke-width="3"/><path d="M3 24-5 37h5l-2 10 8-14H1z" fill="#ffd21f" stroke="${pe}" stroke-width="1.6" stroke-linejoin="round"/></g>`,sn={nitro:ni(ya(32,"#1f7bff")),nitro3:ni(ya(15,"#1f7bff")+ya(49,"#1f7bff")+ya(32,"#e3122c")),tyre:ni(`<circle cx="32" cy="32" r="25" fill="#23252c" stroke="${pe}" stroke-width="3"/><circle cx="32" cy="32" r="13.5" fill="#dfe4ea" stroke="${pe}" stroke-width="3"/><path d="M32 32V20M32 32l11.400-3.700M32 32l7 9.700M32 32l-7 9.700M32 32l-11.400-3.700" stroke="${pe}" stroke-width="3.5"/><circle cx="32" cy="32" r="4" fill="#e3122c"/>`),hornet:ni(`<ellipse cx="20" cy="20" rx="13" ry="7" transform="rotate(28 20 20)" fill="#d9f1ff" stroke="${pe}" stroke-width="3"/><ellipse cx="44" cy="20" rx="13" ry="7" transform="rotate(-28 44 20)" fill="#d9f1ff" stroke="${pe}" stroke-width="3"/><path d="M32 18c9 0 14 8 14 18S39 58 32 60c-7-2-14-14-14-24s5-18 14-18z" fill="#ffc21a" stroke="${pe}" stroke-width="3.500"/><path d="M19 33h26M20 43h24M25 52h14" stroke="${pe}" stroke-width="5"/><circle cx="27" cy="25" r="2.600" fill="${pe}"/><circle cx="37" cy="25" r="2.600" fill="${pe}"/>`),oil:ni(`<path d="M8 46c0-6 9-5 12-9s-2-8 5-10 9 4 15 3 13 2 13 8 5 7 4 12-13 8-25 8S8 53 8 46z" fill="#1b1c26" stroke="${pe}" stroke-width="3"/><path d="M19 46c3-4 9-3 13-6" stroke="#7d8cff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M39 6c6 8 8 11 8 15a8 8 0 0 1-16 0c0-4 2-7 8-15z" fill="#2b2d3a" stroke="${pe}" stroke-width="3"/>`),airbag:ni(`<path d="M32 6c9 6 17 7 22 7 0 22-6 36-22 45C16 49 10 35 10 13c5 0 13-1 22-7z" fill="#22b8e8" stroke="${pe}" stroke-width="3.500"/><path d="M32 13v37c-11-7-15-17-15.500-31C22 18.500 27 16.500 32 13z" fill="#bdeeff"/>`),horn:ni(`<path d="M10 25h11L44 10v44L21 39H10z" fill="#e3122c" stroke="${pe}" stroke-width="3.500" stroke-linejoin="round"/><path d="M50 22c4 6 4 14 0 20M56 15c7 10 7 24 0 34" stroke="#ffd21f" stroke-width="4.500" fill="none" stroke-linecap="round"/>`),comet:ni(`<path d="M4 58c8-2 12-9 17-14l8 8C23 57 14 62 4 58z" fill="#ff7a1a"/><path d="M58 6c-16-1-30 9-38 27l11 11C49 36 59 22 58 6z" fill="#fff6e0" stroke="${pe}" stroke-width="3.500"/><path d="M58 6c-5 0-10 1-14.500 3l11.500 11.500C57 16 58 11 58 6z" fill="#e3122c" stroke="${pe}" stroke-width="3"/><circle cx="39" cy="25" r="5.500" fill="#1f7bff" stroke="${pe}" stroke-width="3"/><path d="M21 31 9 35l8 6zM33 43l-4 12-6-8z" fill="#ffd21f" stroke="${pe}" stroke-width="3" stroke-linejoin="round"/>`),nut:ni(`<path d="M32 5 55 18.500v27L32 59 9 45.500v-27z" fill="#ffc21a" stroke="${pe}" stroke-width="4"/><circle cx="32" cy="32" r="11" fill="${pe}"/>`),pause:ni('<path d="M20 14v36M44 14v36" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>'),brake:ni('<path d="M14 24l18 18 18-18" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),look:ni('<path d="M50 44c0-16-8-24-24-24h-12m12-12L13 20l13 12" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')},bs={nitro:"Nitro",nitro3:"Triple nitro",tyre:"Spare tyre",hornet:"Hornet drone",oil:"Oil slick",airbag:"Airbag",horn:"Air horn",comet:"Comet"},Qh={nitro:"One burst of speed",nitro3:"Three bursts of speed",tyre:"Fires ahead and bounces off walls. Hold look back to throw it behind",hornet:"Flies to the car in front of you",oil:"Drops behind you",airbag:"Blocks the next hit",horn:"Knocks away everyone nearby",comet:"Full speed and nothing can hit you"};var Bi=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstChild};var tu='<h1 class="mark">KERB<span>KINGS</span></h1><div class="kerb"></div>',Gl=n=>`${n}${["th","st","nd","rd"][n%10>3||n>10&&n<14?0:n%10]}`,Vl=[["level","Difficulty","How fast and how mean the other drivers are",Object.entries(Zr).map(([n,t])=>[n,t.label])],["laps","Race length","A lap takes about half a minute",[[3,"3 laps"],[5,"5 laps"]]],["quality","Picture quality","Lower it if the game stutters. It reloads the track",[["low","Low"],["medium","Medium"],["high","High"]]],["fps","Frame rate","A limit saves battery and keeps laptops cool",[[30,"30"],[60,"60"],[0,"No limit"]]],["fov","Field of view","How wide the camera sees",55,85,1],["steer","Steering strength","Lower is gentler, higher is sharper",.5,1.5,.1],["music","Music volume","",0,1,.05],["sound","Sound volume","Engines, hits and the crowd",0,1,.05],["help","Steering help","Follows bends a little and straightens the car when you let go","yn"],["slow","Slow motion on the big jump","A short dramatic moment in the air","yn"],["shake","Camera shake","Turn off if it bothers you","yn"],["blur","Speed blur","Blurs the edges when you go fast","yn"],["counter","Show frame rate","A small number at the top","yn"]],Ma=class{constructor(t,e){this.root=t,this.g=e,this.page=null,this.back=null,t.addEventListener("pointerover",i=>{i.target.closest("button")&&i.pointerType==="mouse"&&e.sound.play("hover")})}show(t,e=null){this.root.querySelectorAll(".screen").forEach(i=>i.remove()),this.page=t,this.back=e,t&&(this.root.append(t),(t.querySelector("[autofocus]")||t.querySelector("button"))?.focus({preventScroll:!0}))}on(t,e){for(let[i,s]of Object.entries(e))t.querySelectorAll(i).forEach(r=>r.addEventListener("click",()=>{this.g.sound.start(),this.g.sound.play(/back|no/.test(i)?"back":"click"),s(r)}));return t}start(){let t=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<900,e=this.g.save.settings.device||(t?"phone":"computer"),i=(s,r)=>`<button class="btn ${s===e?"main":""}" ${s===e?"autofocus":""} data-d="${s}">${r}</button>`;this.show(this.on(Bi(`<div class="screen">${tu}<p class="ask">Phone or computer?</p><div class="row">${e==="phone"?i("phone","Phone or tablet")+i("computer","Computer"):i("computer","Computer")+i("phone","Phone or tablet")}</div></div>`),{"[data-d]":s=>this.g.chooseDevice(s.dataset.d)}))}main(){let t=this.g.save.records;this.show(this.on(Bi(`<div class="screen">${tu}<div class="list two"><button class="btn main" autofocus id="race">Race</button><button class="btn" id="trial">Time trial</button><button class="btn" id="how">How to play</button><button class="btn" id="set">Settings</button><button class="btn" id="quit">Quit to all games</button></div><p class="best">Best lap <b>${pi(t.lap)}</b> &nbsp; Wins <b>${t.wins}</b></p></div>`),{"#race":()=>this.g.pick(!1),"#trial":()=>this.g.pick(!0),"#how":()=>this.help(()=>this.main()),"#set":()=>this.settings(()=>this.main()),"#quit":()=>this.sure("Leave the game?","You go back to the page with all the games.","Leave",()=>{location.href="../"},()=>this.main())}))}pick(t,e){let i=this.g.save.settings,s=this.on(Bi(`<div class="screen pick"><div class="head"><h2>${t?"Time trial":"Pick your driver"}</h2></div><div class="who" aria-live="polite"></div><div class="faces">${tn.map(a=>`<button class="face" data-id="${a.id}" aria-label="${a.name}, ${a.animal}" style="--c:${a.paint[0]};background-image:url(${this.g.faces[a.id]||""})"><span>${a.name}</span></button>`).join("")}</div><div class="foot"><button class="btn small" id="back">Back</button>${t?"":this.seg("level",Vl[0][3],i.level)}${this.seg("laps",Vl[1][3],i.laps)}<button class="btn main" id="ok">${t?"Start":"Race"}</button></div></div>`),{"#back":()=>this.g.toMenu(),"#ok":()=>this.g.startRace({trial:t}),"[data-id]":a=>r(a.dataset.id)}),r=(a,o)=>{let l=tn.find(h=>h.id===a);s.querySelectorAll(".face").forEach(h=>h.setAttribute("aria-pressed",h.dataset.id===a));let c=(h,u)=>`<div class="stat"><span>${h}</span><span class="pips" role="img" aria-label="${u} of 5">${[1,2,3,4,5].map(d=>`<i class="${d<=u?"on":""}"></i>`).join("")}</span></div>`;s.querySelector(".who").innerHTML=`<h3>${l.name}</h3><div class="car">${l.car}</div><p>${l.line}</p>${c("Top speed",l.top)}${c("Pick-up",l.accel)}${c("Cornering",l.grip)}${c("Weight",l.weight)}`,this.g.preview(a),o||s.querySelector("#ok").focus({preventScroll:!0})};this.wire(s),this.show(s,()=>this.g.toMenu()),r(e,!0),s.querySelector("#ok").focus({preventScroll:!0})}seg(t,e,i){return`<span class="seg" role="group" data-set="${t}">${e.map(([s,r])=>`<button data-v="${s}" aria-pressed="${s===i}">${r}</button>`).join("")}</span>`}wire(t){t.querySelectorAll(".seg").forEach(e=>e.addEventListener("click",i=>{let s=i.target.closest("button");if(!s)return;let r=s.dataset.v,a=e.dataset.set;(a==="laps"||a==="fps")&&(r=+r),(r==="yes"||r==="no")&&(r=r==="yes"),this.g.change(a,r),this.g.sound.play("click"),e.querySelectorAll("button").forEach(o=>o.setAttribute("aria-pressed",o===s))})),t.querySelectorAll("input[type=range]").forEach(e=>e.addEventListener("input",()=>this.g.change(e.dataset.set,+e.value)))}settings(t,e=!1){let i=this.g.save.settings,s=Vl.filter(o=>!e||!["level","laps","quality"].includes(o[0])),r=o=>Array.isArray(o[3])?this.seg(o[0],o[3],i[o[0]]):o[3]==="yn"?this.seg(o[0],[["yes","On"],["no","Off"]],i[o[0]]?"yes":"no"):`<input type="range" aria-label="${o[1]}" data-set="${o[0]}" min="${o[3]}" max="${o[4]}" step="${o[5]}" value="${i[o[0]]}">`,a=this.on(Bi(`<div class="screen ${e?"dim":""}"><div class="sheet"><h2>Settings</h2><div class="scroll">${s.map(o=>`<div class="set"><b>${o[1]}</b><small>${o[2]}</small><span class="ctl">${r(o)}</span></div>`).join("")}</div><div class="row" style="margin-top:16px"><button class="btn small" id="back" autofocus>Done</button><button class="btn small" id="reset">Reset all</button></div></div></div>`),{"#back":t,"#reset":()=>this.sure("Reset all settings?","Your records stay.","Reset",()=>{this.g.resetSettings(),this.settings(t,e)},()=>this.settings(t,e))});this.wire(a),this.show(a,t)}help(t,e=!1){let i=this.g.phone,s=(...a)=>a.map(o=>`<kbd>${o}</kbd>`).join(" "),r=i?[["Left thumb","Slide to steer. The car drives forward by itself"],["Drift","Hold while steering to slide round a bend"],["Item","Use what you picked up"],["Arrow down","Brake"],["Curved arrow","Look behind"]]:[[s("W","\u2191"),"Drive"],[s("A","D")+" "+s("\u2190","\u2192"),"Steer"],[s("S","\u2193"),"Brake and reverse"],[s("Space"),"Hold to drift. Tap in the air for a trick"],[s("E","Enter"),"Use item"],[s("C"),"Look behind"],[s("Esc"),"Pause"]];this.show(this.on(Bi(`<div class="screen ${e?"dim":""}"><div class="sheet wide"><h2>How to play</h2><div class="scroll"><div><div class="keys">${r.map(([a,o])=>`<span>${i?`<b>${a}</b>`:a}</span><span>${o}</span>`).join("")}</div><p class="tips"><b>Drift for speed.</b> Sparks turn blue, then orange, then pink. Let go for a boost.</p><p class="tips"><b>Start fast.</b> ${i?"Touch Drift":"Press drive"} as the 1 appears, not before.</p><p class="tips"><b>Trick the jumps.</b> ${i?"Tap Drift":"Tap Space"} in the air and you land with a boost.</p><p class="tips"><b>Golden nuts</b> raise your top speed. <b>Follow closely</b> behind a car to slingshot past.</p>${i?"":'<p class="tips">A gamepad works too: right trigger drives, left trigger brakes, bumpers drift, X or Y uses an item.</p>'}</div><div class="items">${Object.keys(bs).map(a=>`${sn[a]}<span>${bs[a]}<small>${Qh[a]}</small></span>`).join("")}</div></div><div style="margin-top:16px"><button class="btn small" id="back" autofocus>Done</button></div></div></div>`),{"#back":t}),t)}sure(t,e,i,s,r){this.show(this.on(Bi(`<div class="screen dim"><div class="sheet"><h2>${t}</h2><p>${e}</p><div class="row" style="margin-top:20px"><button class="btn" id="no" autofocus>Cancel</button><button class="btn" id="yes">${i}</button></div></div></div>`),{"#yes":s,"#no":r}),r)}pause(t){let e=()=>this.pause(t);this.show(this.on(Bi(`<div class="screen dim"><h2 class="big" style="font-size:84px">Paused</h2><p class="best">${t}</p><div class="list two"><button class="btn main" autofocus id="go">Resume</button><button class="btn" id="set">Settings</button><button class="btn" id="how">How to play</button><button class="btn" id="re">Restart</button><button class="btn" id="menu">Main menu</button></div></div>`),{"#go":()=>this.g.resume(),"#set":()=>this.settings(e,!0),"#how":()=>this.help(e,!0),"#re":()=>this.sure("Restart the race?","You lose this run.","Restart",()=>this.g.restart(),e),"#menu":()=>this.sure("Go to the main menu?","You lose this run.","Leave race",()=>this.g.toMenu(),e)}),()=>this.g.resume())}end({rows:t,me:e,time:i,best:s,broke:r,trial:a}){let o=a?`<div class="table">${e.laps.map((c,h)=>`<div class="${c===s?"you":""}"><span class="n">${h+1}</span><span></span><span>Lap</span><span>${pi(c)}</span></div>`).join("")}</div>`:`<div class="table">${t.map(c=>`<div class="${c.you?"you":""}"><span class="n">${c.place}</span><img alt="" src="${this.g.faces[c.who.id]||""}" style="--c:${c.who.paint[0]}"><span>${c.who.name}</span><span>${pi(c.time)}</span></div>`).join("")}</div>`,l=c=>c?' <span class="new">New record</span>':"";this.show(this.on(Bi(`<div class="screen end"><div><div class="big place">${a?pi(i):Gl(t.find(c=>c.you).place)}</div><p class="best" style="margin-top:14px">Race <b>${pi(i)}</b>${l(r.race)}</p><p class="best">Best lap <b>${pi(s)}</b>${l(r.lap)}</p></div>${o}<div class="row"><button class="btn main" autofocus id="re">Race again</button><button class="btn" id="pick">Change driver</button><button class="btn" id="menu">Main menu</button></div></div>`),{"#re":()=>this.g.restart(),"#pick":()=>this.g.pick(a),"#menu":()=>this.g.toMenu()}),()=>this.g.toMenu())}error(t){this.show(this.on(Bi(`<div class="screen"><div class="sheet"><h2>The game could not start</h2><p>${t}</p><div class="row" style="margin-top:20px"><button class="btn main" id="go">Try again</button></div></div></div>`),{"#go":()=>location.reload()}))}move(t){let e=[...this.page?.querySelectorAll("button, input, a")||[]].filter(s=>s.offsetParent);if(!e.length)return;let i=e.indexOf(document.activeElement);e[(i+t+e.length)%e.length].focus(),this.g.sound.play("hover")}};var eu=Object.keys(bs),ir=n=>document.querySelector(n),ba=class{constructor(t,e){this.g=e,t.insertAdjacentHTML("beforeend",`<div id="hud" class="hide"><div id="bars" class="hide"></div><div id="slot"></div><div id="slotkey"></div><div id="rank"></div><div id="laps"><b></b><span></span><small></small></div><canvas id="map" width="380" height="300"></canvas><div id="speed"><div id="nuts">${sn.nut}<span>0</span></div><b>0</b><small>km/h</small><div id="gauge"><i></i></div></div><div id="msg" role="status"></div><div id="count"></div><div id="warn" class="hide">Wrong way</div><div id="tip" class="hide"></div><div id="fps" class="hide"></div><div id="skip" class="hide"></div></div><div id="touch" class="hide"><div id="steer"></div><div id="ringpad"><i></i></div><button class="tb" id="tlook" aria-label="Look behind">${sn.look}</button><button class="tb" id="tbrake" aria-label="Brake">${sn.brake}</button><button class="tb" id="titem" aria-label="Use item"></button><button class="tb" id="tdrift">Drift</button><button class="tb" id="tpause" aria-label="Pause">${sn.pause}</button></div>`),this.e=Object.fromEntries(["hud","slot","slotkey","rank","laps","map","speed","nuts","gauge","msg","count","warn","tip","fps","skip","bars","touch","titem","ringpad"].map(i=>[i,ir("#"+i)])),this.last={},this.seen=new Set,this.touchSetup()}put(t,e,i){return this.last[t]===i?!1:(this.last[t]=i,e.textContent=i,!0)}show(t){this.e.hud.classList.toggle("hide",!t),this.e.touch.classList.toggle("hide",!t||!this.g.phone),document.body.classList.toggle("racing",t)}reset(t){this.last={},this.e.msg.className="",this.e.count.textContent="",this.e.count.className="",this.e.warn.classList.add("hide"),this.tip(""),this.drawMap(t.track),this.e.slot.innerHTML="",this.e.titem.innerHTML="",this.item=void 0,this.e.rank.classList.toggle("hide",t.solo)}finish(){this.tip("");for(let t of["slot","slotkey","map","speed","warn","touch"])this.e[t].style.visibility="hidden"}intro(t){this.e.warn.style.visibility="";for(let e of["slot","slotkey","rank","laps","map","speed"])this.e[e].style.visibility=t?"hidden":"";this.e.bars.classList.toggle("hide",!t),this.e.skip.classList.toggle("hide",!t),this.e.skip.textContent=this.g.phone?"Tap to skip":"Press any key to skip",this.e.touch.style.visibility=t?"hidden":""}say(t){let e=this.e.msg;e.textContent=t,e.className="",e.offsetWidth,e.className="show"}countdown(t){let e=this.e.count;e.textContent=t,e.className="",e.offsetWidth,e.className="tick"}tip(t,e=0){this.e.tip.innerHTML=t,this.e.tip.classList.toggle("hide",!t),this.tipT=e}teach(t,e,i=4.5){this.seen.has(t)||this.tipT>0||(this.seen.add(t),this.tipKey=t,this.tip(e,i))}update(t,e,i){let s=this.e,r=t.laps,[a,o,l]=s.laps.children;if(!t.solo&&this.put("rank",s.rank,"")|0,!t.solo&&this.rankNow!==e.rank+"/"+!!this.last.r){let u=Gl(e.rank);s.rank.innerHTML=`${e.rank}<small>${u.slice(-2)}</small>`,s.rank.className=e.rank===1?"first pop":"pop",this.rankNow=e.rank+"/"+!!this.last.r}this.put("lap",a,`Lap ${Math.max(1,Math.min(r,e.lap))}/${r}`),this.put("time",o,pi(Math.max(1e-4,e.done||t.time))==="\u2013"?"0:00.00":pi(Math.max(1e-4,e.done||t.time))),this.put("bl",l,e.laps.length?`Best ${pi(Math.min(...e.laps))}`:"");let c=Math.round(Math.abs(e.v)*5.2);this.put("kmh",s.speed.querySelector("b"),c),this.put("nuts",s.nuts.lastElementChild,e.bolts);let h=Math.min(1,Math.abs(e.v)/58);s.gauge.firstChild.style.transform=`scaleX(${h.toFixed(3)})`,s.gauge.classList.toggle("hot",e.boost>0||e.comet>0),this.slot(e),s.warn.classList.toggle("hide",!(e.wrong>.9)),this.tipT>0&&((this.tipT-=i)<=0||this.tipKey==="item"&&!e.item)&&this.tip(""),this.mapDots(t,e)}slot(t){let e=this.e,i=t.roll>0,s=i?eu[Math.floor(performance.now()/75)%eu.length]:t.item,r=s+(i?"r":"")+t.count;if(r===this.item)return;i&&this.g.sound.play("roll"),this.item=r;let a=s?sn[s==="nitro3"&&t.count===1?"nitro":s]:"";e.slot.innerHTML=a,e.titem.innerHTML=a,e.slot.className=s?i?"":"full":"none",e.slotkey.innerHTML=s&&!i?`<b>${bs[s]}${t.count>1?" \xD7"+t.count:""}</b>${this.g.padUsed?"X":"E"} to use`:""}drawMap(t){let e=1e9,i=-1e9,s=1e9,r=-1e9;for(let d=0;d<t.n;d++)e=Math.min(e,t.x[d]),i=Math.max(i,t.x[d]),s=Math.min(s,t.z[d]),r=Math.max(r,t.z[d]);let a=Math.min(340/(i-e),260/(r-s));this.mp=(d,p)=>[190+(d-(e+i)/2)*a,150+(p-(s+r)/2)*a];let o=this.base=document.createElement("canvas");o.width=380,o.height=300;let l=o.getContext("2d");l.lineJoin="round";let c=()=>{l.beginPath();for(let d=0;d<=t.n;d+=3)l[d?"lineTo":"moveTo"](...this.mp(t.x[d%t.n],t.z[d%t.n]));l.closePath()};c(),l.strokeStyle="#12182a",l.lineWidth=19,l.stroke(),c(),l.strokeStyle="#fff6e0",l.lineWidth=9,l.stroke();let h=t.point(t.start,-14),u=t.point(t.start,14);l.beginPath(),l.moveTo(...this.mp(h.x,h.z)),l.lineTo(...this.mp(u.x,u.z)),l.strokeStyle="#e3122c",l.lineWidth=8,l.stroke()}mapDots(t,e){if((this.mt=(this.mt||0)+1)%3)return;let i=this.e.map.getContext("2d");i.clearRect(0,0,380,300),i.drawImage(this.base,0,0);for(let s of[...t.cars.filter(r=>r!==e),e]){let[r,a]=this.mp(s.x,s.z),o=s===e?15:10;i.beginPath(),i.arc(r,a,o,0,7),i.fillStyle=s.who.paint[0],i.fill(),i.lineWidth=s===e?6:4,i.strokeStyle=s===e?"#ffd21f":"#12182a",i.stroke()}}touchSetup(){let t=this.g.input.touch,e=ir("#steer"),i=this.e.ringpad.firstChild,s=null,r=0,a=l=>{t.steer=l,i.style.transform=`translateX(${l*38}px)`};e.addEventListener("pointerdown",l=>{s=l.pointerId,r=l.clientX;try{e.setPointerCapture(s)}catch{}a(0)}),e.addEventListener("pointermove",l=>{if(l.pointerId!==s)return;let c=l.clientX-r,h=Math.max(-1,Math.min(1,c/52));Math.abs(c)>74&&(r=l.clientX-Math.sign(c)*74),a(Math.sign(h)*Math.abs(h)**1.25)});let o=l=>{l.pointerId===s&&(s=null,a(0))};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o);for(let[l,c]of[["#tdrift","drift"],["#tbrake","brake"],["#tlook","look"]]){let h=ir(l),u=d=>p=>{if(p.preventDefault(),t[c]=d,h.classList.toggle("on",d),d)try{h.setPointerCapture(p.pointerId)}catch{}};h.addEventListener("pointerdown",u(!0)),h.addEventListener("pointerup",u(!1)),h.addEventListener("pointercancel",u(!1))}ir("#titem").addEventListener("pointerdown",l=>{l.preventDefault(),this.g.input.tap.add("item")}),ir("#tpause").addEventListener("click",()=>this.g.pause())}};var Vg=(n,t)=>{let e=n.race.human,i=t.x??t.car?.x??e.x,s=t.z??t.car?.z??e.z,r=Math.hypot(i-e.x,s-e.z);return r>60?0:1/(1+r*.09)};function iu(n,t,e){let i=n.sound,s=n.race.human,r=t.car===s,a=n.dir,o=Vg(n,t);switch(t.type){case"beep":i.play("beep"),n.hud.countdown(t.n);break;case"go":i.play("go"),n.hud.countdown("GO!"),n.music.play(n.trial?1:0);break;case"boost":r?(i.play("boost",.9),a.bump(.22),a.punch=Math.max(a.punch,.9),t.kind==="start"&&n.hud.say("Perfect start!"),t.kind==="draft"&&n.hud.say("Slingshot!")):o>.3&&i.play("boost",o*.3);break;case"flood":i.play("sad"),n.hud.say("Too much gas!");break;case"hop":r&&i.play("hop");break;case"charge":r&&i.play("charge",t.level);break;case"fly":r&&n.race.track.gap(t.car.s,n.race.track.lip)>-3&&Math.abs(n.race.track.gap(t.car.s,n.race.track.lip))<6&&(i.play("fly"),a.punch=1.2,n.save.settings.slow&&!n.race.over&&(n.slowFor=.62),i.cheer=.14);break;case"trick":r&&i.play("trick");break;case"land":if(r){let l=Math.min(1.2,t.hard/12);i.play("land",l),a.bump(.75*l)}else o>.25&&i.play("land",o*.4);break;case"wall":if(r){let l=Math.min(1,t.into/14);i.play("wall",.35+l*.65),a.bump(.25+l*.5)}break;case"bump":if(o>.3){let l=r||t.other===s;i.play("bump",(l?1:.4)*o),l&&a.bump(Math.min(.5,.15+t.rel*.03))}break;case"hit":r?(i.play("hit"),a.bump(1),a.punch=2,n.freeze=.07):(o>.25&&i.play("hit",o),t.by===s&&(n.hud.say("Got "+t.car.who.name+"!"),a.bump(.2)));break;case"box":r&&i.play("box");break;case"item":r&&i.play("item");break;case"bolt":r&&i.play("bolt");break;case"airbag":o>.3&&i.play("airbag");break;case"pop":o>.25&&i.play("pop");break;case"bounce":o>.35&&i.play("bump",.5*o);break;case"use":if(r||o>.4){let l={tyre:"tyre",hornet:"hornet",oil:"oil",airbag:"airbagUp",horn:"horn",comet:"comet"}[t.item];l&&i.play(l),t.item==="horn"&&a.bump(r?.7:.4)}break;case"splash":r?(i.play("splash"),n.hud.say("Splash!"),n.slowFor=0):o>.25&&i.play("splash");break;case"rank":r&&!n.race.over&&i.play(t.to<t.from?"up":"down");break;case"lap":r&&(t.lap===n.race.laps?(i.play("last"),n.hud.say("Final lap!"),n.music.finalLap()):(i.play("lap"),n.hud.say(`Lap ${t.lap}`),n.music.heat=1));break;case"finish":if(r){let l=t.place===1||n.trial;i.play(l||t.place<=3?"win":"lose"),n.music.stop(),n.hud.say(n.trial?"Finish!":l?"You win!":"Finish!"),n.dir.cut("podium"),n.slowFor=.5;let c=n.race.track.point(n.race.track.start+16);n.fx.confetti(c.x,c.y+6,c.z,l?220:120),n.input.clear(),n.hud.finish()}break}}function nu(n){let t=n.race,e=t.human,i=n.hud,s=t.track,r=n.phone;if(t.time<0||t.over)return;let a=o=>n.padUsed?"":`<kbd>${o}</kbd>`;t.time>3&&Math.abs(s.get("curve",e.s+30))>.014&&e.v>20&&i.teach("drift",r?"Hold Drift while you steer, then let go for a boost":`Hold ${a("Space")} while you steer, then let go for a boost`,5),e.item&&i.teach("item",r?"Tap the round item button to use it":`Press ${a("E")} to use your item`,4),s.gap(s.lip,e.s)>0&&s.gap(s.lip,e.s)<75&&i.teach("jump",r?"Tap Drift in the air for a trick boost":`Tap ${a("Space")} in the air for a trick boost`,3.5)}var Wl=null;try{Wl=window.localStorage}catch{Wl=null}var ql=class{constructor(){this.save=new ea(Wl),this.track=Rl(),this.input=new ia(window),this.sound=new na,this.music=new sa(this.sound),this.faces={},this.views=[],this.mode="load",this.time=0,this.acc=0,this.scale=1,this.freeze=0,this.slowFor=0,this.driver=qs[this.save.records.driver]?this.save.records.driver:"zizi";let t=document.getElementById("ui");this.hud=new ba(t,this),this.menus=new Ma(t,this),this.phone=!1,this.input.onKey=e=>this.key(e),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.mode==="race"&&this.pause(),this.sound.ctx?.suspend()):this.sound.ctx?.resume()}),addEventListener("pointerdown",()=>{this.mode==="intro"&&(this.skip=!0)})}async load(){let t=this.save.settings;this.q={...Wh[t.quality]};let e=document.getElementById("view"),i;try{i=new Hr({canvas:e,powerPreference:"high-performance",antialias:!1})}catch{throw new Error("Your browser could not start 3D graphics. Try Chrome or Edge, and check that hardware acceleration is on.")}i.toneMapping=xi,i.shadowMap.enabled=!0,i.shadowMap.type=fl,i.info.autoReset=!1,this.r=i,e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.mode="lost",this.menus.error("The graphics card stopped for a moment.")}),await Promise.all([600,800,900].map(r=>document.fonts.load(`${r>600?"italic ":""}${r} 20px "Barlow Condensed"`))),this.world=await qh(i,this.track,this.q,(r,a)=>{document.querySelector("#bar i").style.transform=`scaleX(${r})`,document.querySelector("#load p").textContent=a}),this.models={cars:this.world.cars,folk:this.world.folk,world:this.world.world},this.scene=this.world.scene,this.post=new _s(i,this.q),this.props=new ma(this.scene,this.models,this.track),this.fx=new xa(this.scene),this.dir=new _a(this.track,t),this.faces=jh(i,this.models,this.scene.environment),this.change("sound",t.sound),this.change("steer",t.steer),this.demo(),this.resize(),i.compile(this.scene,this.dir.cam),this.frame(.016),document.querySelector("#bar i").style.transform="scaleX(1)";let s=document.getElementById("load");s.style.opacity=0,setTimeout(()=>s.remove(),520),this.menus.start(),this.lastT=performance.now(),this.r.setAnimationLoop(r=>this.loop(r))}resize(){if(!this.post)return;let t=Math.min(devicePixelRatio||1,this.phone?1.5:2)*this.q.scale,e=Math.min(1,2560/(innerWidth*t)),i=Math.max(320,Math.round(innerWidth*t*e)),s=Math.max(180,Math.round(innerHeight*t*e));this.r.setSize(i,s,!1),this.post.size(i,s),this.dir.cam.aspect=innerWidth/innerHeight,this.dir.cam.updateProjectionMatrix()}chooseDevice(t){this.phone=t==="phone",document.body.classList.toggle("phone",this.phone),this.input.touch.on=this.phone;let e=!this.save.settings.device;this.save.set("device",t),this.phone&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),this.resize(),this.music.play(0),e&&this.phone&&this.save.settings.quality==="high"&&this.change("quality","low"),this.menus.main()}change(t,e){let i=this.save.settings,s=i[t];e=this.save.set(t,e),this.dir&&(this.dir.set=this.save.settings),(t==="music"||t==="sound")&&this.sound.levels(this.save.settings.music,this.save.settings.sound),(t==="steer"||t==="help")&&this.wheel(),t==="counter"&&this.hud.e.fps.classList.toggle("hide",!e),t==="quality"&&e!==s&&this.reload()}wheel(){let t=this.race?.human,e=this.save.settings;t&&!this.race.auto&&(t.sens=.6+.4*e.steer,t.assist=e.help)}reload(){let t=new URL(location.href);document.getElementById("ui").style.opacity=0,setTimeout(()=>location.replace(t.pathname),60)}resetSettings(){let t=this.save.settings.quality;this.save.reset();let e=this.save.settings;for(let i of["sound","steer","help","counter"])this.change(i,e[i]);t!==e.quality&&this.reload()}clear(){for(let t of this.views)t.free();this.views=[],this.props?.clear(),this.fx?.clear()}stage(t){this.clear(),this.race=t,this.views=t.cars.map(e=>new pa(e,this.models,this.scene,this.q.far3d)),this.view=this.views[t.cars.indexOf(t.focus)],this.acc=0,this.freeze=0,this.slowFor=0,this.scale=1}demo(){this.stage(new ds({player:this.driver,level:"hard",seed:Math.random()*1e6|0,demo:!0,laps:99})),this.race.time=-.5;for(let t=0;t<420;t++)this.race.update();this.race.drain(),this.views.forEach(t=>{t.snap(),t.snap()}),this.mode="menu",this.dir.cut("side"),this.dir.spot=null,this.hud.show(!1),this.sound.hush()}toMenu(){this.demo(),this.menus.main(),this.music.play(0,!this.music.on||this.music.bpm!==152)}pick(t){this.trial=t,this.mode!=="pick"&&(this.mode="pick",this.hud.show(!1),this.sound.hush()),this.music.on||this.music.play(0),this.menus.pick(t,this.driver)}preview(t){this.driver=t,this.save.records.driver=t,this.save.write();let e=new ds({player:t,solo:!0,seed:3}),i=e.human;this.stage(e),i.place(this.track.start-46,-1),this.view.snap(),this.view.snap(),this.dir.cut("show"),this.dir.offset=this.phone?[-1.25,-.3]:innerWidth<1100?[-.9,-.3]:[-.95,-.62],this.dir.wide=innerWidth/innerHeight<1.5}startRace({trial:t}={}){this.trial=t??this.trial;let e=this.save.settings;this.menus.show(null),this.stage(new ds({player:this.driver,level:e.level,laps:e.laps,seed:Math.random()*1e9|0,solo:this.trial})),this.wheel(),this.hud.reset(this.race),this.hud.show(!0),this.sound.start(),this.sound.setCars(this.trial?1:4),this.input.clear(),this.input.active=!0,this.ended=0,this.skip=!1,this.dir.offset=null,this.music.stop(),this.sawIntro?this.grid():(this.sawIntro=!0,this.mode="intro",this.dir.cut("intro"),this.hud.intro(!0))}grid(){this.mode="race",this.hud.intro(!1),this.dir.cut("chase"),this.input.clear(),this.hud.teach("go",this.phone?"The car drives by itself. Slide your left thumb to steer":"Hold <kbd>W</kbd> to drive, <kbd>A</kbd> <kbd>D</kbd> to steer",6)}restart(){this.startRace({})}pause(){if(this.mode!=="race"||this.race.over)return;this.mode="pause",this.sound.hush(),this.input.clear(),this.input.active=!1;let t=this.race.human;this.hud.show(!1),this.menus.pause(`Lap ${Math.max(1,t.lap)} of ${this.race.laps}${this.trial?"":`, place ${t.rank} of ${this.race.cars.length}`}`)}resume(){this.menus.show(null),this.mode="race",this.hud.show(!0),this.input.clear(),this.input.active=!0,this.lastT=performance.now()}finish(){this.dir.offset=this.phone?null:[-1.9,0];let t=this.race,e=t.human,i=Math.min(...e.laps),s=this.save.finish({mode:this.trial?"trial":t.level,laps:t.laps,time:e.done,best:i,place:e.finish});this.mode="end",this.hud.show(!1),this.input.active=!1,this.menus.end({rows:t.results(),me:e,time:e.done,best:i,broke:s,trial:this.trial})}key(t){if(this.mode==="intro")return this.skip=!0,!0;if(t.code==="Escape"||t.code==="KeyP")return this.mode==="race"?this.pause():this.menus.back&&(this.sound.play("back"),this.menus.back()),!0;if(this.mode==="race"||!this.menus.page||t.target?.type==="range")return!1;let e={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[t.code];return e?(this.menus.move(e),!0):!1}loop(t){let e=this.save.settings.fps;if(e&&t-this.lastT<1e3/e-1.5)return;let i=Math.min(.1,(t-this.lastT)/1e3);this.lastT=t,!(i<=0)&&(this.fpsN=(this.fpsN||0)+1,this.fpsT=(this.fpsT||0)+i,this.fpsT>.5&&(this.save.settings.counter&&(this.hud.e.fps.textContent=`${Math.round(this.fpsN/this.fpsT)} frames a second`),this.fpsN=this.fpsT=0),this.mode==="race"&&!document.hidden&&this.ease(e),this.frame(i),this.music.tick())}ease(t){let e=performance.now(),i=this.pace||={t:e,n:0,low:0};if(i.n++,e-i.t<1500)return;let s=i.n*1e3/(e-i.t);if(i.t=e,i.n=0,s<12||i.stop){i.low=0;return}if(i.was){s<i.was*1.08&&(this.q.scale=i.scale,this.resize(),i.stop=!0),i.was=0,i.low=0;return}i.low=s<(t===30?26:48)?i.low+1:0,!(i.low<2||this.q.scale<=.5)&&(i.was=s,i.scale=this.q.scale,this.q.scale=Math.max(.5,this.q.scale*.8),this.q.detail-=25,this.resize())}frame(t){if(this.mode==="lost")return;let e=this.mode!=="pause",i=this.input.read();if(i.pause&&this.mode==="race")return this.pause();let s=0;if(e)if(this.time+=t,this.freeze>0)this.freeze-=t;else{let l=this.slowFor>0?.42:1;this.slowFor-=t,this.scale+=(l-this.scale)*Math.min(1,t*(l<1?16:7)),s=t*this.scale}if(this.mode!=="pick"&&this.mode!=="intro"){this.acc+=s;let l=0;for(;this.acc>=Le&&l++<7;)this.acc-=Le,this.advance(i),i.item=!1;l>=7&&(this.acc=0)}this.mode==="intro"&&(this.dir.introDone||this.skip)&&(this.dir.introDone=!1,this.grid());let r=this.acc/Le;for(let l of this.views)l.draw(r,s||1e-4,this.time);this.dir.update(this.view,e?t:0,this.mode==="race"&&i.back);let a=this.dir.cam;for(let l of this.views)l.detail(a.position);this.view&&this.world.sun.follow(this.mode==="intro"?a.position:this.focusPoint(a)),this.world.update(this.time,a),this.props.sync(this.race,this.time,s),this.fx.drive(this.views,s,a.position),this.fx.sparks.update(s),this.mode==="race"&&(this.hud.update(this.race,this.race.human,t),this.sound.drive(this.race,this.race.human,a,t),this.race.over&&(this.ended+=t)>3.2&&this.finish());let o=this.post.last.uniforms;o.speed.value=this.dir.speed,o.punch.value=this.dir.punch,o.time.value=this.time,this.r.info.reset(),this.post.render(this.scene,a)}focusPoint(t){let e=this.view.at,i=this.dir.mode==="chase"?9:0;return new U(e.x+Math.sin(e.yaw)*i,e.y,e.z+Math.cos(e.yaw)*i)}advance(t){let e=this.race;e.update(this.mode==="race"?t:null);for(let i of this.views)i.snap();for(let i of e.drain()){let s=i.car?this.views[e.cars.indexOf(i.car)]:null;this.fx.event(i,s),this.mode==="race"&&iu(this,i,s)}this.mode==="race"&&nu(this)}},su=window.game=new ql;su.load().catch(n=>{console.error(n),document.getElementById("load")?.remove(),su.menus.error(n.message?.length<160?n.message:"Something went wrong while loading.")});})();
