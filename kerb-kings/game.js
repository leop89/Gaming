(()=>{var bu=0,dc=1,wu=2;var mh=1,Sl=2,ki=3,wi=0,We=1,Jt=2,nn=0,Zn=1,kr=2,fc=3,pc=4,El=5,xn=100,Su=101,Eu=102,Tu=103,Au=104,Ru=200,Tl=201,Cu=202,Iu=203,fo=204,Bs=205,Pu=206,Lu=207,Du=208,Uu=209,Nu=210,Fu=211,zu=212,Ou=213,ku=214,po=0,mo=1,go=2,Qn=3,vo=4,xo=5,yo=6,_o=7,gh=0,Bu=1,Hu=2,bi=0,Vu=1,Gu=2,Wu=3,qu=4,Xu=5,Yu=6,$u=7;var vh=300,ts=301,es=302,Hs=303,Mo=304,ta=306,Vs=1e3,Mn=1001,bo=1002,Ze=1003,Zu=1004;var ur=1005;var Ce=1006,Na=1007;var fi=1008;var pi=1009,xh=1010,yh=1011,Gs=1012,Al=1013,bn=1014,He=1015,vi=1016,Rl=1017,Cl=1018,is=1020,_h=35902,Mh=1021,bh=1022,$e=1023,wh=1024,Sh=1025,Jn=1026,ns=1027,In=1028,Il=1029,Eh=1030,Pl=1031;var Ll=1033,Ur=33776,Nr=33777,Fr=33778,zr=33779,wo=35840,So=35841,Eo=35842,To=35843,Ao=36196,Ro=37492,Co=37496,Io=37808,Po=37809,Lo=37810,Do=37811,Uo=37812,No=37813,Fo=37814,zo=37815,Oo=37816,ko=37817,Bo=37818,Ho=37819,Vo=37820,Go=37821,Or=36492,Wo=36494,qo=36495,Th=36283,Xo=36284,Yo=36285,$o=36286;var Br=2300,Zo=2301,Fa=2302,mc=2400,gc=2401,vc=2402;var Ju=3200,Ku=3201;var Ah=0,ju=1,en="",Qt="srgb",fs="srgb-linear",ea="linear",ee="srgb";var Dn=7680;var xc=519,Qu=512,td=513,ed=514,$s=515,id=516,nd=517,sd=518,rd=519,yc=35044,ia=35048;var _c="300 es",Hi=2e3,Hr=2001,sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var za=Math.PI/180,Jo=180/Math.PI;function Zs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Le[s&255]+Le[s>>8&255]+Le[s>>16&255]+Le[s>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]).toLowerCase()}function Be(s,t,e){return Math.max(t,Math.min(e,s))}function ad(s,t){return(s%t+t)%t}function Oa(s,t,e){return(1-e)*s+e*t}function Is(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ft=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class s{constructor(t,e,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],b=n[1],S=n[4],M=n[7],I=n[2],T=n[5],A=n[8];return r[0]=a*v+o*b+l*I,r[3]=a*m+o*S+l*T,r[6]=a*p+o*M+l*A,r[1]=c*v+h*b+u*I,r[4]=c*m+h*S+u*T,r[7]=c*p+h*M+u*A,r[2]=d*v+f*b+g*I,r[5]=d*m+f*S+g*T,r[8]=d*p+f*M+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ka.makeScale(t,e)),this}rotate(t){return this.premultiply(ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ka=new Lt;function Rh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function od(){let s=Vr("canvas");return s.style.display="block",s}var Mc={};function zs(s){s in Mc||(Mc[s]=!0,console.warn(s))}function ld(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function cd(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hd(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Wt={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===en?ea:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Kn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bc=[.64,.33,.3,.6,.15,.06],wc=[.2126,.7152,.0722],Sc=[.3127,.329],Ec=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[fs]:{primaries:bc,whitePoint:Sc,transfer:ea,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:wc,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:bc,whitePoint:Sc,transfer:ee,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:wc,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}});var Un,Ko=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Un===void 0&&(Un=Vr("canvas")),Un.width=t.width,Un.height=t.height;let i=Un.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Un}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vi(e[i]/255)*255):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ud=0,Gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ba(n[a].image)):r.push(Ba(n[a]))}else r=Ba(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ba(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dd=0,Ue=class s extends sn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Mn,n=Mn,r=Ce,a=fi,o=$e,l=pi,c=s.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Zs(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=vh;Ue.DEFAULT_ANISOTROPY=1;var se=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,I=(p+1)/2,T=(h+d)/4,A=(u+v)/4,N=(g+m)/4;return S>M&&S>I?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=T/i,r=A/i):M>I?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=T/n,r=N/n):I<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(I),i=A/r,n=N/r),this.set(i,n,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends sn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ue(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Gr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Me=class extends jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ss=class extends Ue{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends Ue{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*v,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let I=Math.sqrt(S),T=Math.atan2(I,p*b);m=Math.sin(m*T)/I,o=Math.sin(o*T)/I}let M=o*b;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+v*M,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ac.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ac.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ha=new C,Ac=new Si,Je=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dr.copy(i.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),fr.subVectors(this.max,Ps),Nn.subVectors(t.a,Ps),Fn.subVectors(t.b,Ps),zn.subVectors(t.c,Ps),Zi.subVectors(Fn,Nn),Ji.subVectors(zn,Fn),un.subVectors(Nn,zn);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-un.z,un.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,un.z,0,-un.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-un.y,un.x,0];return!Va(e,Nn,Fn,zn,fr)||(e=[1,0,0,0,1,0,0,0,1],!Va(e,Nn,Fn,zn,fr))?!1:(pr.crossVectors(Zi,Ji),e=[pr.x,pr.y,pr.z],Va(e,Nn,Fn,zn,fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ui=[new C,new C,new C,new C,new C,new C,new C,new C],hi=new C,dr=new Je,Nn=new C,Fn=new C,zn=new C,Zi=new C,Ji=new C,un=new C,Ps=new C,fr=new C,pr=new C,dn=new C;function Va(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){dn.fromArray(s,r);let o=n.x*Math.abs(dn.x)+n.y*Math.abs(dn.y)+n.z*Math.abs(dn.z),l=t.dot(dn),c=e.dot(dn),h=i.dot(dn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fd=new Je,Ls=new C,Ga=new C,wn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):fd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ls,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(Ga)),this.expandByPoint(Ls.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ni=new C,Wa=new C,mr=new C,Ki=new C,qa=new C,gr=new C,Xa=new C,tl=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wa.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(mr),o=Ki.dot(this.direction),l=-Ki.dot(mr),c=Ki.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Wa).addScaledVector(mr,d),f}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);let i=Ni.dot(this.direction),n=Ni.dot(Ni)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,n,r){qa.subVectors(e,t),gr.subVectors(i,t),Xa.crossVectors(qa,gr);let a=this.direction.dot(Xa),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ki.subVectors(this.origin,t);let l=o*this.direction.dot(gr.crossVectors(Ki,gr));if(l<0)return null;let c=o*this.direction.dot(qa.cross(Ki));if(c<0||l+c>a)return null;let h=-o*Ki.dot(Xa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class s{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,g,v,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/On.setFromMatrixColumn(t,0).length(),r=1/On.setFromMatrixColumn(t,1).length(),a=1/On.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,i){let n=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),ji.crossVectors(i,Xe),ji.lengthSq()===0&&(Math.abs(i.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),ji.crossVectors(i,Xe)),ji.normalize(),vr.crossVectors(Xe,ji),n[0]=ji.x,n[4]=vr.x,n[8]=Xe.x,n[1]=ji.y,n[5]=vr.y,n[9]=Xe.y,n[2]=ji.z,n[6]=vr.z,n[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],S=i[7],M=i[11],I=i[15],T=n[0],A=n[4],N=n[8],w=n[12],y=n[1],R=n[5],k=n[9],z=n[13],G=n[2],Z=n[6],W=n[10],Q=n[14],V=n[3],nt=n[7],ct=n[11],Mt=n[15];return r[0]=a*T+o*y+l*G+c*V,r[4]=a*A+o*R+l*Z+c*nt,r[8]=a*N+o*k+l*W+c*ct,r[12]=a*w+o*z+l*Q+c*Mt,r[1]=h*T+u*y+d*G+f*V,r[5]=h*A+u*R+d*Z+f*nt,r[9]=h*N+u*k+d*W+f*ct,r[13]=h*w+u*z+d*Q+f*Mt,r[2]=g*T+v*y+m*G+p*V,r[6]=g*A+v*R+m*Z+p*nt,r[10]=g*N+v*k+m*W+p*ct,r[14]=g*w+v*z+m*Q+p*Mt,r[3]=b*T+S*y+M*G+I*V,r[7]=b*A+S*R+M*Z+I*nt,r[11]=b*N+S*k+M*W+I*ct,r[15]=b*w+S*z+M*Q+I*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-n*c*u-r*o*d+i*c*d+n*o*f-i*l*f)+v*(+e*l*f-e*c*d+r*a*d-n*a*f+n*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-n*o*h-e*l*u+e*o*d+n*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,S=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,M=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,I=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,T=e*b+i*S+n*M+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=b*A,t[1]=(v*d*r-u*m*r-v*n*f+i*m*f+u*n*p-i*d*p)*A,t[2]=(o*m*r-v*l*r+v*n*c-i*m*c-o*n*p+i*l*p)*A,t[3]=(u*l*r-o*d*r-u*n*c+i*d*c+o*n*f-i*l*f)*A,t[4]=S*A,t[5]=(h*m*r-g*d*r+g*n*f-e*m*f-h*n*p+e*d*p)*A,t[6]=(g*l*r-a*m*r-g*n*c+e*m*c+a*n*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*n*c-e*d*c-a*n*f+e*l*f)*A,t[8]=M*A,t[9]=(g*u*r-h*v*r-g*i*f+e*v*f+h*i*p-e*u*p)*A,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*A,t[12]=I*A,t[13]=(h*v*n-g*u*n+g*i*d-e*v*d-h*i*m+e*u*m)*A,t[14]=(g*o*n-a*v*n-g*i*l+e*v*l+a*i*m-e*o*m)*A,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,b=l*c,S=l*h,M=l*u,I=i.x,T=i.y,A=i.z;return n[0]=(1-(v+p))*I,n[1]=(f+M)*I,n[2]=(g-S)*I,n[3]=0,n[4]=(f-M)*T,n[5]=(1-(d+p))*T,n[6]=(m+b)*T,n[7]=0,n[8]=(g+S)*A,n[9]=(m-b)*A,n[10]=(1-(d+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=On.set(n[0],n[1],n[2]).length(),a=On.set(n[4],n[5],n[6]).length(),o=On.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],ui.copy(this);let c=1/r,h=1/a,u=1/o;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=Hi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,g;if(o===Hi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Hr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Hi){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(a-r),d=(e+t)*c,f=(i+n)*h,g,v;if(o===Hi)g=(a+r)*u,v=-2*u;else if(o===Hr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},On=new C,ui=new Yt,pd=new C(0,0,0),md=new C(1,1,1),ji=new C,vr=new C,Xe=new C,Rc=new Yt,Cc=new Si,ni=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gd=0,Ic=new C,kn=new Si,Fi=new Yt,xr=new C,Ds=new C,vd=new C,xd=new Si,Pc=new C(1,0,0),Lc=new C(0,1,0),Dc=new C(0,0,1),Uc={type:"added"},yd={type:"removed"},Bn={type:"childadded",child:null},Ya={type:"childremoved",child:null},be=class s extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new ni,i=new Si,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Lt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.multiply(kn),this}rotateOnWorldAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.premultiply(kn),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Lc,t)}rotateZ(t){return this.rotateOnAxis(Dc,t)}translateOnAxis(t,e){return Ic.copy(t).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Lc,t)}translateZ(t){return this.translateOnAxis(Dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xr.copy(t):xr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Ds,xr,this.up):Fi.lookAt(xr,Ds,this.up),this.quaternion.setFromRotationMatrix(Fi),n&&(Fi.extractRotation(n.matrixWorld),kn.setFromRotationMatrix(Fi),this.quaternion.premultiply(kn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};be.DEFAULT_UP=new C(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new C,zi=new C,$a=new C,Oi=new C,Hn=new C,Vn=new C,Nc=new C,Za=new C,Ja=new C,Ka=new C,ja=new se,Qa=new se,to=new se,yn=class s{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),di.subVectors(t,e),n.cross(di);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){di.subVectors(n,e),zi.subVectors(i,e),$a.subVectors(t,e);let a=di.dot(di),o=di.dot(zi),l=di.dot($a),c=zi.dot(zi),h=zi.dot($a),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return ja.setScalar(0),Qa.setScalar(0),to.setScalar(0),ja.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,i),to.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ja,r.x),a.addScaledVector(Qa,r.y),a.addScaledVector(to,r.z),a}static isFrontFacing(t,e,i,n){return di.subVectors(i,e),zi.subVectors(t,e),di.cross(zi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),di.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Hn.subVectors(n,i),Vn.subVectors(r,i),Za.subVectors(t,i);let l=Hn.dot(Za),c=Vn.dot(Za);if(l<=0&&c<=0)return e.copy(i);Ja.subVectors(t,n);let h=Hn.dot(Ja),u=Vn.dot(Ja);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Hn,a);Ka.subVectors(t,r);let f=Hn.dot(Ka),g=Vn.dot(Ka);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Vn,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Nc.subVectors(r,n),o=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(Nc,o);let p=1/(m+v+d);return a=v*p,o=d*p,e.copy(i).addScaledVector(Hn,a).addScaledVector(Vn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},yr={h:0,s:0,l:0};function eo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var _t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Wt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Wt.workingColorSpace){if(t=ad(t,1),e=Be(e,0,1),i=Be(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=eo(a,r,t+1/3),this.g=eo(a,r,t),this.b=eo(a,r,t-1/3)}return Wt.toWorkingColorSpace(this,n),this}setStyle(t,e=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qt){let i=Ch[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qt){return Wt.fromWorkingColorSpace(De.copy(this),t),Math.round(Be(De.r*255,0,255))*65536+Math.round(Be(De.g*255,0,255))*256+Math.round(Be(De.b*255,0,255))}getHexString(t=Qt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(De.copy(this),e);let i=De.r,n=De.g,r=De.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Qt){Wt.fromWorkingColorSpace(De.copy(this),t);let e=De.r,i=De.g,n=De.b;return t!==Qt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(yr);let i=Oa(Qi.h,yr.h,e),n=Oa(Qi.s,yr.s,e),r=Oa(Qi.l,yr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new _t;_t.NAMES=Ch;var _d=0,Sn=class extends sn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Zs(),this.name="",this.blending=Zn,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=Bs,this.blendEquation=xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dn,this.stencilZFail=Dn,this.stencilZPass=Dn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zn&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fo&&(i.blendSrc=this.blendSrc),this.blendDst!==Bs&&(i.blendDst=this.blendDst),this.blendEquation!==xn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Dn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Dn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},si=class extends Sn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xe=new C,_r=new Ft,te=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yc,this.updateRanges=[],this.gpuType=He,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_r.fromBufferAttribute(this,e),_r.applyMatrix3(t),this.setXY(e,_r.x,_r.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Is(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Is(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Is(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Is(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),n=Ge(n,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}};var qr=class extends te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xr=class extends te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ht=class extends te{constructor(t,e,i){super(new Float32Array(t),e,i)}},Md=0,ii=new Yt,io=new be,Gn=new C,Ye=new Je,Us=new Je,Ee=new C,oe=class s extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rh(t)?Xr:qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Lt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gn).negate(),this.translate(Gn.x,Gn.y,Gn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(i,3))}else{for(let i=0,n=e.count;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Ye.min,Us.min),Ye.expandByPoint(Ee),Ee.addVectors(Ye.max,Us.max),Ye.expandByPoint(Ee)):(Ye.expandByPoint(Us.min),Ye.expandByPoint(Us.max))}Ye.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Gn.fromBufferAttribute(t,c),Ee.add(Gn)),n=Math.max(n,i.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new te(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<i.count;N++)o[N]=new C,l[N]=new C;let c=new C,h=new C,u=new C,d=new Ft,f=new Ft,g=new Ft,v=new C,m=new C;function p(N,w,y){c.fromBufferAttribute(i,N),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[N].add(v),o[w].add(v),o[y].add(v),l[N].add(m),l[w].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,w=b.length;N<w;++N){let y=b[N],R=y.start,k=y.count;for(let z=R,G=R+k;z<G;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new C,M=new C,I=new C,T=new C;function A(N){I.fromBufferAttribute(n,N),T.copy(I);let w=o[N];S.copy(w),S.sub(I.multiplyScalar(I.dot(w))).normalize(),M.crossVectors(T,w);let R=M.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,R)}for(let N=0,w=b.length;N<w;++N){let y=b[N],R=y.start,k=y.count;for(let z=R,G=R+k;z<G;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new te(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fc=new Yt,fn=new tl,Mr=new wn,zc=new C,br=new C,wr=new C,Sr=new C,no=new C,Er=new C,Oc=new C,Tr=new C,yt=class extends be{constructor(t=new oe,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(no.fromBufferAttribute(u,t),a?Er.addScaledVector(no,h):Er.addScaledVector(no.sub(e),h))}e.add(Er)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mr.copy(i.boundingSphere),Mr.applyMatrix4(r),fn.copy(t.ray).recast(t.near),!(Mr.containsPoint(fn.origin)===!1&&(fn.intersectSphere(Mr,zc)===null||fn.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Fc.copy(r).invert(),fn.copy(t.ray).applyMatrix4(Fc),!(i.boundingBox!==null&&fn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,I=S;M<I;M+=3){let T=o.getX(M),A=o.getX(M+1),N=o.getX(M+2);n=Ar(this,p,t,i,c,h,u,T,A,N),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);n=Ar(this,a,t,i,c,h,u,b,S,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,I=S;M<I;M+=3){let T=M,A=M+1,N=M+2;n=Ar(this,p,t,i,c,h,u,T,A,N),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=m,S=m+1,M=m+2;n=Ar(this,a,t,i,c,h,u,b,S,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function bd(s,t,e,i,n,r,a,o){let l;if(t.side===We?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===wi,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Tr);return c<e.near||c>e.far?null:{distance:c,point:Tr.clone(),object:s}}function Ar(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,br),s.getVertexPosition(l,wr),s.getVertexPosition(c,Sr);let h=bd(s,t,e,i,br,wr,Sr,Oc);if(h){let u=new C;yn.getBarycoord(Oc,br,wr,Sr,u),n&&(h.uv=yn.getInterpolatedAttribute(n,o,l,c,u,new Ft)),r&&(h.uv1=yn.getInterpolatedAttribute(r,o,l,c,u,new Ft)),a&&(h.normal=yn.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};yn.getNormal(br,wr,Sr,d.normal),h.face=d,h.barycoord=u}return h}var mi=class s extends oe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function g(v,m,p,b,S,M,I,T,A,N,w){let y=M/A,R=I/N,k=M/2,z=I/2,G=T/2,Z=A+1,W=N+1,Q=0,V=0,nt=new C;for(let ct=0;ct<W;ct++){let Mt=ct*R-z;for(let Ut=0;Ut<Z;Ut++){let ne=Ut*y-k;nt[v]=ne*b,nt[m]=Mt*S,nt[p]=G,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[p]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Ut/A),u.push(1-ct/N),Q+=1}}for(let ct=0;ct<N;ct++)for(let Mt=0;Mt<A;Mt++){let Ut=d+Mt+Z*ct,ne=d+Mt+Z*(ct+1),X=d+(Mt+1)+Z*(ct+1),tt=d+(Mt+1)+Z*ct;l.push(Ut,ne,tt),l.push(ne,X,tt),V+=6}o.addGroup(f,V,w),f+=V,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ke(s){let t={};for(let e=0;e<s.length;e++){let i=rs(s[e]);for(let n in i)t[n]=i[n]}return t}function wd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ih(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var Sd={clone:rs,merge:ke},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends Sn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},rn=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tn=new C,kc=new Ft,Bc=new Ft,Re=class extends rn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tn.x,tn.y).multiplyScalar(-t/tn.z),tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tn.x,tn.y).multiplyScalar(-t/tn.z)}getViewSize(t,e){return this.getViewBounds(t,kc,Bc),e.subVectors(Bc,kc)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(za*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wn=-90,qn=1,Ws=class extends be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Re(Wn,qn,t,e);n.layers=this.layers,this.add(n);let r=new Re(Wn,qn,t,e);r.layers=this.layers,this.add(r);let a=new Re(Wn,qn,t,e);a.layers=this.layers,this.add(a);let o=new Re(Wn,qn,t,e);o.layers=this.layers,this.add(o);let l=new Re(Wn,qn,t,e);l.layers=this.layers,this.add(l);let c=new Re(Wn,qn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Yr=class extends Ue{constructor(t,e,i,n,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ts,super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qs=class extends Me{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Yr(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ce}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new mi(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:nn});r.uniforms.tEquirect.value=e;let a=new yt(n,r),o=e.minFilter;return e.minFilter===fi&&(e.minFilter=Ce),new Ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},so=new C,Ad=new C,Rd=new Lt,Bi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=so.subVectors(i,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(so),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rd.getNormalMatrix(t),n=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pn=new wn,Rr=new C,Xs=class{constructor(t=new Bi,e=new Bi,i=new Bi,n=new Bi,r=new Bi,a=new Bi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi){let i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],b=n[13],S=n[14],M=n[15];if(i[0].setComponents(l-r,d-c,m-f,M-p).normalize(),i[1].setComponents(l+r,d+c,m+f,M+p).normalize(),i[2].setComponents(l+a,d+h,m+g,M+b).normalize(),i[3].setComponents(l-a,d-h,m-g,M-b).normalize(),i[4].setComponents(l-o,d-u,m-v,M-S).normalize(),e===Hi)i[5].setComponents(l+o,d+u,m+v,M+S).normalize();else if(e===Hr)i[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pn)}intersectsSprite(t){return pn.center.set(0,0,0),pn.radius=.7071067811865476,pn.applyMatrix4(t.matrixWorld),this.intersectsSphere(pn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Rr.x=n.normal.x>0?t.max.x:t.min.x,Rr.y=n.normal.y>0?t.max.y:t.min.y,Rr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ph(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Cd(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Ie=class s extends oe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*d-a;for(let S=0;S<c;S++){let M=S*u-r;g.push(M,-b,0),v.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let S=b+c*p,M=b+c*(p+1),I=b+1+c*(p+1),T=b+1+c*p;f.push(S,M,T),f.push(M,I,T)}this.setIndex(f),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(v,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pd=`#ifdef USE_ALPHAHASH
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
#endif`,Ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Od=`#ifdef USE_BATCHING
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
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
#endif`,Wd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qd=`#define PI 3.141592653589793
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
} // validated`,tf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ef=`vec3 transformedNormal = objectNormal;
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
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,of="gl_FragColor = linearToOutputTexel( gl_FragColor );",lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xf=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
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
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rf=`PhysicalMaterial material;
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
#endif`,Cf=`struct PhysicalMaterial {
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
}`,If=`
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bf=`#if defined( USE_POINTS_UV )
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
#endif`,Hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`#ifdef USE_MORPHTARGETS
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
#endif`,Yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qf=`#ifdef USE_NORMALMAP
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
#endif`,tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mp=`float getShadowMask() {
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
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,_p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pp=`uniform sampler2D t2D;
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,zp=`#if DEPTH_PACKING == 3200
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
}`,Op=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Xp=`#define LAMBERT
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
}`,Yp=`#define LAMBERT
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
}`,$p=`#define MATCAP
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
}`,Zp=`#define MATCAP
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
}`,Jp=`#define NORMAL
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
}`,Kp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,Qp=`#define PHONG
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
}`,tm=`#define STANDARD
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
}`,em=`#define STANDARD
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
}`,im=`#define TOON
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
}`,nm=`#define TOON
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
}`,sm=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,lm=`uniform float rotation;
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
}`,cm=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:Id,alphahash_pars_fragment:Pd,alphamap_fragment:Ld,alphamap_pars_fragment:Dd,alphatest_fragment:Ud,alphatest_pars_fragment:Nd,aomap_fragment:Fd,aomap_pars_fragment:zd,batching_pars_vertex:Od,batching_vertex:kd,begin_vertex:Bd,beginnormal_vertex:Hd,bsdfs:Vd,iridescence_fragment:Gd,bumpmap_pars_fragment:Wd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:Yd,clipping_planes_vertex:$d,color_fragment:Zd,color_pars_fragment:Jd,color_pars_vertex:Kd,color_vertex:jd,common:Qd,cube_uv_reflection_fragment:tf,defaultnormal_vertex:ef,displacementmap_pars_vertex:nf,displacementmap_vertex:sf,emissivemap_fragment:rf,emissivemap_pars_fragment:af,colorspace_fragment:of,colorspace_pars_fragment:lf,envmap_fragment:cf,envmap_common_pars_fragment:hf,envmap_pars_fragment:uf,envmap_pars_vertex:df,envmap_physical_pars_fragment:wf,envmap_vertex:ff,fog_vertex:pf,fog_pars_vertex:mf,fog_fragment:gf,fog_pars_fragment:vf,gradientmap_pars_fragment:xf,lightmap_pars_fragment:yf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:Mf,lights_pars_begin:bf,lights_toon_fragment:Sf,lights_toon_pars_fragment:Ef,lights_phong_fragment:Tf,lights_phong_pars_fragment:Af,lights_physical_fragment:Rf,lights_physical_pars_fragment:Cf,lights_fragment_begin:If,lights_fragment_maps:Pf,lights_fragment_end:Lf,logdepthbuf_fragment:Df,logdepthbuf_pars_fragment:Uf,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:Ff,map_fragment:zf,map_pars_fragment:Of,map_particle_fragment:kf,map_particle_pars_fragment:Bf,metalnessmap_fragment:Hf,metalnessmap_pars_fragment:Vf,morphinstance_vertex:Gf,morphcolor_vertex:Wf,morphnormal_vertex:qf,morphtarget_pars_vertex:Xf,morphtarget_vertex:Yf,normal_fragment_begin:$f,normal_fragment_maps:Zf,normal_pars_fragment:Jf,normal_pars_vertex:Kf,normal_vertex:jf,normalmap_pars_fragment:Qf,clearcoat_normal_fragment_begin:tp,clearcoat_normal_fragment_maps:ep,clearcoat_pars_fragment:ip,iridescence_pars_fragment:np,opaque_fragment:sp,packing:rp,premultiplied_alpha_fragment:ap,project_vertex:op,dithering_fragment:lp,dithering_pars_fragment:cp,roughnessmap_fragment:hp,roughnessmap_pars_fragment:up,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:fp,shadowmap_vertex:pp,shadowmask_pars_fragment:mp,skinbase_vertex:gp,skinning_pars_vertex:vp,skinning_vertex:xp,skinnormal_vertex:yp,specularmap_fragment:_p,specularmap_pars_fragment:Mp,tonemapping_fragment:bp,tonemapping_pars_fragment:wp,transmission_fragment:Sp,transmission_pars_fragment:Ep,uv_pars_fragment:Tp,uv_pars_vertex:Ap,uv_vertex:Rp,worldpos_vertex:Cp,background_vert:Ip,background_frag:Pp,backgroundCube_vert:Lp,backgroundCube_frag:Dp,cube_vert:Up,cube_frag:Np,depth_vert:Fp,depth_frag:zp,distanceRGBA_vert:Op,distanceRGBA_frag:kp,equirect_vert:Bp,equirect_frag:Hp,linedashed_vert:Vp,linedashed_frag:Gp,meshbasic_vert:Wp,meshbasic_frag:qp,meshlambert_vert:Xp,meshlambert_frag:Yp,meshmatcap_vert:$p,meshmatcap_frag:Zp,meshnormal_vert:Jp,meshnormal_frag:Kp,meshphong_vert:jp,meshphong_frag:Qp,meshphysical_vert:tm,meshphysical_frag:em,meshtoon_vert:im,meshtoon_frag:nm,points_vert:sm,points_frag:rm,shadow_vert:am,shadow_frag:om,sprite_vert:lm,sprite_frag:cm},et={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Mi={basic:{uniforms:ke([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:ke([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new _t(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:ke([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:ke([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:ke([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new _t(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:ke([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:ke([et.points,et.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:ke([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:ke([et.common,et.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:ke([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:ke([et.sprite,et.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:ke([et.common,et.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:ke([et.lights,et.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Mi.physical={uniforms:ke([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var Cr={r:0,b:0,g:0},mn=new ni,hm=new Yt;function um(s,t,e,i,n,r,a){let o=new _t(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function v(b){let S=!1,M=g(b);M===null?p(o,l):M&&M.isColor&&(p(M,1),S=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,S){let M=g(S);M&&(M.isCubeTexture||M.mapping===ta)?(h===void 0&&(h=new yt(new mi(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:rs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),mn.copy(S.backgroundRotation),mn.x*=-1,mn.y*=-1,mn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mn.y*=-1,mn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(mn)),h.material.toneMapped=Wt.getTransfer(M.colorSpace)!==ee,(u!==M||d!==M.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new yt(new Ie(2,2),new de({name:"BackgroundMaterial",uniforms:rs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(M.colorSpace)!==ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,S){b.getRGB(Cr,Ih(s)),i.buffers.color.setClear(Cr.r,Cr.g,Cr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:m}}function dm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(y,R,k,z,G){let Z=!1,W=u(z,k,R);r!==W&&(r=W,c(r.object)),Z=f(y,z,k,G),Z&&g(y,z,k,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(y,R,k,z),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,R,k){let z=k.wireframe===!0,G=i[y.id];G===void 0&&(G={},i[y.id]=G);let Z=G[R.id];Z===void 0&&(Z={},G[R.id]=Z);let W=Z[z];return W===void 0&&(W=d(l()),Z[z]=W),W}function d(y){let R=[],k=[],z=[];for(let G=0;G<e;G++)R[G]=0,k[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,R,k,z){let G=r.attributes,Z=R.attributes,W=0,Q=k.getAttributes();for(let V in Q)if(Q[V].location>=0){let ct=G[V],Mt=Z[V];if(Mt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Mt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Mt=y.instanceColor)),ct===void 0||ct.attribute!==Mt||Mt&&ct.data!==Mt.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(y,R,k,z){let G={},Z=R.attributes,W=0,Q=k.getAttributes();for(let V in Q)if(Q[V].location>=0){let ct=Z[V];ct===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let Mt={};Mt.attribute=ct,ct&&ct.data&&(Mt.data=ct.data),G[V]=Mt,W++}r.attributes=G,r.attributesNum=W,r.index=z}function v(){let y=r.newAttributes;for(let R=0,k=y.length;R<k;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){let k=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;k[y]=1,z[y]===0&&(s.enableVertexAttribArray(y),z[y]=1),G[y]!==R&&(s.vertexAttribDivisor(y,R),G[y]=R)}function b(){let y=r.newAttributes,R=r.enabledAttributes;for(let k=0,z=R.length;k<z;k++)R[k]!==y[k]&&(s.disableVertexAttribArray(k),R[k]=0)}function S(y,R,k,z,G,Z,W){W===!0?s.vertexAttribIPointer(y,R,k,G,Z):s.vertexAttribPointer(y,R,k,z,G,Z)}function M(y,R,k,z){v();let G=z.attributes,Z=k.getAttributes(),W=R.defaultAttributeValues;for(let Q in Z){let V=Z[Q];if(V.location>=0){let nt=G[Q];if(nt===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){let ct=nt.normalized,Mt=nt.itemSize,Ut=t.get(nt);if(Ut===void 0)continue;let ne=Ut.buffer,X=Ut.type,tt=Ut.bytesPerElement,gt=X===s.INT||X===s.UNSIGNED_INT||nt.gpuType===Al;if(nt.isInterleavedBufferAttribute){let st=nt.data,Et=st.stride,Rt=nt.offset;if(st.isInstancedInterleavedBuffer){for(let Nt=0;Nt<V.locationSize;Nt++)p(V.location+Nt,st.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Nt=0;Nt<V.locationSize;Nt++)m(V.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let Nt=0;Nt<V.locationSize;Nt++)S(V.location+Nt,Mt/V.locationSize,X,ct,Et*tt,(Rt+Mt/V.locationSize*Nt)*tt,gt)}else{if(nt.isInstancedBufferAttribute){for(let st=0;st<V.locationSize;st++)p(V.location+st,nt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let st=0;st<V.locationSize;st++)m(V.location+st);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let st=0;st<V.locationSize;st++)S(V.location+st,Mt/V.locationSize,X,ct,Mt*tt,Mt/V.locationSize*st*tt,gt)}}else if(W!==void 0){let ct=W[Q];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(V.location,ct);break;case 3:s.vertexAttrib3fv(V.location,ct);break;case 4:s.vertexAttrib4fv(V.location,ct);break;default:s.vertexAttrib1fv(V.location,ct)}}}}b()}function I(){N();for(let y in i){let R=i[y];for(let k in R){let z=R[k];for(let G in z)h(z[G].object),delete z[G];delete R[k]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;let R=i[y.id];for(let k in R){let z=R[k];for(let G in z)h(z[G].object),delete z[G];delete R[k]}delete i[y.id]}function A(y){for(let R in i){let k=i[R];if(k[y.id]===void 0)continue;let z=k[y.id];for(let G in z)h(z[G].object),delete z[G];delete k[y.id]}}function N(){w(),a=!0,r!==n&&(r=n,c(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function fm(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==$e&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let N=A===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==pi&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==He&&!N)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:I,maxSamples:T}}function mm(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Bi,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,S=b*4,M=p.clippingState||null;l.value=M,M=h(g,d,S,f);for(let I=0;I!==S;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==v;++S,M+=4)a.copy(u[S]).applyMatrix4(b,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function gm(s){let t=new WeakMap;function e(a,o){return o===Hs?a.mapping=ts:o===Mo&&(a.mapping=es),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hs||o===Mo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new qs(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var as=class extends rn{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$n=4,Hc=[.125,.215,.35,.446,.526,.582],_n=20,ro=new as,Vc=new _t,ao=null,oo=0,lo=0,co=!1,vn=(1+Math.sqrt(5))/2,Xn=1/vn,Gc=[new C(-vn,Xn,0),new C(vn,Xn,0),new C(-Xn,0,vn),new C(Xn,0,vn),new C(0,vn,-Xn),new C(0,vn,Xn),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],os=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,oo,lo),this._renderer.xr.enabled=co,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ce,minFilter:Ce,generateMipmaps:!1,type:vi,format:$e,colorSpace:fs,depthBuffer:!1},n=Wc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vm(r)),this._blurMaterial=xm(r,t,e)}return n}_compileMaterial(t){let e=new yt(this._lodPlanes[0],t);this._renderer.compile(e,ro)}_sceneToCubeUV(t,e,i,n){let o=new Re(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Vc),h.toneMapping=bi,h.autoClear=!1;let f=new si({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new yt(new mi,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Vc),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let S=this._cubeSize;Ir(n,b*S,p>2?S:0,S,S),h.setRenderTarget(n),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===ts||t.mapping===es;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ir(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ro)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gc[(n-r-1)%Gc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new yt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_n-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):_n;m>_n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_n}`);let p=[],b=0;for(let A=0;A<_n;++A){let N=A/v,w=Math.exp(-N*N/2);p.push(w),A===0?b+=w:A<m&&(b+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let M=this._sizeLods[n],I=3*M*(n>S-$n?n-S+$n:0),T=4*(this._cubeSize-M);Ir(e,I,T,3*M,2*M),l.setRenderTarget(e),l.render(u,ro)}};function vm(s){let t=[],e=[],i=[],n=s,r=s-$n+1+Hc.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>s-$n?l=Hc[a-s+$n-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,N=T>2?0:-1,w=[A,N,0,A+2/3,N,0,A+2/3,N+1,0,A,N,0,A+2/3,N+1,0,A,N+1,0];b.set(w,v*g*T),S.set(d,m*g*T);let y=[T,T,T,T,T,T];M.set(y,p*g*T)}let I=new oe;I.setAttribute("position",new te(b,v)),I.setAttribute("uv",new te(S,m)),I.setAttribute("faceIndex",new te(M,p)),t.push(I),n>$n&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Wc(s,t,e){let i=new Me(s,t,e);return i.texture.mapping=ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ir(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function xm(s,t,e){let i=new Float32Array(_n),n=new C(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:_n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function qc(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Xc(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function ym(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Hs||l===Mo,h=l===ts||l===es;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new os(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new os(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function _m(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&zs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Mm(s,t,e,i){let n={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let S=0,M=b.length;S<M;S+=3){let I=b[S+0],T=b[S+1],A=b[S+2];d.push(I,T,T,A,A,I)}}else if(g!==void 0){let b=g.array;v=g.version;for(let S=0,M=b.length/3-1;S<M;S+=3){let I=S+0,T=S+1,A=S+2;d.push(I,T,T,A,A,I)}}else return;let m=new(Rh(d)?Xr:qr)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function bm(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Sm(s,t,e){let i=new WeakMap,n=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let M=o.attributes.position.count*S,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*I*4*u),A=new ss(T,M,I,u);A.type=He,A.needsUpdate=!0;let N=S*4;for(let y=0;y<u;y++){let R=m[y],k=p[y],z=b[y],G=M*I*4*y;for(let Z=0;Z<R.count;Z++){let W=Z*N;f===!0&&(n.fromBufferAttribute(R,Z),T[G+W+0]=n.x,T[G+W+1]=n.y,T[G+W+2]=n.z,T[G+W+3]=0),g===!0&&(n.fromBufferAttribute(k,Z),T[G+W+4]=n.x,T[G+W+5]=n.y,T[G+W+6]=n.z,T[G+W+7]=0),v===!0&&(n.fromBufferAttribute(z,Z),T[G+W+8]=n.x,T[G+W+9]=n.y,T[G+W+10]=n.z,T[G+W+11]=z.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new Ft(M,I)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Em(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var En=class extends Ue{constructor(t,e,i,n,r,a,o,l,c,h=Jn){if(h!==Jn&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Jn&&(i=bn),i===void 0&&h===ns&&(i=is),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ze,this.minFilter=l!==void 0?l:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Lh=new Ue,Yc=new En(1,1),Dh=new ss,Uh=new Qo,Nh=new Yr,$c=[],Zc=[],Jc=new Float32Array(16),Kc=new Float32Array(9),jc=new Float32Array(4);function ps(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=$c[n];if(r===void 0&&(r=new Float32Array(n),$c[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function we(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Se(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function na(s,t){let e=Zc[t];e===void 0&&(e=new Int32Array(t),Zc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Tm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Am(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2fv(this.addr,t),Se(e,t)}}function Rm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;s.uniform3fv(this.addr,t),Se(e,t)}}function Cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4fv(this.addr,t),Se(e,t)}}function Im(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(we(e,i))return;jc.set(i),s.uniformMatrix2fv(this.addr,!1,jc),Se(e,i)}}function Pm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(we(e,i))return;Kc.set(i),s.uniformMatrix3fv(this.addr,!1,Kc),Se(e,i)}}function Lm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(we(e,i))return;Jc.set(i),s.uniformMatrix4fv(this.addr,!1,Jc),Se(e,i)}}function Dm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Um(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2iv(this.addr,t),Se(e,t)}}function Nm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3iv(this.addr,t),Se(e,t)}}function Fm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4iv(this.addr,t),Se(e,t)}}function zm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Om(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2uiv(this.addr,t),Se(e,t)}}function km(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3uiv(this.addr,t),Se(e,t)}}function Bm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4uiv(this.addr,t),Se(e,t)}}function Hm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Yc.compareFunction=$s,r=Yc):r=Lh,e.setTexture2D(t||r,n)}function Vm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Uh,n)}function Gm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Nh,n)}function Wm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Dh,n)}function qm(s){switch(s){case 5126:return Tm;case 35664:return Am;case 35665:return Rm;case 35666:return Cm;case 35674:return Im;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return zm;case 36294:return Om;case 36295:return km;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}function Xm(s,t){s.uniform1fv(this.addr,t)}function Ym(s,t){let e=ps(t,this.size,2);s.uniform2fv(this.addr,e)}function $m(s,t){let e=ps(t,this.size,3);s.uniform3fv(this.addr,e)}function Zm(s,t){let e=ps(t,this.size,4);s.uniform4fv(this.addr,e)}function Jm(s,t){let e=ps(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Km(s,t){let e=ps(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function jm(s,t){let e=ps(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Qm(s,t){s.uniform1iv(this.addr,t)}function t0(s,t){s.uniform2iv(this.addr,t)}function e0(s,t){s.uniform3iv(this.addr,t)}function i0(s,t){s.uniform4iv(this.addr,t)}function n0(s,t){s.uniform1uiv(this.addr,t)}function s0(s,t){s.uniform2uiv(this.addr,t)}function r0(s,t){s.uniform3uiv(this.addr,t)}function a0(s,t){s.uniform4uiv(this.addr,t)}function o0(s,t,e){let i=this.cache,n=t.length,r=na(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Lh,r[a])}function l0(s,t,e){let i=this.cache,n=t.length,r=na(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Uh,r[a])}function c0(s,t,e){let i=this.cache,n=t.length,r=na(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Nh,r[a])}function h0(s,t,e){let i=this.cache,n=t.length,r=na(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Dh,r[a])}function u0(s){switch(s){case 5126:return Xm;case 35664:return Ym;case 35665:return $m;case 35666:return Zm;case 35674:return Jm;case 35675:return Km;case 35676:return jm;case 5124:case 35670:return Qm;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return i0;case 5125:return n0;case 36294:return s0;case 36295:return r0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}}var el=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qm(e.type)}},il=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u0(e.type)}},nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},ho=/(\w+)(\])?(\[|\.)?/g;function Qc(s,t){s.seq.push(t),s.map[t.id]=t}function d0(s,t,e){let i=s.name,n=i.length;for(ho.lastIndex=0;;){let r=ho.exec(i),a=ho.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Qc(e,c===void 0?new el(o,s,t):new il(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new nl(o),Qc(e,u)),e=u}}}var jn=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);d0(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function th(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var f0=37297,p0=0;function m0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var eh=new Lt;function g0(s){Wt._getMatrix(eh,Wt.workingColorSpace,s);let t=`mat3( ${eh.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(s)){case ea:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ih(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+m0(s.getShaderSource(t),a)}else return n}function v0(s,t){let e=g0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x0(s,t){let e;switch(t){case Vu:e="Linear";break;case Gu:e="Reinhard";break;case Wu:e="Cineon";break;case qu:e="ACESFilmic";break;case Yu:e="AgX";break;case $u:e="Neutral";break;case Xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pr=new C;function y0(){Wt.getLuminanceCoefficients(Pr);let s=Pr.x.toFixed(4),t=Pr.y.toFixed(4),e=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function M0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function b0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Os(s){return s!==""}function nh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(s){return s.replace(w0,E0)}var S0=new Map;function E0(s,t){let e=Ct[t];if(e===void 0){let i=S0.get(t);if(i!==void 0)e=Ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sl(e)}var T0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(s){return s.replace(T0,A0)}function A0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ah(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function R0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===mh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ki&&(t="SHADOWMAP_TYPE_VSM"),t}function C0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case es:t="ENVMAP_MODE_REFRACTION";break}return t}function P0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case gh:t="ENVMAP_BLENDING_MULTIPLY";break;case Bu:t="ENVMAP_BLENDING_MIX";break;case Hu:t="ENVMAP_BLENDING_ADD";break}return t}function L0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function D0(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=R0(e),c=C0(e),h=I0(e),u=P0(e),d=L0(e),f=_0(e),g=M0(r),v=n.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(m=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Ct.tonemapping_pars_fragment:"",e.toneMapping!==bi?x0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,v0("linearToOutputTexel",e.outputColorSpace),y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),a=sl(a),a=nh(a,e),a=sh(a,e),o=sl(o),o=nh(o,e),o=sh(o,e),a=rh(a),o=rh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+a,M=b+p+o,I=th(n,n.VERTEX_SHADER,S),T=th(n,n.FRAGMENT_SHADER,M);n.attachShader(v,I),n.attachShader(v,T),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(R){if(s.debug.checkShaderErrors){let k=n.getProgramInfoLog(v).trim(),z=n.getShaderInfoLog(I).trim(),G=n.getShaderInfoLog(T).trim(),Z=!0,W=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,I,T);else{let Q=ih(n,I,"vertex"),V=ih(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Q+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||G==="")&&(W=!1);W&&(R.diagnostics={runnable:Z,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:p}})}n.deleteShader(I),n.deleteShader(T),N=new jn(n,v),w=b0(n,v)}let N;this.getUniforms=function(){return N===void 0&&A(this),N};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(v,f0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=T,this}var U0=0,rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new al(t),e.set(t,i)),i}},al=class{constructor(t){this.id=U0++,this.code=t,this.usedTimes=0}};function N0(s,t,e,i,n,r,a){let o=new Wr,l=new rl,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,R,k,z){let G=k.fog,Z=z.geometry,W=w.isMeshStandardMaterial?k.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),V=Q&&Q.mapping===ta?Q.image.height:null,nt=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mt=ct!==void 0?ct.length:0,Ut=0;Z.morphAttributes.position!==void 0&&(Ut=1),Z.morphAttributes.normal!==void 0&&(Ut=2),Z.morphAttributes.color!==void 0&&(Ut=3);let ne,X,tt,gt;if(nt){let jt=Mi[nt];ne=jt.vertexShader,X=jt.fragmentShader}else ne=w.vertexShader,X=w.fragmentShader,l.update(w),tt=l.getVertexShaderID(w),gt=l.getFragmentShaderID(w);let st=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Rt=z.isInstancedMesh===!0,Nt=z.isBatchedMesh===!0,fe=!!w.map,Vt=!!w.matcap,ve=!!Q,U=!!w.aoMap,ti=!!w.lightMap,Ot=!!w.bumpMap,kt=!!w.normalMap,wt=!!w.displacementMap,le=!!w.emissiveMap,bt=!!w.metalnessMap,E=!!w.roughnessMap,x=w.anisotropy>0,F=w.clearcoat>0,Y=w.dispersion>0,J=w.iridescence>0,q=w.sheen>0,vt=w.transmission>0,rt=x&&!!w.anisotropyMap,ht=F&&!!w.clearcoatMap,Gt=F&&!!w.clearcoatNormalMap,K=F&&!!w.clearcoatRoughnessMap,ut=J&&!!w.iridescenceMap,St=J&&!!w.iridescenceThicknessMap,Tt=q&&!!w.sheenColorMap,dt=q&&!!w.sheenRoughnessMap,Bt=!!w.specularMap,Dt=!!w.specularColorMap,re=!!w.specularIntensityMap,P=vt&&!!w.transmissionMap,it=vt&&!!w.thicknessMap,H=!!w.gradientMap,$=!!w.alphaMap,lt=w.alphaTest>0,at=!!w.alphaHash,It=!!w.extensions,me=bi;w.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(me=s.toneMapping);let Pe={shaderID:nt,shaderType:w.type,shaderName:w.name,vertexShader:ne,fragmentShader:X,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:gt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&z._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&z.instanceColor!==null,instancingMorph:Rt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:fs,alphaToCoverage:!!w.alphaToCoverage,map:fe,matcap:Vt,envMap:ve,envMapMode:ve&&Q.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:ti,bumpMap:Ot,normalMap:kt,displacementMap:d&&wt,emissiveMap:le,normalMapObjectSpace:kt&&w.normalMapType===ju,normalMapTangentSpace:kt&&w.normalMapType===Ah,metalnessMap:bt,roughnessMap:E,anisotropy:x,anisotropyMap:rt,clearcoat:F,clearcoatMap:ht,clearcoatNormalMap:Gt,clearcoatRoughnessMap:K,dispersion:Y,iridescence:J,iridescenceMap:ut,iridescenceThicknessMap:St,sheen:q,sheenColorMap:Tt,sheenRoughnessMap:dt,specularMap:Bt,specularColorMap:Dt,specularIntensityMap:re,transmission:vt,transmissionMap:P,thicknessMap:it,gradientMap:H,opaque:w.transparent===!1&&w.blending===Zn&&w.alphaToCoverage===!1,alphaMap:$,alphaTest:lt,alphaHash:at,combine:w.combine,mapUv:fe&&v(w.map.channel),aoMapUv:U&&v(w.aoMap.channel),lightMapUv:ti&&v(w.lightMap.channel),bumpMapUv:Ot&&v(w.bumpMap.channel),normalMapUv:kt&&v(w.normalMap.channel),displacementMapUv:wt&&v(w.displacementMap.channel),emissiveMapUv:le&&v(w.emissiveMap.channel),metalnessMapUv:bt&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:rt&&v(w.anisotropyMap.channel),clearcoatMapUv:ht&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:St&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:dt&&v(w.sheenRoughnessMap.channel),specularMapUv:Bt&&v(w.specularMap.channel),specularColorMapUv:Dt&&v(w.specularColorMap.channel),specularIntensityMapUv:re&&v(w.specularIntensityMap.channel),transmissionMapUv:P&&v(w.transmissionMap.channel),thicknessMapUv:it&&v(w.thicknessMap.channel),alphaMapUv:$&&v(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(kt||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(fe||$),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Ut,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:me,decodeVideoTexture:fe&&w.map.isVideoTexture===!0&&Wt.getTransfer(w.map.colorSpace)===ee,decodeVideoTextureEmissive:le&&w.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(w.emissiveMap.colorSpace)===ee,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Jt,flipSided:w.side===We,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)y.push(R),y.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(b(y,w),S(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function b(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function S(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){let y=g[w.type],R;if(y){let k=Mi[y];R=Sd.clone(k.uniforms)}else R=w.uniforms;return R}function I(w,y){let R;for(let k=0,z=h.length;k<z;k++){let G=h[k];if(G.cacheKey===y){R=G,++R.usedTimes;break}}return R===void 0&&(R=new D0(s,y,w,r),h.push(R)),R}function T(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:N}}function F0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function z0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function oh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function lh(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,d,f,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||z0),i.length>1&&i.sort(d||oh),n.length>1&&n.sort(d||oh)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function O0(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new lh,s.set(i,[a])):n>=r.length?(a=new lh,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function k0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new _t};break;case"SpotLight":e={position:new C,direction:new C,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function B0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var H0=0;function V0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function G0(s){let t=new k0,e=B0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let n=new C,r=new Yt,a=new Yt;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,S=0,M=0,I=0,T=0,A=0;c.sort(V0);for(let w=0,y=c.length;w<y;w++){let R=c[w],k=R.color,z=R.intensity,G=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*z,u+=k.g*z,d+=k.b*z;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],z);A++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,V=e.get(R);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=R.shadow.matrix,b++}i.directional[f]=W,f++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(k).multiplyScalar(z),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[v]=W;let Q=R.shadow;if(R.map&&(i.spotLightMap[I]=R.map,I++,Q.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=Q.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=Z,M++}v++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(k).multiplyScalar(z),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=W,m++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let Q=R.shadow,V=e.get(R);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=R.shadow.matrix,S++}i.point[g]=W,g++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(z),W.groundColor.copy(R.groundColor).multiplyScalar(z),i.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==b||N.numPointShadows!==S||N.numSpotShadows!==M||N.numSpotMaps!==I||N.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,N.directionalLength=f,N.pointLength=g,N.spotLength=v,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=b,N.numPointShadows=S,N.numSpotShadows=M,N.numSpotMaps=I,N.numLightProbes=A,i.version=H0++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let S=c[p];if(S.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function ch(s){let t=new G0(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function W0(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new ch(s),t.set(n,[o])):r>=a.length?(o=new ch(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ol=class extends Sn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends Sn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X0=`uniform sampler2D shadow_pass;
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
}`;function Y0(s,t,e){let i=new Xs,n=new Ft,r=new Ft,a=new se,o=new ol({depthPacking:Ku}),l=new ll,c={},h=e.maxTextureSize,u={[wi]:We,[We]:wi,[Jt]:Jt},d=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:q0,fragmentShader:X0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new yt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mh;let p=this.type;this.render=function(T,A,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),k=s.state;k.setBlending(nn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=p!==ki&&this.type===ki,G=p===ki&&this.type!==ki;for(let Z=0,W=T.length;Z<W;Z++){let Q=T[Z],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let nt=V.getFrameExtents();if(n.multiply(nt),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,V.mapSize.y=r.y)),V.map===null||z===!0||G===!0){let Mt=this.type!==ki?{minFilter:Ze,magFilter:Ze}:{};V.map!==null&&V.map.dispose(),V.map=new Me(n.x,n.y,Mt),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let ct=V.getViewportCount();for(let Mt=0;Mt<ct;Mt++){let Ut=V.getViewport(Mt);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),k.viewport(a),V.updateMatrices(Q,Mt),i=V.getFrustum(),M(A,N,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===ki&&b(V,N),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,y,R)};function b(T,A){let N=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Me(n.x,n.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,N,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,N,f,v,null)}function S(T,A,N,w){let y=null,R=N.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=N.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=y.uuid,z=A.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let Z=G[z];Z===void 0&&(Z=y.clone(),G[z]=Z,A.addEventListener("dispose",I)),y=Z}if(y.visible=A.visible,y.wireframe=A.wireframe,w===ki?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=s.properties.get(y);k.light=N}return y}function M(T,A,N,w,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===ki)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld);let z=t.update(T),G=T.material;if(Array.isArray(G)){let Z=z.groups;for(let W=0,Q=Z.length;W<Q;W++){let V=Z[W],nt=G[V.materialIndex];if(nt&&nt.visible){let ct=S(T,nt,w,y);T.onBeforeShadow(s,T,A,N,z,ct,V),s.renderBufferDirect(N,null,z,ct,T,V),T.onAfterShadow(s,T,A,N,z,ct,V)}}}else if(G.visible){let Z=S(T,G,w,y);T.onBeforeShadow(s,T,A,N,z,Z,null),s.renderBufferDirect(N,null,z,Z,T,null),T.onAfterShadow(s,T,A,N,z,Z,null)}}let k=T.children;for(let z=0,G=k.length;z<G;z++)M(k[z],A,N,w,y)}function I(T){T.target.removeEventListener("dispose",I);for(let N in c){let w=c[N],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var $0={[po]:mo,[go]:yo,[vo]:_o,[Qn]:xo,[mo]:po,[yo]:go,[_o]:vo,[xo]:Qn};function Z0(s,t){function e(){let P=!1,it=new se,H=null,$=new se(0,0,0,0);return{setMask:function(lt){H!==lt&&!P&&(s.colorMask(lt,lt,lt,lt),H=lt)},setLocked:function(lt){P=lt},setClear:function(lt,at,It,me,Pe){Pe===!0&&(lt*=me,at*=me,It*=me),it.set(lt,at,It,me),$.equals(it)===!1&&(s.clearColor(lt,at,It,me),$.copy(it))},reset:function(){P=!1,H=null,$.set(-1,0,0,0)}}}function i(){let P=!1,it=!1,H=null,$=null,lt=null;return{setReversed:function(at){if(it!==at){let It=t.get("EXT_clip_control");it?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);let me=lt;lt=null,this.setClear(me)}it=at},getReversed:function(){return it},setTest:function(at){at?st(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(at){H!==at&&!P&&(s.depthMask(at),H=at)},setFunc:function(at){if(it&&(at=$0[at]),$!==at){switch(at){case po:s.depthFunc(s.NEVER);break;case mo:s.depthFunc(s.ALWAYS);break;case go:s.depthFunc(s.LESS);break;case Qn:s.depthFunc(s.LEQUAL);break;case vo:s.depthFunc(s.EQUAL);break;case xo:s.depthFunc(s.GEQUAL);break;case yo:s.depthFunc(s.GREATER);break;case _o:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=at}},setLocked:function(at){P=at},setClear:function(at){lt!==at&&(it&&(at=1-at),s.clearDepth(at),lt=at)},reset:function(){P=!1,H=null,$=null,lt=null,it=!1}}}function n(){let P=!1,it=null,H=null,$=null,lt=null,at=null,It=null,me=null,Pe=null;return{setTest:function(jt){P||(jt?st(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(jt){it!==jt&&!P&&(s.stencilMask(jt),it=jt)},setFunc:function(jt,li,Li){(H!==jt||$!==li||lt!==Li)&&(s.stencilFunc(jt,li,Li),H=jt,$=li,lt=Li)},setOp:function(jt,li,Li){(at!==jt||It!==li||me!==Li)&&(s.stencilOp(jt,li,Li),at=jt,It=li,me=Li)},setLocked:function(jt){P=jt},setClear:function(jt){Pe!==jt&&(s.clearStencil(jt),Pe=jt)},reset:function(){P=!1,it=null,H=null,$=null,lt=null,at=null,It=null,me=null,Pe=null}}}let r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,S=null,M=null,I=null,T=null,A=new _t(0,0,0),N=0,w=!1,y=null,R=null,k=null,z=null,G=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=Q>=2);let nt=null,ct={},Mt=s.getParameter(s.SCISSOR_BOX),Ut=s.getParameter(s.VIEWPORT),ne=new se().fromArray(Mt),X=new se().fromArray(Ut);function tt(P,it,H,$){let lt=new Uint8Array(4),at=s.createTexture();s.bindTexture(P,at),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<H;It++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(it+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return at}let gt={};gt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(Qn),Ot(!1),kt(dc),st(s.CULL_FACE),U(nn);function st(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Et(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Rt(P,it){return u[P]!==it?(s.bindFramebuffer(P,it),u[P]=it,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=it),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=it),!0):!1}function Nt(P,it){let H=f,$=!1;if(P){H=d.get(it),H===void 0&&(H=[],d.set(it,H));let lt=P.textures;if(H.length!==lt.length||H[0]!==s.COLOR_ATTACHMENT0){for(let at=0,It=lt.length;at<It;at++)H[at]=s.COLOR_ATTACHMENT0+at;H.length=lt.length,$=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,$=!0);$&&s.drawBuffers(H)}function fe(P){return g!==P?(s.useProgram(P),g=P,!0):!1}let Vt={[xn]:s.FUNC_ADD,[Su]:s.FUNC_SUBTRACT,[Eu]:s.FUNC_REVERSE_SUBTRACT};Vt[Tu]=s.MIN,Vt[Au]=s.MAX;let ve={[Ru]:s.ZERO,[Tl]:s.ONE,[Cu]:s.SRC_COLOR,[fo]:s.SRC_ALPHA,[Nu]:s.SRC_ALPHA_SATURATE,[Du]:s.DST_COLOR,[Pu]:s.DST_ALPHA,[Iu]:s.ONE_MINUS_SRC_COLOR,[Bs]:s.ONE_MINUS_SRC_ALPHA,[Uu]:s.ONE_MINUS_DST_COLOR,[Lu]:s.ONE_MINUS_DST_ALPHA,[Fu]:s.CONSTANT_COLOR,[zu]:s.ONE_MINUS_CONSTANT_COLOR,[Ou]:s.CONSTANT_ALPHA,[ku]:s.ONE_MINUS_CONSTANT_ALPHA};function U(P,it,H,$,lt,at,It,me,Pe,jt){if(P===nn){v===!0&&(Et(s.BLEND),v=!1);return}if(v===!1&&(st(s.BLEND),v=!0),P!==El){if(P!==m||jt!==w){if((p!==xn||M!==xn)&&(s.blendEquation(s.FUNC_ADD),p=xn,M=xn),jt)switch(P){case Zn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kr:s.blendFunc(s.ONE,s.ONE);break;case fc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case fc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}b=null,S=null,I=null,T=null,A.set(0,0,0),N=0,m=P,w=jt}return}lt=lt||it,at=at||H,It=It||$,(it!==p||lt!==M)&&(s.blendEquationSeparate(Vt[it],Vt[lt]),p=it,M=lt),(H!==b||$!==S||at!==I||It!==T)&&(s.blendFuncSeparate(ve[H],ve[$],ve[at],ve[It]),b=H,S=$,I=at,T=It),(me.equals(A)===!1||Pe!==N)&&(s.blendColor(me.r,me.g,me.b,Pe),A.copy(me),N=Pe),m=P,w=!1}function ti(P,it){P.side===Jt?Et(s.CULL_FACE):st(s.CULL_FACE);let H=P.side===We;it&&(H=!H),Ot(H),P.blending===Zn&&P.transparent===!1?U(nn):U(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let $=P.stencilWrite;o.setTest($),$&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),le(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(P){y!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),y=P)}function kt(P){P!==bu?(st(s.CULL_FACE),P!==R&&(P===dc?s.cullFace(s.BACK):P===wu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),R=P}function wt(P){P!==k&&(W&&s.lineWidth(P),k=P)}function le(P,it,H){P?(st(s.POLYGON_OFFSET_FILL),(z!==it||G!==H)&&(s.polygonOffset(it,H),z=it,G=H)):Et(s.POLYGON_OFFSET_FILL)}function bt(P){P?st(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function E(P){P===void 0&&(P=s.TEXTURE0+Z-1),nt!==P&&(s.activeTexture(P),nt=P)}function x(P,it,H){H===void 0&&(nt===null?H=s.TEXTURE0+Z-1:H=nt);let $=ct[H];$===void 0&&($={type:void 0,texture:void 0},ct[H]=$),($.type!==P||$.texture!==it)&&(nt!==H&&(s.activeTexture(H),nt=H),s.bindTexture(P,it||gt[P]),$.type=P,$.texture=it)}function F(){let P=ct[nt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function vt(){try{s.texSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function rt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ht(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Gt(){try{s.texStorage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{s.texStorage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ut(){try{s.texImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function St(){try{s.texImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Tt(P){ne.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),ne.copy(P))}function dt(P){X.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),X.copy(P))}function Bt(P,it){let H=c.get(it);H===void 0&&(H=new WeakMap,c.set(it,H));let $=H.get(P);$===void 0&&($=s.getUniformBlockIndex(it,P.name),H.set(P,$))}function Dt(P,it){let $=c.get(it).get(P);l.get(it)!==$&&(s.uniformBlockBinding(it,$,P.__bindingPointIndex),l.set(it,$))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ct={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,S=null,M=null,I=null,T=null,A=new _t(0,0,0),N=0,w=!1,y=null,R=null,k=null,z=null,G=null,ne.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Et,bindFramebuffer:Rt,drawBuffers:Nt,useProgram:fe,setBlending:U,setMaterial:ti,setFlipSided:Ot,setCullFace:kt,setLineWidth:wt,setPolygonOffset:le,setScissorTest:bt,activeTexture:E,bindTexture:x,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:ut,texImage3D:St,updateUBOMapping:Bt,uniformBlockBinding:Dt,texStorage2D:Gt,texStorage3D:K,texSubImage2D:q,texSubImage3D:vt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:Tt,viewport:dt,reset:re}}function hh(s,t,e,i){let n=J0(i);switch(e){case Mh:return s*t;case wh:return s*t;case Sh:return s*t*2;case In:return s*t/n.components*n.byteLength;case Il:return s*t/n.components*n.byteLength;case Eh:return s*t*2/n.components*n.byteLength;case Pl:return s*t*2/n.components*n.byteLength;case bh:return s*t*3/n.components*n.byteLength;case $e:return s*t*4/n.components*n.byteLength;case Ll:return s*t*4/n.components*n.byteLength;case Ur:case Nr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fr:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case So:case To:return Math.max(s,16)*Math.max(t,8)/4;case wo:case Eo:return Math.max(s,8)*Math.max(t,8)/2;case Ao:case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Or:case Wo:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Th:case Xo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Yo:case $o:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J0(s){switch(s){case pi:case xh:return{byteLength:1,components:1};case Gs:case yh:case vi:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case bn:case Al:case He:return{byteLength:4,components:1};case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function K0(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return f?new OffscreenCanvas(E,x):Vr("canvas")}function v(E,x,F){let Y=1,J=bt(E);if((J.width>F||J.height>F)&&(Y=F/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(Y*J.width),vt=Math.floor(Y*J.height);u===void 0&&(u=g(q,vt));let rt=x?g(q,vt):u;return rt.width=q,rt.height=vt,rt.getContext("2d").drawImage(E,0,0,q,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+vt+")."),rt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(E,x,F,Y,J=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=x;if(x===s.RED&&(F===s.FLOAT&&(q=s.R32F),F===s.HALF_FLOAT&&(q=s.R16F),F===s.UNSIGNED_BYTE&&(q=s.R8)),x===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.R8UI),F===s.UNSIGNED_SHORT&&(q=s.R16UI),F===s.UNSIGNED_INT&&(q=s.R32UI),F===s.BYTE&&(q=s.R8I),F===s.SHORT&&(q=s.R16I),F===s.INT&&(q=s.R32I)),x===s.RG&&(F===s.FLOAT&&(q=s.RG32F),F===s.HALF_FLOAT&&(q=s.RG16F),F===s.UNSIGNED_BYTE&&(q=s.RG8)),x===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RG8UI),F===s.UNSIGNED_SHORT&&(q=s.RG16UI),F===s.UNSIGNED_INT&&(q=s.RG32UI),F===s.BYTE&&(q=s.RG8I),F===s.SHORT&&(q=s.RG16I),F===s.INT&&(q=s.RG32I)),x===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGB8UI),F===s.UNSIGNED_SHORT&&(q=s.RGB16UI),F===s.UNSIGNED_INT&&(q=s.RGB32UI),F===s.BYTE&&(q=s.RGB8I),F===s.SHORT&&(q=s.RGB16I),F===s.INT&&(q=s.RGB32I)),x===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),F===s.UNSIGNED_INT&&(q=s.RGBA32UI),F===s.BYTE&&(q=s.RGBA8I),F===s.SHORT&&(q=s.RGBA16I),F===s.INT&&(q=s.RGBA32I)),x===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),x===s.RGBA){let vt=J?ea:Wt.getTransfer(Y);F===s.FLOAT&&(q=s.RGBA32F),F===s.HALF_FLOAT&&(q=s.RGBA16F),F===s.UNSIGNED_BYTE&&(q=vt===ee?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(E,x){let F;return E?x===null||x===bn||x===is?F=s.DEPTH24_STENCIL8:x===He?F=s.DEPTH32F_STENCIL8:x===Gs&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===bn||x===is?F=s.DEPTH_COMPONENT24:x===He?F=s.DEPTH_COMPONENT32F:x===Gs&&(F=s.DEPTH_COMPONENT16),F}function I(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ze&&E.minFilter!==Ce?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function T(E){let x=E.target;x.removeEventListener("dispose",T),N(x),x.isVideoTexture&&h.delete(x)}function A(E){let x=E.target;x.removeEventListener("dispose",A),y(x)}function N(E){let x=i.get(E);if(x.__webglInit===void 0)return;let F=E.source,Y=d.get(F);if(Y){let J=Y[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(E),Object.keys(Y).length===0&&d.delete(F)}i.remove(E)}function w(E){let x=i.get(E);s.deleteTexture(x.__webglTexture);let F=E.source,Y=d.get(F);delete Y[x.__cacheKey],a.memory.textures--}function y(E){let x=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let J=0;J<x.__webglFramebuffer[Y].length;J++)s.deleteFramebuffer(x.__webglFramebuffer[Y][J]);else s.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)s.deleteFramebuffer(x.__webglFramebuffer[Y]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=E.textures;for(let Y=0,J=F.length;Y<J;Y++){let q=i.get(F[Y]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(F[Y])}i.remove(E)}let R=0;function k(){R=0}function z(){let E=R;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),R+=1,E}function G(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Z(E,x){let F=i.get(E);if(E.isVideoTexture&&wt(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,E,x);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+x)}function W(E,x){let F=i.get(E);if(E.version>0&&F.__version!==E.version){X(F,E,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+x)}function Q(E,x){let F=i.get(E);if(E.version>0&&F.__version!==E.version){X(F,E,x);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+x)}function V(E,x){let F=i.get(E);if(E.version>0&&F.__version!==E.version){tt(F,E,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+x)}let nt={[Vs]:s.REPEAT,[Mn]:s.CLAMP_TO_EDGE,[bo]:s.MIRRORED_REPEAT},ct={[Ze]:s.NEAREST,[Zu]:s.NEAREST_MIPMAP_NEAREST,[ur]:s.NEAREST_MIPMAP_LINEAR,[Ce]:s.LINEAR,[Na]:s.LINEAR_MIPMAP_NEAREST,[fi]:s.LINEAR_MIPMAP_LINEAR},Mt={[Qu]:s.NEVER,[rd]:s.ALWAYS,[td]:s.LESS,[$s]:s.LEQUAL,[ed]:s.EQUAL,[sd]:s.GEQUAL,[id]:s.GREATER,[nd]:s.NOTEQUAL};function Ut(E,x){if(x.type===He&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ce||x.magFilter===Na||x.magFilter===ur||x.magFilter===fi||x.minFilter===Ce||x.minFilter===Na||x.minFilter===ur||x.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,nt[x.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,nt[x.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,nt[x.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,ct[x.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Mt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ze||x.minFilter!==ur&&x.minFilter!==fi||x.type===He&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ne(E,x){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",T));let Y=x.source,J=d.get(Y);J===void 0&&(J={},d.set(Y,J));let q=G(x);if(q!==E.__cacheKey){J[q]===void 0&&(J[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[q].usedTimes++;let vt=J[E.__cacheKey];vt!==void 0&&(J[E.__cacheKey].usedTimes--,vt.usedTimes===0&&w(x)),E.__cacheKey=q,E.__webglTexture=J[q].texture}return F}function X(E,x,F){let Y=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=s.TEXTURE_3D);let J=ne(E,x),q=x.source;e.bindTexture(Y,E.__webglTexture,s.TEXTURE0+F);let vt=i.get(q);if(q.version!==vt.__version||J===!0){e.activeTexture(s.TEXTURE0+F);let rt=Wt.getPrimaries(Wt.workingColorSpace),ht=x.colorSpace===en?null:Wt.getPrimaries(x.colorSpace),Gt=x.colorSpace===en||rt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let K=v(x.image,!1,n.maxTextureSize);K=le(x,K);let ut=r.convert(x.format,x.colorSpace),St=r.convert(x.type),Tt=S(x.internalFormat,ut,St,x.colorSpace,x.isVideoTexture);Ut(Y,x);let dt,Bt=x.mipmaps,Dt=x.isVideoTexture!==!0,re=vt.__version===void 0||J===!0,P=q.dataReady,it=I(x,K);if(x.isDepthTexture)Tt=M(x.format===ns,x.type),re&&(Dt?e.texStorage2D(s.TEXTURE_2D,1,Tt,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,Tt,K.width,K.height,0,ut,St,null));else if(x.isDataTexture)if(Bt.length>0){Dt&&re&&e.texStorage2D(s.TEXTURE_2D,it,Tt,Bt[0].width,Bt[0].height);for(let H=0,$=Bt.length;H<$;H++)dt=Bt[H],Dt?P&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,dt.width,dt.height,ut,St,dt.data):e.texImage2D(s.TEXTURE_2D,H,Tt,dt.width,dt.height,0,ut,St,dt.data);x.generateMipmaps=!1}else Dt?(re&&e.texStorage2D(s.TEXTURE_2D,it,Tt,K.width,K.height),P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,K.width,K.height,ut,St,K.data)):e.texImage2D(s.TEXTURE_2D,0,Tt,K.width,K.height,0,ut,St,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Dt&&re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,it,Tt,Bt[0].width,Bt[0].height,K.depth);for(let H=0,$=Bt.length;H<$;H++)if(dt=Bt[H],x.format!==$e)if(ut!==null)if(Dt){if(P)if(x.layerUpdates.size>0){let lt=hh(dt.width,dt.height,x.format,x.type);for(let at of x.layerUpdates){let It=dt.data.subarray(at*lt/dt.data.BYTES_PER_ELEMENT,(at+1)*lt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,at,dt.width,dt.height,1,ut,It)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,dt.width,dt.height,K.depth,ut,dt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,Tt,dt.width,dt.height,K.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?P&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,dt.width,dt.height,K.depth,ut,St,dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,H,Tt,dt.width,dt.height,K.depth,0,ut,St,dt.data)}else{Dt&&re&&e.texStorage2D(s.TEXTURE_2D,it,Tt,Bt[0].width,Bt[0].height);for(let H=0,$=Bt.length;H<$;H++)dt=Bt[H],x.format!==$e?ut!==null?Dt?P&&e.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(s.TEXTURE_2D,H,Tt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?P&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,dt.width,dt.height,ut,St,dt.data):e.texImage2D(s.TEXTURE_2D,H,Tt,dt.width,dt.height,0,ut,St,dt.data)}else if(x.isDataArrayTexture)if(Dt){if(re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,it,Tt,K.width,K.height,K.depth),P)if(x.layerUpdates.size>0){let H=hh(K.width,K.height,x.format,x.type);for(let $ of x.layerUpdates){let lt=K.data.subarray($*H/K.data.BYTES_PER_ELEMENT,($+1)*H/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,K.width,K.height,1,ut,St,lt)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,St,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Tt,K.width,K.height,K.depth,0,ut,St,K.data);else if(x.isData3DTexture)Dt?(re&&e.texStorage3D(s.TEXTURE_3D,it,Tt,K.width,K.height,K.depth),P&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,St,K.data)):e.texImage3D(s.TEXTURE_3D,0,Tt,K.width,K.height,K.depth,0,ut,St,K.data);else if(x.isFramebufferTexture){if(re)if(Dt)e.texStorage2D(s.TEXTURE_2D,it,Tt,K.width,K.height);else{let H=K.width,$=K.height;for(let lt=0;lt<it;lt++)e.texImage2D(s.TEXTURE_2D,lt,Tt,H,$,0,ut,St,null),H>>=1,$>>=1}}else if(Bt.length>0){if(Dt&&re){let H=bt(Bt[0]);e.texStorage2D(s.TEXTURE_2D,it,Tt,H.width,H.height)}for(let H=0,$=Bt.length;H<$;H++)dt=Bt[H],Dt?P&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,ut,St,dt):e.texImage2D(s.TEXTURE_2D,H,Tt,ut,St,dt);x.generateMipmaps=!1}else if(Dt){if(re){let H=bt(K);e.texStorage2D(s.TEXTURE_2D,it,Tt,H.width,H.height)}P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,St,K)}else e.texImage2D(s.TEXTURE_2D,0,Tt,ut,St,K);m(x)&&p(Y),vt.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function tt(E,x,F){if(x.image.length!==6)return;let Y=ne(E,x),J=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+F);let q=i.get(J);if(J.version!==q.__version||Y===!0){e.activeTexture(s.TEXTURE0+F);let vt=Wt.getPrimaries(Wt.workingColorSpace),rt=x.colorSpace===en?null:Wt.getPrimaries(x.colorSpace),ht=x.colorSpace===en||vt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Gt=x.isCompressedTexture||x.image[0].isCompressedTexture,K=x.image[0]&&x.image[0].isDataTexture,ut=[];for(let $=0;$<6;$++)!Gt&&!K?ut[$]=v(x.image[$],!0,n.maxCubemapSize):ut[$]=K?x.image[$].image:x.image[$],ut[$]=le(x,ut[$]);let St=ut[0],Tt=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),Bt=S(x.internalFormat,Tt,dt,x.colorSpace),Dt=x.isVideoTexture!==!0,re=q.__version===void 0||Y===!0,P=J.dataReady,it=I(x,St);Ut(s.TEXTURE_CUBE_MAP,x);let H;if(Gt){Dt&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,it,Bt,St.width,St.height);for(let $=0;$<6;$++){H=ut[$].mipmaps;for(let lt=0;lt<H.length;lt++){let at=H[lt];x.format!==$e?Tt!==null?Dt?P&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,at.width,at.height,Tt,at.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,Bt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,at.width,at.height,Tt,dt,at.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,Bt,at.width,at.height,0,Tt,dt,at.data)}}}else{if(H=x.mipmaps,Dt&&re){H.length>0&&it++;let $=bt(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,it,Bt,$.width,$.height)}for(let $=0;$<6;$++)if(K){Dt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ut[$].width,ut[$].height,Tt,dt,ut[$].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Bt,ut[$].width,ut[$].height,0,Tt,dt,ut[$].data);for(let lt=0;lt<H.length;lt++){let It=H[lt].image[$].image;Dt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,It.width,It.height,Tt,dt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,Bt,It.width,It.height,0,Tt,dt,It.data)}}else{Dt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Tt,dt,ut[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Bt,Tt,dt,ut[$]);for(let lt=0;lt<H.length;lt++){let at=H[lt];Dt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,Tt,dt,at.image[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,Bt,Tt,dt,at.image[$])}}}m(x)&&p(s.TEXTURE_CUBE_MAP),q.__version=J.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function gt(E,x,F,Y,J,q){let vt=r.convert(F.format,F.colorSpace),rt=r.convert(F.type),ht=S(F.internalFormat,vt,rt,F.colorSpace),Gt=i.get(x),K=i.get(F);if(K.__renderTarget=x,!Gt.__hasExternalTextures){let ut=Math.max(1,x.width>>q),St=Math.max(1,x.height>>q);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,q,ht,ut,St,x.depth,0,vt,rt,null):e.texImage2D(J,q,ht,ut,St,0,vt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),kt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,J,K.__webglTexture,0,Ot(x)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,J,K.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(E,x,F){if(s.bindRenderbuffer(s.RENDERBUFFER,E),x.depthBuffer){let Y=x.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,q=M(x.stencilBuffer,J),vt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=Ot(x);kt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,q,x.width,x.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,q,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,q,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,E)}else{let Y=x.textures;for(let J=0;J<Y.length;J++){let q=Y[J],vt=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),ht=S(q.internalFormat,vt,rt,q.colorSpace),Gt=Ot(x);F&&kt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,ht,x.width,x.height):kt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt,ht,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ht,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);let J=Y.__webglTexture,q=Ot(x);if(x.depthTexture.format===Jn)kt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(x.depthTexture.format===ns)kt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Rt(E){let x=i.get(E),F=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Y}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Et(x.__webglFramebuffer,E)}else if(F){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=s.createRenderbuffer(),st(x.__webglDepthbuffer[Y],E,!1);else{let J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),st(x.__webglDepthbuffer,E,!1);else{let Y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(E,x,F){let Y=i.get(E);x!==void 0&&gt(Y.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Rt(E)}function fe(E){let x=E.texture,F=i.get(E),Y=i.get(x);E.addEventListener("dispose",A);let J=E.textures,q=E.isWebGLCubeRenderTarget===!0,vt=J.length>1;if(vt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=x.version,a.memory.textures++),q){F.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[rt]=[];for(let ht=0;ht<x.mipmaps.length;ht++)F.__webglFramebuffer[rt][ht]=s.createFramebuffer()}else F.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)F.__webglFramebuffer[rt]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(vt)for(let rt=0,ht=J.length;rt<ht;rt++){let Gt=i.get(J[rt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&kt(E)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let rt=0;rt<J.length;rt++){let ht=J[rt];F.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[rt]);let Gt=r.convert(ht.format,ht.colorSpace),K=r.convert(ht.type),ut=S(ht.internalFormat,Gt,K,ht.colorSpace,E.isXRRenderTarget===!0),St=Ot(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,St,ut,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,F.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),st(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Ut(s.TEXTURE_CUBE_MAP,x);for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)gt(F.__webglFramebuffer[rt][ht],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else gt(F.__webglFramebuffer[rt],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(x)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let rt=0,ht=J.length;rt<ht;rt++){let Gt=J[rt],K=i.get(Gt);e.bindTexture(s.TEXTURE_2D,K.__webglTexture),Ut(s.TEXTURE_2D,Gt),gt(F.__webglFramebuffer,E,Gt,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,0),m(Gt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(rt=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Ut(rt,x),x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)gt(F.__webglFramebuffer[ht],E,x,s.COLOR_ATTACHMENT0,rt,ht);else gt(F.__webglFramebuffer,E,x,s.COLOR_ATTACHMENT0,rt,0);m(x)&&p(rt),e.unbindTexture()}E.depthBuffer&&Rt(E)}function Vt(E){let x=E.textures;for(let F=0,Y=x.length;F<Y;F++){let J=x[F];if(m(J)){let q=b(E),vt=i.get(J).__webglTexture;e.bindTexture(q,vt),p(q),e.unbindTexture()}}}let ve=[],U=[];function ti(E){if(E.samples>0){if(kt(E)===!1){let x=E.textures,F=E.width,Y=E.height,J=s.COLOR_BUFFER_BIT,q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=i.get(E),rt=x.length>1;if(rt)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ht]);let Gt=i.get(x[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Gt,0)}s.blitFramebuffer(0,0,F,Y,0,0,F,Y,J,s.NEAREST),l===!0&&(ve.length=0,U.length=0,ve.push(s.COLOR_ATTACHMENT0+ht),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ve.push(q),U.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ht]);let Gt=i.get(x[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,Gt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let x=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Ot(E){return Math.min(n.maxSamples,E.samples)}function kt(E){let x=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function wt(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function le(E,x){let F=E.colorSpace,Y=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==fs&&F!==en&&(Wt.getTransfer(F)===ee?(Y!==$e||J!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function bt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Nt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=ti,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=kt}function j0(s,t){function e(i,n=en){let r,a=Wt.getTransfer(n);if(i===pi)return s.UNSIGNED_BYTE;if(i===Rl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Cl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return s.BYTE;if(i===yh)return s.SHORT;if(i===Gs)return s.UNSIGNED_SHORT;if(i===Al)return s.INT;if(i===bn)return s.UNSIGNED_INT;if(i===He)return s.FLOAT;if(i===vi)return s.HALF_FLOAT;if(i===Mh)return s.ALPHA;if(i===bh)return s.RGB;if(i===$e)return s.RGBA;if(i===wh)return s.LUMINANCE;if(i===Sh)return s.LUMINANCE_ALPHA;if(i===Jn)return s.DEPTH_COMPONENT;if(i===ns)return s.DEPTH_STENCIL;if(i===In)return s.RED;if(i===Il)return s.RED_INTEGER;if(i===Eh)return s.RG;if(i===Pl)return s.RG_INTEGER;if(i===Ll)return s.RGBA_INTEGER;if(i===Ur||i===Nr||i===Fr||i===zr)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wo||i===So||i===Eo||i===To)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ao||i===Ro||i===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ao||i===Ro)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Co)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Io||i===Po||i===Lo||i===Do||i===Uo||i===No||i===Fo||i===zo||i===Oo||i===ko||i===Bo||i===Ho||i===Vo||i===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Io)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Po)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Do)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===No)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ko)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ho)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Go)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Or||i===Wo||i===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Or)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Th||i===Xo||i===Yo||i===$o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Or)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var cl=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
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

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new Ue,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new de({vertexShader:tg,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yt(new Ie(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ul=class extends sn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=new hl,m=e.getContextAttributes(),p=null,b=null,S=[],M=[],I=new Ft,T=null,A=new Re;A.viewport=new se;let N=new Re;N.viewport=new se;let w=[A,N],y=new cl,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=S[X];return tt===void 0&&(tt=new ks,S[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=S[X];return tt===void 0&&(tt=new ks,S[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=S[X];return tt===void 0&&(tt=new ks,S[X]=tt),tt.getHandSpace()};function z(X){let tt=M.indexOf(X.inputSource);if(tt===-1)return;let gt=S[tt];gt!==void 0&&(gt.update(X.inputSource,X.frame,c||a),gt.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Z);for(let X=0;X<S.length;X++){let tt=M[X];tt!==null&&(M[X]=null,S[X].disconnect(tt))}R=null,k=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,b=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),n.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,tt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Me(f.framebufferWidth,f.framebufferHeight,{format:$e,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,gt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?ns:Jn,gt=m.stencil?is:bn);let Et={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Et),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Me(d.textureWidth,d.textureHeight,{format:$e,type:pi,depthTexture:new En(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ne.setContext(n),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(X){for(let tt=0;tt<X.removed.length;tt++){let gt=X.removed[tt],st=M.indexOf(gt);st>=0&&(M[st]=null,S[st].disconnect(gt))}for(let tt=0;tt<X.added.length;tt++){let gt=X.added[tt],st=M.indexOf(gt);if(st===-1){for(let Rt=0;Rt<S.length;Rt++)if(Rt>=M.length){M.push(gt),st=Rt;break}else if(M[Rt]===null){M[Rt]=gt,st=Rt;break}if(st===-1)break}let Et=S[st];Et&&Et.connect(gt)}}let W=new C,Q=new C;function V(X,tt,gt){W.setFromMatrixPosition(tt.matrixWorld),Q.setFromMatrixPosition(gt.matrixWorld);let st=W.distanceTo(Q),Et=tt.projectionMatrix.elements,Rt=gt.projectionMatrix.elements,Nt=Et[14]/(Et[10]-1),fe=Et[14]/(Et[10]+1),Vt=(Et[9]+1)/Et[5],ve=(Et[9]-1)/Et[5],U=(Et[8]-1)/Et[0],ti=(Rt[8]+1)/Rt[0],Ot=Nt*U,kt=Nt*ti,wt=st/(-U+ti),le=wt*-U;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(le),X.translateZ(wt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Et[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let bt=Nt+wt,E=fe+wt,x=Ot-le,F=kt+(st-le),Y=Vt*fe/E*bt,J=ve*fe/E*bt;X.projectionMatrix.makePerspective(x,F,Y,J,bt,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function nt(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let tt=X.near,gt=X.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),y.near=N.near=A.near=tt,y.far=N.far=A.far=gt,(R!==y.near||k!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,k=y.far),A.layers.mask=X.layers.mask|2,N.layers.mask=X.layers.mask|4,y.layers.mask=A.layers.mask|N.layers.mask;let st=X.parent,Et=y.cameras;nt(y,st);for(let Rt=0;Rt<Et.length;Rt++)nt(Et[Rt],st);Et.length===2?V(y,A,N):y.projectionMatrix.copy(A.projectionMatrix),ct(X,y,st)};function ct(X,tt,gt){gt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(gt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Jo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Mt=null;function Ut(X,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){let gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let st=!1;gt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Rt=0;Rt<gt.length;Rt++){let Nt=gt[Rt],fe=null;if(f!==null)fe=f.getViewport(Nt);else{let ve=u.getViewSubImage(d,Nt);fe=ve.viewport,Rt===0&&(t.setRenderTargetTextures(b,ve.colorTexture,d.ignoreDepthValues?void 0:ve.depthStencilTexture),t.setRenderTarget(b))}let Vt=w[Rt];Vt===void 0&&(Vt=new Re,Vt.layers.enable(Rt),Vt.viewport=new se,w[Rt]=Vt),Vt.matrix.fromArray(Nt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Nt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(fe.x,fe.y,fe.width,fe.height),Rt===0&&(y.matrix.copy(Vt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Vt)}let Et=n.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Rt=u.getDepthInformation(gt[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,n.renderState)}}for(let gt=0;gt<S.length;gt++){let st=M[gt],Et=S[gt];st!==null&&Et!==void 0&&Et.update(st,tt,c||a)}Mt&&Mt(X,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let ne=new Ph;ne.setAnimationLoop(Ut),this.setAnimationLoop=function(X){Mt=X},this.dispose=function(){}}},gn=new ni,ig=new Yt;function ng(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ih(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,b,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),S=b.envMap,M=b.envMapRotation;S&&(m.envMap.value=S,gn.copy(M),gn.x*=-1,gn.y*=-1,gn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(gn.y*=-1,gn.z*=-1),m.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(gn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function sg(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let M=S.program;i.uniformBlockBinding(b,M)}function c(b,S){let M=n[b.id];M===void 0&&(g(b),M=h(b),n[b.id]=M,b.addEventListener("dispose",m));let I=S.program;i.updateUBOMapping(b,I);let T=t.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function h(b){let S=u();b.__bindingPointIndex=S;let M=s.createBuffer(),I=b.__size,T=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,I,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let S=n[b.id],M=b.uniforms,I=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,A=M.length;T<A;T++){let N=Array.isArray(M[T])?M[T]:[M[T]];for(let w=0,y=N.length;w<y;w++){let R=N[w];if(f(R,T,w,I)===!0){let k=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],G=0;for(let Z=0;Z<z.length;Z++){let W=z[Z],Q=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,k+G,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,S,M,I){let T=b.value,A=S+"_"+M;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let N=I[A];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return I[A]=T,!0}else if(N.equals(T)===!1)return N.copy(T),!0}return!1}function g(b){let S=b.uniforms,M=0,I=16;for(let A=0,N=S.length;A<N;A++){let w=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,R=w.length;y<R;y++){let k=w[y],z=Array.isArray(k.value)?k.value:[k.value];for(let G=0,Z=z.length;G<Z;G++){let W=z[G],Q=v(W),V=M%I,nt=V%Q.boundary,ct=V+nt;M+=nt,ct!==0&&I-ct<Q.storage&&(M+=I-ct),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=Q.storage}}}let T=M%I;return T>0&&(M+=I-T),b.__size=M,b.__cache={},this}function v(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function p(){for(let b in n)s.deleteBuffer(n[b]);a=[],n={},r={}}return{bind:l,update:c,dispose:p}}var $r=class{constructor(t={}){let{canvas:e=od(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=bi,this.toneMappingExposure=1;let M=this,I=!1,T=0,A=0,N=null,w=-1,y=null,R=new se,k=new se,z=null,G=new _t(0),Z=0,W=e.width,Q=e.height,V=1,nt=null,ct=null,Mt=new se(0,0,W,Q),Ut=new se(0,0,W,Q),ne=!1,X=new Xs,tt=!1,gt=!1,st=new Yt,Et=new Yt,Rt=new C,Nt=new se,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function ve(){return N===null?V:1}let U=i;function ti(_,L){return e.getContext(_,L)}try{let _={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",at,!1),U===null){let L="webgl2";if(U=ti(L,_),U===null)throw ti(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ot,kt,wt,le,bt,E,x,F,Y,J,q,vt,rt,ht,Gt,K,ut,St,Tt,dt,Bt,Dt,re,P;function it(){Ot=new _m(U),Ot.init(),Dt=new j0(U,Ot),kt=new pm(U,Ot,t,Dt),wt=new Z0(U,Ot),kt.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),le=new wm(U),bt=new F0,E=new K0(U,Ot,wt,bt,kt,Dt,le),x=new gm(M),F=new ym(M),Y=new Cd(U),re=new dm(U,Y),J=new Mm(U,Y,le,re),q=new Em(U,J,Y,le),Tt=new Sm(U,kt,E),K=new mm(bt),vt=new N0(M,x,F,Ot,kt,re,K),rt=new ng(M,bt),ht=new O0,Gt=new W0(Ot),St=new um(M,x,F,wt,q,f,l),ut=new Y0(M,q,kt),P=new sg(U,le,kt,wt),dt=new fm(U,Ot,le),Bt=new bm(U,Ot,le),le.programs=vt.programs,M.capabilities=kt,M.extensions=Ot,M.properties=bt,M.renderLists=ht,M.shadowMap=ut,M.state=wt,M.info=le}it();let H=new ul(M,U);this.xr=H,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let _=Ot.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ot.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(_){_!==void 0&&(V=_,this.setSize(W,Q,!1))},this.getSize=function(_){return _.set(W,Q)},this.setSize=function(_,L,O=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=_,Q=L,e.width=Math.floor(_*V),e.height=Math.floor(L*V),O===!0&&(e.style.width=_+"px",e.style.height=L+"px"),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(W*V,Q*V).floor()},this.setDrawingBufferSize=function(_,L,O){W=_,Q=L,V=O,e.width=Math.floor(_*O),e.height=Math.floor(L*O),this.setViewport(0,0,_,L)},this.getCurrentViewport=function(_){return _.copy(R)},this.getViewport=function(_){return _.copy(Mt)},this.setViewport=function(_,L,O,B){_.isVector4?Mt.set(_.x,_.y,_.z,_.w):Mt.set(_,L,O,B),wt.viewport(R.copy(Mt).multiplyScalar(V).round())},this.getScissor=function(_){return _.copy(Ut)},this.setScissor=function(_,L,O,B){_.isVector4?Ut.set(_.x,_.y,_.z,_.w):Ut.set(_,L,O,B),wt.scissor(k.copy(Ut).multiplyScalar(V).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(_){wt.setScissorTest(ne=_)},this.setOpaqueSort=function(_){nt=_},this.setTransparentSort=function(_){ct=_},this.getClearColor=function(_){return _.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(_=!0,L=!0,O=!0){let B=0;if(_){let D=!1;if(N!==null){let j=N.texture.format;D=j===Ll||j===Pl||j===Il}if(D){let j=N.texture.type,ot=j===pi||j===bn||j===Gs||j===is||j===Rl||j===Cl,ft=St.getClearColor(),pt=St.getClearAlpha(),At=ft.r,Pt=ft.g,mt=ft.b;ot?(g[0]=At,g[1]=Pt,g[2]=mt,g[3]=pt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=At,v[1]=Pt,v[2]=mt,v[3]=pt,U.clearBufferiv(U.COLOR,0,v))}else B|=U.COLOR_BUFFER_BIT}L&&(B|=U.DEPTH_BUFFER_BIT),O&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),Gt.dispose(),bt.dispose(),x.dispose(),F.dispose(),q.dispose(),re.dispose(),P.dispose(),vt.dispose(),H.dispose(),H.removeEventListener("sessionstart",sc),H.removeEventListener("sessionend",rc),hn.stop()};function $(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let _=le.autoReset,L=ut.enabled,O=ut.autoUpdate,B=ut.needsUpdate,D=ut.type;it(),le.autoReset=_,ut.enabled=L,ut.autoUpdate=O,ut.needsUpdate=B,ut.type=D}function at(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function It(_){let L=_.target;L.removeEventListener("dispose",It),me(L)}function me(_){Pe(_),bt.remove(_)}function Pe(_){let L=bt.get(_).programs;L!==void 0&&(L.forEach(function(O){vt.releaseProgram(O)}),_.isShaderMaterial&&vt.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,O,B,D,j){L===null&&(L=fe);let ot=D.isMesh&&D.matrixWorld.determinant()<0,ft=yu(_,L,O,B,D);wt.setMaterial(B,ot);let pt=O.index,At=1;if(B.wireframe===!0){if(pt=J.getWireframeAttribute(O),pt===void 0)return;At=2}let Pt=O.drawRange,mt=O.attributes.position,Xt=Pt.start*At,ae=(Pt.start+Pt.count)*At;j!==null&&(Xt=Math.max(Xt,j.start*At),ae=Math.min(ae,(j.start+j.count)*At)),pt!==null?(Xt=Math.max(Xt,0),ae=Math.min(ae,pt.count)):mt!=null&&(Xt=Math.max(Xt,0),ae=Math.min(ae,mt.count));let ce=ae-Xt;if(ce<0||ce===1/0)return;re.setup(D,B,ft,O,pt);let Ve,$t=dt;if(pt!==null&&(Ve=Y.get(pt),$t=Bt,$t.setIndex(Ve)),D.isMesh)B.wireframe===!0?(wt.setLineWidth(B.wireframeLinewidth*ve()),$t.setMode(U.LINES)):$t.setMode(U.TRIANGLES);else if(D.isLine){let xt=B.linewidth;xt===void 0&&(xt=1),wt.setLineWidth(xt*ve()),D.isLineSegments?$t.setMode(U.LINES):D.isLineLoop?$t.setMode(U.LINE_LOOP):$t.setMode(U.LINE_STRIP)}else D.isPoints?$t.setMode(U.POINTS):D.isSprite&&$t.setMode(U.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)$t.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))$t.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let xt=D._multiDrawStarts,Di=D._multiDrawCounts,Zt=D._multiDrawCount,ci=pt?Y.get(pt).bytesPerElement:1,Ln=bt.get(B).currentProgram.getUniforms();for(let qe=0;qe<Zt;qe++)Ln.setValue(U,"_gl_DrawID",qe),$t.render(xt[qe]/ci,Di[qe])}else if(D.isInstancedMesh)$t.renderInstances(Xt,ce,D.count);else if(O.isInstancedBufferGeometry){let xt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Di=Math.min(O.instanceCount,xt);$t.renderInstances(Xt,ce,Di)}else $t.render(Xt,ce)};function jt(_,L,O){_.transparent===!0&&_.side===Jt&&_.forceSinglePass===!1?(_.side=We,_.needsUpdate=!0,hr(_,L,O),_.side=wi,_.needsUpdate=!0,hr(_,L,O),_.side=Jt):hr(_,L,O)}this.compile=function(_,L,O=null){O===null&&(O=_),p=Gt.get(O),p.init(L),S.push(p),O.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),_!==O&&_.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();let B=new Set;return _.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let j=D.material;if(j)if(Array.isArray(j))for(let ot=0;ot<j.length;ot++){let ft=j[ot];jt(ft,O,D),B.add(ft)}else jt(j,O,D),B.add(j)}),S.pop(),p=null,B},this.compileAsync=function(_,L,O=null){let B=this.compile(_,L,O);return new Promise(D=>{function j(){if(B.forEach(function(ot){bt.get(ot).currentProgram.isReady()&&B.delete(ot)}),B.size===0){D(_);return}setTimeout(j,10)}Ot.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let li=null;function Li(_){li&&li(_)}function sc(){hn.stop()}function rc(){hn.start()}let hn=new Ph;hn.setAnimationLoop(Li),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(_){li=_,H.setAnimationLoop(_),_===null?hn.stop():hn.start()},H.addEventListener("sessionstart",sc),H.addEventListener("sessionend",rc),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(L),L=H.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,L,N),p=Gt.get(_,S.length),p.init(L),S.push(p),Et.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),X.setFromProjectionMatrix(Et),gt=this.localClippingEnabled,tt=K.init(this.clippingPlanes,gt),m=ht.get(_,b.length),m.init(),b.push(m),H.enabled===!0&&H.isPresenting===!0){let j=M.xr.getDepthSensingMesh();j!==null&&Ua(j,L,-1/0,M.sortObjects)}Ua(_,L,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(nt,ct),Vt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Vt&&St.addToRenderList(m,_),this.info.render.frame++,tt===!0&&K.beginShadows();let O=p.state.shadowsArray;ut.render(O,_,L),tt===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,D=m.transmissive;if(p.setupLights(),L.isArrayCamera){let j=L.cameras;if(D.length>0)for(let ot=0,ft=j.length;ot<ft;ot++){let pt=j[ot];oc(B,D,_,pt)}Vt&&St.render(_);for(let ot=0,ft=j.length;ot<ft;ot++){let pt=j[ot];ac(m,_,pt,pt.viewport)}}else D.length>0&&oc(B,D,_,L),Vt&&St.render(_),ac(m,_,L);N!==null&&(E.updateMultisampleRenderTarget(N),E.updateRenderTargetMipmap(N)),_.isScene===!0&&_.onAfterRender(M,_,L),re.resetDefaultState(),w=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],tt===!0&&K.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ua(_,L,O,B){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)O=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||X.intersectsSprite(_)){B&&Nt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Et);let ot=q.update(_),ft=_.material;ft.visible&&m.push(_,ot,ft,O,Nt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||X.intersectsObject(_))){let ot=q.update(_),ft=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Nt.copy(_.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Nt.copy(ot.boundingSphere.center)),Nt.applyMatrix4(_.matrixWorld).applyMatrix4(Et)),Array.isArray(ft)){let pt=ot.groups;for(let At=0,Pt=pt.length;At<Pt;At++){let mt=pt[At],Xt=ft[mt.materialIndex];Xt&&Xt.visible&&m.push(_,ot,Xt,O,Nt.z,mt)}}else ft.visible&&m.push(_,ot,ft,O,Nt.z,null)}}let j=_.children;for(let ot=0,ft=j.length;ot<ft;ot++)Ua(j[ot],L,O,B)}function ac(_,L,O,B){let D=_.opaque,j=_.transmissive,ot=_.transparent;p.setupLightsView(O),tt===!0&&K.setGlobalState(M.clippingPlanes,O),B&&wt.viewport(R.copy(B)),D.length>0&&cr(D,L,O),j.length>0&&cr(j,L,O),ot.length>0&&cr(ot,L,O),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function oc(_,L,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new Me(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?vi:pi,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let j=p.state.transmissionRenderTarget[B.id],ot=B.viewport||R;j.setSize(ot.z,ot.w);let ft=M.getRenderTarget();M.setRenderTarget(j),M.getClearColor(G),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),Vt&&St.render(O);let pt=M.toneMapping;M.toneMapping=bi;let At=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),tt===!0&&K.setGlobalState(M.clippingPlanes,B),cr(_,O,B),E.updateMultisampleRenderTarget(j),E.updateRenderTargetMipmap(j),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let mt=0,Xt=L.length;mt<Xt;mt++){let ae=L[mt],ce=ae.object,Ve=ae.geometry,$t=ae.material,xt=ae.group;if($t.side===Jt&&ce.layers.test(B.layers)){let Di=$t.side;$t.side=We,$t.needsUpdate=!0,lc(ce,O,B,Ve,$t,xt),$t.side=Di,$t.needsUpdate=!0,Pt=!0}}Pt===!0&&(E.updateMultisampleRenderTarget(j),E.updateRenderTargetMipmap(j))}M.setRenderTarget(ft),M.setClearColor(G,Z),At!==void 0&&(B.viewport=At),M.toneMapping=pt}function cr(_,L,O){let B=L.isScene===!0?L.overrideMaterial:null;for(let D=0,j=_.length;D<j;D++){let ot=_[D],ft=ot.object,pt=ot.geometry,At=B===null?ot.material:B,Pt=ot.group;ft.layers.test(O.layers)&&lc(ft,L,O,pt,At,Pt)}}function lc(_,L,O,B,D,j){_.onBeforeRender(M,L,O,B,D,j),_.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),D.onBeforeRender(M,L,O,B,_,j),D.transparent===!0&&D.side===Jt&&D.forceSinglePass===!1?(D.side=We,D.needsUpdate=!0,M.renderBufferDirect(O,L,B,D,_,j),D.side=wi,D.needsUpdate=!0,M.renderBufferDirect(O,L,B,D,_,j),D.side=Jt):M.renderBufferDirect(O,L,B,D,_,j),_.onAfterRender(M,L,O,B,D,j)}function hr(_,L,O){L.isScene!==!0&&(L=fe);let B=bt.get(_),D=p.state.lights,j=p.state.shadowsArray,ot=D.state.version,ft=vt.getParameters(_,D.state,j,L,O),pt=vt.getProgramCacheKey(ft),At=B.programs;B.environment=_.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(_.isMeshStandardMaterial?F:x).get(_.envMap||B.environment),B.envMapRotation=B.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,At===void 0&&(_.addEventListener("dispose",It),At=new Map,B.programs=At);let Pt=At.get(pt);if(Pt!==void 0){if(B.currentProgram===Pt&&B.lightsStateVersion===ot)return hc(_,ft),Pt}else ft.uniforms=vt.getUniforms(_),_.onBeforeCompile(ft,M),Pt=vt.acquireProgram(ft,pt),At.set(pt,Pt),B.uniforms=ft.uniforms;let mt=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(mt.clippingPlanes=K.uniform),hc(_,ft),B.needsLights=Mu(_),B.lightsStateVersion=ot,B.needsLights&&(mt.ambientLightColor.value=D.state.ambient,mt.lightProbe.value=D.state.probe,mt.directionalLights.value=D.state.directional,mt.directionalLightShadows.value=D.state.directionalShadow,mt.spotLights.value=D.state.spot,mt.spotLightShadows.value=D.state.spotShadow,mt.rectAreaLights.value=D.state.rectArea,mt.ltc_1.value=D.state.rectAreaLTC1,mt.ltc_2.value=D.state.rectAreaLTC2,mt.pointLights.value=D.state.point,mt.pointLightShadows.value=D.state.pointShadow,mt.hemisphereLights.value=D.state.hemi,mt.directionalShadowMap.value=D.state.directionalShadowMap,mt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,mt.spotShadowMap.value=D.state.spotShadowMap,mt.spotLightMatrix.value=D.state.spotLightMatrix,mt.spotLightMap.value=D.state.spotLightMap,mt.pointShadowMap.value=D.state.pointShadowMap,mt.pointShadowMatrix.value=D.state.pointShadowMatrix),B.currentProgram=Pt,B.uniformsList=null,Pt}function cc(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=jn.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function hc(_,L){let O=bt.get(_);O.outputColorSpace=L.outputColorSpace,O.batching=L.batching,O.batchingColor=L.batchingColor,O.instancing=L.instancing,O.instancingColor=L.instancingColor,O.instancingMorph=L.instancingMorph,O.skinning=L.skinning,O.morphTargets=L.morphTargets,O.morphNormals=L.morphNormals,O.morphColors=L.morphColors,O.morphTargetsCount=L.morphTargetsCount,O.numClippingPlanes=L.numClippingPlanes,O.numIntersection=L.numClipIntersection,O.vertexAlphas=L.vertexAlphas,O.vertexTangents=L.vertexTangents,O.toneMapping=L.toneMapping}function yu(_,L,O,B,D){L.isScene!==!0&&(L=fe),E.resetTextureUnits();let j=L.fog,ot=B.isMeshStandardMaterial?L.environment:null,ft=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:fs,pt=(B.isMeshStandardMaterial?F:x).get(B.envMap||ot),At=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Pt=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),mt=!!O.morphAttributes.position,Xt=!!O.morphAttributes.normal,ae=!!O.morphAttributes.color,ce=bi;B.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ce=M.toneMapping);let Ve=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,$t=Ve!==void 0?Ve.length:0,xt=bt.get(B),Di=p.state.lights;if(tt===!0&&(gt===!0||_!==y)){let ei=_===y&&B.id===w;K.setState(B,_,ei)}let Zt=!1;B.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==Di.state.version||xt.outputColorSpace!==ft||D.isBatchedMesh&&xt.batching===!1||!D.isBatchedMesh&&xt.batching===!0||D.isBatchedMesh&&xt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&xt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&xt.instancing===!1||!D.isInstancedMesh&&xt.instancing===!0||D.isSkinnedMesh&&xt.skinning===!1||!D.isSkinnedMesh&&xt.skinning===!0||D.isInstancedMesh&&xt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&xt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&xt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&xt.instancingMorph===!1&&D.morphTexture!==null||xt.envMap!==pt||B.fog===!0&&xt.fog!==j||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==K.numPlanes||xt.numIntersection!==K.numIntersection)||xt.vertexAlphas!==At||xt.vertexTangents!==Pt||xt.morphTargets!==mt||xt.morphNormals!==Xt||xt.morphColors!==ae||xt.toneMapping!==ce||xt.morphTargetsCount!==$t)&&(Zt=!0):(Zt=!0,xt.__version=B.version);let ci=xt.currentProgram;Zt===!0&&(ci=hr(B,L,D));let Ln=!1,qe=!1,Rs=!1,he=ci.getUniforms(),_i=xt.uniforms;if(wt.useProgram(ci.program)&&(Ln=!0,qe=!0,Rs=!0),B.id!==w&&(w=B.id,qe=!0),Ln||y!==_){wt.buffers.depth.getReversed()?(st.copy(_.projectionMatrix),cd(st),hd(st),he.setValue(U,"projectionMatrix",st)):he.setValue(U,"projectionMatrix",_.projectionMatrix),he.setValue(U,"viewMatrix",_.matrixWorldInverse);let Yi=he.map.cameraPosition;Yi!==void 0&&Yi.setValue(U,Rt.setFromMatrixPosition(_.matrixWorld)),kt.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&he.setValue(U,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,qe=!0,Rs=!0)}if(D.isSkinnedMesh){he.setOptional(U,D,"bindMatrix"),he.setOptional(U,D,"bindMatrixInverse");let ei=D.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),he.setValue(U,"boneTexture",ei.boneTexture,E))}D.isBatchedMesh&&(he.setOptional(U,D,"batchingTexture"),he.setValue(U,"batchingTexture",D._matricesTexture,E),he.setOptional(U,D,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",D._indirectTexture,E),he.setOptional(U,D,"batchingColorTexture"),D._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",D._colorsTexture,E));let Cs=O.morphAttributes;if((Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0)&&Tt.update(D,O,ci),(qe||xt.receiveShadow!==D.receiveShadow)&&(xt.receiveShadow=D.receiveShadow,he.setValue(U,"receiveShadow",D.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(_i.envMap.value=pt,_i.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&L.environment!==null&&(_i.envMapIntensity.value=L.environmentIntensity),qe&&(he.setValue(U,"toneMappingExposure",M.toneMappingExposure),xt.needsLights&&_u(_i,Rs),j&&B.fog===!0&&rt.refreshFogUniforms(_i,j),rt.refreshMaterialUniforms(_i,B,V,Q,p.state.transmissionRenderTarget[_.id]),jn.upload(U,cc(xt),_i,E)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(jn.upload(U,cc(xt),_i,E),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&he.setValue(U,"center",D.center),he.setValue(U,"modelViewMatrix",D.modelViewMatrix),he.setValue(U,"normalMatrix",D.normalMatrix),he.setValue(U,"modelMatrix",D.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let ei=B.uniformsGroups;for(let Yi=0,$i=ei.length;Yi<$i;Yi++){let uc=ei[Yi];P.update(uc,ci),P.bind(uc,ci)}}return ci}function _u(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function Mu(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(_,L,O){bt.get(_.texture).__webglTexture=L,bt.get(_.depthTexture).__webglTexture=O;let B=bt.get(_);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,L){let O=bt.get(_);O.__webglFramebuffer=L,O.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,O=0){N=_,T=L,A=O;let B=!0,D=null,j=!1,ot=!1;if(_){let pt=bt.get(_);if(pt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(U.FRAMEBUFFER,null),B=!1;else if(pt.__webglFramebuffer===void 0)E.setupRenderTarget(_);else if(pt.__hasExternalTextures)E.rebindTextures(_,bt.get(_.texture).__webglTexture,bt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let mt=_.depthTexture;if(pt.__boundDepthTexture!==mt){if(mt!==null&&bt.has(mt)&&(_.width!==mt.image.width||_.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(_)}}let At=_.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(ot=!0);let Pt=bt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Pt[L])?D=Pt[L][O]:D=Pt[L],j=!0):_.samples>0&&E.useMultisampledRTT(_)===!1?D=bt.get(_).__webglMultisampledFramebuffer:Array.isArray(Pt)?D=Pt[O]:D=Pt,R.copy(_.viewport),k.copy(_.scissor),z=_.scissorTest}else R.copy(Mt).multiplyScalar(V).floor(),k.copy(Ut).multiplyScalar(V).floor(),z=ne;if(wt.bindFramebuffer(U.FRAMEBUFFER,D)&&B&&wt.drawBuffers(_,D),wt.viewport(R),wt.scissor(k),wt.setScissorTest(z),j){let pt=bt.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,pt.__webglTexture,O)}else if(ot){let pt=bt.get(_.texture),At=L||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,pt.__webglTexture,O||0,At)}w=-1},this.readRenderTargetPixels=function(_,L,O,B,D,j,ot){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=bt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){wt.bindFramebuffer(U.FRAMEBUFFER,ft);try{let pt=_.texture,At=pt.format,Pt=pt.type;if(!kt.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-B&&O>=0&&O<=_.height-D&&U.readPixels(L,O,B,D,Dt.convert(At),Dt.convert(Pt),j)}finally{let pt=N!==null?bt.get(N).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(_,L,O,B,D,j,ot){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=bt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){let pt=_.texture,At=pt.format,Pt=pt.type;if(!kt.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=_.width-B&&O>=0&&O<=_.height-D){wt.bindFramebuffer(U.FRAMEBUFFER,ft);let mt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,mt),U.bufferData(U.PIXEL_PACK_BUFFER,j.byteLength,U.STREAM_READ),U.readPixels(L,O,B,D,Dt.convert(At),Dt.convert(Pt),0);let Xt=N!==null?bt.get(N).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,Xt);let ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ld(U,ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,mt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,j),U.deleteBuffer(mt),U.deleteSync(ae),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,L=null,O=0){_.isTexture!==!0&&(zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,_=arguments[1]);let B=Math.pow(2,-O),D=Math.floor(_.image.width*B),j=Math.floor(_.image.height*B),ot=L!==null?L.x:0,ft=L!==null?L.y:0;E.setTexture2D(_,0),U.copyTexSubImage2D(U.TEXTURE_2D,O,0,0,ot,ft,D,j),wt.unbindTexture()},this.copyTextureToTexture=function(_,L,O=null,B=null,D=0){_.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,_=arguments[1],L=arguments[2],D=arguments[3]||0,O=null);let j,ot,ft,pt,At,Pt,mt,Xt,ae,ce=_.isCompressedTexture?_.mipmaps[D]:_.image;O!==null?(j=O.max.x-O.min.x,ot=O.max.y-O.min.y,ft=O.isBox3?O.max.z-O.min.z:1,pt=O.min.x,At=O.min.y,Pt=O.isBox3?O.min.z:0):(j=ce.width,ot=ce.height,ft=ce.depth||1,pt=0,At=0,Pt=0),B!==null?(mt=B.x,Xt=B.y,ae=B.z):(mt=0,Xt=0,ae=0);let Ve=Dt.convert(L.format),$t=Dt.convert(L.type),xt;L.isData3DTexture?(E.setTexture3D(L,0),xt=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(E.setTexture2DArray(L,0),xt=U.TEXTURE_2D_ARRAY):(E.setTexture2D(L,0),xt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let Di=U.getParameter(U.UNPACK_ROW_LENGTH),Zt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ci=U.getParameter(U.UNPACK_SKIP_PIXELS),Ln=U.getParameter(U.UNPACK_SKIP_ROWS),qe=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,pt),U.pixelStorei(U.UNPACK_SKIP_ROWS,At),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pt);let Rs=_.isDataArrayTexture||_.isData3DTexture,he=L.isDataArrayTexture||L.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let _i=bt.get(_),Cs=bt.get(L),ei=bt.get(_i.__renderTarget),Yi=bt.get(Cs.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,ei.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let $i=0;$i<ft;$i++)Rs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.get(_).__webglTexture,D,Pt+$i),_.isDepthTexture?(he&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.get(L).__webglTexture,D,ae+$i),U.blitFramebuffer(pt,At,j,ot,mt,Xt,j,ot,U.DEPTH_BUFFER_BIT,U.NEAREST)):he?U.copyTexSubImage3D(xt,D,mt,Xt,ae+$i,pt,At,j,ot):U.copyTexSubImage2D(xt,D,mt,Xt,ae+$i,pt,At,j,ot);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else he?_.isDataTexture||_.isData3DTexture?U.texSubImage3D(xt,D,mt,Xt,ae,j,ot,ft,Ve,$t,ce.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(xt,D,mt,Xt,ae,j,ot,ft,Ve,ce.data):U.texSubImage3D(xt,D,mt,Xt,ae,j,ot,ft,Ve,$t,ce):_.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,D,mt,Xt,j,ot,Ve,$t,ce.data):_.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,D,mt,Xt,ce.width,ce.height,Ve,ce.data):U.texSubImage2D(U.TEXTURE_2D,D,mt,Xt,j,ot,Ve,$t,ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,Di),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Zt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ci),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ln),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qe),D===0&&L.generateMipmaps&&U.generateMipmap(xt),wt.unbindTexture()},this.copyTextureToTexture3D=function(_,L,O=null,B=null,D=0){return _.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,_=arguments[2],L=arguments[3],D=arguments[4]||0),zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,L,O,B,D)},this.initRenderTarget=function(_){bt.get(_).__webglFramebuffer===void 0&&E.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?E.setTextureCube(_,0):_.isData3DTexture?E.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?E.setTexture2DArray(_,0):E.setTexture2D(_,0),wt.unbindTexture()},this.resetState=function(){T=0,A=0,N=null,wt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var Ei=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Tn=class extends Ue{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ze,h=Ze,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=class extends te{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yn=new Yt,uh=new Yt,Lr=[],dh=new Je,rg=new Yt,Ns=new yt,Fs=new wn,Ti=class extends yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Je),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yn),dh.copy(t.boundingBox).applyMatrix4(Yn),this.boundingBox.union(dh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yn),Fs.copy(t.boundingSphere).applyMatrix4(Yn),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(i),t.ray.intersectsSphere(Fs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Yn),uh.multiplyMatrices(i,Yn),Ns.matrixWorld=uh,Ns.raycast(t,Lr);for(let a=0,o=Lr.length;a<o;a++){let l=Lr[a];l.instanceId=r,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(n*this.count),n,this.count,In,He));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Te=class extends Ue{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zr=class s extends oe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ys=class s extends oe{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=i/2,p=0;b(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function b(){let M=new C,I=new C,T=0,A=(e-t)/i;for(let N=0;N<=r;N++){let w=[],y=N/r,R=y*(e-t)+t;for(let k=0;k<=n;k++){let z=k/n,G=z*l+o,Z=Math.sin(G),W=Math.cos(G);I.x=R*Z,I.y=-y*i+m,I.z=R*W,u.push(I.x,I.y,I.z),M.set(Z,A,W).normalize(),d.push(M.x,M.y,M.z),f.push(z,1-y),w.push(g++)}v.push(w)}for(let N=0;N<n;N++)for(let w=0;w<r;w++){let y=v[w][N],R=v[w+1][N],k=v[w+1][N+1],z=v[w][N+1];(t>0||w!==0)&&(h.push(y,R,z),T+=3),(e>0||w!==r-1)&&(h.push(R,k,z),T+=3)}c.addGroup(p,T,0),p+=T}function S(M){let I=g,T=new Ft,A=new C,N=0,w=M===!0?t:e,y=M===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let R=g;for(let k=0;k<=n;k++){let G=k/n*l+o,Z=Math.cos(G),W=Math.sin(G);A.x=w*W,A.y=m*y,A.z=w*Z,u.push(A.x,A.y,A.z),d.push(0,y,0),T.x=Z*.5+.5,T.y=W*.5*y+.5,f.push(T.x,T.y),g++}for(let k=0;k<n;k++){let z=I+k,G=R+k;M===!0?h.push(G,G+1,z):h.push(G+1,G,z),N+=3}c.addGroup(p,N,M===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jr=class s extends Ys{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var cs=class s extends oe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let b=[],S=p/i,M=0;p===0&&a===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let T=I/e;u.x=-t*Math.cos(n+T*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(n+T*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+M,1-S),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let S=h[p][b+1],M=h[p][b],I=h[p+1][b],T=h[p+1][b+1];(p!==0||a>0)&&f.push(S,M,T),(p!==i-1||l<Math.PI)&&f.push(M,I,T)}this.setIndex(f),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(v,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ke=class extends Sn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},An=class extends Ke{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Dr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ag(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var hs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends hs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case gc:r=t,o=2*e-i;break;case vc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:a=t,l=2*i-e;break;case vc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*v+.5*g,M=f*m-f*v;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+b*a[c+I]+S*a[l+I]+M*a[u+I];return r}},fl=class extends hs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},pl=class extends hs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},gi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&ag(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Zo;var Rn=class extends gi{constructor(t,e,i){super(t,e,i)}};Rn.prototype.ValueTypeName="bool";Rn.prototype.ValueBufferType=Array;Rn.prototype.DefaultInterpolation=Br;Rn.prototype.InterpolantFactoryMethodLinear=void 0;Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends gi{};ml.prototype.ValueTypeName="color";var gl=class extends gi{};gl.prototype.ValueTypeName="number";var vl=class extends hs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Si.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends gi{InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cn=class extends gi{constructor(t,e,i){super(t,e,i)}};Cn.prototype.ValueTypeName="string";Cn.prototype.ValueBufferType=Array;Cn.prototype.DefaultInterpolation=Br;Cn.prototype.InterpolantFactoryMethodLinear=void 0;Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends gi{};xl.prototype.ValueTypeName="vector";var yl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},og=new yl,_l=class{constructor(t){this.manager=t!==void 0?t:og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},us=class extends jr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},uo=new Yt,fh=new C,ph=new C,Ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(fh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bl=class extends Ml{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new bl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Qr=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ul="\\[\\]\\.:\\/",lg=new RegExp("["+Ul+"]","g"),Nl="[^"+Ul+"]",cg="[^"+Ul.replace("\\.","")+"]",hg=/((?:WC+[\/:])*)/.source.replace("WC",Nl),ug=/(WCOD+)?/.source.replace("WCOD",cg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),pg=new RegExp("^"+hg+ug+dg+fg+"$"),mg=["material","materials","bones","map"],wl=class{constructor(t,e,i){let n=i||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ue=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(t){let e=pg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);mg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=wl;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ne=.016666666666666666,Fh=8,Kt={top:40,accel:19,brake:46,reverse:9,drag:7,steer:1.3,steerLow:2,driftBase:.85,driftAdd:.85,first:6,rest:3,back:12,settle:20,help:2.6,helpGrip:.5,offroad:.52,kerb:.97,radius:1.22,gravity:24,bolt:.32,maxBolts:10},ri={top:56,accel:70,pad:1.05,leap:1.5,start:1.2,draft:.9,trick:.8,nitro:1.5},ms={levels:[.8,1.75,2.9],boosts:[.55,1,1.7],minSpeed:15,hop:2.1},gs={spin:1.15,safe:2.2,keep:.25,bolts:3,rescue:2.2},je={roll:1.1,boxBack:2.2,tyreSpeed:66,tyreLife:7,tyreBounces:5,hornetSpeed:62,hornetLife:12,oilLife:45,airbag:9,hornRadius:15,cometTime:4.6,cometTop:66},Fl={oil:[34,9,0],airbag:[26,11,3],tyre:[22,20,6],horn:[10,10,5],nitro:[8,24,18],hornet:[0,20,20],nitro3:[0,6,28],comet:[0,0,20]},sa={easy:{speed:.865,react:1.6,drift:.5,band:.06,aggro:.35,label:"Easy"},normal:{speed:.965,react:.9,drift:.85,band:.05,aggro:.7,label:"Normal"},hard:{speed:1.012,react:.45,drift:1,band:.045,aggro:1,label:"Hard"}},ra={laps:3,countdown:3.9,points:[15,12,10,8,6,4,2,1]};var Js=[[-118,0,3,8.5],[0,0,3,9],[112,-2,3,9],[172,-22,4,8.5],[202,-72,7.5,8],[182,-126,12.5,7.5],[124,-146,17,7.5],[72,-138,20,7.5],[32,-164,23,7.5],[20,-214,26.5,7.5],[-26,-244,29,8],[-76,-224,30,8],[-98,-176,29,7.5],[-142,-150,28,7.5],[-192,-168,28.5,8],[-244,-188,27,8],[-298,-164,23,8],[-332,-106,18,8],[-346,-42,13,8],[-338,14,9.5,8.5],[-302,42,7.5,9],[-250,44,5,9.5],[-198,36,3.6,9.5],[-154,10,3,9]],gg=2,vg=(s,t,e,i,n)=>.5*(2*t+(e-s)*n+(2*s-5*t+4*e-i)*n*n+(3*t-s-3*e+i)*n*n*n),Fe=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s));function xg(){let s=[],t=Js.length;for(let i=0;i<t;i++)for(let n=0;n<64;n++){let r=[Js[(i+t-1)%t],Js[i],Js[(i+1)%t],Js[(i+2)%t]];s.push([0,1,2,3].map(a=>vg(r[0][a],r[1][a],r[2][a],r[3][a],n/64)))}let e=[0];for(let i=1;i<=s.length;i++){let n=s[i-1],r=s[i%s.length];e.push(e[i-1]+Math.hypot(r[0]-n[0],r[1]-n[1]))}return{fine:s,at:e,len:e[s.length]}}var aa=class{constructor(){let{fine:t,at:e,len:i}=xg(),n=Math.round(i/gg);this.n=n,this.len=i,this.step=i/n;for(let r of["x","z","y","half","tx","tz","curve","bank","wallL","wallR","line"])this[r]=new Float32Array(n);for(let r=0,a=0;r<n;r++){let o=r*this.step;for(;e[a+1]<o;)a++;let l=t[a],c=t[(a+1)%t.length],h=(o-e[a])/(e[a+1]-e[a]);this.x[r]=l[0]+(c[0]-l[0])*h,this.z[r]=l[1]+(c[1]-l[1])*h,this.y[r]=l[2]+(c[2]-l[2])*h,this.half[r]=l[3]+(c[3]-l[3])*h}this.shape(),this.marks(),this.edges(),this.raceLine()}wrap(t){return(t%this.n+this.n)%this.n}blur(t,e){let i=new Float32Array(this.n);for(let n=0;n<this.n;n++){let r=0;for(let a=-e;a<=e;a++)r+=t[this.wrap(n+a)];i[n]=r/(2*e+1)}return i}shape(){let{n:t}=this,e=new Float32Array(t);for(let n=0;n<t;n++){let r=this.wrap(n-1),a=this.wrap(n+1),o=this.x[a]-this.x[r],l=this.z[a]-this.z[r],c=Math.hypot(o,l);this.tx[n]=o/c,this.tz[n]=l/c}for(let n=0;n<t;n++){let r=this.wrap(n-1),a=this.wrap(n+1);e[n]=(this.tx[r]*this.tz[a]-this.tz[r]*this.tx[a])/(2*this.step)}this.curve=this.blur(e,3),this.y=this.blur(this.y,5);let i=this.blur(e,9);for(let n=0;n<t;n++)this.bank[n]=Math.max(-.1,Math.min(.1,-i[n]*2.6))}near(t,e){let i=1e9,n=0;for(let r=0;r<this.n;r++){let a=(this.x[r]-t)**2+(this.z[r]-e)**2;a<i&&(i=a,n=r)}return n*this.step}marks(){this.start=this.near(20,0),this.lip=this.near(-284,43.5),this.land=this.lip+42-42%this.step,this.gallery=[this.near(-322,-128),this.near(-345,-28)],this.town=[this.near(196,-100),this.near(20,-200)],this.pads=[[this.lip-25,0,9],[this.near(-60,0),-3.5,3.2],[this.near(-172,-160),3.5,3.2],[this.near(160,-140),-3,3],[this.near(-50,-240),0,3.2]].map(([r,a,o])=>({s:r,d:a,w:o,len:9})),this.boxRows=[this.near(92,0),this.near(52,-148),this.near(-118,-160),this.near(-262,-184),this.land+42];let t=[],e=(r,a,o,l)=>{for(let c=0;c<a;c++)t.push([r+c*5,o+(l-o)*c/(a-1)])};e(this.near(50,0),6,4,4),e(this.near(190,-50),7,-5,-5),e(this.near(100,-144),6,3,-3),e(this.near(10,-230),6,-4,-4),e(this.near(-88,-200),6,4,4),e(this.near(-210,-176),6,0,4),e(this.near(-340,-70),7,-4,4),e(this.near(-160,14),6,-4,2),this.bolts=t;let i=Math.round(this.lip/this.step),n=this.y[this.wrap(i)];for(let r=-14;r<=0;r++){let a=(r+14)/14;this.y[this.wrap(i+r)]=this.y[this.wrap(i+r)]*(1-a)+n*a+4.1*a*a}for(let r=i-24;r<i+44;r++)this.bank[this.wrap(r)]*=0}edges(){for(let t=0;t<this.n;t++){let e=t*this.step,i=this.half[t],n=this.curve[t],r=e>this.town[0]&&e<this.town[1],a=e>this.gallery[0]-14&&e<this.gallery[1]+14,o=e>this.lip-40&&e<this.land+30,l=r?2.2:5.5,c=l;a?l=c=1.6:o?l=c=.9:(n<-.012&&(l+=1.5),n>.012&&(c+=1.5)),(e<190||e>this.len-110)&&(l=3.2,c=2.4),this.wallL[t]=i+l,this.wallR[t]=i+c}this.wallL=this.blur(this.wallL,5),this.wallR=this.blur(this.wallR,5)}raceLine(){let{n:t}=this,e=new Float32Array(t),i=new Float32Array(t),n=new Float32Array(t);for(let r=0;r<900;r++){for(let a=0;a<t;a++)i[a]=this.x[a]-this.tz[a]*e[a],n[a]=this.z[a]+this.tx[a]*e[a];for(let a=0;a<t;a++){let l=this.wrap(a-4),c=this.wrap(a+4),h=(i[l]+i[c])/2-i[a],u=(n[l]+n[c])/2-n[a],d=this.half[a]-2.2;e[a]=Math.max(-d,Math.min(d,e[a]+.45*(-this.tz[a]*h+this.tx[a]*u)))}}this.line=this.blur(e,3)}get(t,e){let i=e/this.step,n=Math.floor(i),r=i-n,a=this[t];return a[this.wrap(n)]*(1-r)+a[this.wrap(n+1)]*r}mod(t){return(t%this.len+this.len)%this.len}gap(t,e){let i=this.mod(t-e);return i>this.len/2?i-this.len:i}inGap(t){let e=this.mod(t);return e>this.lip&&e<this.land}point(t,e=0){let i=this.get("tx",t),n=this.get("tz",t);return{x:this.get("x",t)-n*e,z:this.get("z",t)+i*e,tx:i,tz:n,y:this.height(t,e)}}height(t,e){return this.get("y",t)+this.get("bank",t)*e}ground(t,e){return this.inGap(t)?-60:this.height(t,e)}yaw(t){return Math.atan2(this.get("tx",t),this.get("tz",t))}project(t,e,i){let n=Math.round(i/this.step),r=1e9,a=n;for(let h=n-9;h<=n+9;h++){let u=this.wrap(h),d=(this.x[u]-t)**2+(this.z[u]-e)**2;d<r&&(r=d,a=h)}let o=a*this.step;for(let h=0;h<2;h++){let u=this.get("tx",o),d=this.get("tz",o);o+=(t-this.get("x",o))*u+(e-this.get("z",o))*d}let l=this.get("tx",o),c=this.get("tz",o);return{s:this.mod(o),d:-(t-this.get("x",o))*c+(e-this.get("z",o))*l}}};var an=[{id:"zizi",name:"Zizi",animal:"Fennec fox",body:"corsa",car:"Saetta GT",number:7,paint:["#d3120f","#fff4df","#ffc21a"],top:4,accel:3,grip:3,weight:2,line:"Never brakes. Rarely apologises."},{id:"otto",name:"Otto",animal:"Brown bear",body:"hammer",car:"Hammer 427",number:27,paint:["#f07a08","#15171c","#ffffff"],top:5,accel:2,grip:2,weight:5,line:"Big paws, bigger engine."},{id:"pesto",name:"Pesto",animal:"Tree frog",body:"pike",car:"Pike RS",number:64,paint:["#12a150","#f6f2e4","#ffe14a"],top:2,accel:5,grip:5,weight:1,line:"Sticks to every corner."},{id:"duke",name:"Duke",animal:"Bulldog",body:"baron",car:"Baron 250",number:12,paint:["#0b4a3a","#f3c13a","#f5ecd2"],top:4,accel:3,grip:2,weight:4,line:"Old money, old grudges."},{id:"nami",name:"Nami",animal:"Shark",body:"vanta",car:"Vanta LM",number:1,paint:["#1565ff","#eaf3ff","#ff3d2e"],top:5,accel:2,grip:3,weight:3,line:"Smells a slipstream a mile off."},{id:"mochi",name:"Mochi",animal:"Tiger",body:"kaze",car:"Kaze R",number:86,paint:["#f4f5f7","#e3122c","#15171c"],top:3,accel:4,grip:4,weight:2,line:"Sideways is a direction."},{id:"flip",name:"Flip",animal:"Penguin",body:"corsa",car:"Saetta Notte",number:99,paint:["#1b1d24","#16d3d8","#ff8a1f"],top:3,accel:4,grip:3,weight:2,line:"Still cannot fly. Keeps trying."},{id:"ruby",name:"Ruby",animal:"Red panda",body:"kaze",car:"Kaze Rosa",number:55,paint:["#ff4fa0","#ffffff","#4a1d8f"],top:3,accel:3,grip:5,weight:2,line:"Sweet until the lights go out."}],Ks=Object.fromEntries(an.map(s=>[s.id,s])),js=(s,t)=>1+(s-3)*t;var Qs=(s,t,e)=>Math.max(t,Math.min(e,s)),zh=()=>({throttle:0,brake:0,steer:0,drift:!1,item:!1,back:!1}),vs=class{constructor(t,e,i,n){Object.assign(this,{track:t,who:e,slot:i,emit:n,id:i}),this.topMul=js(e.top,.016),this.accMul=js(e.accel,.09),this.gripMul=js(e.grip,.045),this.mass=js(e.weight,.16);let r=t.start-7-i*5.2,a=i%2?3.3:-3.3;this.input=zh(),this.place(r,a),this.prog=-7-i*5.2,this.rank=i+1,Object.assign(this,{lap:0,laps:[],lapStart:0,done:0,bolts:0,item:null,count:0,roll:0,wrong:0,airTime:0,trick:0,stuck:0,falls:0,hits:0,best:this.prog})}place(t,e){let i=this.track.point(t,e);Object.assign(this,{x:i.x,z:i.z,y:i.y,s:this.track.mod(t),d:e,yaw:this.track.yaw(t),v:0,vy:0,px:0,pz:0,air:!1,drift:0,charge:0,slide:0,steer:0,rate:0,boost:0,boostPow:0,spin:0,safe:0,airbag:0,comet:0,draft:0,rescue:0,level:0,pressed:!1,slopeV:0,rough:!1})}get hx(){return Math.sin(this.yaw)}get hz(){return Math.cos(this.yaw)}addBoost(t,e){t>this.boost&&(this.boost=t,this.boostPow=Math.max(this.boostPow,t)),this.emit("boost",this,{kind:e,t})}hit(t,e){if(this.safe>0||this.comet>0||this.rescue>0||this.done)return!1;if(this.airbag>0)return this.airbag=0,this.safe=.6,this.emit("airbag",this),!1;this.spin=gs.spin,this.safe=gs.safe,this.v*=gs.keep,this.boost=0,this.endDrift(!1),this.hits++;let i=Math.min(this.bolts,gs.bolts);return this.bolts-=i,this.emit("hit",this,{kind:t,by:e,lost:i}),!0}endDrift(t){t&&this.level>0&&this.addBoost(ms.boosts[this.level-1],"drift"+this.level),this.drift=0,this.charge=0,this.level=0}update(t=Ne){for(let i of["safe","airbag","spin","boost","comet"])this[i]=Math.max(0,this[i]-t);if(this.rescue>0)return this.doRescue(t);let e=this.spin>0?zh():this.input;this.turnWheel(e.steer,t),this.doDrift(e,t),this.doSpeed(e,t),this.doTurn(t),this.move(t),this.doHeight(t),this.doWalls()}turnWheel(t,e){t*this.steer<0&&(this.steer*=.6);let i=Math.abs(t)<Math.abs(this.steer)?Kt.back:Math.abs(this.steer)<.55?Kt.first*(this.bite||1):Kt.rest*(this.bite||1);this.steer+=Qs(t-this.steer,-i*e,i*e)}doRescue(t){this.rescue-=t,this.rescue<=0&&(this.place(this.track.land+7,Qs(this.d,-4,4)),this.safe=2,this.emit("back",this))}doDrift(t,e){let i=t.drift&&!this.pressed;if(this.pressed=t.drift,i&&this.air&&!this.trick&&this.airTime>.06&&(this.trick=Math.abs(t.steer)>.3?Math.sign(t.steer):1,this.emit("trick",this)),i&&!this.air&&this.v>ms.minSpeed&&!this.spin&&(this.vy=ms.hop,this.air=!0,this.airTime=0,this.hopped=!0,this.emit("hop",this)),!this.drift&&t.drift&&Math.abs(t.steer)>.3&&this.v>ms.minSpeed&&!this.trick&&(!this.air||this.hopped)&&(this.drift=Math.sign(t.steer),this.charge=0,this.level=0,this.emit("drift",this)),!this.drift)return;if(!t.drift||this.v<11)return this.endDrift(t.drift===!1&&this.v>=11);this.air||(this.charge+=e*(.72+.42*this.steer*this.drift));let n=ms.levels.filter(r=>this.charge>=r).length;n>this.level&&(this.level=n,this.emit("charge",this,{level:n}))}topSpeed(){let t=(Kt.top+this.bolts*Kt.bolt)*this.topMul*(this.pace||1);return this.comet>0?66:this.boost>0?ri.top+this.bolts*.15:(this.rough?t*=Kt.offroad:this.onKerb&&(t*=Kt.kerb),t)}doSpeed(t,e){let i=this.topSpeed(),n=this.boost>0||this.comet>0;if(this.boost<=0&&(this.boostPow=0),this.air&&!n){this.v-=1.5*e;return}if(n)this.v=Math.min(i,this.v+ri.accel*e);else if(t.brake>0&&this.v>.5)this.v=Math.max(0,this.v-Kt.brake*t.brake*e);else if(t.brake>0)this.v=Math.max(-Kt.reverse,this.v-14*e);else if(t.throttle>0){let r=1-Math.max(0,this.v)/(i+.01);r>0&&(this.v+=Kt.accel*this.accMul*t.throttle*Math.min(1,.16+r*1.25)*e)}else this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),Kt.drag*e);this.v>i&&(this.v=Math.max(i,this.v-(this.rough?34:15)*e)),Math.abs(this.steer)>.6&&!this.drift&&!n&&this.v>30&&(this.v-=1.5*e/this.gripMul)}turnRate(){let t=Math.abs(this.v),e=this.gripMul;if(this.drift)return this.drift*Math.max(.05,Kt.driftBase+Kt.driftAdd*this.steer*this.drift)*(this.sens||1)*e*Math.min(1,t/26);let i=Qs((t-10)/26,0,1);return this.steer*(this.sens||1)*(Kt.steerLow+(Kt.steer-Kt.steerLow)*i)*e*Math.min(1,t/8)*(this.v<0?-1:1)}helping(){if(!this.assist||this.drift||this.spin>0||this.v<10)return 0;let t=this.track,e=t.get("curve",this.s+this.v*.12)*this.v,i=t.get("tx",this.s+4),n=t.get("tz",this.s+4),r=Math.atan2(this.hx*n-this.hz*i,this.hx*i+this.hz*n);if(Math.abs(r)>1)return 0;let a=e*this.input.steer<0?0:1,o=1-Math.min(1,Math.abs(this.input.steer)*1.6);return e*Kt.helpGrip*a*(.35+.65*o)+Qs(r*Kt.help,-.5,.5)*o}doTurn(t){let e=(this.turnRate()+this.helping())*(this.air&&!this.hopped?.35:1);this.rate+=(e-this.rate)*(1-Math.exp(-t*Kt.settle)),Math.abs(this.v)<1&&(this.rate=e),this.yaw-=this.rate*t;let i=this.drift?this.drift*(.42+.16*this.steer*this.drift):Qs(e*.07,-.12,.12);this.slide+=(i-this.slide)*Math.min(1,t*6.5)}move(t){this.ox=this.x,this.oz=this.z,this.x+=(this.hx*this.v+this.px)*t,this.z+=(this.hz*this.v+this.pz)*t;let e=Math.exp(-t*5);if(this.px*=e,this.pz*=e,this.air&&!this.hopped&&this.airTime>.15&&Math.abs(this.d)>4.5){let o=(Math.abs(this.d)-4.5)*Math.sign(this.d)*t*2.2,l=this.track.get("tx",this.s),c=this.track.get("tz",this.s);this.x+=c*o,this.z-=l*o}let i=this.track.project(this.x,this.z,this.s),n=this.track.gap(i.s,this.s);this.prog+=n,this.s=i.s,this.d=i.d;let r=this.track.get("half",i.s),a=Math.abs(i.d)-r;this.rough=a>.9&&!this.air,this.onKerb=a>-.3&&a<=.9&&!this.air}doHeight(t){let e=this.track.ground(this.s,this.d);if(!this.air){let i=(e-this.y)/t,n=this.slopeV-Kt.gravity*t;i<n-2.2?(this.air=!0,this.hopped=!1,this.airTime=0,this.vy=Math.min(13,this.slopeV),this.emit("fly",this)):(this.y=e,this.slopeV+=(i-this.slopeV)*.5)}if(this.air){if(this.airTime+=t,this.vy-=Kt.gravity*t,this.y+=this.vy*t,this.y<-.6){this.falls++,this.emit("splash",this),this.rescue=gs.rescue,this.v=0,this.endDrift(!1),this.trick=0,this.air=!1;return}this.y<=e&&e>-50&&this.landed(e)}}landed(t){if(this.y<t-2.5){this.y=-.7;return}let e=-this.vy;this.y=t,this.air=!1,this.vy=0,this.slopeV=0,this.airTime>.35&&(this.emit("land",this,{hard:e,time:this.airTime}),this.trick&&this.addBoost(ri.trick*Math.min(1.8,.6+this.airTime),"trick")),this.trick=0,this.hopped=!1}doWalls(){if(this.rescue>0)return;let t=this.track,e=this.d>0?t.get("wallR",this.s):t.get("wallL",this.s),i=Math.abs(this.d)-(e-1.05);if(i<=0)return;let n=Math.sign(this.d),r=t.get("tx",this.s),a=t.get("tz",this.s),o=-a*n,l=r*n;this.x-=o*i,this.z-=l*i,this.d-=n*i;let c=(this.hx*o+this.hz*l)*this.v+this.px*o+this.pz*l;if(c<.5)return;let h=Math.sign(this.hx*r+this.hz*a)||1,u=Math.atan2(r*h,a*h),d=Math.atan2(Math.sin(u-this.yaw),Math.cos(u-this.yaw));this.yaw+=d*(c>8?.4:.12),this.rate*=.5,this.v*=1-Math.min(.34,Math.max(0,c-2)*.013);let f=Math.min(8,c*.42);this.px=-o*f,this.pz=-l*f,c>12&&this.endDrift(!1),c>2.5&&this.emit("wall",this,{into:c,nx:o,nz:l})}};var zl=Object.keys(Fl);function yg(s,t,e=Fh){let i=e>1?(s-1)/(e-1):0,n=zl.map(a=>{let[o,l,c]=Fl[a];return i<.5?o+(l-o)*i*2:l+(c-l)*(i-.5)*2}),r=t()*n.reduce((a,o)=>a+o,0);for(let a=0;a<zl.length;a++)if(r-=n[a],r<=0)return zl[a];return"nitro"}var oa=class{constructor(t){this.race=t,this.shots=[],this.oils=[],this.next=1;let e=t.track;this.boxes=e.boxRows.flatMap(i=>{let n=e.get("half",i);return[-.66,-.22,.22,.66].map(r=>({s:e.mod(i),d:r*n,off:0,...this.at(i,r*n)}))}),this.bolts=e.bolts.map(([i,n])=>({s:e.mod(i),d:n,off:0,...this.at(i,n)}))}at(t,e){let i=this.race.track.point(t,e);return{x:i.x,y:i.y,z:i.z}}update(t){for(let e of this.boxes)e.off=Math.max(0,e.off-t);for(let e of this.bolts)e.off=Math.max(0,e.off-t);for(let e of this.race.cars)e.rescue>0||(this.collect(e),this.pads(e),this.rollItem(e,t));this.moveShots(t),this.checkOil(t)}collect(t){let{race:e}=this;for(let i of this.boxes)!i.off&&Math.abs(i.x-t.x)<2&&Math.abs(i.z-t.z)<2&&Math.abs(i.y-t.y)<2.6&&(i.off=je.boxBack,e.emit("box",t,{x:i.x,y:i.y,z:i.z}),!t.item&&t.roll<=0&&!t.done&&(t.roll=je.roll));for(let i of this.bolts)!i.off&&Math.abs(i.x-t.x)<1.7&&Math.abs(i.z-t.z)<1.7&&Math.abs(i.y-t.y)<2&&(i.off=9,t.bolts<Kt.maxBolts&&t.bolts++,e.emit("bolt",t))}pads(t){if(!t.air)for(let e of this.race.track.pads)Math.abs(this.race.track.gap(t.s,e.s))<e.len/2&&Math.abs(t.d-e.d)<e.w&&(t.padAt!==e||t.boost<.4)&&(t.padAt=e,t.addBoost(e.w>6?ri.leap:ri.pad,"pad"))}rollItem(t,e){t.roll<=0||(t.roll-=e,!(t.roll>0)&&(t.item=this.race.solo?"nitro":yg(t.rank,this.race.rnd,this.race.cars.length),t.count=t.item==="nitro3"?3:1,t.itemAge=0,this.race.emit("item",t,{item:t.item})))}use(t,e){if(!t.item||t.spin>0||t.rescue>0||t.done)return;let i=t.item,{race:n}=this;--t.count<=0&&(t.item=null),n.emit("use",t,{item:i}),i==="nitro"||i==="nitro3"?t.addBoost(ri.nitro,"nitro"):i==="airbag"?t.airbag=je.airbag:i==="comet"?(t.comet=je.cometTime,t.endDrift(!1)):i==="horn"?this.horn(t):i==="oil"?this.oils.push({id:this.next++,...this.at(t.s,t.d),s:t.s,d:t.d,x:t.x-t.hx*3.4,z:t.z-t.hz*3.4,life:je.oilLife,by:t,arm:.5}):this.shoot(t,i,e)}shoot(t,e,i){let n=i&&e==="tyre"?-1:1;this.shots.push({id:this.next++,kind:e,by:t,x:t.x+t.hx*3*n,z:t.z+t.hz*3*n,y:t.y+.5,yaw:t.yaw+(n<0?Math.PI:0),s:t.s,d:t.d,life:e==="tyre"?je.tyreLife:je.hornetLife,left:je.tyreBounces,age:0,target:e==="hornet"?this.race.ahead(t):null})}horn(t){for(let e of this.race.cars)if(e!==t&&Math.hypot(e.x-t.x,e.z-t.z)<je.hornRadius){let i=e.x-t.x,n=e.z-t.z,r=Math.hypot(i,n)||1;e.hit("horn",t)&&(e.px+=i/r*12,e.pz+=n/r*12)}this.shots=this.shots.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)>je.hornRadius||(this.race.emit("pop",null,{x:e.x,y:e.y,z:e.z}),!1))}moveShots(t){let e=this.race.track;for(let i of this.shots){i.life-=t,i.age+=t;let n=i.kind==="tyre"?je.tyreSpeed:je.hornetSpeed;i.kind==="hornet"&&this.steerHornet(i,t),i.x+=Math.sin(i.yaw)*n*t,i.z+=Math.cos(i.yaw)*n*t;let r=e.project(i.x,i.z,i.s);i.s=r.s,i.d=r.d;let a=e.ground(i.s,i.d);i.y=i.kind==="hornet"?Math.max(a,e.height(i.s,i.d))+1.3:a<-50?i.y-9*t:a+.45,i.y<-.6&&(i.life=0),i.kind==="tyre"&&this.bounce(i),this.strike(i)}this.shots=this.shots.filter(i=>i.life>0)}steerHornet(t,e){let i=this.race.track,n=t.target,r;if(n&&!n.done&&i.gap(n.s,t.s)<26&&i.gap(n.s,t.s)>-8)r=Math.atan2(n.x-t.x,n.z-t.z);else{let o=i.point(t.s+14,i.get("line",t.s+14));r=Math.atan2(o.x-t.x,o.z-t.z)}let a=Math.atan2(Math.sin(r-t.yaw),Math.cos(r-t.yaw));t.yaw+=Math.max(-5*e,Math.min(5*e,a))}bounce(t){let e=this.race.track,i=(t.d>0?e.get("wallR",t.s):e.get("wallL",t.s))-.5;if(Math.abs(t.d)<i)return;let n=Math.sign(t.d),r=e.yaw(t.s),a=Math.atan2(Math.sin(t.yaw-r),Math.cos(t.yaw-r)),o=e.point(t.s,n*(i-.1));t.yaw=r-a,t.x=o.x,t.z=o.z,t.d=n*i,t.left--,this.race.emit("bounce",null,{x:t.x,y:t.y,z:t.z}),t.left<0&&(t.life=0,this.race.emit("pop",null,{x:t.x,y:t.y,z:t.z}))}strike(t){for(let e of this.race.cars)e===t.by&&t.age<.6||e.rescue>0||t.life<=0||Math.hypot(e.x-t.x,e.z-t.z)<1.9&&Math.abs(e.y-t.y)<2.6&&(e.hit(t.kind,t.by),t.life=0,this.race.emit("pop",e,{x:t.x,y:t.y,z:t.z}))}checkOil(t){for(let e of this.oils){e.life-=t,e.arm-=t;for(let i of this.race.cars)e.life>0&&!i.air&&!i.rescue&&(i!==e.by||e.arm<=0)&&Math.hypot(i.x-e.x,i.z-e.z)<1.9&&(i.hit("oil",e.by),e.life=0)}this.oils=this.oils.filter(e=>e.life>0)}};var xs=(s,t,e)=>Math.max(t,Math.min(e,s)),_g=s=>Math.atan2(Math.sin(s),Math.cos(s)),tr=class{constructor(t,e,i){this.race=t,this.car=e,this.lv=sa[i];let n=t.rnd;this.lane=(n()-.5)*2.6,this.skill=this.lv.drift*(.8+n()*.3),this.mood=1-e.slot*.004+(n()-.5)*.02,this.wait=1+n()*2,this.shift=0,this.driftFor=0,this.startBoost=n()<this.lv.drift*.75,this.wander=n()*9}update(t){let e=this.car,i=this.race.track,n=e.input;n.item=!1,n.back=!1,n.brake=0,n.throttle=1,e.pace=this.pace(),this.wander+=t*.35,this.dodge(t);let r=9+Math.max(0,e.v)*.42,a=e.s+r,o=i.get("half",a)-1.7,l=this.jumping()?xs(e.d,-4,4)*.7:xs(i.get("line",a)*.9+this.lane+Math.sin(this.wander)*.9+this.shift,-o,o),c=i.point(a,l),h=-_g(Math.atan2(c.x-e.x,c.z-e.z)-e.yaw),u=h*2*Math.max(8,e.v)/r;this.steer(u,t),this.unstick(t),this.useItem(t)}jumping(){let t=this.race.track.gap(this.race.track.lip,this.car.s);return t>-50&&t<55}pace(){let t=this.race.human,e=this.car;if(!t||t.done)return this.lv.speed*this.mood;let i=xs((t.prog-e.prog)/110,-1,1);return this.lv.speed*this.mood*(1+i*this.lv.band)}steer(t,e){let i=this.car,n=i.input,r=i.gripMul,a=Kt.steer*r;if(i.drift){this.driftFor+=e,n.steer=xs((t*i.drift/r-Kt.driftBase)/Kt.driftAdd,-1,1)*i.drift,(t*i.drift<.36||this.driftFor>3.4||this.jumping())&&(n.drift=!1);return}n.steer=xs(t/a,-1,1),n.drift=!1,this.driftFor=0,Math.abs(t)>a*.64&&i.v>24&&!i.air&&!this.jumping()&&this.race.rnd()<this.skill*.12?n.drift=!0:Math.abs(t)>a*1.5&&i.v>30&&(n.brake=.5),i.air&&!i.hopped&&i.airTime>.2&&!i.trick&&this.race.rnd()<this.skill*.04&&(n.drift=!0)}dodge(t){let e=this.car,i=this.race.track,n=0;for(let r of this.race.cars){if(r===e||r.rescue>0)continue;let a=i.gap(r.s,e.s);a>1&&a<15&&Math.abs(r.d-e.d)<2.4&&r.v<e.v+1&&(n+=(e.d>=r.d?1:-1)*2.8)}for(let r of this.race.items.oils){let a=i.gap(r.s,e.s);a>1&&a<32&&Math.abs(r.d-e.d)<2.2&&(n+=(e.d>=r.d?1:-1)*3.2)}this.shift+=(xs(n,-4,4)-this.shift)*Math.min(1,t*3)}unstick(t){let e=this.car;this.race.time<1||e.spin>0||e.rescue>0||(e.stuck=e.v<4?e.stuck+t:0,e.stuck>1.2&&(e.input.brake=1,e.input.throttle=0,e.input.steer*=-1,e.stuck>2.2&&(e.stuck=-1)))}useItem(t){let e=this.car,i=this.race,n=i.track;if(!e.item){this.wait=this.lv.react*(.5+i.rnd()*1.8);return}if(this.wait-=t,this.wait>0)return;let r=Math.abs(n.get("curve",e.s+20)),a=l=>n.gap(l.s,e.s),o=!1;e.item.startsWith("nitro")?o=r<.008||e.v<24:e.item==="tyre"?o=i.cars.some(l=>l!==e&&a(l)>4&&a(l)<30&&Math.abs(l.d-e.d)<2.5&&r<.01)&&i.rnd()<this.lv.aggro*.2:e.item==="hornet"?o=e.rank>1&&i.rnd()<this.lv.aggro*.03:e.item==="oil"?o=i.cars.some(l=>l!==e&&a(l)<-4&&a(l)>-24)&&i.rnd()<this.lv.aggro*.1:e.item==="horn"?o=i.cars.some(l=>l!==e&&Math.abs(a(l))<10)&&i.rnd()<this.lv.aggro*.06:o=i.rnd()<.03,o&&(e.input.item=!0,this.wait=this.lv.react+i.rnd())}};function Ol(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Mg,kl=()=>Mg||=new aa,on=class{constructor({player:t="zizi",level:e="normal",seed:i=1,solo:n=!1,assist:r=!1,laps:a=ra.laps,demo:o=!1}={}){this.track=kl(),this.rnd=Ol(i),this.level=e,this.solo=n,this.laps=a,this.time=-ra.countdown,this.events=[],this.over=!1,this.demo=o,this.beat=4,this.held=0;let l=an.filter(h=>h.id!==t);for(let h=l.length-1;h>0;h--){let u=Math.floor(this.rnd()*(h+1));[l[h],l[u]]=[l[u],l[h]]}let c=n?[Ks[t]]:[...l.slice(0,5),Ks[t],...l.slice(5)];this.cars=c.map((h,u)=>new vs(this.track,h,u,(d,f,g)=>this.emit(d,f,g))),this.human=o?null:this.cars.find(h=>h.who.id===t),this.focus=this.human||this.cars[this.cars.length-3]||this.cars[0],this.human&&(this.human.assist=r),this.items=new oa(this),this.brains=this.cars.filter(h=>h!==this.human).map(h=>new tr(this,h,e)),this.order=[...this.cars]}emit(t,e,i){this.events.push({type:t,car:e,...i})}drain(){let t=this.events;return this.events=[],t}ahead(t){return this.order[this.order.indexOf(t)-1]||null}takeOver(){this.human&&!this.auto&&(this.human.assist=!1,this.human.sens=this.human.bite=1,this.auto=new tr(this,this.human,"normal"),this.auto.wait=99)}update(t){let e=this.time;if(this.time+=Ne,this.human&&t&&!this.auto&&Object.assign(this.human.input,t),this.time<0)return this.countdown(t);e<0&&this.launch();for(let i of this.brains)i.update(Ne);this.auto&&(this.auto.update(Ne),this.human.input.item=!1);for(let i of this.cars)i.input.item&&this.items.use(i,i.input.back),i.input.item=!1;for(let i of this.cars)i.update(Ne);this.bumps(),this.items.update(Ne),this.slipstream(),this.laptimes(),this.rankings(),this.wrongWay()}countdown(t){let e=Math.ceil(-this.time);e<this.beat&&e<=3&&(this.beat=e,this.emit("beep",null,{n:e})),this.held=t?.throttle>0?this.held+Ne:0}launch(){this.emit("go");for(let t of this.brains)t.startBoost&&t.car.addBoost(ri.start*(.5+this.rnd()*.5),"start");this.human&&(this.held>.15&&this.held<1.25?this.human.addBoost(ri.start,"start"):this.held>2.6&&(this.human.spin=.9,this.emit("flood",this.human)))}bumps(){let t=Kt.radius*2;for(let e=0;e<this.cars.length;e++)for(let i=e+1;i<this.cars.length;i++){let n=this.cars[e],r=this.cars[i];if(n.rescue>0||r.rescue>0||Math.abs(n.y-r.y)>1.6)continue;let a=r.x-n.x,o=r.z-n.z,l=Math.hypot(a,o);if(l>=t||l<1e-4)continue;let c=a/l,h=o/l,u=r.mass/(n.mass+r.mass),d=t-l;n.x-=c*d*u,n.z-=h*d*u,r.x+=c*d*(1-u),r.z+=h*d*(1-u),n.comet>0&&r.hit("comet",n),r.comet>0&&n.hit("comet",r);let f=(n.hx*n.v-r.hx*r.v)*c+(n.hz*n.v-r.hz*r.v)*h;if(f<.4)continue;let g=Math.min(8,2.2+f*.5);n.px-=c*g*u*1.5,n.pz-=h*g*u*1.5,r.px+=c*g*(1-u)*1.5,r.pz+=h*g*(1-u)*1.5,f>1.5&&this.time-(n.bumpAt||-9)>.25&&(n.bumpAt=this.time,this.emit("bump",n,{other:r,rel:f,x:n.x+c*l/2,y:n.y+.5,z:n.z+h*l/2}))}}slipstream(){for(let t of this.cars){let e=t.v>28&&!t.boost&&!t.spin&&this.cars.some(i=>{if(i===t||i.v<24)return!1;let n=i.x-t.x,r=i.z-t.z,a=n*t.hx+r*t.hz,o=Math.abs(n*t.hz-r*t.hx);return a>3&&a<17&&o<1.5});t.drafting=e,t.draft=e?t.draft+Ne:Math.max(0,t.draft-Ne*2),t.draft>1.35&&(t.draft=0,t.addBoost(ri.draft,"draft"))}}laptimes(){for(let t of this.cars){let e=Math.floor(t.prog/this.track.len)+1;t.done||e<=t.lap||(t.lap>0&&t.laps.push(this.time-t.lapStart),t.lap=e,t.lapStart=e===1?0:this.time,e>this.laps?(t.lap=this.laps,t.done=this.time,t.finish=this.cars.filter(i=>i.done).length,this.emit("finish",t,{place:t.finish}),t===this.human&&(this.takeOver(),this.over=!0)):e>1&&this.emit("lap",t,{lap:e,time:t.laps[t.laps.length-1]}))}}rankings(){this.order.sort((t,e)=>t.done&&e.done?t.done-e.done:t.done?-1:e.done?1:e.prog-t.prog),this.order.forEach((t,e)=>{t.rank!==e+1&&t===this.focus&&this.time>2&&this.emit("rank",t,{from:t.rank,to:e+1}),t.rank=e+1})}wrongWay(){let t=this.human;if(!t)return;let e=this.track,i=t.hx*e.get("tx",t.s)+t.hz*e.get("tz",t.s);t.wrong=i<-.3&&t.v>3?t.wrong+Ne:0}results(){return this.order.map((t,e)=>({place:e+1,who:t.who,you:t===this.human,time:t.done||this.time+Math.max(0,this.laps*this.track.len-t.prog)/38,real:!!t.done,points:ra.points[e]}))}};var Oh="kerb-kings-1",Hl={level:"easy",laps:3,quality:"high",fps:0,fov:66,steer:1,help:!0,music:.55,sound:.8,slow:!0,shake:!0,blur:!0,counter:!1,device:""},kh={level:["easy","normal","hard"],laps:[3,5],quality:["low","medium","high"],fps:[0,60,30],device:["","computer","phone"]},Bl={fov:[55,85],steer:[.5,1.5],music:[0,1],sound:[0,1]};function Bh(s){let t={...Hl};if(!s||typeof s!="object")return t;for(let e of Object.keys(Hl)){let i=s[e];kh[e]?kh[e].includes(i)&&(t[e]=i):Bl[e]?typeof i=="number"&&i>=Bl[e][0]&&i<=Bl[e][1]&&(t[e]=i):typeof i=="boolean"&&(t[e]=i)}return t}var la=s=>typeof s=="number"&&s>5&&s<3600,ca=class{constructor(t){this.store=t;let e={};try{e=JSON.parse(t?.getItem(Oh)||"{}")||{}}catch{e={}}this.settings=Bh(e.settings),this.records={lap:la(e.records?.lap)?e.records.lap:0,race:{},wins:Number.isInteger(e.records?.wins)&&e.records.wins>=0?e.records.wins:0,driver:typeof e.records?.driver=="string"?e.records.driver.slice(0,12):"zizi"};for(let[i,n]of Object.entries(e.records?.race||{}))/^(easy|normal|hard|trial)-[35]$/.test(i)&&la(n)&&(this.records.race[i]=n)}write(){try{this.store?.setItem(Oh,JSON.stringify({settings:this.settings,records:this.records}))}catch{}}set(t,e){return this.settings=Bh({...this.settings,[t]:e}),this.write(),this.settings[t]}reset(){let t=this.settings.device;this.settings={...Hl,device:t},this.write()}finish({mode:t,laps:e,time:i,best:n,place:r}){let a=this.records,o=`${t}-${e}`,l={lap:la(n)&&(!a.lap||n<a.lap),race:la(i)&&(!a.race[o]||i<a.race[o])};return l.lap&&(a.lap=n),l.race&&(a.race[o]=i),r===1&&t!=="trial"&&a.wins++,this.write(),l}},xi=s=>{if(!s)return"\u2013";let t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(2).padStart(5,"0")}`};var Hh={KeyW:"go",ArrowUp:"go",KeyS:"brake",ArrowDown:"brake",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"drift",ShiftLeft:"drift",ShiftRight:"drift",KeyE:"item",Enter:"item",KeyC:"look"},ha=class{constructor(t){this.down=new Set,this.tap=new Set,this.touch={on:!1,steer:0,drift:!1,brake:!1,look:!1},this.onKey=null,this.pads={},t.addEventListener("keydown",e=>{if(this.onKey?.(e)){e.preventDefault();return}let i=Hh[e.code];!i||e.ctrlKey||e.metaKey||e.altKey||(this.active&&e.preventDefault(),e.repeat||(this.down.add(e.code),this.tap.add(i)))}),t.addEventListener("keyup",e=>this.down.delete(e.code)),t.addEventListener("blur",()=>this.clear()),this.win=t}clear(){this.down.clear(),this.tap.clear(),Object.assign(this.touch,{steer:0,drift:!1,brake:!1,look:!1})}has(t){for(let e of this.down)if(Hh[e]===t)return!0;return!1}pad(){let t=[...this.win.navigator.getGamepads?.()||[]].find(r=>r&&r.connected);if(!t)return null;let e=r=>t.buttons[r]?.value>.3,i=Math.abs(t.axes[0])>.14?t.axes[0]:0,n={steer:e(14)?-1:e(15)?1:i,go:t.buttons[7]?.value>.15||e(0),brake:t.buttons[6]?.value>.15||e(1),drift:e(5)||e(4),item:e(2)||e(3),look:e(11),start:e(9)};return n.itemTap=n.item&&!this.pads.item,n.startTap=n.start&&!this.pads.start,this.pads=n,n}read(){let t=this.pad(),e=this.touch,i=(this.has("right")?1:0)-(this.has("left")?1:0),n=i||(t?.steer??0)||(e.on?e.steer:0),r=this.tap.has("item")||t?.itemTap||!1;return this.tap.clear(),{throttle:this.has("go")||t?.go||e.on&&!e.brake?1:0,brake:this.has("brake")||t?.brake||e.on&&e.brake?1:0,steer:Math.max(-1,Math.min(1,n)),drift:this.has("drift")||!!t?.drift||e.on&&e.drift,item:r,back:this.has("look")||!!t?.look||e.on&&e.look,pause:t?.startTap||!1}}};var ua=class{constructor(){this.ctx=null,this.vol={music:.5,sound:.8},this.cars=[]}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),i=e.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=9,i.attack.value=.003,i.release.value=.2,this.out=e.createGain(),this.out.gain.value=.9,this.out.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.out),this.mus=e.createGain(),this.mus.connect(this.out),this.levels(this.vol.music,this.vol.sound);let n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=n.getChannelData(0),a=0;for(let c=0;c<r.length;c++)r[c]=Math.random()*2-1;this.white=n;let o=this.pink=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)a=(a+.02*(Math.random()*2-1))/1.02,l[c]=a*3.5;this.bed={skid:this.loop(this.white,"bandpass",1500,2.2),wind:this.loop(this.pink,"lowpass",700,.5),rough:this.loop(this.pink,"lowpass",260,.8),crowd:this.loop(this.white,"bandpass",950,.55),sea:this.loop(this.pink,"lowpass",420,.3),jet:this.loop(this.white,"bandpass",620,.8)},e.state!=="running"&&e.resume().catch(()=>{})}levels(t,e){if(this.vol={music:t,sound:e},!this.ctx)return;let i=this.ctx.currentTime;this.mus.gain.setTargetAtTime(t*t*.62,i,.05),this.sfx.gain.setTargetAtTime(e*e,i,.05)}loop(t,e,i,n){let r=this.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();return a.buffer=t,a.loop=!0,o.type=e,o.frequency.value=i,o.Q.value=n,l.gain.value=0,a.connect(o),o.connect(l),l.connect(this.sfx),a.start(0,Math.random()),{f:o.frequency,g:l.gain}}motor(t){let e=this.ctx,i=[],n=e.createGain(),r=e.createWaveShaper(),a=e.createBiquadFilter(),o=e.createGain(),l=e.createStereoPanner?e.createStereoPanner():null,c=new Float32Array(257);for(let h=0;h<257;h++){let u=h/128-1;c[h]=Math.tanh(u*2.6)}r.curve=c,a.type="lowpass",a.frequency.value=500,a.Q.value=1.4,o.gain.value=0;for(let[h,u,d]of[["sawtooth",1,.34],["sawtooth",1.507,.16],["square",.5,.26],["triangle",2.01,.14]]){let f=e.createOscillator(),g=e.createGain();f.type=h,g.gain.value=d,f.connect(g),g.connect(n),f.start(),i.push([f,u])}return n.connect(r),r.connect(a),a.connect(o),l?(o.connect(l),l.connect(this.sfx)):o.connect(this.sfx),{o:i,lp:a,g:o,pan:l,pitch:t,rpm:.2,gear:1,stop(){i.forEach(([h])=>h.stop()),o.disconnect()}}}setCars(t){this.ctx&&(this.cars.forEach(e=>e.stop()),this.cars=Array.from({length:t},()=>this.motor(1)))}rev(t,e,i,n,r,a,o,l=1){let c=this.ctx.currentTime,h=[0,11,19,28,37,60],u=1;for(;u<5&&e>h[u];)u++;let d=Math.min(1.1,.3+.7*(e-h[u-1]*.55)/(h[u]-h[u-1]*.55))*(i?1:.86)+(n?.12:0);t.rpm+=(d-t.rpm)*(u!==t.gear?.5:.2),t.gear=u;let f=(38+t.rpm*128)*o*l;for(let[g,v]of t.o)g.frequency.setTargetAtTime(f*v,c,.018);t.lp.frequency.setTargetAtTime(320+t.rpm*1500+(i?700:0)+(n?1500:0),c,.03),t.g.gain.setTargetAtTime(r,c,.04),t.pan&&t.pan.pan.setTargetAtTime(a,c,.05)}drive(t,e,i,n){if(!this.ctx||!this.cars.length)return;let r=this.ctx.currentTime,a=(m,p,b)=>{this.bed[m].g.setTargetAtTime(p,r,.06),b&&this.bed[m].f.setTargetAtTime(b,r,.06)},o=t.time<0&&e.input.throttle?22+Math.sin(r*13)*3:Math.max(e.v,4);this.rev(this.cars[0],o,e.input.throttle,e.boost>0,e.rescue>0?0:.15,0,1.06-e.who.weight*.055);let l=t.cars.filter(m=>m!==e&&!m.rescue).map(m=>({c:m,d:Math.hypot(m.x-e.x,m.z-e.z)})).sort((m,p)=>m.d-p.d),c=-Math.cos(e.yaw),h=Math.sin(e.yaw);for(let m=1;m<this.cars.length;m++){let p=l[m-1];if(!p||p.d>70){this.cars[m].g.gain.setTargetAtTime(0,r,.05);continue}let b=((p.c.x-e.x)*c+(p.c.z-e.z)*h)/(p.d+3);this.rev(this.cars[m],Math.max(p.c.v,6),1,p.c.boost>0,.13/(1+p.d*.17),b*.8,1.1-p.c.who.weight*.07,1+Math.max(-.08,Math.min(.08,(e.v-p.c.v)*.003)))}let u=Math.abs(e.v),d=!e.air&&(e.drift||e.spin>0)?1:0;a("skid",d?.085:0,1250+u*12+e.level*130),a("wind",Math.min(.5,(u/56)**2*.34+(e.air&&!e.hopped?.3:0)),380+u*15),a("rough",e.rough&&u>4?.6:e.onKerb&&u>6?.35:0,e.onKerb?130:260),a("jet",e.boost>0||e.comet>0?.13:0,e.comet>0?1100:760);let f=t.track.mod(e.s),g=Math.exp(-(((f-130)/95)**2)),v=Math.exp(-(((f-t.track.land-20)/60)**2));a("crowd",.03+g*.1+v*.07+(this.cheer=Math.max(0,(this.cheer||0)-n*.12)),900+Math.sin(r*1.7)*130),a("sea",.12+.05*Math.sin(r*.7))}hush(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of this.cars)e.g.gain.setTargetAtTime(0,t,.05);for(let e of Object.values(this.bed))e.g.setTargetAtTime(0,t,.08)}tone(t,e,i,{type:n="sine",vol:r=.2,at:a=0,attack:o=.004,pan:l=0}={}){let c=this.ctx,h=c.currentTime+a,u=c.createOscillator(),d=c.createGain();u.type=n,u.frequency.setValueAtTime(t,h),u.frequency.exponentialRampToValueAtTime(Math.max(20,e),h+i),d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(r,h+o),d.gain.exponentialRampToValueAtTime(5e-4,h+i),u.connect(d),d.connect(this.sfx),u.start(h),u.stop(h+i+.02)}noise(t,{f0:e=1e3,f1:i=1e3,q:n=.8,type:r="bandpass",vol:a=.3,at:o=0,attack:l=.003,soft:c=!1}={}){let h=this.ctx,u=h.currentTime+o,d=h.createBufferSource(),f=h.createBiquadFilter(),g=h.createGain();d.buffer=c?this.pink:this.white,d.loop=!0,f.type=r,f.Q.value=n,f.frequency.setValueAtTime(e,u),f.frequency.exponentialRampToValueAtTime(Math.max(30,i),u+t),g.gain.setValueAtTime(0,u),g.gain.linearRampToValueAtTime(a,u+l),g.gain.exponentialRampToValueAtTime(5e-4,u+t),d.connect(f),f.connect(g),g.connect(this.sfx),d.start(u,Math.random()),d.stop(u+t+.02)}play(t,e=1){!this.ctx||!Vh[t]||Vh[t](this,e)}},Ai=(s,t,e,i)=>t.forEach((n,r)=>s.tone(n,n,i.len||.14,{type:"triangle",vol:.14,...i,at:r*e})),Vh={hover:s=>s.tone(620,700,.05,{type:"triangle",vol:.05}),click:s=>{s.tone(520,880,.08,{type:"square",vol:.06}),s.noise(.05,{f0:3e3,vol:.06})},back:s=>s.tone(620,330,.1,{type:"square",vol:.06}),beep:s=>{s.tone(440,440,.32,{type:"square",vol:.1}),s.tone(441,441,.32,{type:"sawtooth",vol:.06})},go:s=>{s.tone(880,880,.75,{type:"square",vol:.11}),s.tone(1320,1320,.75,{type:"sawtooth",vol:.05})},boost:(s,t)=>{s.noise(.55,{f0:400,f1:3400,vol:.28*t,q:.7}),s.tone(120,460,.32,{type:"sawtooth",vol:.11*t}),s.tone(60,40,.25,{vol:.3*t})},hop:s=>s.tone(210,340,.08,{type:"triangle",vol:.12}),charge:(s,t)=>Ai(s,[520,700,940].slice(t-1,t+1).concat(1100+t*160),.05,{len:.1,vol:.1,type:"square"}),box:s=>{s.noise(.22,{f0:5200,f1:2400,vol:.2,q:1.5}),Ai(s,[1568,2093,2637],.035,{len:.16,vol:.07})},roll:s=>s.tone(980+Math.random()*500,1100,.045,{type:"square",vol:.035}),item:s=>Ai(s,[784,1046,1318,1568],.055,{len:.18,vol:.1}),bolt:s=>{s.tone(1180,1180,.07,{type:"square",vol:.05}),s.tone(1760,1760,.26,{type:"triangle",vol:.12,at:.05})},hit:s=>{s.noise(.35,{f0:1600,f1:200,vol:.5,q:.5}),s.tone(160,42,.35,{vol:.5}),Ai(s,[900,760,620,500,400],.11,{len:.16,vol:.07,type:"square"})},bump:(s,t)=>{s.noise(.12,{f0:900,f1:300,vol:.3*t}),s.tone(150,60,.13,{vol:.34*t})},wall:(s,t)=>{s.noise(.26,{f0:2600,f1:700,vol:.26*t,q:1.1}),s.tone(110,46,.2,{vol:.4*t})},land:(s,t)=>{s.tone(95,34,.34,{vol:.62*t}),s.noise(.3,{f0:700,f1:160,vol:.36*t,q:.5}),s.noise(.25,{f0:4200,f1:1800,vol:.1*t,at:.03})},fly:s=>{s.noise(1,{f0:500,f1:1500,vol:.16,q:.6,attack:.15}),s.tone(300,620,.5,{type:"triangle",vol:.06})},trick:s=>Ai(s,[659,880,1174],.05,{len:.14,vol:.1}),splash:s=>{s.noise(.9,{f0:1400,f1:300,vol:.55,q:.4}),s.noise(.5,{f0:3800,f1:1500,vol:.2,at:.08})},tyre:s=>{s.noise(.25,{f0:500,f1:1400,vol:.28}),s.tone(240,120,.2,{vol:.25})},hornet:s=>{for(let t=0;t<3;t++)s.tone(210+t*7,320+t*9,.6,{type:"sawtooth",vol:.06})},oil:s=>{s.tone(420,130,.22,{vol:.28}),s.tone(300,90,.2,{vol:.22,at:.1})},airbagUp:s=>{s.noise(.3,{f0:300,f1:1800,vol:.2,soft:!0}),s.tone(330,660,.3,{vol:.12})},airbag:s=>{s.noise(.2,{f0:1200,f1:300,vol:.4}),s.tone(700,180,.28,{vol:.25})},horn:s=>{for(let t of[233,294,349,466])s.tone(t,t*.985,.85,{type:"sawtooth",vol:.1,attack:.02});s.noise(.5,{f0:300,f1:120,vol:.3,soft:!0})},comet:s=>{s.noise(1.2,{f0:300,f1:4200,vol:.34,q:.6,attack:.05}),Ai(s,[392,523,659,784,1046],.07,{len:.25,vol:.1,type:"sawtooth"})},cone:(s,t)=>{s.noise(.09,{f0:1500,f1:600,vol:.3*t,q:1.5}),s.tone(420,190,.12,{type:"triangle",vol:.22*t})},dolphin:(s,t)=>{s.noise(.5,{f0:1500,f1:500,vol:.3*t,q:.5});for(let e=0;e<4;e++)s.tone(2300+e*260,3300+e*180,.07,{vol:.035*t,at:.1+e*.085})},firework:s=>{s.tone(130,38,.5,{vol:.3}),s.noise(.7,{f0:1100,f1:260,vol:.2,q:.4}),s.noise(.9,{f0:5200,f1:3800,vol:.05,at:.12,q:2})},pop:s=>{s.noise(.16,{f0:2e3,f1:500,vol:.28}),s.tone(260,70,.14,{vol:.25})},lap:s=>Ai(s,[784,988,1174,1568],.08,{len:.28,vol:.12}),last:s=>Ai(s,[784,784,784,1046,1174,1568],.1,{len:.24,vol:.13,type:"square"}),win:s=>{Ai(s,[523,659,784,1046,784,1046,1318,1568],.13,{len:.5,vol:.14}),s.cheer=.3},lose:s=>Ai(s,[523,494,440,392],.18,{len:.4,vol:.12}),up:s=>s.tone(700,1050,.1,{type:"triangle",vol:.09}),down:s=>s.tone(520,340,.12,{type:"triangle",vol:.08}),sad:s=>s.tone(300,140,.5,{type:"sawtooth",vol:.1})};var er=s=>440*2**((s-69)/12),bg=[[40,[64,67,71]],[40,[64,67,71]],[45,[64,69,72]],[45,[64,69,72]],[48,[64,67,72]],[43,[62,67,71]],[45,[64,69,72]],[47,[63,66,71]]],wg=[[45,[64,69,72]],[47,[63,66,71]],[40,[64,67,71]],[48,[64,67,72]],[45,[64,69,72]],[47,[63,66,71]],[48,[64,67,72]],[47,[63,66,69]]],Sg=[[0,76,2],[3,79,2],[6,83,3],[10,81,1],[12,79,2],[14,78,2],[16,79,4],[22,76,2],[24,74,2],[26,76,4],[32,81,2],[35,84,2],[38,88,3],[42,86,1],[44,84,2],[46,83,2],[48,84,3],[51,81,5],[64,79,2],[67,76,2],[70,79,2],[72,84,4],[78,83,2],[80,83,3],[83,79,3],[86,74,2],[88,79,6],[96,81,2],[99,84,2],[102,81,2],[104,76,6],[112,78,2],[114,83,2],[116,87,4],[122,83,4]],Eg=[[0,88,6],[8,84,2],[10,86,2],[12,88,4],[16,87,6],[24,83,6],[32,83,3],[35,79,3],[38,83,2],[40,88,6],[48,84,3],[51,79,3],[54,84,2],[56,91,6],[64,88,6],[72,84,2],[74,86,2],[76,88,4],[80,90,6],[88,87,6],[96,91,3],[99,88,3],[102,84,2],[104,88,6],[112,87,4],[116,83,4],[120,90,4],[124,87,4]],da=class{constructor(t){this.s=t,this.step=0,this.on=!1,this.heat=0,this.bpm=152,this.key=0}play(t=0,e=!0){this.heat=t,this.s.ctx&&(e&&(this.step=0,this.key=0,this.bpm=152,this.next=this.s.ctx.currentTime+.08),this.on=!0)}stop(){this.on=!1}finalLap(){this.bpm=168,this.key=1,this.heat=3}tick(){let t=this.s.ctx;if(!(!t||!this.on||t.state!=="running"))for((!this.next||this.next<t.currentTime-.3)&&(this.next=t.currentTime+.05);this.next<t.currentTime+.16;)this.beat(this.next,this.step++),this.next+=60/this.bpm/4}v(t,e,i,n,r,a,o){let l=this.s.ctx,c=l.createOscillator(),h=l.createGain(),u=l.createBiquadFilter();return c.type=n,c.frequency.setValueAtTime(e,t),o&&c.frequency.exponentialRampToValueAtTime(o,t+i),u.type="lowpass",u.frequency.setValueAtTime(a,t),u.frequency.exponentialRampToValueAtTime(Math.max(200,a*.45),t+i),h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(r,t+.006),h.gain.setValueAtTime(r,t+Math.max(.01,i*.55)),h.gain.exponentialRampToValueAtTime(6e-4,t+i),c.connect(u),u.connect(h),h.connect(this.s.mus),c.start(t),c.stop(t+i+.02),c}hiss(t,e,i,n,r="highpass"){let a=this.s.ctx,o=a.createBufferSource(),l=a.createBiquadFilter(),c=a.createGain();o.buffer=this.s.white,l.type=r,l.frequency.value=i,c.gain.setValueAtTime(n,t),c.gain.exponentialRampToValueAtTime(6e-4,t+e),o.connect(l),l.connect(c),c.connect(this.s.mus),o.start(t,Math.random()),o.stop(t+e+.02)}beat(t,e){let i=e%16,n=Math.floor(e/16),r=Math.floor(n/8)%4,a=r===2,o=(a?wg:bg)[n%8],l=this.key,c=60/this.bpm/4,h=this.heat,u=n%8===7&&i>=10;(i===0||i===6||i===8||h>1&&i===14)&&(this.v(t,150,.17,"sine",.75,900,42),this.hiss(t,.02,3e3,.1)),(i===4||i===12||u)&&(this.hiss(t,.15,1500,u?.2+(i-10)*.02:.3,"bandpass"),this.v(t,220,.1,"triangle",.25,2e3,130)),(i%2===0||h>1)&&this.hiss(t,i%4===2?.09:.03,7500,i%4===2?.1:.055),e%128===0&&this.hiss(t,1.3,5e3,.15);let d=[0,null,0,12,null,0,7,null,0,null,0,12,null,10,7,5][i];if(d!==null){let g=er(o[0]+l+d-0);this.v(t,g,c*1.5,"sawtooth",.24,760),this.v(t,g,c*1.5,"square",.1,420)}if(i===2||i===5||i===10||i===13&&n%2)for(let g of o[1])this.v(t,er(g+l),c*(i===5?1.9:1.1),"sawtooth",.055,2600);h>0&&i%2===0&&this.v(t,er(o[1][i/2%3]+12+l),c*.9,"square",.022,2400);let f=e%128;if(r===1||a||h>1||r===3&&h>0){for(let[g,v,m]of a?Eg:Sg)if(g===f){let p=this.v(t,er(v+l),c*m*.97,"square",.062,3600),b=this.v(t,er(v+l)*1.005,c*m*.97,"sawtooth",.045,3e3),S=this.s.ctx;if(m>3){let M=S.createOscillator(),I=S.createGain();M.frequency.value=6,I.gain.setValueAtTime(0,t),I.gain.linearRampToValueAtTime(7,t+c*2.5),M.connect(I),I.connect(p.frequency),I.connect(b.frequency),M.start(t),M.stop(t+c*m)}}}}};var Tg={p:[Uint16Array,4,!0],n:[Int8Array,4,!0],c:[Uint8Array,4,!0],m:[Uint8Array,4,!0],u:[Uint16Array,2,!0]},Ag={p:"position",n:"normal",c:"aCol",m:"aMat",u:"uv"};async function Rg(s){let t=await fetch(s);if(!t.ok)throw new Error(`${s}: ${t.status}`);let e=new Uint8Array(await t.arrayBuffer());return e[0]!==31||e[1]!==139?e.buffer:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function Gh(s){let t=await Rg(s),e=new DataView(t).getUint32(0,!0),{parts:i}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),n=4+e,r={};for(let[a,o]of Object.entries(i)){let l=new oe,c=new Float32Array(o.n*3),h=new Uint16Array(t,n+o.a.p[0],o.a.p[1]);for(let u=0;u<o.n;u++)for(let d=0;d<3;d++)c[u*3+d]=o.lo[d]+h[u*4+d]/65535*o.span[d];l.setAttribute("position",new te(c,3));for(let u of["n","c","m","u"])if(o.a[u]){let[d,f,g]=Tg[u];l.setAttribute(Ag[u],new te(new d(t,n+o.a[u][0],o.a[u][1]),f,g))}l.setIndex(new te(new(o.wide?Uint32Array:Uint16Array)(t,n+o.a.i[0],o.a.i[1]),1)),l.computeBoundingSphere(),l.computeBoundingBox(),l.userData=o,r[a]=l}return r}var fa=s=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("Could not load "+s)),i.src=s});var Gi=new C(-.46,.6,.62).normalize(),qt={uFar:{value:null},uFarM:{value:new Yt},uFarOn:{value:0},uTime:{value:0},uCheer:{value:new se(0,0,0,0)},uShade:{value:null},uShadeBox:{value:new se(0,0,1,1)},uHaze:{value:new _t(.5,.66,.84)},uCamW:{value:new Yt}},Cg=`
uniform highp sampler2DShadow uFar; uniform mat4 uFarM; uniform float uFarOn; uniform mat4 uCamW; uniform vec3 uHaze;
float farSun(vec3 vp, vec3 vn){ if(uFarOn<.5) return 1.; vec3 w=(uCamW*vec4(vp,1.)).xyz+(uCamW*vec4(vn,0.)).xyz*.22; vec4 q=uFarM*vec4(w,1.); vec3 p=q.xyz*.5+.5; if(p.x<=0.||p.x>=1.||p.y<=0.||p.y>=1.) return 1.; p.z-=.0009; float t=0.; const float e=.00034;
 t+=texture(uFar,p); t+=texture(uFar,p+vec3(e,e*.4,0.)); t+=texture(uFar,p+vec3(-e*.4,e,0.)); t+=texture(uFar,p+vec3(-e,-e*.4,0.)); t+=texture(uFar,p+vec3(e*.4,-e,0.)); return t*.2; }
`;function ze(s){Object.assign(s.uniforms,{uFar:qt.uFar,uFarM:qt.uFarM,uFarOn:qt.uFarOn,uCamW:qt.uCamW,uHaze:qt.uHaze,uTime:qt.uTime}),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Cg).replace("#include <lights_fragment_begin>",Ct.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= farSun( -vViewPosition, normal );")).replace("#include <fog_fragment>",`{ if(!(gl_FragColor.r+gl_FragColor.g+gl_FragColor.b<1e4)) gl_FragColor.rgb=uHaze*.25; gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(40.)); float hd=length(vViewPosition); vec3 hv=(uCamW*vec4(normalize(-vViewPosition),0.)).xyz; float hz=1.-exp(-max(0.,hd-30.)*.00085); vec3 sunD=vec3(${Gi.toArray().map(t=>t.toFixed(4)).join(",")}); gl_FragColor.rgb=mix(gl_FragColor.rgb,uHaze+vec3(.5,.34,.16)*pow(max(0.,dot(hv,sunD)),6.),hz); }`)}function Wh(s){let t=new En(4,4,He);t.compareFunction=$s,t.minFilter=t.magFilter=Ce;let e=new Me(4,4,{depthTexture:t});s.setRenderTarget(e),s.clear(),s.setRenderTarget(null),qt.uFar.value=t,qt.uFarOn.value=0}var pa=class{constructor(t,e){this.scene=t;let i=this.light=new ds(16769204,5.2);i.castShadow=!0,i.shadow.mapSize.setScalar(e.carShadow);let n=i.shadow.camera;n.left=n.bottom=-24,n.right=n.top=24,n.near=1,n.far=160,i.shadow.bias=-.001,i.shadow.normalBias=.045,i.shadow.radius=2.2,t.add(i,i.target,new us(16771535,14201996,.85))}follow(t){let e=this.light,i=48/e.shadow.mapSize.x;e.target.position.set(Math.round(t.x/i)*i,t.y,Math.round(t.z/i)*i),e.position.copy(e.target.position).addScaledVector(Gi,80),e.target.updateMatrixWorld()}bake(t,e,i){let n=new as(-1,1,1,-1,1,1600),r=i.getCenter(new C);n.position.copy(r).addScaledVector(Gi,800),n.lookAt(r),n.updateMatrixWorld();let a=new C,o=new Je,l=n.matrixWorldInverse;for(let v=0;v<8;v++)o.expandByPoint(a.set(v&1?i.max.x:i.min.x,v&2?i.max.y:i.min.y,v&4?i.max.z:i.min.z).applyMatrix4(l));Object.assign(n,{left:o.min.x,right:o.max.x,bottom:o.min.y,top:o.max.y,near:Math.max(1,-o.max.z-20),far:-o.min.z+20}),n.updateProjectionMatrix();let c=new En(e,e,He);c.compareFunction=$s,c.minFilter=c.magFilter=Ce;let h=new Me(e,e,{depthTexture:c,format:In}),u=[],d=[],f=new si({side:Jt});this.scene.traverse(v=>{if(v.isMesh){if(!v.userData.still){v.visible&&(d.push(v),v.visible=!1);return}u.push([v,v.material]),v.material=v.material.userData.leaf||f}});let g=[t.shadowMap.autoUpdate,this.scene.background];t.shadowMap.autoUpdate=!1,this.scene.background=null,t.setRenderTarget(h),t.clear(),t.render(this.scene,n),t.setRenderTarget(null),[t.shadowMap.autoUpdate,this.scene.background]=g;for(let[v,m]of u)v.material=m;for(let v of d)v.visible=!0;qt.uFar.value=c,qt.uFarM.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),qt.uFarOn.value=1,this.far?.dispose(),this.far=h}};var Vl=["plaster","blocks","rock","grass","asphalt","pavers","planks"],Ig=[1,.3,.42,.11,.26,.2,.34,.5],Gl={uCol:{value:null},uNor:{value:null}};async function qh(s,t=()=>{}){let e=document.createElement("canvas");e.width=e.height=s;let i=e.getContext("2d",{willReadFrequently:!0});for(let[n,r]of[["uCol","col"],["uNor","nor"]]){let a=new Uint8Array(s*s*4*Vl.length);(await Promise.all(Vl.map(c=>fa(`assets/tex/${c}_${r}.webp`).then(h=>(t(),h))))).forEach((c,h)=>{i.drawImage(c,0,0,s,s),a.set(i.getImageData(0,0,s,s).data,h*s*s*4)});let l=new ss(a,s,s,Vl.length);l.format=$e,l.type=pi,r==="col"&&(l.colorSpace=Qt),l.wrapS=l.wrapT=Vs,l.minFilter=fi,l.magFilter=Ce,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,Gl[n].value?.dispose(),Gl[n].value=l}}var ys=`
uniform highp sampler2DArray uCol,uNor; uniform sampler2D uShade; uniform vec4 uShadeBox; varying vec3 vW; varying vec3 vWN;
vec3 mean(float l){ return l<1.5?vec3(.235,.215,.160):l<2.5?vec3(.50,.42,.315):l<3.5?vec3(.29,.24,.18):l<4.5?vec3(.13,.20,.025):l<5.5?vec3(.165,.155,.16):l<6.5?vec3(.24,.16,.10):vec3(.05,.035,.028); }
vec3 detail(vec2 q,float l){ return texture(uCol,vec3(q,l-1.)).rgb; }
vec3 bend(vec3 n,vec2 q,float l,float k){ vec3 t=texture(uNor,vec3(q,l-1.)).xyz*2.-1.; t.xy*=k; vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition); vec2 u=dFdx(q),v=dFdy(q); vec3 p=cross(b,n),r=cross(n,a); vec3 T=p*u.x+r*v.x,B=p*u.y+r*v.y; float m=max(dot(T,T),dot(B,B)); if(m<1e-12) return n; float s=inversesqrt(m); return normalize(T*(t.x*s)+B*(t.y*s)+n*t.z); }
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float cloudy(vec2 p){return vn(p)*.55+vn(p*2.3+7.)*.3+vn(p*5.1+3.)*.15;}
float standing(){ vec2 q=(vW.xz-uShadeBox.xy)/uShadeBox.zw; return (q.x<0.||q.y<0.||q.x>1.||q.y>1.)?1.:mix(1.,texture2D(uShade,q).r,smoothstep(.4,.9,vWN.y)); }
`,_s=()=>({...Gl,uCheer:qt.uCheer,uShade:qt.uShade,uShadeBox:qt.uShadeBox}),Ms=s=>s.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 w=vec4(transformed,1.); vec3 wn=objectNormal;
#ifdef USE_INSTANCING
w=instanceMatrix*w; wn=mat3(instanceMatrix)*wn;
#endif
vW=(modelMatrix*w).xyz; vWN=normalize(mat3(modelMatrix)*wn); }`);function ma({bob:s=!1,tint:t=s,double:e=!1}={}){let i=new Ke({roughness:1,metalness:1,side:e?Jt:wi});return i.onBeforeCompile=n=>{Object.assign(n.uniforms,_s()),ze(n),n.vertexShader=Ms(n.vertexShader).replace("#include <common>",`#include <common>
attribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; varying vec4 vM; varying vec3 vP; varying vec3 vON; uniform float uTime; uniform vec4 uCheer;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=vec4(pow(aCol.rgb,vec3(2.2)),aCol.a); vM=aMat; vP=position; vON=normal;
 #ifdef USE_INSTANCING
 vP+=vec3(instanceMatrix[3][0],instanceMatrix[3][1],instanceMatrix[3][2])*vec3(.37,0.,.61);
 ${s?"float ph=instanceMatrix[3][0]*3.1+instanceMatrix[3][2]*1.7; vec2 cd=vec2(instanceMatrix[3][0],instanceMatrix[3][2])-uCheer.xy; float near=uCheer.z*exp(-dot(cd,cd)/520.), mex=pow(max(0.,sin(instanceMatrix[3][0]*.085-uTime*2.1)),10.); float j=max(0.,sin(uTime*(7.+near*5.)+ph))*(.35+.35*sin(ph*5.)+near*1.5)+mex*1.3; transformed.y+=j*.28; transformed.x+=sin(uTime*3.5+ph)*.05*position.y;":""}
 #endif
 #ifdef USE_INSTANCING_COLOR
 if(aMat.z*12.75>2.5&&aMat.z*12.75<3.5&&aCol.r>.99) vC.rgb=instanceColor;
 #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC; varying vec4 vM; varying vec3 vP; varying vec3 vON;${ys} float lay; vec2 tq;`).replace("#include <color_fragment>",`lay=floor(vM.z*12.75+.5); if(lay>2.5&&lay<3.5&&vC.a>=0.&&${t?"true":"false"}) lay=0.; vec3 an=abs(vON); tq=an.y>.6?vP.xz:an.x>an.z?vP.zy:vP.xy; float sc=${Ig.map((r,a)=>`lay<${a}.5?${r.toFixed(2)}:`).join("")}1.; tq*=sc; vec3 base=vC.rgb; if(lay>.5) base*=mix(vec3(1.),detail(tq,lay)/mean(lay),.85); if(lay>.5&&lay<1.5){ float g=cloudy(vP.xz*.35+vP.y*.23); base*=.86+.26*g; } diffuseColor.rgb=base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(lay>.5) normal=bend(normal,tq,lay,1.);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vC.rgb*vM.w*5.;").replace("#include <aomap_fragment>","float ao=vC.a*standing(); reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*mix(ao,1.,.4);")},i.customProgramCacheKey=()=>"world"+s+t,i}function Xh(s){let t=new Ke({map:s,alphaTest:.42,side:Jt,roughness:.75,metalness:0,envMapIntensity:.75});return t.alphaToCoverage=!0,t.onBeforeCompile=e=>{Object.assign(e.uniforms,_s()),ze(e),e.vertexShader=Ms(e.vertexShader).replace("#include <common>",`#include <common>
attribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=aCol; vec3 o=vec3(0.);
#ifdef USE_INSTANCING
o=vec3(instanceMatrix[3][0],0.,instanceMatrix[3][2]);
#endif
float wp=uTime*1.6+o.x*.13+o.z*.09; transformed+=vec3(sin(wp+position.y*.5),.35*sin(wp*2.3+position.x*2.),cos(wp*.8+position.z*.6))*aMat.w*.11;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;${ys}`).replace("#include <map_fragment>","vec4 L=texture2D(map,vMapUv); diffuseColor.a=L.a; float tn=vC.g*vC.g*1.75; diffuseColor.rgb=L.rgb*tn*(.86+.28*vn(vW.xz*.06));").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <aomap_fragment>",`vec3 sv=normalize((viewMatrix*vec4(${Gi.toArray().map(i=>i.toFixed(4)).join(",")},0.)).xyz); float thru=pow(max(0.,dot(normalize(-vViewPosition),sv)),3.)*.9+.16; reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.2,1.25,.55)*thru*farSun(-vViewPosition,normal)*min(1.,tn); reflectedLight.indirectDiffuse*=min(1.,.35+tn*.8);`)},t.customProgramCacheKey=()=>"leaf",t.userData.leaf=new si({map:s,alphaTest:.5,side:Jt}),t}var Pg=`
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
 gl_FragColor=vec4(c,1.); }`;function Yh(s,t=2048){let e=new de({fragmentShader:Pg,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{sun:{value:Gi},env:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!1}),i=new Ei,n=new yt(new Ie(2,2),e);n.frustumCulled=!1,i.add(n);let r=new rn,a=(c,h)=>{let u=new Me(c,c/2,{type:vi,minFilter:fi,generateMipmaps:!0});return u.texture.mapping=Hs,u.texture.anisotropy=4,e.uniforms.env.value=h,s.setRenderTarget(u),s.render(i,r),s.setRenderTarget(null),u},o=a(t,0),l=a(1024,1);return{background:o.texture,light:l.texture}}function Wl(s,t,e,i,n=[]){let r=new os(s),a=t.background,o;if(i){t.background=e.light,n.forEach(h=>{h.visible=!1});let l=new qs(256,{type:vi}),c=new Ws(.5,2500,l);c.position.copy(i),c.update(s,t),n.forEach(h=>{h.visible=!0}),o=r.fromCubemap(l.texture).texture,t.background=a,l.dispose()}else o=r.fromEquirectangular(e.light).texture;return r.dispose(),o}var ga=[[1500,90],[420,84],[250,52],[200,24],[160,16],[0,15.5],[-120,16.5],[-160,32],[-186,53],[-236,57],[-239,20],[-231,-8],[-246,-34],[-272,-34],[-287,-8],[-287,60],[-318,63],[-356,36],[-371,-44],[-360,-116],[-333,-196],[-350,-300],[-440,-430],[-700,-640],[-1500,-760],[-1500,-1500],[1500,-1500]],va=(s,t)=>{let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Lg=(s,t)=>{let e=Math.floor(s),i=Math.floor(t),n=Fe(s-e),r=Fe(t-i);return(va(e,i)*(1-n)+va(e+1,i)*n)*(1-r)+(va(e,i+1)*(1-n)+va(e+1,i+1)*n)*r},bs=(s,t,e=4)=>{let i=.5,n=0;for(let r=0;r<e;r++)n+=i*Lg(s,t),s=s*2.03+5.3,t=t*2.03+1.7,i*=.5;return n};function ws(s,t){let e=1e9,i=!1;for(let n=0,r=ga.length-1;n<ga.length;r=n++){let[a,o]=ga[r],[l,c]=ga[n],h=l-a,u=c-o,d=Math.max(0,Math.min(1,((s-a)*h+(t-o)*u)/(h*h+u*u)));e=Math.min(e,Math.hypot(s-a-h*d,t-o-u*d)),o>t!=c>t&&s<(l-a)*(t-o)/(c-o)+a&&(i=!i)}return i?e:-e}var $h=(s,t,e,i,n)=>{let r=[];for(let o=e;o<=i+.01;o+=n)r.push(o);let a=n;for(let o=e;o>s;)a*=1.16,o-=a,r.unshift(Math.max(s,o));a=n;for(let o=r[r.length-1];o<t;)a*=1.16,o+=a,r.push(Math.min(t,o));return r},xa=class{constructor(t,e=3){this.track=t,this.xs=$h(-1500,1500,-410,260,e),this.zs=$h(-1400,1500,-330,110,e);let i=this.xs.length,n=this.zs.length;this.h=new Float32Array(i*n),this.mix=new Float32Array(i*n*3),this.knots=[];for(let r=0;r<t.n;r+=8)this.knots.push([t.x[r],t.z[r],Math.min(t.y[r],r*t.step>t.lip-30&&r*t.step<t.land?6:99)]);for(let r=0;r<n;r++)for(let a=0;a<i;a++)this.cell(a,r,r*i+a)}road(t,e){let i=this.track,n=1e9,r=0;for(let o=0;o<i.n;o+=2){let l=(i.x[o]-t)**2+(i.z[o]-e)**2;l<n&&(n=l,r=o)}let a=i.project(t,e,r*i.step);return{dist:Math.sqrt(n),s:a.s,d:a.d}}base(t,e,i){if(i<0){let u=this.isle(t,e);return Math.max(-Math.min(16,1+-i*.22),u)}let n=0,r=0;for(let[u,d,f]of this.knots){let g=(u-t)**2+(d-e)**2,v=1/(g*Math.sqrt(g)+300);n+=v,r+=v*f}r/=n;let a=Math.max(0,-e-235+Math.max(0,-t-150)*.1),o=Math.max(0,t-235),l=Fe((Math.min(a,400)+Math.min(o,300))/260);r+=(bs(t*.018,e*.018)-.46)*(5+22*l)+a*.34*(.55+bs(t*.006+9,e*.006)*1.3)+o*.3*(.4+bs(t*.008+3,e*.008+4)*1.3);let c=r-2;r-=(a*.34*.9+o*.2)*(1-Fe(i/260))*(t<-200||t>240?1:0),r=Math.max(r,3+c*.1);let h=1-Math.abs(bs(t*.0045+2,e*.0045,3)*2-1);return r+=Math.max(0,a-60)*h*h*.3*Fe(i/260),r}isle(t,e){let i=-99;for(let[n,r,a,o]of[[-820,520,210,95],[560,980,260,120],[-280,1180,170,60]]){let l=Math.hypot(t-n,e-r)/a;l<1.15&&(i=Math.max(i,o*(1-l*l)*(.5+bs(t*.011,e*.011,5))-3))}return i}cell(t,e,i){let n=this.xs[t],r=this.zs[e],a=ws(n,r),o=this.track,l=this.base(n,r,a),c=0;if(n>-430&&n<270&&r>-330&&r<120){let h=this.road(n,r),u=h.d>0?o.get("wallR",h.s):o.get("wallL",h.s),d=h.s>o.gallery[0]-10&&h.s<o.gallery[1]+10,f=h.s>o.lip-3&&h.s<o.land+1;if(d&&h.d<0&&(l+=17*Fe((-h.d-u-1)/12)*Fe((h.s-o.gallery[0]+10)/20)*Fe((o.gallery[1]+10-h.s)/20)),a>0&&!f&&(l=Math.max(l,1.6)),a>0&&r>-60&&n>-210&&n<190){let g=Fe((60+r)/22);l=l*(1-g)+2.9*g,c=Fe((70+r)/16)*Fe((n+138)/18)}if(f)Math.abs(h.d)<40&&a<4&&(l=Math.min(l,-3));else{let g=Fe((h.dist-u-2.5)/(a<0?3:15)),v=o.height(h.s,Math.max(-u-2,Math.min(u+2,h.d)))-.45;(a>-2||g<.5)&&(l=v*(1-g)+l*g),h.s>o.town[0]-20&&h.s<o.town[1]+10&&(c=Math.max(c,1-Fe((h.dist-u-6)/10)))}}a>=0&&a<5&&l<6&&(l=l*Fe(a/1.5)+-.8*(1-Fe(a/1.5))),this.h[i]=l,this.mix[i*3]=c,this.mix[i*3+1]=a,this.mix[i*3+2]=bs(n*.03,r*.03)}find(t,e){let i=0,n=t.length-2;for(;i<n;){let r=i+n+1>>1;t[r]<=e?i=r:n=r-1}return i}height(t,e){let i=this.find(this.xs,t),n=this.find(this.zs,e),r=this.xs.length,a=Math.max(0,Math.min(1,(t-this.xs[i])/(this.xs[i+1]-this.xs[i]))),o=Math.max(0,Math.min(1,(e-this.zs[n])/(this.zs[n+1]-this.zs[n]))),l=n*r+i;return(this.h[l]*(1-a)+this.h[l+1]*a)*(1-o)+(this.h[l+r]*(1-a)+this.h[l+r+1]*a)*o}slope(t,e){return Math.hypot(this.height(t+1.5,e)-this.height(t-1.5,e),this.height(t,e+1.5)-this.height(t,e-1.5))/3}};function Zh(s){let{xs:t,zs:e,h:i,mix:n}=s,r=t.length,a=e.length,o=new Float32Array(r*a*3),l=[];for(let d=0;d<a;d++)for(let f=0;f<r;f++){let g=d*r+f;if(o[g*3]=t[f],o[g*3+1]=i[g],o[g*3+2]=e[d],f&&d&&Math.max(i[g],i[g-1],i[g-r],i[g-r-1])>-9){let v=g-r-1,m=g-r,p=g-1;l.push(v,p,m,m,p,g)}}let c=new oe;c.setAttribute("position",new te(o,3)),c.setAttribute("aMix",new te(n,3)),c.setIndex(l),c.computeVertexNormals();let h=new Ke({roughness:.95,metalness:0});h.onBeforeCompile=d=>{Object.assign(d.uniforms,_s()),ze(d),d.vertexShader=Ms(d.vertexShader).replace("#include <common>",`#include <common>
attribute vec3 aMix; varying vec3 vX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vX=aMix;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vX;${ys} float kR; vec2 qr; float kP;`).replace("#include <color_fragment>",`vec3 wn=normalize(vWN), an=abs(wn); float far=smoothstep(60.,260.,length(vViewPosition)); qr=(an.y>.75?vW.xz:an.x>an.z?vW.zy:vW.xy)*.085; vec2 qg=vW.xz*.24; float mac=cloudy(vW.xz*.045), mid=cloudy(vW.xz*.31);
 kR=smoothstep(.80,.66,wn.y+(mid-.5)*.16); float shore=(1.-smoothstep(1.,9.,vX.y+mid*4.))*smoothstep(4.5,1.5,vW.y); kR=max(kR,shore*.9); kP=smoothstep(.45,.55,vX.x+(mid-.5)*.2)*(1.-kR);
 vec3 gr=detail(qg,4.); gr=mix(gr,detail(qg*.19,4.),.45); gr*=mix(vec3(.86,.92,.80),vec3(1.5,1.22,1.1),smoothstep(.35,.7,mac)); gr=mix(gr,vec3(.10,.13,.045),far*.45); vec3 bare=detail(vW.xz*.16,3.)*vec3(1.05,.86,.62); gr=mix(gr,bare,smoothstep(.66,.78,mid*.6+mac*.45)*.7);
 vec3 rk=mix(detail(qr,3.),detail(qr*.31+.4,3.),.45)*vec3(1.32,1.16,1.)*(.8+.45*mac); rk*=mix(1.,.55,smoothstep(1.3,.2,vW.y)); vec3 pv=detail(vW.xz*.20,6.)*vec3(1.75,1.75,1.75)*(.85+.3*mid);
 diffuseColor.rgb=mix(mix(gr,rk,kR),pv,kP);`).replace("#include <normal_fragment_maps>","normal=kP>.5?bend(normal,vW.xz*.20,6.,1.):kR>.5?bend(normal,qr,3.,1.5):bend(normal,qg,4.,.8);").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=standing(); reflectedLight.indirectSpecular*=standing()*.5;")},h.customProgramCacheKey=()=>"land";let u=new yt(c,h);return u.receiveShadow=!0,u.userData.still=!0,u}function Dg(s,t){let i=new Float32Array(262144);for(let r=0;r<512;r++)for(let a=0;a<512;a++)i[r*512+a]=s.height(t.x+(a+.5)/512*t.z,t.y+(r+.5)/512*t.w);let n=new Tn(i,512,512,In,He);return n.minFilter=n.magFilter=Ce,n.needsUpdate=!0,n}function Jh(s,t){let e=new se(-470,-360,800,800),i=new Ie(6e3,6e3,1,1);i.rotateX(-Math.PI/2);let n=new de({transparent:!1,uniforms:{...qt,uSky:{value:t},uFloor:{value:Dg(s,e)},uBox:{value:e},uSun:{value:Gi}},vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vW; uniform sampler2D uSky,uFloor; uniform vec4 uBox; uniform vec3 uSun,uHaze; uniform float uTime,uFarOn; uniform highp sampler2DShadow uFar; uniform mat4 uFarM;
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
 float hz=1.-exp(-max(0.,dist-30.)*.00085); o=mix(o,uHaze+vec3(.5,.34,.16)*pow(max(0.,dot(-V,uSun)),6.),hz); gl_FragColor=vec4(o,1.); }`}),r=new yt(i,n);return r.frustumCulled=!1,r.renderOrder=-1,r}var Kh=s=>{let t=parseInt(s.slice(1),16);return[t>>16,t>>8&255,t&255].map(e=>e)},nr=class{constructor(t){this.t=t,this.p=[],this.c=[],this.m=[],this.i=[],this.u=[]}run(t,e,i,n,r=!1){let a=null,o=Math.max(1,Math.round((e-t)/i));for(let l=0;l<=o;l++){let c=t+(e-t)*l/o,h=n(c,l);if(!h){a=null;continue}let u=this.p.length/3;for(let[d,f,g,v=0,m=.85,p=0]of h){let b=this.t.point(c,d);this.p.push(b.x,b.y+f,b.z),this.c.push(...Kh(g),255),this.m.push(m*255,p*255,v*20,0)}if(a!==null)for(let d=0;d<h.length-1;d++){let f=a+d,g=u+d;r?this.i.push(f,g,f+1,f+1,g,g+1):this.i.push(f,f+1,g,f+1,g+1,g)}a=u}return this}mesh(t){let e=new oe;e.setAttribute("position",new Ht(this.p,3)),e.setAttribute("aCol",new te(new Uint8Array(this.c),4,!0)),e.setAttribute("aMat",new te(new Uint8Array(this.m),4,!0)),e.setIndex(this.i);let i=e.toNonIndexed();i.computeVertexNormals();let n=new yt(i,t);return n.receiveShadow=!0,n.userData.still=!0,n}};function Ug(s){let t=new Ke({roughness:.9,metalness:0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,_s(),{uStart:{value:s.start},uLip:{value:s.lip},uLand:{value:s.land}}),ze(e),e.vertexShader=Ms(e.vertexShader).replace("#include <common>",`#include <common>
attribute vec4 aR; varying vec4 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vR; uniform float uStart,uLip,uLand;${ys} float rub, pnt; float box(float a,float b,float x,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`).replace("#include <color_fragment>",`float d=vR.y, S=vR.x, hw=vR.w; vec2 q=vW.xz*.27; float n1=cloudy(vW.xz*.11), n2=cloudy(vW.xz*.9); vec3 a=detail(q,5.); a=mix(a,detail(q*.27+.3,5.),.4); a*=vec3(.66,.67,.70)*(.82+.36*n1);
 float pat=step(.62,vn(vec2(floor(S/17.)*3.7,1.3)))*step(.5,vn(vec2(floor(S/17.)*9.1,4.)))*box(-hw*.9,-.6,d,.02); a*=1.-.16*pat; rub=exp(-pow((d-vR.z)/2.3,2.))*(.62+.5*n2); float t1=exp(-pow((d-vR.z-.85)/.34,2.))+exp(-pow((d-vR.z+.85)/.34,2.)); a*=1.-.44*rub-.16*min(1.,t1)*n2;
 float fw=fwidth(d), w=max(.012,fw*.6), ed=abs(d); pnt=box(hw-.38,hw-.20,ed,w); float ds=S-uStart; float fs=max(.02,fwidth(S)*.6);
 if(abs(ds)<1.25){ vec2 c=floor(vec2(d,ds)/.62+.0001); pnt=max(pnt*0.,mod(c.x+c.y,2.)); a=mix(a,vec3(.018),.9); }
 float gr=(-ds-4.4)/5.2, gi=floor(gr); if(gr>0.&&gr<8.){ float side=mod(gi,2.)<.5?-3.3:3.3, gx=abs(d-side), gs=fract(gr)*5.2; pnt=max(pnt,box(.0,.13,gs,fs*.6)*step(gx,1.25)); pnt=max(pnt,box(1.12,1.25,gx,w)*step(gs,1.6)); }
 float jl=uLip-S; if(jl>2.&&jl<19.){ float v=fract((jl+ed*.8)/6.5); pnt=max(pnt,box(.0,.30,v,fs*.2)*step(ed,hw-1.2)*.9); }
 if(jl>-.2&&jl<1.3){ pnt=mod(floor(d/.9)+step(.65,jl),2.); a=vec3(.02); }
 float wear=smoothstep(.15,.55,n2*.65+n1*.35)*(1.-.55*rub); vec3 pc=(jl>-.2&&jl<19.)?vec3(1.,.55,.05):vec3(.82,.81,.77); diffuseColor.rgb=mix(a,pc*.82,pnt*mix(.55,1.,wear));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86-.26*rub,.5,pnt*.6);").replace("#include <normal_fragment_maps>","normal=bend(normal,q,5.,.9*(1.-.5*pnt));").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=standing(); reflectedLight.indirectSpecular*=standing()*.75;")},t.customProgramCacheKey=()=>"asphalt",t}function Ng(s){let t=[],e=[],i=[],r=-1,a=s.n*1;for(let c=0;c<=a;c++){let h=c*s.step,u=s.mod(h);if(u>s.lip+.01&&u<s.land-.01){r=-1;continue}let f=s.get("half",h),g=t.length/3;for(let v=0;v<=10;v++){let m=f*(v/10*2-1),p=s.point(h,m);t.push(p.x,p.y,p.z),e.push(h,m,s.get("line",h),f)}if(r>=0)for(let v=0;v<10;v++){let m=r+v,p=g+v;i.push(m,m+1,p,m+1,p+1,p)}r=g}let o=new oe;o.setAttribute("position",new Ht(t,3)),o.setAttribute("aR",new Ht(e,4)),o.setIndex(i),o.computeVertexNormals();let l=new yt(o,Ug(s));return l.receiveShadow=!0,l.userData.still=!0,l}var ql=[["#0f4fb5","#fff","BRISA"],["#e3122c","#fff","VELOCE"],["#ffc21a","#151515","PORTO SOLE"],["#0d8a5f","#fff","LIMONATA"],["#151515","#ffc21a","KERB KINGS"],["#f6f1e4","#d3262f","GELATI NOVE"],["#6a2bb8","#fff","NOTTE FM"],["#ff6a1a","#fff","TURBO TORTA"]];function jh(){let s=document.createElement("canvas");s.width=1024,s.height=1024;let t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle",ql.forEach(([i,n,r],a)=>{let o=a*128;t.fillStyle=i,t.fillRect(0,o,1024,128),t.fillStyle=n,t.globalAlpha=.16;for(let c=-1;c<9;c++)t.beginPath(),t.moveTo(c*130,o+128),t.lineTo(c*130+50,o+128),t.lineTo(c*130+120,o),t.lineTo(c*130+70,o),t.fill();t.globalAlpha=1;let l=104;do t.font=`italic 900 ${l}px "Barlow Condensed", sans-serif`,l-=4;while(t.measureText(r).width>400);t.fillText(r,256,o+70),t.fillText(r,768,o+70)});let e=new Te(s);return e.colorSpace=Qt,e.anisotropy=8,e}var Oe=s=>{let t=new Ke(s);return t.onBeforeCompile=ze,t.customProgramCacheKey=()=>"plain"+Object.keys(s).join(),t};function Fg(s,t,e){let i=[],n=[],r=[];for(let[l,c,h,u=.1,d=.82,f=0]of e)for(let g=l,v=0;g<c-4;g+=9,v++)for(let m=0;m<3;m++){let p=(v*5+(h>0?3:0))%ql.length,b=i.length/3;for(let S of[m,m+1]){let M=g+S*3,I=h*((h>0?s.get("wallR",M):s.get("wallL",M))-.03+f),T=s.point(M,I);for(let A of[u,u+d]){i.push(T.x,T.y+A,T.z);let N=h>0?1-S/3:S/3;n.push(N,1-(p+(A>u?.02:.98))/ql.length)}}h>0?r.push(b,b+1,b+2,b+1,b+3,b+2):r.push(b,b+2,b+1,b+1,b+2,b+3)}let a=new oe;a.setAttribute("position",new Ht(i,3)),a.setAttribute("uv",new Ht(n,2)),a.setIndex(r),a.computeVertexNormals();let o=new yt(a,Oe({map:t,roughness:.5,side:Jt}));return o.receiveShadow=!0,o.userData.still=!0,o}function zg(s,t){let e=new nr(s);for(let i of[-1,1])for(let n=0;n<s.n;n++){let r=n*s.step,a=r+s.step/2;if(a>s.lip-46&&a<s.land+26||a>s.start-60&&a<s.start+40||Math.max(...[-10,0,10].map(d=>Math.abs(s.get("curve",a+d))))<.0085)continue;let l=n%2?"#d81e2c":"#f4f1ea",c=s.get("half",r),h=s.get("half",r+s.step),u=d=>{let f=d?h:c,g=[[f-.02,.012],[f+.34,.085],[f+.8,.05],[f+1,-.06]].map(([v,m])=>[v*i,m,l,1,.6]);return i>0?g:g.reverse()};e.run(r,r+s.step,s.step,(d,f)=>u(f))}return e.mesh(t)}var Ri=(s,t,e)=>{let i=s.mod(t);return i<196||i>s.len-112||i>s.lip-46&&i<s.lip||i>s.land&&i<s.land+34?"wall":i>s.gallery[0]-10&&i<s.gallery[1]+10?"gallery":i>s.lip-1&&i<s.land+1?null:i>s.town[0]&&i<s.town[1]?"stone":"armco"};function Og(s,t){let e=new nr(s),i=n=>{let r=Ri(s,n,1);return r==="armco"?["#8f9c4c",4,.95]:r==="stone"?["#a8927c",6,.9]:["#a79e92",6,.9]};for(let n=0;n<s.n;n++){let r=n*s.step;if(!Ri(s,r+1,1))continue;let[a,o,l]=i(r+1),c=a==="#8f9c4c"?"#7d8f3c":a;for(let h of[-1,1])e.run(r,r+s.step,s.step,u=>{let d=s.get("half",u),f=h>0?s.get("wallR",u):s.get("wallL",u),g=[[d-.1,-.03],[d+.9,-.05],[(d+f)/2+.4,-.02],[f+.9,0],[f+2.6,-.5]].map(([v,m])=>[v*h,m,c,o,l]);return h>0?g:g.reverse()})}return e.mesh(t)}function kg(s,t){let e=new nr(s),i=(u,d,f,g,v,m,p,b=m,S=0)=>{e.run(u,d,2,M=>{let I=(f>0?s.get("wallR",M):s.get("wallL",M))+S,T=[[I,-.5,m,p],[I,g,m,p],[I,g,b,p],[I+v,g,b,p],[I+v,g,m,p],[I+v,-2.5,m,p]].map(([A,...N])=>[A*f,...N]);return f>0?T:T.reverse()})},n=0,r=[Ri(s,1,1)];for(let u=1;u<=s.n;u++){let d=u===s.n?"end":Ri(s,u*s.step+1,1);if(d===r[0])continue;let f=n*s.step,g=u*s.step;if(r[0]==="wall")for(let v of[-1,1])i(f,g,v,1.05,.42,"#d8d4ca",1,"#e8e4da");if(r[0]==="stone")for(let v of[-1,1])i(f,g,v,.95,.5,"#e0d0b4",2,"#efe4cf");n=u,r=[d]}let a=s,[o,l]=a.gallery;i(o-10,l+10,-1,6.4,1.2,"#cdbb9c",2);let c=u=>a.get("wallR",u),h=u=>a.get("wallL",u);i(o-10,l+10,1,.85,.5,"#e0d0b4",2,"#efe4cf"),e.run(o-2,l+2,2,u=>[[c(u)-.1,7,"#d9c8aa",2],[c(u)+1.7,7,"#d9c8aa",2],[c(u)+1.7,5.7,"#cdbb9c",2],[c(u)-.1,5.7,"#cdbb9c",2],[c(u)-.1,7,"#cdbb9c",2]]);for(let u=o-2;u<l-2;u+=7.2){let d=u+3.7;e.run(u,d,1.85,f=>[[-h(f)-.1,6,"#cfc0a6",1],[c(f)+.1,6,"#cfc0a6",1]],!0),e.run(u,d,1.85,f=>[[-h(f)-1.2,7,"#c9b998",1],[c(f)+.1,6.9,"#c9b998",1]]);for(let[f,g]of[[u,!1],[d,!0]])ir(e,f,[[-h(f)-.1,6],[c(f)+.1,6],[c(f)+.1,6.95],[-h(f)-.1,6.95]],"#cfc0a6",1,g)}for(let u=o-1;u<l;u+=7.2){e.run(u,u+1.3,1.3,d=>[[c(d)+.1,-.4,"#d9c8aa",2],[c(d)+.1,6,"#d9c8aa",2]],!0),e.run(u,u+1.3,1.3,d=>[[c(d)+1.5,6,"#d9c8aa",2],[c(d)+1.5,-3,"#d9c8aa",2]],!0);for(let[d,f]of[[u,!1],[u+1.3,!0]])ir(e,d,[[c(d)+.1,-.4],[c(d)+1.5,-.4],[c(d)+1.5,6],[c(d)+.1,6]],"#d9c8aa",2,f)}for(let[u,d]of[[o-2,!1],[l+2,!0]])ir(e,u,[[-h(u)-2.6,-1],[-h(u),-1],[-h(u),7.4],[-h(u)-2.6,7.4]],"#cdbb9c",2,d),ir(e,u,[[-h(u)-.1,5.7],[c(u)+1.7,5.7],[c(u)+1.7,7.5],[-h(u)-.1,7.5]],"#d9c8aa",2,d);for(let[u,d]of[[a.lip,!0],[a.land,!1]]){let f=-h(u)-.5,g=c(u)+.5;ir(e,u,[[f,-14],[g,-14],[g,-.02],[f,-.02]],"#d8c6a6",2,d)}for(let u of[-1,1])for(let[d,f]of[[a.lip-30,a.lip],[a.land,a.land+26]])e.run(d,f,2,g=>{let v=(u>0?c(g):h(g))+.44,m=[[v,1,"#d8c6a6",2],[v,-13,"#d8c6a6",2]].map(([p,...b])=>[p*u,...b]);return u>0?m:m.reverse()});return e.mesh(t)}function ir(s,t,e,i,n,r){let a=s.p.length/3;for(let[o,l]of e){let c=s.t.point(t,o);s.p.push(c.x,s.t.get("y",t)+l,c.z),s.c.push(...Kh(i),255),s.m.push(220,0,n*20,0)}r?s.i.push(a,a+1,a+2,a,a+2,a+3):s.i.push(a,a+2,a+1,a,a+3,a+2)}function Bg(s){return new de({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:s},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;uniform float uTime;void main(){float x=abs(vUv.x-.5)*2.;float n=max(1.,floor(1.));float v=fract(vUv.y*3.+x*.75*1.-uTime*2.4);float c=smoothstep(.0,.05,v)*(1.-smoothstep(.42,.48,v));float e=smoothstep(1.,.93,x)*smoothstep(0.,.03,vUv.y)*smoothstep(1.,.97,vUv.y);float rim=(1.-smoothstep(.90,.97,x)*1.)*e;float edge=smoothstep(.86,.90,x)*e;vec3 k=mix(vec3(.03,.06,.10),mix(vec3(.05,1.1,2.6),vec3(.5,2.6,3.2),c*(1.-x*.5)),max(c*.95,0.));k=mix(k,vec3(.3,2.2,3.),edge);gl_FragColor=vec4(k,e*.95);}"})}function Hg(s,t){let e=[],i=[],n=[];for(let l of s.pads){let h=Math.min(l.w,s.get("half",l.s)-.5),u=l.w>6?4:1;for(let d=0;d<u;d++){let f=l.d-h+2*h*d/u+.1,g=l.d-h+2*h*(d+1)/u-.1,v=e.length/3;for(let m=0;m<=5;m++)for(let[p,b]of[[f,0],[g,1]]){let S=s.point(l.s+(m/5-.5)*l.len,p);e.push(S.x,S.y+.03,S.z),i.push(b,m/5)}for(let m=0;m<5;m++){let p=v+m*2;n.push(p,p+1,p+2,p+1,p+3,p+2)}}}let r=new oe;r.setAttribute("position",new Ht(e,3)),r.setAttribute("uv",new Ht(i,2)),r.setIndex(n);let a=Bg(t);a.side=Jt;let o=new yt(r,a);return o.renderOrder=2,o}function Qh(s,t,e,i){let n=new pe,r=s.len;return n.add(Ng(s),Og(s,t),zg(s,t),kg(s,t),Hg(s,i)),n.add(Fg(s,e,[[4,192,1],[4,192,-1],[r-108,r-3,1],[r-108,r-3,-1],[s.lip-44,s.lip-3,1],[s.lip-44,s.lip-3,-1],[s.land+2,s.land+32,1],[s.land+2,s.land+32,-1]])),n}var ya=["#e3122c","#1565ff","#ffc21a","#12a150","#ff7a1a","#ffffff","#7b3fe4","#16c3d8","#ff4fa0","#22252c"].map(s=>new _t(s)),_a=class{constructor(t,e,i,n,r){Object.assign(this,{track:t,land:e,models:i,mats:n,amount:r}),this.rnd=Ol(77),this.list={},this.solid=[],this.spots=[],this.group=new pe}put(t,e,i,n,r=0,a=1,o=null,l=0){let c=new Yt().compose(new C(e,i,n),new Si().setFromEuler(new ni(l,r,0,"YXZ")),Array.isArray(a)?new C(...a):new C(a,a,a));(this.list[t]||=[]).push({m:c,x:e,z:n,color:o})}road(t,e){let i=this.land.road(t,e);return{...i,edge:i.dist-(i.d>0?this.track.get("wallR",i.s):this.track.get("wallL",i.s))}}free(t,e,i){return this.solid.every(n=>Math.hypot(n[0]-t,n[1]-e)>n[2]+i)}take(t,e,i,n=.5){this.solid.push([t,e,i]),this.spots.push([t,e,i*1.15,n])}home(t,e,i,n=null,r=!1){let a=n??Math.floor(this.rnd()*5),o=[5.6,5.2,6.9,5.4,6.2][a];if(!this.free(t,e,o)||this.road(t,e).edge<o-(r?1.6:0)||ws(t,e)<o+1)return!1;let l=1e9,c=-1e9;for(let[h,u]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let d=this.land.height(t+h*o*.75,e+u*o*.75);l=Math.min(l,d),c=Math.max(c,d)}return c-l>5.2?!1:(this.put("house_"+a,t,Math.max(l+.05,c-1.3),e,i),this.take(t,e,o,.35),!0)}town(){let t=this.track,[e,i]=t.town;for(let n of[-1,1])for(let r=e-6;r<i+4;r+=1.5)for(let a of[Math.floor(this.rnd()*5)]){let o=[4.4,4.4,4.9,4.4,4.9][a],l=n>0?t.get("wallR",r):t.get("wallL",r),c=t.point(r,n*(l+o+1.3));this.home(c.x,c.z,Math.atan2(-c.tx*0+c.tz*n,-c.tx*n),a,!0)}for(let n=0;n<1500;n++){let r=20+this.rnd()*260,a=-285+this.rnd()*250;if(this.road(r,a).edge<7)continue;let o=this.road(r,a);this.home(r,a,Math.round((t.yaw(o.s)+(o.d>0?-1:1)*Math.PI/2)/.26)*.26)}for(let n=-150;n<130;n+=3)this.home(n,-42-this.rnd()*4,0);for(let n=0;n<260;n++)this.home(-215+this.rnd()*330,-62-this.rnd()*60,(this.rnd()-.5)*.3)}landmarks(){let t=this.land;this.take(92,-98,11,.3),this.put("church",92,t.height(92,-98)+.4,-98,.25),this.take(-352,42,5,.3);let e=-338,i=50;this.put("lighthouse",e,t.height(e,i),i);let n=this.track.point(this.track.start+1.2,0);this.put("gantry",n.x,n.y,n.z,this.track.yaw(this.track.start));for(let[r,a,o,l,c]of[[-60,120,1,46,0],[150,150,1.1,70,2],[-210,130,.9,38,4],[-420,-20,1.15,60,7],[40,-330,1.2,120,8],[-180,-60,.95,64,3]])this.put("balloon",r,l,a,c,o,ya[c]);for(let[r,a,o]of[[-256,12,2.7],[-270,2,2.9],[-262,-16,1.1],[-246,-8,2.8],[-262,92,1.2],[-214,110,2.1],[-120,62,1.5],[-60,90,1.9],[10,58,1.2],[70,84,2.2],[120,52,1.7],[-30,150,.6],[180,120,2.4],[-330,120,1],[-420,40,.3],[-440,-90,.1]])this.put("yacht",r,-.05,a,o,1);this.yachts=this.list.yacht.map((r,a)=>({x:r.x,z:r.z,yaw:[2.7,2.9,1.1,2.8,1.2,2.1,1.5,1.9,1.2,2.2,1.7,.6,2.4,1,.3,.1][a]})),delete this.list.yacht}paddock(){let t=this.track,e=this.amount;for(let i of[-52,-24,4,32]){let n=t.near(i,0),r=t.get("wallL",n),a=-r-1.2;this.put("stand",i,2.95,a),this.take(i,a-4,9,.35),this.take(i-7,a-4,6,.4),this.take(i+7,a-4,6,.4);for(let o=0;o<8;o++)for(let l=0;l<37;l++)this.rnd()<.74*e&&this.put("fan_"+Math.floor(this.rnd()*3),i-11.5+l*.62,2.95+1.3+o*.55-.15,a-o*.95-.35,(this.rnd()-.5)*.7,.92+this.rnd()*.14,ya[Math.floor(this.rnd()*10)])}for(let i=-112;i<130;i+=15){let n=t.near(i,0),r=t.point(n,t.get("wallR",n)+2).z;this.put("palm_"+Math.abs(i)%2,i,2.7,r,this.rnd()*6,.95+this.rnd()*.2),this.spots.push([i,r,1.3,.5]),this.put("lamp",i+7.5,2.9,r+.4,Math.PI),i%2&&this.put("parasol",i+3.8,2.9,r+1.2,this.rnd()*3,1,ya[Math.floor(this.rnd()*5)])}for(let[i,n,r]of[[60,190,-1],[t.len-105,t.len-4,-1],[20,190,1],[t.land+4,t.land+60,1],[t.land+4,t.land+60,-1],[t.lip-44,t.lip-4,-1],[t.town[0],t.town[1],1],[t.town[0],t.town[1],-1]])for(let a=i;a<n;a+=.9){if(this.rnd()>.34*e)continue;let o=r>0?t.get("wallR",a):t.get("wallL",a),l=r*(o+1+this.rnd()*(a>380&&a<620?.15:.7)),c=t.point(a,l);!this.free(c.x,c.z,.2)&&a<200||this.put("fan_"+Math.floor(this.rnd()*3),c.x,c.y-.05,c.z,Math.atan2(-c.tz*-r,c.tx*-r)+(this.rnd()-.5)*.6,.92+this.rnd()*.14,ya[Math.floor(this.rnd()*10)])}}barriers(){let t=this.track;for(let e of[-1,1])for(let i=0;i<t.len;i+=4){if(Ri(t,i+2,e)!=="armco"||Ri(t,i+4,e)!=="armco"||Ri(t,i,e)!=="armco")continue;let n=e>0?t.get("wallR",i+2):t.get("wallL",i+2),r=t.point(i+2,e*(n+.12)),a=t.point(i,e*n),o=t.point(i+4,e*(e>0?t.get("wallR",i+4):t.get("wallL",i+4))),l=Math.atan2(-(o.z-a.z),o.x-a.x)+(e>0?0:Math.PI),c=Math.hypot(o.x-a.x,o.z-a.z);this.put("armco",r.x,r.y-.05,r.z,l+Math.PI*0,[c/4*1.01,1,1]),t.get("curve",i-4)*-e>.016&&i%8}for(let e of[-1,1])for(let i=200;i<t.lip-60;i+=3.2){if(t.get("curve",i-6)*e>-.0165||Ri(t,i,e)==="gallery")continue;let r=e>0?t.get("wallR",i):t.get("wallL",i),a=t.point(i,e*(r-.18));this.put("tyres",a.x,a.y-.03,a.z,Math.atan2(-a.tz,a.tx))}}green(){let t=this.land,e=this.rnd,i=(n,r,a)=>this.free(n,r,a)&&ws(n,r)>4;for(let n=0;n<2600;n++){let r=-400+e()*700,a=-460+e()*500;if(this.road(r,a).edge<4.5||!i(r,a,2.2)||t.slope(r,a)>.75||a>-58&&r>-112&&r<190)continue;let l=r>10&&a>-260,c=e();if(c<(l?.1:.34))this.put("pine_"+n%2,r,t.height(r,a)-.2,a,e()*6.28,.8+e()*.55),this.take(r,a,2.6,.45);else if(c<.42)this.put("cypress_"+n%2,r,t.height(r,a)-.1,a,e()*6.28,.75+e()*.5),this.take(r,a,1.3,.4);else if(c<.72){let h=.7+e()*1.1;this.put("bush_"+(e()<.26?1:0),r,t.height(r,a)-.1,a,e()*6.28,h),this.spots.push([r,a,1.3*h,.45])}}for(let[n,r,a]of[[640,800,1],[900,1010,-1]])for(let o=n;o<r;o+=8.5){let l=this.track,c=l.point(o,a*((a>0?l.get("wallR",o):l.get("wallL",o))+3.4));this.road(c.x,c.z).edge<2||!this.free(c.x,c.z,1)||(this.put("cypress_"+Math.round(o)%2,c.x,t.height(c.x,c.z)-.1,c.z,e()*6,.85+e()*.3),this.take(c.x,c.z,1.3,.4))}{let n=this.track,[r,a]=n.gallery;for(let o=r-8;o<a+8;o+=2.1){let l=n.point(o,-(n.get("wallL",o)+.5)),c=n.point(o,n.get("wallR",o)+.9);e()<.75&&this.put(e()<.6?"bush_1":"bush_0",l.x,l.y+6.3,l.z,e()*6,.75+e()*.5),e()<.35&&this.put("bush_1",c.x,c.y+6.9,c.z,e()*6,.55+e()*.3)}}for(let n=0;n<420;n++){let r=-236+e()*120,a=-60+e()*86;if(this.road(r,a).edge<2.5||!i(r,a,1))continue;let l=e(),c=.6+e();this.put(l<.3?"bush_1":"bush_0",r,t.height(r,a)-.1,a,e()*6,c),this.spots.push([r,a,1.3*c,.45])}for(let n=0;n<5200*this.amount;n++){let r=this.track,a=e()*r.len,o=e()<.5?-1:1,l=o>0?r.get("wallR",a):r.get("wallL",a);if(Ri(r,a,o)!=="armco")continue;let c=e()<.35,h=r.get("half",a),u=c?h+1.5+e()*Math.max(0,l-h-2.2):l+.6+e()**2*9,d=r.point(a,o*u),f=u>l+1?t.height(d.x,d.z):d.y;if(ws(d.x,d.z)<2||!this.free(d.x,d.z,.3))continue;let g=e();!c&&g<.12?this.put("bush_"+(e()<.4?1:0),d.x,f-.1,d.z,e()*6,.45+e()*.6):this.put("tuft_0",d.x,f-.06,d.z,e()*6,(c?.38:.7)+e()*.5)}for(let n=0;n<1500;n++){let r=-400+e()*660,a=-300+e()*400,o=ws(r,a);if(o<-7||o>3.5||this.road(r,a).edge<3||a>0&&r>-150&&r<165&&o>-.5)continue;let l=.7+e()**3*3.2;this.put("rock_"+n%3,r,t.height(r,a)*.5-.1,a,e()*6,[l,l*(.7+e()*.5),l],null,e()*.5)}}build(){this.landmarks(),this.paddock(),this.town(),this.barriers(),this.green();for(let[t,e]of Object.entries(this.list))for(let i of[t,t+"_leaf"]){let n=this.models[i];if(!n)continue;let r={};for(let o of e)(r[`${Math.floor(o.x/130)},${Math.floor(o.z/130)}`]||=[]).push(o);let a=i.endsWith("_leaf")?this.mats.leaf:t.startsWith("fan")?this.mats.fan:t==="balloon"||t==="parasol"?this.mats.tint:this.mats.world;for(let o of Object.values(r)){let l=new Ti(n,a,o.length);o.forEach((h,u)=>{l.setMatrixAt(u,h.m),h.color&&l.setColorAt(u,h.color)}),l.computeBoundingSphere(),l.receiveShadow=!0,l.userData.still=t!=="balloon",l.userData.small=/tuft|fan|rock|bush|parasol/.test(t),this.group.add(l);let c=this.models[i+"_far"];if(c){let h=new Ti(c,a,o.length);h.instanceMatrix=l.instanceMatrix,h.boundingSphere=l.boundingSphere,h.receiveShadow=!0,h.visible=!1,l.userData.twin=h,this.group.add(h)}}}return this.shade(),this.group}shade(){let e=document.createElement("canvas");e.width=e.height=1024;let i=e.getContext("2d"),n=qt.uShadeBox.value.set(-410,-330,680,680),r=1024/n.z;i.fillStyle="#fff",i.fillRect(0,0,1024,1024);for(let[o,l,c,h]of this.spots){let u=(o-n.x)*r,d=(l-n.y)*r,f=(c+2)*r,g=i.createRadialGradient(u,d,f*.25,u,d,f);g.addColorStop(0,`rgba(0,0,0,${1-h})`),g.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=g,i.fillRect(u-f,d-f,2*f,2*f)}let a=new Te(e);a.flipY=!1,qt.uShade.value=a}};var tu={low:{scale:.75,msaa:0,glow:4,tex:512,far:2048,carShadow:1024,crowd:.25,step:5,sky:1024,small:110,detail:-45,far3d:9},medium:{scale:1,msaa:2,glow:5,tex:512,far:4096,carShadow:1024,crowd:.7,step:3.5,sky:2048,small:230,detail:30,far3d:18},high:{scale:1,msaa:4,glow:5,tex:1024,far:4096,carShadow:2048,crowd:1,step:3,sky:2048,small:420,detail:75,far3d:28}},sr=()=>new Promise(s=>setTimeout(s,0));async function eu(s,t,e,i){Wh(s);let n=new Ei;qt.uShade.value=new Tn(new Uint8Array([255,255,255,255]),1,1),qt.uShade.value.needsUpdate=!0;let r=0,a=y=>{r++,i(Math.min(.97,r/27),y)},[o,l,c]=await Promise.all([["world","Building the harbour"],["cars","Warming up engines"],["drivers","Waking the drivers"]].map(([y,R])=>Gh(`assets/${y}.bin.gz`).then(k=>(a(R),k))));await qh(e.tex,()=>a("Laying the track"));let h=await fa("assets/tex/leaves.webp"),u=new Ue(h);u.colorSpace=Qt,u.anisotropy=4,u.flipY=!1,u.needsUpdate=!0,a("Planting pines"),await sr();let d=Yh(s,e.sky);n.background=d.background,n.environment=Wl(s,n,d),a("Waiting for good weather"),await sr();let f=new xa(t,e.step),g=Zh(f);n.add(g),a("Raising the cliffs"),await sr();let v={world:ma(),fan:ma({bob:!0}),tint:ma({tint:!0}),leaf:Xh(u)},m=Jh(f,d.background);n.add(m,Qh(t,v.world,jh(),qt.uTime)),a("Painting kerbs"),await sr();let p=new _a(t,f,o,v,e.crowd),b=p.build();n.add(b),a("Letting the crowd in"),await sr();let S=new pa(n,e);S.bake(s,e.far,new Je(new C(-420,-4,-330),new C(290,60,110)));let M=t.point(t.start,0),I=Wl(s,n,d,new C(M.x,M.y+2.2,M.z));n.environment=I,n.environmentIntensity=1.3,a("Lighting up");let T=b.children.filter(y=>y.userData.small),A=new C,N=b.children.filter(y=>y.userData.twin),w=b.children.filter(y=>y.userData.still===!1);return{yachts:p.yachts,scene:n,sun:S,sky:d,cars:l,folk:c,world:o,mats:v,land:f,things:b,update(y,R){qt.uTime.value=y,qt.uCamW.value.copy(R.matrixWorld),w.forEach((k,z)=>{k.position.y=Math.sin(y*.25+z)*1.6});for(let k of N){let z=A.copy(k.boundingSphere.center).distanceTo(R.position)<e.detail+k.boundingSphere.radius;k.visible=z,k.userData.twin.visible=!z}for(let k of T)k.visible=A.copy(k.boundingSphere.center).distanceTo(R.position)<e.small+k.boundingSphere.radius*.5}}}var Vg="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Xl=(s,t)=>new de({vertexShader:Vg,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Gg="varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float cut;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.);vec3 s=min(texture2D(t,vUv+o*px).rgb,vec3(5.));if(cut>0.){float l=max(s.r,max(s.g,s.b));s*=smoothstep(cut,cut+1.6,l);}c+=s;}gl_FragColor=vec4(c*.25,1.);}",Wg="varying vec2 vUv;uniform sampler2D t;uniform sampler2D b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(t,vUv+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}",qg=`varying vec2 vUv;uniform sampler2D t,glow;uniform float speed,punch,time,asp,expo,fade;uniform vec2 mid;
vec3 film(vec3 x){ x*=expo; const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777); const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){ vec2 d=vUv-mid; float r=length(d*vec2(asp,1.)); float am=speed*smoothstep(.34,1.05,r)*.045; vec3 c=vec3(0.); float j=h(gl_FragCoord.xy)-.5;
 if(am>.0015){ for(int i=0;i<9;i++){ float f=(float(i)+j)/8.; c+=min(texture2D(t,vUv-d*am*f).rgb,vec3(12.)); } c/=9.; } else c=texture2D(t,vUv).rgb;
  c+=texture2D(glow,vUv).rgb*(.10+punch*.06); c=film(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.16); c=mix(c,c*c*(3.-2.*c),.16); c*=vec3(1.015,1.,.975); c*=1.-.24*smoothstep(.5,1.25,r); c+=(h(gl_FragCoord.xy+fract(time)*61.)-.5)*.006; c*=fade;
 c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c,1.); }`,Ss=class{constructor(t,e){this.r=t,this.scene=new Ei,this.quad=new yt(new Ie(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.cam=new rn,this.levels=e.glow,this.down=Xl(Gg,{t:{value:null},px:{value:new Ft},cut:{value:0}}),this.up=Xl(Wg,{t:{value:null},b:{value:null},px:{value:new Ft},k:{value:1}}),this.last=Xl(qg,{t:{value:null},glow:{value:null},speed:{value:0},punch:{value:0},time:{value:0},asp:{value:1},expo:{value:1.22},fade:{value:1},mid:{value:new Ft(.5,.52)}}),this.samples=e.msaa,this.main=new Me(4,4,{type:vi,samples:e.msaa}),this.d=[],this.u=[];for(let i=0;i<6;i++){let n=()=>new Me(4,4,{type:vi,depthBuffer:!1});this.d.push(n()),this.u.push(n())}}size(t,e){this.main.setSize(t,e),this.last.uniforms.asp.value=t/e;for(let i=0;i<6;i++){let n=Math.max(2,t>>i+1),r=Math.max(2,e>>i+1);this.d[i].setSize(n,r),this.u[i].setSize(n,r)}}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let{r:i,d:n,u:r}=this;i.setRenderTarget(this.main),i.render(t,e);let a=this.levels,o=this.main;for(let c=0;c<a;c++)this.down.uniforms.t.value=o.texture,this.down.uniforms.px.value.set(.5/o.width*2,.5/o.height*2),this.down.uniforms.cut.value=c?0:1.15,this.draw(this.down,n[c]),o=n[c];let l=n[a-1];for(let c=a-2;c>=0;c--)this.up.uniforms.t.value=l.texture,this.up.uniforms.b.value=n[c].texture,this.up.uniforms.px.value.set(1/l.width,1/l.height),this.draw(this.up,r[c]),l=r[c];this.last.uniforms.t.value=this.main.texture,this.last.uniforms.glow.value=l.texture,this.draw(this.last,null)}};function Wi({livery:s=null,colors:t=["#fff","#fff","#fff"],glass:e=!1,head:i=!1}={}){let n=new An({roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1}),r=n.userData.u={uLiv:{value:s},uP:{value:t.map(a=>new _t(a))},uGlow:{value:1},uBrake:{value:0},uFlash:{value:new _t(0,0,0)},uHasLiv:{value:s?1:0},uBend:{value:new C}};return e&&(n.transparent=!0,n.depthWrite=!1,n.side=Jt),n.onBeforeCompile=a=>{Object.assign(a.uniforms,r),ze(a),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`:"#include <opaque_fragment>")},n.customProgramCacheKey=()=>"paint"+e+i,n}var Ci=1024,Zl=512,ln=s=>(s/4+.5)*Ci,rr=s=>Ci-s/2*Zl,Jl=s=>Zl-(s/4+.25)*Ci,$l=(s,t=800)=>`italic ${t} ${s}px "Barlow Condensed", sans-serif`,Ma=s=>{let t=parseInt(s.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255},Ae=(s,t,e)=>{s.fillStyle=e,s.beginPath(),t.forEach(([i,n],r)=>r?s.lineTo(i,n):s.moveTo(i,n)),s.closePath(),s.fill()},Es=(s,t,e=2.6,i="rgba(6,6,8,.82)")=>{s.strokeStyle=i,s.lineWidth=e,s.lineJoin="round",s.beginPath(),t.forEach(([n,r],a)=>a?s.lineTo(n,r):s.moveTo(n,r)),s.stroke()},yi=s=>s.map(([t,e])=>[ln(t),rr(e)]),Qe=s=>s.map(([t,e])=>[ln(t),Jl(e)]);function iu(s,t,e,i,n,r,a){s.fillStyle=r,s.beginPath(),s.ellipse(t,e,i,i,0,0,7),s.fill(),s.fillStyle=a,s.font=$l(i*1.55,900),s.textAlign="center",s.textBaseline="middle",s.fillText(n,t-i*.06,e+i*.08)}var Yl=["GELATI NOVE","PORTO SOLE","VELOCE","BRISA","LIMONATA","KERB KINGS"],nu={corsa(s,[,t,e]){for(let i of[-1,1])Ae(s,Qe([[2,i*.1],[2,i*.34],[-2,i*.24],[-2,i*.1]]),i>0?t:e);Ae(s,yi([[.9,.1],[.7,.22],[-.4,.27],[-1.5,.45],[-1.5,.1]]),t),Ae(s,yi([[.9,.2],[-.4,.27],[-1.5,.45],[-1.5,.51],[-.4,.32],[.9,.235]]),e)},baron(s,[,t]){Ae(s,Qe([[2,-.17],[2,.17],[-2,.17],[-2,-.17]]),t);for(let e of[-1,1])Ae(s,Qe([[2,e*.21],[2,e*.235],[-2,e*.235],[-2,e*.21]]),t)},hammer(s,[,t,e]){for(let i of[-1,1])Ae(s,Qe([[2,i*.07],[2,i*.33],[-2,i*.33],[-2,i*.07]]),t),Ae(s,Qe([[2,i*.36],[2,i*.385],[-2,i*.385],[-2,i*.36]]),e);Ae(s,yi([[1.9,.24],[1.9,.29],[-1.9,.29],[-1.9,.24]]),t)},pike(s,[,t,e]){Ae(s,yi([[.3,.1],[.7,1.1],[-.05,1.1],[-.5,.1]]),t),Ae(s,yi([[-.6,.1],[-.15,1.1],[-.35,1.1],[-.8,.1]]),e),Ae(s,Qe([[2,-1],[2,1],[1.05,.5],[.9,0],[1.05,-.5]]),t)},vanta(s,[,t,e]){Ae(s,yi([[2,.05],[2,.3],[.6,.36],[-.6,.9],[-2,.95],[-2,.05]]),t),Ae(s,yi([[2,.3],[.6,.36],[-.6,.9],[-.75,.9],[.55,.31],[2,.26]]),e);for(let i of[-1,1])Ae(s,Qe([[2,i*.03],[2,i*.26],[.3,i*.1],[.3,i*.03]]),t)},kaze(s,[,t,e]){Ae(s,yi([[.9,.1],[.2,.9],[-.5,.9],[.2,.1]]),t),Ae(s,yi([[.05,.1],[-.65,.9],[-.9,.9],[-.2,.1]]),e),Ae(s,Qe([[2,.05],[2,.5],[.3,.9],[-2,.9],[-2,.42],[.3,.4]]),t),Ae(s,Qe([[2,-.02],[2,.03],[.3,.37],[-2,.39],[-2,.32],[.3,.32]]),e)}};function Xg(s,t){let e=t==="pike"?.34:.4;Es(s,yi([[e,.2],[e+.02,.5],[e-.02,1]])),Es(s,yi([[-.5,1],[-.5,.55],[-.4,.3],[-.28,.2],[e,.2]])),s.fillStyle="rgba(8,8,10,.8)",s.fillRect(ln(-.42),rr(.6),30,7);for(let i of[-1,1])Es(s,Qe([[1.5,i*.42],[1.2,i*.56],[.52,i*.58]]));Es(s,Qe([[.52,-.58],[.5,0],[.52,.58]])),Es(s,Qe([[1.5,-.42],[1.53,0],[1.5,.42]])),Es(s,Qe([[-.72,-.6],[-.72,.6]])),s.fillStyle="rgba(12,12,14,.75)";for(let[i,n]of[[1.3,.46],[1.3,-.46],[.6,.5],[.6,-.5]])s.beginPath(),s.arc(ln(i),Jl(n),4,0,7),s.fill()}function su(s){let t=document.createElement("canvas");t.width=t.height=Ci*2;let e=t.getContext("2d"),[i,n,r]=s.paint,a="#121317";e.scale(2,2),e.save(),e.beginPath(),e.rect(0,0,Ci,Zl),e.clip(),nu[s.body](e,s.paint),e.restore();let o=document.createElement("canvas");o.width=o.height=Ci*2;let l=o.getContext("2d");l.scale(2,2),nu[s.body](l,s.paint),e.clearRect(0,0,Ci,Ci),e.drawImage(o,0,0,Ci,Ci);let c=Ma(i)>.75?a:"#fbf7ec",h=Ma(i)>.75?"#fff":a;iu(e,ln(-.04),rr(.455),43,s.number,c,h),s.body==="vanta"&&(e.save(),e.translate(ln(.98),Jl(0)),e.rotate(-Math.PI/2),iu(e,0,0,56,s.number,c,h),e.restore()),e.textBaseline="middle",e.textAlign="center";let u=Yl[s.number%Yl.length];e.font=$l(25),e.fillStyle=Ma(n)>.5?a:"#fff",e.fillStyle=Ma(i)>.5?a:"#fff",e.fillText(u,ln(-1.02)+2,rr(.155)),e.font=$l(21),e.fillText(Yl[(s.number+2)%6],ln(.62),rr(.6)),Xg(e,s.body);let d=new Te(t);return d.colorSpace=Qt,d.anisotropy=8,d.generateMipmaps=!0,d}var ai=9,ru=.135,Pn=()=>new C,Yg,$g=()=>Yg||=Oe({vertexColors:!0,side:Jt,roughness:.85}),Kl=class{constructor(t,e){this.scene=t,this.p=Array.from({length:ai},Pn),this.o=Array.from({length:ai},Pn);let i=this.g=new oe,n=[],r=[],a=new _t(e.paint[1]),o=new _t(e.paint[2]);for(let l=0;l<ai;l++)for(let c=0;c<2;c++){let h=l%3===2||l===ai-1?o:a;n.push(h.r,h.g,h.b)}for(let l=0;l<ai-1;l++){let c=l*2;r.push(c,c+1,c+2,c+1,c+3,c+2)}i.setAttribute("position",new te(new Float32Array(ai*6),3).setUsage(ia)),i.setAttribute("normal",new te(new Float32Array(ai*6).fill(.577),3)),i.setAttribute("color",new Ht(n,3)),i.setIndex(r),this.mesh=new yt(i,$g()),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.t=Math.random()*9,this.d=Pn()}update(t,e,i,n,r){if(this.mesh.visible=r,!r){this.live=!1;return}let{p:a,o,d:l}=this;this.t+=n,(!this.live||a[0].distanceTo(t)>5)&&(this.live=!0,a.forEach((f,g)=>{f.copy(t).addScaledVector(e,-ru*g),o[g].copy(f)}));let c=Math.min(.033,n),h=Math.min(1,i/26);l.copy(t).sub(a[0]);for(let f=1;f<ai;f++){a[f].addScaledVector(l,.86),o[f].addScaledVector(l,.86);let g=a[f],v=g.x,m=g.y,p=g.z,b=.94,S=Math.sin(this.t*(9+i*.22)-f*.95)*(5+i*1.5)*(.35+f/ai);g.x+=(v-o[f].x)*b+(-e.x*i*1.5-e.z*S)*c*c*5,g.y+=(m-o[f].y)*b+(-9*(1-h*.9)+h*9+Math.cos(this.t*13-f*1.3)*h*34)*c*c*3,g.z+=(p-o[f].z)*b+(-e.z*i*1.5+e.x*S)*c*c*5,o[f].set(v,m,p)}a[0].copy(t),o[0].copy(t);for(let f=0;f<5;f++)for(let g=1;g<ai;g++){let v=a[g-1],m=a[g];l.copy(m).sub(v);let p=l.length()||1;m.copy(v).addScaledVector(l,ru/p)}let u=this.g.attributes.position,d=this.g.attributes.normal;for(let f=0;f<ai;f++){let g=.07+f*.008,v=a[f],m=Math.sin(this.t*5-f*.55)*.9*f/ai+.35,p=Math.cos(m)*g,b=Math.sin(m)*g;u.setXYZ(f*2,v.x+e.z*b,v.y-p,v.z-e.x*b),u.setXYZ(f*2+1,v.x-e.z*b,v.y+p,v.z+e.x*b),d.setXYZ(f*2,-e.z,.5,e.x),d.setXYZ(f*2+1,-e.z,.7,e.x)}u.needsUpdate=d.needsUpdate=!0}free(){this.scene.remove(this.mesh),this.g.dispose()}},ba=class{constructor(t,e,i,n){this.v=t,this.m=e.folk,this.scarf=new Kl(i,n),this.pose="drive",this.left=0,this.blink=1+Math.random()*3,this.shut=0,this.bend=Pn(),this.bendV=Pn(),this.glance=0,this.glanceT=2,this.n=Pn(),this.f=Pn(),this.home=t.suit.geometry,this.lids=new yt(e.folk["lids_"+n.id],t.headMat),t.head.add(this.lids),this.lids.visible=!1}act(t,e){this.left=e,this.pose!==t&&(this.pose=t,this.v.suit.geometry=t==="drive"?this.home:this.m["pose_"+t],this.pop=1)}update(t,e,i){let n=this.v,r=n.car;this.left>0&&(this.left-=t)<=0&&this.act("drive",0),this.pop=Math.max(0,(this.pop||0)-t*5);let a=Math.sin(this.pop*Math.PI)*.16;if(n.driver.scale.set(1-a*.5,1+a,1-a*.5),this.blink-=t,this.blink<0&&(this.shut=.11,this.blink=Math.random()<.2?.28:1.6+Math.random()*3.4),this.shut-=t,this.lids.visible=this.shut>0||r.spin>.15||this.pose==="cheer"&&Math.sin(e*2.3+r.id)>-.2,this.glanceT-=t,this.glanceT<0){this.glanceT=.5,this.glance=0;for(let f of i){if(f.car===r||!f.at||!n.at)continue;let g=f.at.x-n.at.x,v=f.at.z-n.at.z;if(Math.abs(g)+Math.abs(v)>9)continue;let m=Math.sin(n.at.yaw),p=Math.cos(n.at.yaw),b=g*-p+v*m,S=g*m+v*p;Math.abs(b)>1.2&&Math.abs(S)<4&&Math.random()<.6&&(this.glance=-Math.sign(b)*.9,this.glanceT=.9)}}n.look=this.glance;let o=(r.drift?r.drift*.2:r.steer*.13)*Math.min(1,Math.abs(r.v)/20),l=this.pose==="cheer"?Math.abs(Math.sin(e*7+r.id))*.07:0;n.driver.rotation.z+=(o-n.driver.rotation.z)*Math.min(1,t*8),n.driver.rotation.x+=((r.boost>0?-.1:r.v>36?.07:0)-n.driver.rotation.x)*Math.min(1,t*6),n.driver.position.y=n.u.seat[1]+l+(r.onKerb||r.rough?Math.abs(Math.sin(e*31))*.02:0);let c=this.bend,h=this.bendV,u=-Math.min(.9,Math.max(0,r.v)/62)+Math.sin(e*27+r.id)*.05*Math.min(1,r.v/40),d=-n.turn*.5-(r.rate||0)*.18;h.z+=((u-c.z)*190-h.z*11)*t,h.x+=((d-c.x)*190-h.x*9)*t,h.y+=((-n.squash*1.6-c.y)*240-h.y*9)*t,c.addScaledVector(h,t),c.clampScalar(-1.1,1.1),n.headMat.userData.u.uBend.value.copy(c),n.at&&(n.driver.updateWorldMatrix(!0,!1),this.n.set(0,.415,-.13).applyMatrix4(n.driver.matrixWorld),this.f.set(0,0,1).transformDirection(n.driver.matrixWorld),this.scarf.update(this.n,this.f,Math.max(0,r.v),t,n.root.visible&&!n.light))}free(){this.scarf.free()}};var Zg=()=>new de({transparent:!0,depthWrite:!1,blending:kr,side:Jt,uniforms:{t:{value:0},c:{value:new _t}},vertexShader:"varying vec2 u;varying float w;uniform float t;void main(){u=uv;w=uv.y;vec3 p=position;p.xy*=1.+.14*sin(t*60.+uv.y*9.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 u;varying float w;uniform float t;uniform vec3 c;void main(){float n=.75+.25*sin(w*26.-t*70.+sin(u.x*25.)*2.);float a=pow(1.-w,1.6)*n;gl_FragColor=vec4(mix(c,vec3(3.),pow(1.-w,5.))*a,a);}"}),ou=new Jr(.13,1.5,14,4,!0).translate(0,-.75,0).rotateX(Math.PI/2).scale(1,1,-1);{let s=ou.attributes;for(let t=0;t<s.position.count;t++)s.uv.setY(t,Math.min(1,Math.abs(s.position.getZ(t))/1.5));for(let t=0;t<s.position.count;t++){let e=Math.abs(s.position.getZ(t))/1.5,i=e<.01?1:Math.sqrt(Math.max(0,1-e))/Math.max(.05,e);s.position.setX(t,s.position.getX(t)*i),s.position.setY(t,s.position.getY(t)*i)}}var Ts=(s,t,e)=>s+(t-s)*e,Jg=(s,t,e)=>s+Math.atan2(Math.sin(t-s),Math.cos(t-s))*e,Kg=["x","y","z","yaw","slide","v","steer"],jg=new C(0,1,0),ar=new C,jl=new C,or=new C,au=new Yt,Ql;function Qg(){if(Ql)return Ql;let s=document.createElement("canvas");s.width=64,s.height=128;let t=s.getContext("2d");return t.filter="blur(9px)",t.fillStyle="#000",t.beginPath(),t.roundRect(13,14,38,100,10),t.fill(),Ql=new Te(s)}function tv(s){let t=document.createElement("canvas");t.width=256,t.height=72;let e=t.getContext("2d");e.fillStyle="#fbf7ec",e.fillRect(0,0,256,72),e.fillStyle="#1f5fd0",e.fillRect(0,0,26,72),e.fillStyle="#15171c",e.font='italic 800 62px "Barlow Condensed", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(`${s.name.toUpperCase()} ${s.number}`,141,39);let i=new Te(t);return i.colorSpace=Qt,i.anisotropy=4,Oe({map:i,roughness:.5})}var ev=()=>new de({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},k:{value:1}},vertexShader:"varying vec3 n,v,p;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v,p;uniform float t,k;void main(){float f=pow(1.-abs(dot(n,v)),2.2);float s=smoothstep(.86,1.,sin(p.y*16.-t*6.))*.3;vec3 c=mix(vec3(.1,1.2,2.2),vec3(1.6,2.4,2.8),f);gl_FragColor=vec4(c,(f*.85+s*.35+.05)*k);}"}),wa=class{constructor(t,e,i,n=24){this.farAt=n,this.swap=[],this.car=t,this.models=e,this.now={},this.was={},this.root=new pe,this.body=new pe,this.root.add(this.body),i.add(this.root),this.scene=i,this.names={get:d=>Object.entries({...e.cars,...e.folk}).find(([,f])=>f===d)?.[0],far:d=>e.cars[d+"_far"]||e.folk[d+"_far"]};let r=t.who,a=e.cars["car_"+r.body],o=this.u=a.userData;this.mat=Wi({livery:su(r),colors:r.paint}),this.glass=Wi({glass:!0});let l=(d,f,g=this.body,v=!0)=>{let m=new yt(d,f),p=this.names.get(d);return m.castShadow=v,p&&this.swap.push([m,d,this.names.far(p)]),m.receiveShadow=!0,g.add(m),m};l(a,this.mat);let c=l(e.cars["glass_"+r.body],this.glass,this.body,!1);c.renderOrder=3,this.driver=new pe,this.driver.position.set(...o.seat),this.body.add(this.driver),this.suit=l(e.folk["body_"+r.id],this.mat,this.driver),this.headMat=Wi({colors:r.paint,head:!0}),this.headMat.userData.u.uFlash=this.mat.userData.u.uFlash,this.head=l(e.folk["head_"+r.id],this.headMat,this.driver),this.head.position.set(0,.42,.02);let h=new yt(new Ie(.47,.13),tv(r)),u={corsa:[1.7,.66],baron:[1.74,.47],hammer:[1.7,.73],pike:[1.42,.62],vanta:[1.74,.68],kaze:[1.69,.7]}[r.body];h.position.set(0,u[1],-u[0]-.042),h.rotation.y=Math.PI,this.body.add(h),this.plate=h,this.wheels=[[1,o.fy,o.r,1],[-1,o.fy,o.r,1],[1,o.ry,o.rr,0],[-1,o.ry,o.rr,0]].map(([d,f,g,v])=>{let m=new pe,p=l(e.cars["wheel_"+o.rim],this.mat,m);return m.position.set(d*.8,g,f),m.scale.setScalar(g),d>0&&(p.rotation.y=Math.PI),this.root.add(m),{k:m,w:p,r:g,front:v,side:d,spin:0}}),this.shadow=new yt(new Ie(2.7,5.1).rotateX(-Math.PI/2),new si({map:Qg(),transparent:!0,depthWrite:!1,opacity:.62,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.shadow.renderOrder=1,i.add(this.shadow),this.shield=new yt(new cs(1,32,20),ev()),this.shield.scale.set(1.75,1.35,2.35),this.shield.position.y=.65,this.shield.visible=!1,this.shield.renderOrder=5,this.root.add(this.shield),this.fire=Zg(),this.jets=[1,-1].map(d=>{let f=new yt(ou,this.fire);return f.position.set(d*.22,.42,-1.72),f.renderOrder=6,f.visible=!1,this.body.add(f),f}),this.hot=0,this.actor=new ba(this,e,i,r),this.squash=0,this.squashV=0,this.roll=0,this.pitch=0,this.turn=0,this.nod=0,this.trickA=0,this.look=0,this.snap(),this.snap()}snap(){let{now:t,was:e,car:i}=this;for(let n of Kg)e[n]=t[n]??i[n],t[n]=i[n]}carriers(t,e){!t&&!this.bees||(this.bees||(this.bees=[1,-1].map(i=>{let n=new yt(this.models.world.hornet,this.mat);n.position.set(i*.95,2.5,0);let r=new yt(new Ys(.018,.018,1.75,6),Oe({color:1382172,roughness:.6}));return r.position.set(-i*.16,-.95,0),r.rotation.z=-i*.2,n.add(r),this.root.add(n),n})),this.bees.forEach((i,n)=>{i.visible=t,i.position.y=2.5+Math.sin(e*9+n*2)*.08,i.rotation.z=Math.sin(e*7+n)*.12}))}kick(t){this.squashV+=t}detail(t){let e=Math.hypot(this.root.position.x-t.x,this.root.position.z-t.z),i=this.light?e>this.farAt-2:e>this.farAt;if(i!==this.light){this.light=i;for(let[n,r,a]of this.swap)a&&!(n===this.suit&&this.actor.pose!=="drive")&&(n.geometry=i?a:r)}}draw(t,e,i,n=[]){let{car:r,now:a,was:o,root:l}=this,c=r.track,h=Math.hypot(a.x-o.x,a.z-o.z)>6,u=h?1:t;l.visible=!(r.rescue>1.45);let d=Ts(o.x,a.x,u),f=Ts(o.y,a.y,u),g=Ts(o.z,a.z,u),v=Jg(o.yaw,a.yaw,u)-Ts(o.slide,a.slide,u),m=Ts(o.v,a.v,u),p=Ts(o.steer,a.steer,u);if(r.rescue>0&&r.rescue<=1.45){let T=c.point(c.land+7,Math.max(-4,Math.min(4,r.d))),A=r.rescue/1.45;d=T.x,g=T.z,f=T.y+A*A*9+.1,v=c.yaw(c.land+7)+Math.sin(i*5)*.12*A}f+=this.drop||0,this.carriers(r.rescue>0&&r.rescue<=1.45,i),this.at={x:d,y:f,z:g,yaw:v,v:m},l.position.set(d,f,g),this.tilt(v,e),this.spring(e,m,p,i);for(let T of this.wheels){T.spin+=m*e/T.r,T.w.rotation.x=(T.side>0?-1:1)*T.spin,T.k.rotation.y=T.front?-p*.42+(r.drift?r.drift*.5:0):0;let A=r.air&&r.airTime>.1?-.1:Math.sin(T.spin*.31+T.side*2+T.front)*.006*Math.min(1,m/20);T.k.position.y+=(T.r+A-T.k.position.y)*Math.min(1,e*18)}let b=c.ground(r.s,r.d),S=Math.max(0,f-b);this.shadow.visible=l.visible&&b>-50,this.shadow.position.set(d,b+.035,g),this.shadow.quaternion.copy(this.flat||l.quaternion),this.shadow.material.opacity=.62*Math.max(0,1-S/4),this.shadow.scale.setScalar(1+S*.12),this.shield.visible=r.airbag>0,r.airbag>0&&(this.shield.material.uniforms.t.value=i,this.shield.material.uniforms.k.value=Math.min(1,r.airbag/1.2)*(r.airbag<1.5?.6+.4*Math.sin(i*20):1));let M=this.mat.userData.u;M.uBrake.value=r.input.brake>0&&m>1?1:0;let I=r.comet>0?.55+.25*Math.sin(i*30):0;M.uFlash.value.setRGB(I*1.4,I*.9,I*.15),this.actor.update(Math.min(e,.05),i,n),this.drop>0&&(this.dropV=(this.dropV||0)+26*e,this.drop-=this.dropV*e,this.drop<=0&&(this.drop=0,this.dropV=0,this.kick(-7),this.onDrop?.())),r.safe>0&&!r.spin&&!r.comet&&!r.airbag&&(l.visible=l.visible&&Math.sin(i*34)>-.55)}tilt(t,e){let i=this.car,n=i.track;if(ar.set(Math.sin(t),0,Math.cos(t)),or.copy(jg),!i.air&&!n.inGap(i.s+1.5)&&!n.inGap(i.s-1.5)){let r=(n.height(i.s+1.4,i.d)-n.height(i.s-1.4,i.d))/2.8,a=n.get("bank",i.s),o=n.get("tx",i.s),l=n.get("tz",i.s);or.set(-r*o+a*l,1,-r*l-a*o).normalize()}else or.addScaledVector(ar,-Math.max(-.35,Math.min(.35,i.vy*.022))).normalize();this.up=this.up?this.up.lerp(or,Math.min(1,e*11)).normalize():or.clone(),jl.crossVectors(this.up,ar).normalize(),ar.crossVectors(jl,this.up),au.makeBasis(jl,this.up,ar),this.root.quaternion.setFromRotationMatrix(au),this.flat=this.root.quaternion.clone()}spring(t,e,i,n){let r=this.car;this.squashV+=(-this.squash*260-this.squashV*15)*t,this.squash+=this.squashV*t;let a=Math.max(-.28,Math.min(.28,this.squash));this.body.scale.set(1-a*.45,1+a,1-a*.35);let o=(e-(this.lastV??e))/Math.max(t,.001);this.lastV=e;let l=r.drift?r.drift*.1:i*.055*Math.min(1,e/20),c=Math.max(-.07,Math.min(.06,-o*.0022))-(r.boost>0&&!r.air?.045:0);this.roll+=(l-this.roll)*Math.min(1,t*9),this.pitch+=(c-this.pitch)*Math.min(1,t*8);let h=0,u=0;r.spin>0&&(h=(1-(1-(1-r.spin/1.15))**2.4)*Math.PI*4),r.trick&&r.air?this.trickA=Math.min(1,this.trickA+t*1.9):this.trickA=0,this.trickA>0&&(u=(1-(1-this.trickA)**2)*Math.PI*2*r.trick);let d=0;if(this.trickA>0){let p=(1-(1-this.trickA)**2)*Math.PI*2,b=this.style||0;b===1?(h=p*r.trick,u=0):b===2&&(d=-p,u=0)}let f=r.air?0:r.rough?1:r.onKerb?.7:0,g=r.v<2&&r.input.throttle>0&&!this.still?1:0;this.bob=Math.sin(n*37+r.id)*.028*f+Math.sin(n*63)*.012*g,this.body.rotation.set(this.pitch+d+Math.sin(n*29)*.012*f-g*.02,h,u+this.roll+Math.sin(n*33+1)*.018*f+Math.sin(n*55)*.012*g),this.body.position.y=this.bob+Math.sin(n*41+r.id)*.0035+(this.trickA>0?Math.sin(this.trickA*Math.PI)*.35:0),this.carry(h,u,d),this.hot+=((r.boost>0||r.comet>0?1:0)-this.hot)*Math.min(1,t*12);for(let p of this.jets)p.visible=this.hot>.04,p.scale.set(.7+this.hot*.5,.7+this.hot*.5,this.hot*(.85+Math.sin(n*47+p.position.x*9)*.18)*(r.boostPow>1.3?1.35:1));this.fire.uniforms.t.value=n,r.comet>0?this.fire.uniforms.c.value.setRGB(4,2.2,.3):r.boostPow>1.3?this.fire.uniforms.c.value.setRGB(3,.6,3.2):this.fire.uniforms.c.value.setRGB(.3,1.3,4);let v=-i*.55+(r.drift?r.drift*.35:0)+this.look;this.turn+=(v-this.turn)*Math.min(1,t*9),this.nod+=((r.spin>0?.35:r.boost>0?-.12:0)-this.nod)*Math.min(1,t*7),this.head.rotation.set(this.nod+Math.sin(n*9+r.id)*.012,this.turn,-this.turn*.25-this.roll*.8);let m=1+Math.max(-.1,Math.min(.14,-this.squash*.9));this.head.scale.set(m,2-m,m)}carry(t,e,i=0){let n=t||e||i;if(!n&&!this.carried)return;this.carried=n;let r=this.body;if(!this.rig){this.rig=new pe,this.root.add(this.rig);for(let a of this.wheels)this.rig.add(a.k)}this.rig.rotation.set(i,t,e),this.rig.position.y=n?r.position.y:0}portrait(t){this.shadow.visible=t}free(){this.actor.free(),this.headMat.dispose(),this.fire.dispose(),this.scene.remove(this.root,this.shadow),this.mat.userData.u.uLiv.value.dispose(),this.mat.dispose(),this.plate.material.map.dispose(),this.plate.material.dispose(),this.glass.dispose(),this.shadow.material.dispose(),this.shadow.geometry.dispose(),this.shield.geometry.dispose(),this.shield.material.dispose()}};var Ii=new be;function iv(){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d");t.fillStyle="#ffd21f",t.fillRect(0,0,256,256),t.fillStyle="#12182a";for(let i=0;i<8;i++)for(let n of[0,1])(i+n)%2||(t.fillRect(i*32,n*16,32,16),t.fillRect(i*32,224+n*16,32,16),t.fillRect(n*16,i*32,16,32),t.fillRect(224+n*16,i*32,16,32));t.fillStyle="#e3122c",t.beginPath(),t.arc(128,128,76,0,7),t.fill(),t.fillStyle="#fff6e0",t.font='italic 900 128px "Barlow Condensed", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("K",122,136);let e=new Te(s);return e.colorSpace=Qt,e.anisotropy=4,e}function nv(s,t){let e=new mi(s,s,s,8,8,8),i=e.attributes.position,n=new C,r=new C,a=s/2-t;for(let o=0;o<i.count;o++)n.fromBufferAttribute(i,o),r.copy(n).clampScalar(-a,a),n.sub(r).normalize().multiplyScalar(t).add(r),i.setXYZ(o,n.x,n.y,n.z);return e.computeVertexNormals(),e}var Sa=class{constructor(t,e,i){this.scene=t,this.models=e,this.track=i,this.group=new pe,t.add(this.group),this.gold=Wi({colors:["#ffb52b","#fff","#fff"]});let n=new An({map:iv(),roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.05});n.onBeforeCompile=a=>{ze(a),a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*.28+vec3(.5,.35,.05)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.5);")},this.boxes=new Ti(nv(1.35,.2),n,40),this.nuts=new Ti(e.world.nut,this.gold,80);for(let a of[this.boxes,this.nuts])a.frustumCulled=!1,a.castShadow=!0,this.group.add(a);this.wasp=Wi(),this.shots=new Map,this.oils=new Map,this.pop=[],this.oilGeo=new Zr(1,40),this.oilMat=new An({color:394760,roughness:.06,metalness:.2,clearcoat:1,iridescence:1,iridescenceIOR:1.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),this.oilMat.onBeforeCompile=ze;let r=this.oilGeo.attributes.position;for(let a=1;a<r.count;a++){let o=Math.atan2(r.getY(a),r.getX(a)),l=1+.14*Math.sin(o*3+1)+.09*Math.sin(o*7);r.setXY(a,r.getX(a)*l,r.getY(a)*l)}this.oilGeo.rotateX(-Math.PI/2),this.gantry()}gantry(){let t=this.track,e=t.start+.62,i=t.point(e,0),n=this.sign=new pe;n.position.set(i.x,i.y,i.z),n.rotation.y=t.yaw(e),this.scene.add(n);let r=document.createElement("canvas");r.width=2048,r.height=256;let a=r.getContext("2d");a.fillStyle="#12182a",a.fillRect(0,0,2048,256);for(let c=0;c<64;c++)a.fillStyle=c%2?"#e3122c":"#fff6e0",a.beginPath(),a.moveTo(c*32,0),a.lineTo(c*32+32,0),a.lineTo(c*32+20,24),a.lineTo(c*32-12,24),a.fill(),a.beginPath(),a.moveTo(c*32,232),a.lineTo(c*32+32,232),a.lineTo(c*32+20,256),a.lineTo(c*32-12,256),a.fill();a.fillStyle="#ffd21f",a.font='italic 900 190px "Barlow Condensed", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText("KERB KINGS",1024,140);let o=new Te(r);o.colorSpace=Qt,o.anisotropy=8;for(let c of[0,1]){let h=new yt(new Ie(15,1.875),Oe({map:o,roughness:.5}));h.position.set(0,7.85,c?1.25:-.05),h.rotation.y=c?0:Math.PI,n.add(h)}this.lamps=[];let l=new yt(new mi(5.6,1.15,.3),Oe({color:1382172,roughness:.6}));l.position.set(0,6.2,-.15),n.add(l);for(let c of[-2.3,2.3]){let h=new yt(new mi(.14,1.1,.14),l.material);h.position.set(c,7.1,-.1),n.add(h)}for(let c=0;c<5;c++){let h=new yt(new cs(.37,20,14),new si({color:1311748}));h.scale.z=.5,h.position.set(2-c,6.2,-.32),n.add(h),this.lamps.push(h)}}lights(t){let e=t<0?Math.max(0,Math.min(5,Math.ceil((t+3.1)/.62))):0,i=t>=0&&t<3;this.lamps.forEach((n,r)=>{i?n.material.color.setRGB(.3,6,.8):r<e?n.material.color.setRGB(7,.25,.15):n.material.color.setRGB(.05,.02,.02)})}sync(t,e,i){let n=t.items;this.lights(t.time),n.boxes.forEach((r,a)=>{let o=r.off>0?0:1;r.show=(r.show??1)+(o-(r.show??1))*Math.min(1,i*(o?7:40)),Ii.position.set(r.x,r.y+1.15+Math.sin(e*2.2+a)*.1,r.z),Ii.rotation.set(.45,e*1.5+a,.35),Ii.scale.setScalar(Math.max(1e-4,r.show)),Ii.updateMatrix(),this.boxes.setMatrixAt(a,Ii.matrix)}),this.boxes.count=t.solo?0:n.boxes.length,this.boxes.instanceMatrix.needsUpdate=!0,n.bolts.forEach((r,a)=>{Ii.position.set(r.x,r.y+.78+Math.sin(e*3+a*.6)*.06,r.z),Ii.rotation.set(0,e*3+a*.5,0),Ii.scale.setScalar(r.off>0?1e-4:1),Ii.updateMatrix(),this.nuts.setMatrixAt(a,Ii.matrix)}),this.nuts.count=n.bolts.length,this.nuts.instanceMatrix.needsUpdate=!0,this.match(this.shots,n.shots,r=>{let a=new yt(r.kind==="tyre"?this.models.cars.wheel_2:this.models.world.hornet,this.wasp);return a.castShadow=!0,r.kind==="tyre"&&a.scale.setScalar(.5),a},(r,a)=>{r.position.set(a.x,a.y+(a.kind==="hornet"?Math.sin(e*9)*.07:0),a.z),a.kind==="tyre"?(r.rotation.order="YXZ",r.rotation.set(e*30,a.yaw,0)):(r.rotation.order="YXZ",r.rotation.set(.12,a.yaw,Math.sin(e*7)*.15))}),this.match(this.oils,n.oils,()=>{let r=new yt(this.oilGeo,this.oilMat);return r.receiveShadow=!0,r.scale.setScalar(.01),r},(r,a)=>{r.position.set(a.x,this.track.height(a.s,a.d)+.03,a.z),r.scale.setScalar(r.scale.x+(1.5-r.scale.x)*Math.min(1,i*9)),r.rotation.y=a.id})}match(t,e,i,n){let r=new Set(e.map(a=>a.id));for(let[a,o]of t)r.has(a)||(this.group.remove(o),t.delete(a));for(let a of e){let o=t.get(a.id);o||(o=i(a),t.set(a.id,o),this.group.add(o)),n(o,a)}}clear(){this.match(this.shots,[],null,null),this.match(this.oils,[],null,null)}};var zt={smoke:0,spark:1,flame:2,star:3,water:4,paper:5,ring:6,dust:7,streak:8},lu=1500,Ea=class{constructor(t){let e=this.g=new Qr;e.setAttribute("position",new Ht([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let i=(r,a)=>{let o=new ls(new Float32Array(lu*a),a);return o.setUsage(ia),e.setAttribute(r,o),o.array};this.aP=i("aP",4),this.aV=i("aV",4),this.aC=i("aC",4),this.aK=i("aK",4);let n=new de({transparent:!0,depthWrite:!1,blending:El,blendSrc:Tl,blendDst:Bs,side:Jt,vertexShader:`attribute vec4 aP,aV,aC,aK; varying vec2 vU; varying vec4 vC; flat varying vec3 vK; void main(){ vU=position.xy; vC=aC; vK=aK.xyz; float ty=aK.x; vec4 c=viewMatrix*vec4(aP.xyz,1.); vec3 p;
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
 if(ty!=6.&&ty!=5.&&ty!=1.&&ty!=8.) a*=smoothstep(1.,.78,r); a*=vC.a; gl_FragColor=vec4(c*a,a*(1.-add)); }`});this.mesh=new yt(e,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,t.add(this.mesh),this.live=[]}add(t,e,i,n,r,a,o,l){this.live.length>=lu&&this.live.shift();let c=l.life*(.8+Math.random()*.4);this.live.push({k:t,x:e,y:i,z:n,vx:r,vy:a,vz:o,s:l.size,g:l.grow||0,l:c,L:c,c:l.color,a:l.alpha??1,gr:l.gravity||0,dr:l.drag||0,st:l.stretch||.03,r:Math.random()*6.28,rv:l.spin??(Math.random()-.5)*2,q:Math.random(),floor:l.floor,fade:l.fadeIn||0})}update(t){let e=0,i=[];for(let n of this.live){if(n.l-=t,n.l<=0)continue;let r=Math.exp(-n.dr*t);n.vx*=r,n.vz*=r,n.vy=n.vy*r-n.gr*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.s+=n.g*t,n.r+=n.rv*t,n.floor!==void 0&&n.y<n.floor&&(n.y=n.floor,n.vy*=-.35,n.vx*=.7,n.vz*=.7),i.push(n);let a=e*4,o=n.l/n.L,l=n.a*Math.min(1,o*1.8)*(n.fade?Math.min(1,(1-o)/n.fade):1);this.aP.set([n.x,n.y,n.z,n.s],a),this.aV.set([n.vx,n.vy,n.vz,n.st],a),this.aC.set([n.c[0],n.c[1],n.c[2],l],a),this.aK.set([n.k,n.r,n.q,0],a),e++}this.live=i,this.g.instanceCount=e;for(let n of["aP","aV","aC","aK"])this.g.attributes[n].needsUpdate=!0}clear(){this.live=[]}},Ta=class{constructor(t,e=1400){this.max=e,this.p=new Float32Array(e*12),this.a=new Float32Array(e*4);let i=this.g=new oe;i.setAttribute("position",new te(this.p,3)),i.setAttribute("al",new te(this.a,1));let n=[];for(let a=0;a<e;a++)n.push(a*4,a*4+1,a*4+2,a*4+1,a*4+3,a*4+2);i.setIndex(n);let r=new de({transparent:!0,depthWrite:!1,side:Jt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.012,.014,a);}"});this.mesh=new yt(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,t.add(this.mesh),this.n=0,this.last=new Map}mark(t,e,i,n,r,a,o,l){let c=this.last.get(t),h=[e-r*o,i,n-a*o,e+r*o,i,n+a*o];if(!(c&&Math.hypot(c.x-e,c.z-n)<.5)){if(c&&Math.hypot(c.x-e,c.z-n)<4){let u=this.n++%this.max;this.p.set([...c.e,...h],u*12),this.a.set([c.al,c.al,l,l],u*4),this.g.attributes.position.needsUpdate=this.g.attributes.al.needsUpdate=!0}this.last.set(t,{x:e,z:n,e:h,al:c?l:0})}}lift(t){this.last.delete(t)}clear(){this.p.fill(0),this.a.fill(0),this.last.clear(),this.g.attributes.position.needsUpdate=this.g.attributes.al.needsUpdate=!0}};var sv=[[1,1,1],[.35,1.5,5],[5,2.2,.35],[4.5,.7,5]],ie=s=>(Math.random()-.5)*2*s,Aa=class{constructor(t){this.sparks=new Ea(t),this.skids=new Ta(t),this.tick=0}clear(){this.sparks.clear(),this.skids.clear()}back(t,e,i=0){let n=t.at,r=t.u,a=Math.cos(n.yaw),o=-Math.sin(n.yaw),l=Math.sin(n.yaw),c=Math.cos(n.yaw),h=r.ry+i;return[n.x+a*e*.82+l*h,n.y,n.z+o*e*.82+c*h,l,c,a,o]}drive(t,e,i){this.tick+=e;let n=Math.min(3,Math.floor(this.tick/.016));n&&(this.tick-=n*.016),this.tick>.1&&(this.tick=0);for(let r of t){let a=r.car;if(!r.at||a.rescue>0){this.skids.lift(a.id+"a"),this.skids.lift(a.id+"b");continue}if(!(Math.hypot(r.at.x-i.x,r.at.z-i.z)<75))continue;let l=!a.air&&(a.drift||a.spin>0||a.input.brake>0&&a.v>12);for(let c of[1,-1]){let h=a.id+(c>0?"a":"b");if(!l||a.rough){this.skids.lift(h);continue}let[u,d,f,,,g,v]=this.back(r,c);this.skids.mark(h,u,a.track.height(a.s,a.d+c*0)+.022,f,g,v,.12,.5)}for(let c=0;c<n;c++)this.step(r,a)}}step(t,e){let i=this.sparks,n=sv[e.level];for(let r of[1,-1]){let[a,o,l,c,h,u,d]=this.back(t,r),f=-c*e.v,g=-h*e.v,v=c*e.v,m=h*e.v;if(e.drift&&!e.air){if(Math.random()<.55&&i.add(zt.smoke,a,o+.18,l,v*.35+ie(1),.9+Math.random(),m*.35+ie(1),{size:.28,grow:1.9,life:.55,color:[.92,.9,.9],alpha:.26,drag:2}),e.level)for(let p=0;p<2;p++)i.add(zt.spark,a,o+.08,l,v*.72+u*r*2.4+ie(3),2+Math.random()*4.5,m*.72+d*r*2.4+ie(3),{size:.034,life:.32,color:n,gravity:16,stretch:.016});e.level&&Math.random()<.6&&i.add(zt.flame,a,o+.1,l,v*.9,.5,m*.9,{size:.24,grow:-.6,life:.16,color:n.map(p=>p*.35),alpha:.8})}if(e.boost>0||e.comet>0){let p=e.comet>0?[5,3.2,.6]:e.boostPow>1.3?[4.5,1.2,4.5]:[.8,2.2,6],b=t.at.x+u*r*.22-c*1.9,S=t.at.z+d*r*.22-h*1.9;i.add(zt.flame,b,o+.42,S,v*.86+ie(.8),ie(.5),m*.86+ie(.8),{size:.26,grow:-.7,life:.17,color:p,alpha:.95}),Math.random()<.4&&i.add(zt.spark,b,o+.4,S,v*.72+ie(3),1+ie(2.5),m*.72+ie(3),{size:.022,life:.28,color:p,gravity:9,stretch:.011})}if(e.rough&&e.v>6&&Math.random()<.6){let p=e.boost>0?1.4:1;i.add(zt.dust,a,o+.1,l,v*.35+ie(1.6),1.2+Math.random()*1.8,m*.35+ie(1.6),{size:.3*p,grow:1.7,life:.65,color:[.62,.52,.36],alpha:.42,drag:2}),Math.random()<.35&&i.add(zt.paper,a,o+.1,l,v*.3+ie(2),3+ie(1.5),m*.3+ie(2),{size:.045,life:.6,color:[.16,.25,.05],gravity:12,spin:12})}}if(e.drafting&&e.draft>.35&&Math.random()<.6){let r=t.at,a=Math.sin(r.yaw),o=Math.cos(r.yaw),l=(Math.random()<.5?-1:1)*(1.5+Math.random()*.8);i.add(zt.streak,r.x-o*l+a*2,r.y+.3+Math.random()*1.3,r.z+a*l+o*2,a*e.v*.55,0,o*e.v*.55,{size:.02,life:.26,color:[.9,1,1.1],alpha:.2,stretch:.035})}e.spin>0&&Math.random()<.35&&i.add(zt.star,t.at.x+ie(.8),t.at.y+1.7,t.at.z+ie(.8),ie(2),1.5,ie(2),{size:.16,life:.55,color:[1.6,1.1,.15],spin:6})}burst(t,e,i,n,r,a,o,l){for(let c=0;c<e;c++){let h=Math.random()*6.283,u=a*(.35+Math.random()*.65);this.sparks.add(t,i,n,r,Math.cos(h)*u,o*(.3+Math.random()*.9),Math.sin(h)*u,typeof l=="function"?l(c):l)}}ring(t,e,i,n,r,a=.45){this.sparks.add(zt.ring,t,e,i,0,0,0,{size:.6,grow:n,life:a,color:r.map(o=>o*.5),alpha:.55,spin:0})}event(t,e){let i=e?.at||{x:0,y:0,z:0,v:0,yaw:0},n=t.x??i.x,r=t.y??i.y,a=t.z??i.z,o=()=>({size:.07,life:1.3,color:[[1.2,.1,.12],[1.3,.8,.05],[.05,.4,1.2],[.1,.8,.3],[1,1,1]][Math.floor(Math.random()*5)],gravity:5,drag:1.6,spin:9});if(t.type==="box"&&(this.burst(zt.paper,20,n,r+1,a,7,5,o),this.burst(zt.star,6,n,r+1,a,5,4,{size:.2,life:.5,color:[1.6,1.3,.3],gravity:6})),t.type==="bolt"&&this.burst(zt.star,5,n,r+.9,a,3.5,3.5,{size:.13,life:.4,color:[1.8,1.2,.2],gravity:5}),t.type==="hit"&&(e.kick(-5),this.burst(zt.star,9,n,r+.8,a,6,5,{size:.2,life:.6,color:[1.8,1.1,.12],gravity:9}),this.burst(zt.dust,9,n,r+.2,a,6,1,{size:.3,grow:1.7,life:.5,color:[.8,.78,.74],alpha:.3,drag:3}),this.ring(n,r+.35,a,12,[3,1.8,.4],.3)),t.type==="land"){let l=Math.min(1.4,t.hard/12);e.kick(-6*l),this.ring(n,r+.3,a,15*l,[1.4,1.3,1.1]),this.burst(zt.dust,Math.round(18*l),n,r+.15,a,9*l,1.3,{size:.45,grow:2.6,life:.7,color:[.78,.74,.68],alpha:.4,drag:2.5}),this.burst(zt.spark,Math.round(26*l),n,r+.1,a,13,5,{size:.035,life:.5,color:[6,3,.8],gravity:20,floor:r+.03})}if(t.type==="wall"){let l=Math.min(26,5+t.into*1.3);e.kick(-Math.min(3,t.into*.2));for(let c=0;c<l;c++)this.sparks.add(zt.spark,n+t.nx*.95,r+.3+Math.random()*.4,a+t.nz*.95,Math.sin(i.yaw)*i.v*.5-t.nx*5+ie(4),2+Math.random()*4,Math.cos(i.yaw)*i.v*.5-t.nz*5+ie(4),{size:.035,life:.45,color:[6,3.2,1],gravity:18})}if(t.type==="bump"&&(e?.kick(-1.6),this.burst(zt.spark,12,n,r,a,7,4,{size:.03,life:.35,color:[5,3,1],gravity:16}),t.rel>5&&this.burst(zt.star,4,n,r+.4,a,5,3,{size:.18,life:.4,color:[1.6,1.4,.6]})),t.type==="boost"&&(e.kick(2.4),(t.kind==="start"||t.kind==="nitro"||t.kind==="pad"||t.kind.startsWith("drift"))&&this.ring(n,r+.4,a,9,t.kind==="drift3"?[3,.6,3.4]:[.5,1.8,3.4],.3)),t.type==="use"&&e.actor.act("throw",.5),t.type==="hop"&&e.kick(1.6),t.type==="trick"&&(e.style=Math.abs(e.car.input.steer)>.3?0:1+Math.floor(Math.random()*2),e.actor.act("cheer",.75),this.burst(zt.star,9,n,r+.8,a,5,3,{size:.2,life:.55,color:[.4,1.4,2.4]})),t.type==="splash"){for(let l=0;l<70;l++){let c=Math.random()*6.28,h=Math.random()*5;this.sparks.add(zt.water,n+ie(1),.1,a+ie(1),Math.cos(c)*h,6+Math.random()*11,Math.sin(c)*h,{size:.35,grow:.5,life:1.1,color:[.95,1,1.05],alpha:.75,gravity:17})}this.ring(n,.15,a,12,[1,1.3,1.5],.9)}if(t.type==="use"&&t.item==="horn"){for(let l of[22,34,46])this.ring(n,r+.5,a,l,[3,2.2,.4],.5);this.burst(zt.dust,26,n,r+.2,a,18,1.5,{size:.5,grow:3,life:.6,color:[.85,.8,.7],alpha:.4,drag:2})}t.type==="use"&&t.item==="comet"&&(this.ring(n,r+.5,a,20,[5,3,.5]),e.kick(7)),t.type==="airbag"&&(this.ring(n,r+.6,a,12,[.5,2,3.2]),this.burst(zt.smoke,12,n,r+.7,a,6,3,{size:.5,grow:2,life:.5,color:[.8,.95,1.05],alpha:.5,drag:3})),(t.type==="pop"||t.type==="bounce")&&this.burst(zt.spark,t.type==="pop"?24:9,n,r+.3,a,8,5,{size:.035,life:.4,color:[5,3,.9],gravity:14}),t.type==="pop"&&this.burst(zt.smoke,8,n,r+.3,a,4,2,{size:.5,grow:2,life:.5,color:[.35,.34,.34],alpha:.5})}confetti(t,e,i,n=120){for(let r=0;r<n;r++){let a=[[1.2,.1,.12],[1.3,.8,.05],[.05,.4,1.2],[.1,.8,.3],[1.1,1.1,1.1]][r%5];this.sparks.add(zt.paper,t+ie(9),e+Math.random()*3,i+ie(6),ie(3),Math.random()*3,ie(3),{size:.09,life:4,color:a,gravity:2.4,drag:1.4,spin:ie(9)})}}};var _e=new be,qi=s=>(Math.random()-.5)*2*s,rv=new C(0,1,0),Ra=class{constructor(t,e,i,n,r,a){Object.assign(this,{scene:t,m:e,t:i,fx:n,amount:a,yachts:r}),this.q=new C,this.birds(),this.sea(),this.air(),this.bunting(),this.coneRow(),this.nextLeap=3}many(t,e,i=this.m.mats.world,n=!1){let r=new Ti(t,i,e);return r.frustumCulled=!1,r.castShadow=n,r.receiveShadow=!0,this.scene.add(r),r}one(t,e=this.scene){let i=new yt(t,this.m.mats.world);return e.add(i),i}birds(){let t=this.m.world.gull.clone(),e=Oe({color:16777215,roughness:.8,side:Jt});e.onBeforeCompile=n=>{ze(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; attribute vec4 aCol; varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=pow(aCol.rgb,vec3(2.2)); float ph=instanceMatrix[3][0]*.37+float(gl_InstanceID)*2.1, w=abs(position.x), rest=smoothstep(-.3,.5,sin(uTime*.6+ph)); float a=sin(uTime*9.+ph)*mix(.15,1.,rest)*.55+.12; transformed.y+=w*a+max(0.,w-.42)*sin(uTime*9.+ph-.9)*.5*rest;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <color_fragment>","diffuseColor.rgb=vB;")},e.customProgramCacheKey=()=>"gull";let i=this.nb=Math.round(44*this.amount);this.gull=this.many(t,i,e),this.flock=Array.from({length:i},(n,r)=>{let a=[[-20,14,60,38],[-262,20,40,30],[150,26,30,45],[-380,30,-60,40]][r%4];return{cx:a[0],y:a[1]+Math.random()*12,cz:a[2],R:a[3]*(.5+Math.random()),a:Math.random()*6.28,s:(.16+Math.random()*.14)*(r%2?1:-1)}}),this.sitters=[];for(let n of[this.t.land+62,this.t.start+88,300,790,940])for(let r=0;r<Math.round(7*this.amount);r++){let a=this.t.point(n+qi(5),qi(5));this.sitters.push({hx:a.x,hy:a.y+.1,hz:a.z,x:a.x,y:a.y+.1,z:a.z,vx:0,vy:0,vz:0,up:0,yaw:Math.random()*6})}this.pigeon=this.many(t,Math.max(1,this.sitters.length),e,!0)}sea(){this.boats=this.many(this.m.world.yacht,this.yachts.length),this.pod=Array.from({length:4},()=>({o:this.one(this.m.world.dolphin),t:-1})),this.pod.forEach(t=>{t.o.visible=!1}),this.runner=this.one(this.m.world.speedboat),this.runnerA=0}air(){this.heli=new pe,this.one(this.m.world.chopper,this.heli),this.blades=this.one(this.m.world.rotor,this.heli),this.blades.position.y=1.35,this.tail=this.one(this.m.world.rotor,this.heli),this.tail.scale.setScalar(.2),this.tail.position.set(.12,1.1,-4.75),this.tail.rotation.z=Math.PI/2,this.scene.add(this.heli),this.hp=new C(0,40,0),this.hv=new C,this.ship=this.one(this.m.world.airship);let t=document.createElement("canvas");t.width=1024,t.height=192;let e=t.getContext("2d");e.fillStyle="#12182a",e.fillRect(0,0,1024,192),e.fillStyle="#ffd21f",e.font='italic 900 160px "Barlow Condensed", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("KERB KINGS",512,104);let i=new Te(t);i.colorSpace=Qt;for(let n of[1,-1]){let r=new yt(new Ie(14,2.6),Oe({map:i,roughness:.6}));r.position.set(4.34*n,0,1),r.rotation.y=n*Math.PI/2,this.ship.add(r)}}bunting(){let t=[],e=[],i=[],n=["#e3122c","#ffd21f","#1565ff","#ffffff","#12a150"].map(c=>new _t(c)),r=this.t,a=[420,455,490,538,570].map(c=>{let h=r.point(c,-(r.get("wallL",c)+1)),u=r.point(c+4,r.get("wallR",c+4)+1);return[[h.x,h.y+8.2,h.z],[u.x,u.y+8.6,u.z]]});for(let c=-112;c<112;c+=15){let h=r.point(r.near(c,0),13.6),u=r.point(r.near(c+15,0),13.6);a.push([[h.x,7.4,h.z],[u.x,7.4,u.z]])}a.forEach(([c,h],u)=>{let d=Math.hypot(c[0]-h[0],c[2]-h[2]),f=Math.round(d/.85),g=v=>[c[0]+(h[0]-c[0])*v,c[1]+(h[1]-c[1])*v-Math.sin(Math.PI*v)*d*.07,c[2]+(h[2]-c[2])*v];for(let v=0;v<f;v++){let m=g(v/f),p=g((v+.8)/f),b=[(m[0]+p[0])/2,(m[1]+p[1])/2-.72,(m[2]+p[2])/2],S=n[(v+u)%5];t.push(...m,...p,...b),i.push(0,0,1);for(let T=0;T<3;T++)e.push(S.r,S.g,S.b);let M=g((v+1)/f),I=.03;t.push(...m,...M,M[0],M[1]-I,M[2],...m,M[0],M[1]-I,M[2],m[0],m[1]-I,m[2]);for(let T=0;T<6;T++)i.push(0),e.push(.1,.1,.1)}});let o=new oe;o.setAttribute("position",new Ht(t,3)),o.setAttribute("color",new Ht(e,3)),o.setAttribute("sw",new Ht(i,1)),o.computeVertexNormals();let l=new Ke({vertexColors:!0,side:Jt,roughness:.8});l.onBeforeCompile=c=>{ze(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute float sw; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float q=uTime*5.+position.x*1.3+position.z*1.1; transformed+=vec3(sin(q),.22*sin(q*1.7),cos(q*.9))*sw*.26;`)},l.customProgramCacheKey=()=>"flags",this.scene.add(new yt(o,l))}coneRow(){let t=this.t;this.cones=[];for(let e=216;e<t.lip-60;e+=5.4){let i=t.get("curve",e);if(Math.abs(i)<.017)continue;let n=i>0?1:-1,r=t.point(e,n*(t.get("half",e)+1.5));this.cones.push({hx:r.x,hy:r.y-.03,hz:r.z,x:r.x,y:r.y,z:r.z,vx:0,vy:0,vz:0,a:0,b:0,wa:0,wb:0,off:0})}this.coneMesh=this.many(this.m.world.cone,this.cones.length,this.m.mats.world,!0)}update(t,e,i,n,r){if(!i.length)return;this.moveBirds(t,i),this.moveSea(t,e,n,r),this.moveAir(t,e,n,i),this.moveCones(t,i,r);let a=i[n.cars.indexOf(n.focus)]?.at;a&&qt.uCheer.value.set(a.x,a.z,Math.min(1,a.v/30),0)}moveBirds(t,e){this.flock.forEach((i,n)=>{i.a+=i.s*t,_e.position.set(i.cx+Math.cos(i.a)*i.R,i.y+Math.sin(i.a*2.3+n)*2,i.cz+Math.sin(i.a)*i.R),_e.rotation.set(0,-i.a+(i.s>0?0:Math.PI),-.35*Math.sign(i.s),"YXZ"),_e.scale.setScalar(1.25),_e.updateMatrix(),this.gull.setMatrixAt(n,_e.matrix)}),this.gull.instanceMatrix.needsUpdate=!0,this.sitters.forEach((i,n)=>{if(i.up)i.up-=t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.vy+=(2-i.vy)*t,i.yaw=Math.atan2(i.vx,i.vz),i.up<=0&&Object.assign(i,{up:0,x:i.hx,y:i.hy,z:i.hz});else for(let r of e)if(r.at&&Math.hypot(r.at.x-i.x,r.at.z-i.z)<17){i.up=9;let a=r.at.yaw+qi(1.4);i.vx=Math.sin(a)*(11+Math.random()*7),i.vz=Math.cos(a)*(11+Math.random()*7),i.vy=6+Math.random()*4;break}_e.position.set(i.x,i.y,i.z),_e.rotation.set(i.up?-.25:0,i.yaw,0,"YXZ"),_e.scale.set(i.up?.85:.22,.85,.85),_e.updateMatrix(),this.pigeon.setMatrixAt(n,_e.matrix)}),this.pigeon.instanceMatrix.needsUpdate=!0}moveSea(t,e,i,n){this.yachts.forEach((u,d)=>{let f=d>6?e*.018*(d%2?1:-1):0,g=16+d*2;_e.position.set(u.x+(f?Math.cos(f+d)*g-Math.cos(d)*g:0),-.05+Math.sin(e*1.1+d)*.14,u.z+(f?Math.sin(f+d)*g-Math.sin(d)*g:0)),_e.rotation.set(Math.sin(e*.9+d*2)*.035,f?-f-d+(d%2?0:Math.PI):u.yaw,Math.sin(e*1.3+d)*.07+(f?.1:0),"YXZ"),_e.scale.setScalar(1),_e.updateMatrix(),this.boats.setMatrixAt(d,_e.matrix)}),this.boats.instanceMatrix.needsUpdate=!0;let r=this.runnerA+=t*.11,a=-70+Math.cos(r)*200,o=84+Math.sin(r)*34,l=this.runner,c=Math.atan2(-Math.sin(r)*200,Math.cos(r)*34);l.position.set(a,.18+Math.abs(Math.sin(e*4.3))*.3,o),l.rotation.set(-.13+Math.sin(e*4.3)*.05,c,-.12,"YXZ");for(let u of[1,-1])Math.random()<t*34&&this.fx.sparks.add(zt.water,a-Math.sin(c)*2.6+Math.cos(c)*u*.8,.15,o-Math.cos(c)*2.6-Math.sin(c)*u*.8,Math.cos(c)*u*3,2.4+Math.random()*2,-Math.sin(c)*u*3,{size:.35,grow:1.1,life:1,color:[1,1.02,1.05],alpha:.6,gravity:6});let h=this.t.gap(this.t.lip,i.focus.s);this.nextLeap-=t,(h>0&&h<12&&this.nextLeap<0||this.nextLeap<-14)&&(this.nextLeap=5,this.pod.forEach((u,d)=>{u.t=-d*.16-.05,u.in=!1,u.s=.9+Math.random()*.35})),this.pod.forEach((u,d)=>{if(u.t===-1||(u.t+=t,u.t<0))return;let f=1.9,g=u.t/f,v=b=>-272+d*9+b*20,m=b=>-1.6+Math.sin(Math.PI*b)*(9+d%2*2),p=b=>58+d%2*6-b*4;if(u.in||(u.in=!0,this.splash(v(.08),p(.08),n)),g>=1){u.t=-1,u.o.visible=!1,this.splash(v(.95),p(.95),n);return}u.o.visible=!0,u.o.position.set(v(g),m(g),p(g)),this.q.set(v(g+.02),m(g+.02),p(g+.02)),u.o.up.copy(rv),u.o.lookAt(this.q),u.o.rotateZ(Math.sin(g*3.1)*.6),u.o.scale.setScalar(u.s*2.1),Math.random()<t*40&&this.fx.sparks.add(zt.water,v(g),m(g),p(g),qi(1),0,qi(1),{size:.13,grow:.1,life:.6,color:[1,1,1.05],alpha:.8,gravity:11})})}splash(t,e,i){for(let n=0;n<26;n++){let r=Math.random()*6.28,a=Math.random()*3.4;this.fx.sparks.add(zt.water,t,.1,e,Math.cos(r)*a,3+Math.random()*6,Math.sin(r)*a,{size:.3,grow:.5,life:.9,color:[.97,1.02,1.06],alpha:.75,gravity:15})}this.fx.ring(t,.25,e,4,[.8,1,1.1],.7),i?.("dolphin",t,e)}moveAir(t,e,i,n){let r=i.time<0?i.focus:i.order[0],a=this.t.point(r.s+34,0),o=this.t.get("y",r.s);this.q.set(a.x+Math.sin(e*.4)*9+a.tz*15,o+19+Math.sin(e*.7)*2,a.z+Math.cos(e*.4)*9-a.tx*15).sub(this.hp),this.q.length()>260&&this.hp.add(this.q),this.hv.addScaledVector(this.q,t*1.5).multiplyScalar(Math.exp(-t*1.5)),this.hp.addScaledVector(this.hv,t);let l=this.heli,c=this.hv.length();l.position.copy(this.hp);let h=n[i.cars.indexOf(r)]?.at,u=h?Math.atan2(h.x-this.hp.x,h.z-this.hp.z):0;this.hy=(this.hy??u)+Math.atan2(Math.sin(u-(this.hy??u)),Math.cos(u-(this.hy??u)))*Math.min(1,t*2),l.rotation.set(.1+Math.min(.25,c*.007),this.hy,Math.sin(e*.9)*.07,"YXZ"),this.blades.rotation.y=e*31,this.tail.rotation.x=e*40;let d=e*.021+1;this.ship.position.set(-90+Math.cos(d)*190,78+Math.sin(e*.3)*2,30+Math.sin(d)*120),this.ship.rotation.y=Math.atan2(-Math.sin(d)*190,Math.cos(d)*120)}moveCones(t,e,i){let n=!1;this.cones.forEach((r,a)=>{if(r.off)r.off-=t,r.off<=0?Object.assign(r,{off:0,x:r.hx,y:r.hy,z:r.hz,a:0,b:0,pop:0}):(r.y>r.hy||r.vy>.3)&&(r.vy-=20*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.a+=r.wa*t,r.b+=r.wb*t,r.y<r.hy+.12&&r.vy<0&&(r.y=r.hy+.12,r.vy*=-.4,r.vx*=.6,r.vz*=.6,r.wa*=.6,r.wb*=.6,Math.abs(r.vy)<1&&(r.vy=0,r.y=r.hy+.16,r.a=Math.PI/2)));else for(let o of e){let l=o.at;if(!(!l||l.v<4||Math.abs(l.x-r.x)>1.5||Math.abs(l.z-r.z)>1.5)){r.off=11,r.vx=Math.sin(l.yaw)*l.v*(.5+Math.random()*.4)+qi(4),r.vz=Math.cos(l.yaw)*l.v*(.5+Math.random()*.4)+qi(4),r.vy=5+Math.random()*5,r.wa=qi(16),r.wb=qi(16),i?.("cone",r.x,r.z);break}}r.pop=Math.min(1,(r.pop??1)+t*4),!(!r.off&&r.pop>=1&&r.set)&&(r.set=!r.off&&r.pop>=1,n=!0,_e.position.set(r.x,r.y,r.z),_e.rotation.set(r.a,r.b,0),_e.scale.setScalar(1.25*r.pop),_e.updateMatrix(),this.coneMesh.setMatrixAt(a,_e.matrix))}),n&&(this.coneMesh.instanceMatrix.needsUpdate=!0)}};var cu=[[0,1.5,0],[-3.3,1,.25],[3.3,.7,.35],[6.2,0,2.6]],hu=["#ffd21f","#dfe4ea","#d98a4a"],Ca=class{constructor(t,e){this.track=e,this.g=new pe,this.g.visible=!1,t.add(this.g),this.s=e.start+24;let i=e.point(this.s,-1);this.at=new C(i.x,i.y,i.z),this.g.position.copy(this.at),this.g.rotation.y=e.yaw(this.s)+Math.PI,cu.slice(0,3).forEach(([n,r,a],o)=>{let l=document.createElement("canvas");l.width=256,l.height=128;let c=l.getContext("2d");c.fillStyle=hu[o],c.fillRect(0,0,256,128),c.fillStyle="#12182a",c.font='italic 900 130px "Barlow Condensed", sans-serif',c.textAlign="center",c.textBaseline="middle",c.fillText(o+1,124,72);let h=new Te(l);h.colorSpace=Qt;let u=Oe({color:hu[o],roughness:.5}),d=Oe({color:"#1d2640",roughness:.7}),f=new yt(new mi(3.1,r,4.6),[u,u,d,d,Oe({map:h,roughness:.5}),u]);f.position.set(n,r/2,a),f.castShadow=f.receiveShadow=!0,this.g.add(f)})}race(t){let e=new on({solo:!0}),i=t.find(a=>a.you),n=t.slice(0,3);i&&i.place>3&&n.push(i),e.cars=n.map((a,o)=>new vs(this.track,a.who,o,()=>{})),e.human=null,e.focus=e.cars[0],e.order=[...e.cars],e.brains=[],e.time=9,e.items.boxes=[],e.items.bolts=[],e.parade=!0;let r=this.g.rotation.y;return e.cars.forEach((a,o)=>{let[l,c,h]=cu[o];a.x=this.at.x+Math.cos(r)*l+Math.sin(r)*h,a.z=this.at.z-Math.sin(r)*l+Math.cos(r)*h,a.y=this.at.y+c,a.yaw=r,a.s=this.s,a.d=0,a.base=c,a.emit=()=>{}}),this.g.visible=!0,this.boom=.3,this.n=0,e}update(t,e,i,n,r){if(!this.g.visible||(e.forEach((u,d)=>{d<3&&u.actor.left<.2&&u.actor.act("cheer",2+d*.4)}),this.boom-=t,this.boom>0))return;this.boom=.35+Math.random()*.75,this.n++;let a=r.position,o=new C(0,0,-1).applyQuaternion(r.quaternion),l=new C(-o.z,0,o.x),c=a.clone().addScaledVector(o,52).addScaledVector(l,(Math.random()-.35)*46);c.y=a.y+15+Math.random()*11;let h=[[7,1.2,.8],[7,4.5,.6],[.8,2.6,7],[1,6,1.8],[6,1.2,6]][this.n%5];for(let u=0;u<64;u++){let d=Math.random()*2-1,f=Math.random()*6.283,g=Math.sqrt(1-d*d),v=13+Math.random()*2;i.sparks.add(zt.spark,c.x,c.y,c.z,g*Math.cos(f)*v,d*v,g*Math.sin(f)*v,{size:.17,life:1.4,color:h,gravity:6,drag:1.1,stretch:.05})}i.sparks.add(zt.flame,c.x,c.y,c.z,0,0,0,{size:3,grow:9,life:.22,color:h,alpha:.7});for(let u=0;u<9;u++)i.sparks.add(zt.smoke,c.x,c.y,c.z,(Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14,{size:1,grow:2.4,life:1.8,color:h.map(d=>.25+Math.min(1,d*.16)),alpha:.45,drag:1.6,gravity:.6});n("firework"),this.n%3===1&&i.confetti(this.at.x,this.at.y+7,this.at.z,60)}hide(){this.g.visible=!1}};var uu=()=>new C,Pi=(s,t,e)=>s+(t-s)*e,Ia=class{constructor(t,e){this.track=t,this.set=e,this.cam=new Re(70,1.78,.2,5e3),this.shake=0,this.yaw=0,this.pos=uu(),this.aim=uu(),this.fov=70,this.mode="chase",this.t=0,this.speed=0,this.punch=0,this.shot=0,this.h=0}cut(t){this.mode=t,this.t=0,this.fresh=!0}bump(t){this.set.shake&&(this.shake=Math.min(1.1,this.shake+t))}update(t,e,i){this.t+=e;let n=t?.at;if(!n)return;let r=t.car;this.mode==="chase"?this.chase(t,n,r,e,i):this.mode==="intro"?this.intro():this.mode==="side"?this.side(n,r,e):this.mode==="podium"?this.orbit(n,e,7.4,2.9,.3,this.offset):this.mode==="prize"?this.prize(e):this.mode==="show"&&this.orbit(n,e,this.wide?6.4:5.2,1.35,.22,this.offset),this.shake*=Math.exp(-e*5.5);let a=this.shake*this.shake*.34,o=performance.now()/1e3;a>4e-4&&(this.cam.position.x+=Math.sin(o*71)*a,this.cam.position.y+=Math.sin(o*83+1)*a,this.cam.rotateZ(Math.sin(o*59)*a*.1)),this.punch*=Math.exp(-e*3.2),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld()}chase(t,e,i,n,r){let a=Math.min(1,Math.max(0,e.v)/56),o=i.boost>0||i.comet>0?1:0,l=this.fresh?1:Math.min(1,n*(i.air&&!i.hopped?3:7.5)),c=i.yaw-(i.drift?this.lean=Pi(this.lean||0,i.drift*.13,Math.min(1,n*5)):this.lean=Pi(this.lean||0,0,Math.min(1,n*5)));this.yaw+=Math.atan2(Math.sin(c-this.yaw),Math.cos(c-this.yaw))*l,this.h=this.fresh?e.y:Pi(this.h,e.y,Math.min(1,n*(i.air?5:13)));let h=i.air&&!i.hopped?1:0;this.big=Pi(this.fresh?0:this.big,h,Math.min(1,n*3)),this.far=Pi(this.fresh?5.3:this.far,5.15+a*.55+o*.9+this.big*1.9,Math.min(1,n*4));let u=r?this.yaw+Math.PI:this.yaw,d=this.far,f=Math.sin(u),g=Math.cos(u),v=2.35+this.big*.5;this.cam.position.set(e.x-f*d,this.h+v,e.z-g*d);let m=this.track.project(this.cam.position.x,this.cam.position.z,i.s),p=this.track.height(m.s,Math.max(-9,Math.min(9,m.d)))+.9;this.cam.position.y<p&&!this.track.inGap(m.s)&&(this.cam.position.y=p),this.cam.up.set(0,1,0),this.cam.lookAt(e.x+f*4.2,this.h+1.02-this.big*.5,e.z+g*4.2),this.cam.rotateZ((i.rate||0)*.007*a*(r?0:1));let b=this.set.fov;this.fov=Pi(this.fresh?b:this.fov,b+a*7+o*13+this.big*5,Math.min(1,n*5)),this.cam.fov=this.fov,this.speed=Pi(this.speed,this.set.blur?Math.max(0,a-.62)*.9+o*.75:0,Math.min(1,n*6)),this.fresh=!1}intro(){let t=[{a:[-330,30,150],b:[-210,17,112],la:[-262,4,20],lb:[-262,5,40],f:50},{a:[150,48,-40],b:[98,36,-60],la:[60,22,-190],lb:[20,24,-210],f:52},{a:[27,4.1,5.5],b:[9,4.6,4.5],la:[-8,3.9,-2.5],lb:[-16,3.9,-.5],f:48}],e=2.1,i=Math.min(2,Math.floor(this.t/e)),n=t[i],r=Math.min(1,this.t/e-i),a=r*.9+.1*r*r;this.cam.position.set(...n.a.map((o,l)=>Pi(o,n.b[l],a))),this.cam.up.set(0,1,0),this.cam.lookAt(...n.la.map((o,l)=>Pi(o,n.lb[l],a))),this.cam.fov=n.f,this.speed=0,this.introDone=this.t>=e*3}side(t,e,i){let n=this.track,r=this.spot?n.gap(e.s,this.spot.s):99;if(!this.spot||r>26||r<-90||this.t>7||this.fresh){this.t=0,this.shot=(this.shot+1)%5;let o=e.s+34,l=this.shot%2?1:-1,c=this.shot,h=n.point(o,l*((l>0?n.get("wallR",o):n.get("wallL",o))-(c===2?2.4:.9)));this.spot={s:n.mod(o),x:h.x,y:n.get("y",o)+[1,2.6,.55,5.5,1.5][c],z:h.z,f:[46,38,62,44,34][c],chase:c===3},n.inGap(o)&&(this.spot={...this.spot,x:-262,z:74,y:6,f:50}),this.fresh=!0}let a=this.spot;if(a.chase){let o=e.yaw+Math.PI*.82+Math.sin(this.t*.4)*.25;this.cam.position.set(t.x+Math.sin(o)*-7,t.y+2,t.z+Math.cos(o)*-7)}else this.cam.position.set(a.x,a.y,a.z);this.aim.lerp(new C(t.x,t.y+.8,t.z),this.fresh?1:Math.min(1,i*9)),this.fresh=!1,this.cam.up.set(0,1,0),this.cam.lookAt(this.aim),this.cam.fov=Pi(this.cam.fov,a.f,1),this.speed=0}prize(){let t=this.stage,e=Math.min(1,this.t/3),i=1-(1-e)**3,n=t.yaw+.3-i*.22+Math.sin(this.t*.25)*.05,r=17-i*2.6,a=5-i*2.1;this.cam.position.set(t.x+Math.sin(n)*r,t.y+a,t.z+Math.cos(n)*r),this.cam.up.set(0,1,0),this.cam.lookAt(t.x,t.y+2,t.z),this.offset&&this.cam.translateX(this.offset[0]),this.cam.fov=46,this.speed=0}orbit(t,e,i,n,r,a){let o=this.mode==="show"?t.yaw-.72+Math.sin(this.t*r)*.35:t.yaw+.62+this.t*r;this.cam.position.set(t.x+Math.sin(o)*i,t.y+n,t.z+Math.cos(o)*i),this.cam.up.set(0,1,0),this.cam.lookAt(t.x,t.y+.78,t.z),a&&(this.cam.translateX(a[0]),this.cam.translateY(a[1])),this.cam.fov=38,this.speed=0}};function du(s,t,e){let n={},r=new Re(27,1,.1,20),a=new Me(160,160),o=new Uint8Array(25600*4),l=document.createElement("canvas");l.width=l.height=160;let c=l.getContext("2d"),h=new Ss(s,{glow:3,msaa:4});h.size(160,160);let u=qt.uFarOn.value,d=h.draw.bind(h);h.draw=(f,g)=>d(f,g||a),qt.uFarOn.value=0;for(let f of an){let g=new Ei;g.background=new _t(f.paint[0]).lerp(new _t("#ffffff"),.22),g.environment=e;let v=new ds(16769722,4);v.position.set(-1.5,2,2.4),g.add(v,new us(16777215,14201996,1.1));let m=Wi({colors:f.paint}),p=new yt(t.folk["head_"+f.id],m),b=new yt(t.folk["body_"+f.id],m);p.position.y=.42,p.rotation.y=-.34,g.add(p,b);let S=f.id==="zizi"||f.id==="nami"?.09:0;r.position.set(0,.55+S,2.25+S*3),r.lookAt(0,.48+S,0),r.updateMatrixWorld(),qt.uCamW.value.copy(r.matrixWorld),h.render(g,r),s.readRenderTargetPixels(a,0,0,160,160,o);let M=c.createImageData(160,160);for(let I=0;I<160;I++)M.data.set(o.subarray((159-I)*160*4,(160-I)*160*4),I*160*4);c.putImageData(M,0,0),n[f.id]=l.toDataURL("image/webp",.9),m.dispose()}return qt.uFarOn.value=u,a.dispose(),n}var oi=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`,ge="#12182a",Pa=(s,t)=>`<g transform="translate(${s})"><rect x="-9" y="17" width="18" height="36" rx="5" fill="${t}" stroke="${ge}" stroke-width="3.5"/><rect x="-5" y="9" width="10" height="8" fill="#c9d1da" stroke="${ge}" stroke-width="3"/><path d="M3 24-5 37h5l-2 10 8-14H1z" fill="#ffd21f" stroke="${ge}" stroke-width="1.6" stroke-linejoin="round"/></g>`,cn={nitro:oi(Pa(32,"#1f7bff")),nitro3:oi(Pa(15,"#1f7bff")+Pa(49,"#1f7bff")+Pa(32,"#e3122c")),tyre:oi(`<circle cx="32" cy="32" r="25" fill="#23252c" stroke="${ge}" stroke-width="3"/><circle cx="32" cy="32" r="13.5" fill="#dfe4ea" stroke="${ge}" stroke-width="3"/><path d="M32 32V20M32 32l11.400-3.700M32 32l7 9.700M32 32l-7 9.700M32 32l-11.400-3.700" stroke="${ge}" stroke-width="3.5"/><circle cx="32" cy="32" r="4" fill="#e3122c"/>`),hornet:oi(`<ellipse cx="20" cy="20" rx="13" ry="7" transform="rotate(28 20 20)" fill="#d9f1ff" stroke="${ge}" stroke-width="3"/><ellipse cx="44" cy="20" rx="13" ry="7" transform="rotate(-28 44 20)" fill="#d9f1ff" stroke="${ge}" stroke-width="3"/><path d="M32 18c9 0 14 8 14 18S39 58 32 60c-7-2-14-14-14-24s5-18 14-18z" fill="#ffc21a" stroke="${ge}" stroke-width="3.500"/><path d="M19 33h26M20 43h24M25 52h14" stroke="${ge}" stroke-width="5"/><circle cx="27" cy="25" r="2.600" fill="${ge}"/><circle cx="37" cy="25" r="2.600" fill="${ge}"/>`),oil:oi(`<path d="M8 46c0-6 9-5 12-9s-2-8 5-10 9 4 15 3 13 2 13 8 5 7 4 12-13 8-25 8S8 53 8 46z" fill="#1b1c26" stroke="${ge}" stroke-width="3"/><path d="M19 46c3-4 9-3 13-6" stroke="#7d8cff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M39 6c6 8 8 11 8 15a8 8 0 0 1-16 0c0-4 2-7 8-15z" fill="#2b2d3a" stroke="${ge}" stroke-width="3"/>`),airbag:oi(`<path d="M32 6c9 6 17 7 22 7 0 22-6 36-22 45C16 49 10 35 10 13c5 0 13-1 22-7z" fill="#22b8e8" stroke="${ge}" stroke-width="3.500"/><path d="M32 13v37c-11-7-15-17-15.500-31C22 18.500 27 16.500 32 13z" fill="#bdeeff"/>`),horn:oi(`<path d="M10 25h11L44 10v44L21 39H10z" fill="#e3122c" stroke="${ge}" stroke-width="3.500" stroke-linejoin="round"/><path d="M50 22c4 6 4 14 0 20M56 15c7 10 7 24 0 34" stroke="#ffd21f" stroke-width="4.500" fill="none" stroke-linecap="round"/>`),comet:oi(`<path d="M4 58c8-2 12-9 17-14l8 8C23 57 14 62 4 58z" fill="#ff7a1a"/><path d="M58 6c-16-1-30 9-38 27l11 11C49 36 59 22 58 6z" fill="#fff6e0" stroke="${ge}" stroke-width="3.500"/><path d="M58 6c-5 0-10 1-14.500 3l11.500 11.500C57 16 58 11 58 6z" fill="#e3122c" stroke="${ge}" stroke-width="3"/><circle cx="39" cy="25" r="5.500" fill="#1f7bff" stroke="${ge}" stroke-width="3"/><path d="M21 31 9 35l8 6zM33 43l-4 12-6-8z" fill="#ffd21f" stroke="${ge}" stroke-width="3" stroke-linejoin="round"/>`),nut:oi(`<path d="M32 5 55 18.500v27L32 59 9 45.500v-27z" fill="#ffc21a" stroke="${ge}" stroke-width="4"/><circle cx="32" cy="32" r="11" fill="${ge}"/>`),pause:oi('<path d="M20 14v36M44 14v36" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>'),brake:oi('<path d="M14 24l18 18 18-18" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),look:oi('<path d="M50 44c0-16-8-24-24-24h-12m12-12L13 20l13 12" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')},As={nitro:"Nitro",nitro3:"Triple nitro",tyre:"Spare tyre",hornet:"Hornet drone",oil:"Oil slick",airbag:"Airbag",horn:"Air horn",comet:"Comet"},fu={nitro:"One burst of speed",nitro3:"Three bursts of speed",tyre:"Fires ahead and bounces off walls. Hold look back to throw it behind",hornet:"Flies to the car in front of you",oil:"Drops behind you",airbag:"Blocks the next hit",horn:"Knocks away everyone nearby",comet:"Full speed and nothing can hit you"};var Xi=s=>{let t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstChild};var pu='<h1 class="mark">KERB<span>KINGS</span></h1><div class="kerb"></div>',ec=s=>`${s}${["th","st","nd","rd"][s%10>3||s>10&&s<14?0:s%10]}`,tc=[["level","Difficulty","How fast and how mean the other drivers are",Object.entries(sa).map(([s,t])=>[s,t.label])],["laps","Race length","A lap takes about half a minute",[[3,"3 laps"],[5,"5 laps"]]],["quality","Picture quality","Lower it if the game stutters. It reloads the track",[["low","Low"],["medium","Medium"],["high","High"]]],["fps","Frame rate","A limit saves battery and keeps laptops cool",[[30,"30"],[60,"60"],[0,"No limit"]]],["fov","Field of view","How wide the camera sees",55,85,1],["steer","Steering strength","Lower is gentler, higher is sharper",.5,1.5,.1],["music","Music volume","",0,1,.05],["sound","Sound volume","Engines, hits and the crowd",0,1,.05],["help","Steering help","Follows bends a little and straightens the car when you let go","yn"],["slow","Slow motion on the big jump","A short dramatic moment in the air","yn"],["shake","Camera shake","Turn off if it bothers you","yn"],["blur","Speed blur","Blurs the edges when you go fast","yn"],["counter","Show frame rate","A small number at the top","yn"]],La=class{constructor(t,e){this.root=t,this.g=e,this.page=null,this.back=null,t.addEventListener("pointerover",i=>{i.target.closest("button")&&i.pointerType==="mouse"&&e.sound.play("hover")})}show(t,e=null){this.root.querySelectorAll(".screen").forEach(i=>i.remove()),this.page=t,this.back=e,t&&(this.root.append(t),(t.querySelector("[autofocus]")||t.querySelector("button"))?.focus({preventScroll:!0}))}on(t,e){for(let[i,n]of Object.entries(e))t.querySelectorAll(i).forEach(r=>r.addEventListener("click",()=>{this.g.sound.start(),this.g.sound.play(/back|no/.test(i)?"back":"click"),n(r)}));return t}start(){let t=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<900,e=this.g.save.settings.device||(t?"phone":"computer"),i=(n,r)=>`<button class="btn ${n===e?"main":""}" ${n===e?"autofocus":""} data-d="${n}">${r}</button>`;this.show(this.on(Xi(`<div class="screen">${pu}<p class="ask">Phone or computer?</p><div class="row">${e==="phone"?i("phone","Phone or tablet")+i("computer","Computer"):i("computer","Computer")+i("phone","Phone or tablet")}</div></div>`),{"[data-d]":n=>this.g.chooseDevice(n.dataset.d)}))}main(){let t=this.g.save.records;this.show(this.on(Xi(`<div class="screen">${pu}<div class="list two"><button class="btn main" autofocus id="race">Race</button><button class="btn" id="trial">Time trial</button><button class="btn" id="how">How to play</button><button class="btn" id="set">Settings</button><button class="btn" id="quit">Quit to all games</button></div><p class="best">Best lap <b>${xi(t.lap)}</b> &nbsp; Wins <b>${t.wins}</b></p></div>`),{"#race":()=>this.g.pick(!1),"#trial":()=>this.g.pick(!0),"#how":()=>this.help(()=>this.main()),"#set":()=>this.settings(()=>this.main()),"#quit":()=>this.sure("Leave the game?","You go back to the page with all the games.","Leave",()=>{location.href="../"},()=>this.main())}))}pick(t,e){let i=this.g.save.settings,n=this.on(Xi(`<div class="screen pick"><div class="head"><h2>${t?"Time trial":"Pick your driver"}</h2></div><div class="who" aria-live="polite"></div><div class="faces">${an.map(a=>`<button class="face" data-id="${a.id}" aria-label="${a.name}, ${a.animal}" style="--c:${a.paint[0]};background-image:url(${this.g.faces[a.id]||""})"><span>${a.name}</span></button>`).join("")}</div><div class="foot"><button class="btn small" id="back">Back</button>${t?"":this.seg("level",tc[0][3],i.level)}${this.seg("laps",tc[1][3],i.laps)}<button class="btn main" id="ok">${t?"Start":"Race"}</button></div></div>`),{"#back":()=>this.g.toMenu(),"#ok":()=>this.g.startRace({trial:t}),"[data-id]":a=>r(a.dataset.id)}),r=(a,o)=>{let l=an.find(h=>h.id===a);n.querySelectorAll(".face").forEach(h=>h.setAttribute("aria-pressed",h.dataset.id===a));let c=(h,u)=>`<div class="stat"><span>${h}</span><span class="pips" role="img" aria-label="${u} of 5">${[1,2,3,4,5].map(d=>`<i class="${d<=u?"on":""}"></i>`).join("")}</span></div>`;n.querySelector(".who").innerHTML=`<h3>${l.name}</h3><div class="car">${l.car}</div><p>${l.line}</p>${c("Top speed",l.top)}${c("Pick-up",l.accel)}${c("Cornering",l.grip)}${c("Weight",l.weight)}`,this.g.preview(a),o||n.querySelector("#ok").focus({preventScroll:!0})};this.wire(n),this.show(n,()=>this.g.toMenu()),r(e,!0),n.querySelector("#ok").focus({preventScroll:!0})}seg(t,e,i){return`<span class="seg" role="group" data-set="${t}">${e.map(([n,r])=>`<button data-v="${n}" aria-pressed="${n===i}">${r}</button>`).join("")}</span>`}wire(t){t.querySelectorAll(".seg").forEach(e=>e.addEventListener("click",i=>{let n=i.target.closest("button");if(!n)return;let r=n.dataset.v,a=e.dataset.set;(a==="laps"||a==="fps")&&(r=+r),(r==="yes"||r==="no")&&(r=r==="yes"),this.g.change(a,r),this.g.sound.play("click"),e.querySelectorAll("button").forEach(o=>o.setAttribute("aria-pressed",o===n))})),t.querySelectorAll("input[type=range]").forEach(e=>e.addEventListener("input",()=>this.g.change(e.dataset.set,+e.value)))}settings(t,e=!1){let i=this.g.save.settings,n=tc.filter(o=>!e||!["level","laps","quality"].includes(o[0])),r=o=>Array.isArray(o[3])?this.seg(o[0],o[3],i[o[0]]):o[3]==="yn"?this.seg(o[0],[["yes","On"],["no","Off"]],i[o[0]]?"yes":"no"):`<input type="range" aria-label="${o[1]}" data-set="${o[0]}" min="${o[3]}" max="${o[4]}" step="${o[5]}" value="${i[o[0]]}">`,a=this.on(Xi(`<div class="screen ${e?"dim":""}"><div class="sheet"><h2>Settings</h2><div class="scroll">${n.map(o=>`<div class="set"><b>${o[1]}</b><small>${o[2]}</small><span class="ctl">${r(o)}</span></div>`).join("")}</div><div class="row" style="margin-top:16px"><button class="btn small" id="back" autofocus>Done</button><button class="btn small" id="reset">Reset all</button></div></div></div>`),{"#back":t,"#reset":()=>this.sure("Reset all settings?","Your records stay.","Reset",()=>{this.g.resetSettings(),this.settings(t,e)},()=>this.settings(t,e))});this.wire(a),this.show(a,t)}help(t,e=!1){let i=this.g.phone,n=(...a)=>a.map(o=>`<kbd>${o}</kbd>`).join(" "),r=i?[["Left thumb","Slide to steer. The car drives forward by itself"],["Drift","Hold while steering to slide round a bend"],["Item","Use what you picked up"],["Arrow down","Brake"],["Curved arrow","Look behind"]]:[[n("W","\u2191"),"Drive"],[n("A","D")+" "+n("\u2190","\u2192"),"Steer"],[n("S","\u2193"),"Brake and reverse"],[n("Space"),"Hold to drift. Tap in the air for a trick"],[n("E","Enter"),"Use item"],[n("C"),"Look behind"],[n("Esc"),"Pause"]];this.show(this.on(Xi(`<div class="screen ${e?"dim":""}"><div class="sheet wide"><h2>How to play</h2><div class="scroll"><div><div class="keys">${r.map(([a,o])=>`<span>${i?`<b>${a}</b>`:a}</span><span>${o}</span>`).join("")}</div><p class="tips"><b>Drift for speed.</b> Sparks turn blue, then orange, then pink. Let go for a boost.</p><p class="tips"><b>Start fast.</b> ${i?"Touch Drift":"Press drive"} as the 1 appears, not before.</p><p class="tips"><b>Trick the jumps.</b> ${i?"Tap Drift":"Tap Space"} in the air and you land with a boost.</p><p class="tips"><b>Golden nuts</b> raise your top speed. <b>Follow closely</b> behind a car to slingshot past.</p>${i?"":'<p class="tips">A gamepad works too: right trigger drives, left trigger brakes, bumpers drift, X or Y uses an item.</p>'}</div><div class="items">${Object.keys(As).map(a=>`${cn[a]}<span>${As[a]}<small>${fu[a]}</small></span>`).join("")}</div></div><div style="margin-top:16px"><button class="btn small" id="back" autofocus>Done</button></div></div></div>`),{"#back":t}),t)}sure(t,e,i,n,r){this.show(this.on(Xi(`<div class="screen dim"><div class="sheet"><h2>${t}</h2><p>${e}</p><div class="row" style="margin-top:20px"><button class="btn" id="no" autofocus>Cancel</button><button class="btn" id="yes">${i}</button></div></div></div>`),{"#yes":n,"#no":r}),r)}pause(t){let e=()=>this.pause(t);this.show(this.on(Xi(`<div class="screen dim"><h2 class="big" style="font-size:84px">Paused</h2><p class="best">${t}</p><div class="list two"><button class="btn main" autofocus id="go">Resume</button><button class="btn" id="set">Settings</button><button class="btn" id="how">How to play</button><button class="btn" id="re">Restart</button><button class="btn" id="menu">Main menu</button></div></div>`),{"#go":()=>this.g.resume(),"#set":()=>this.settings(e,!0),"#how":()=>this.help(e,!0),"#re":()=>this.sure("Restart the race?","You lose this run.","Restart",()=>this.g.restart(),e),"#menu":()=>this.sure("Go to the main menu?","You lose this run.","Leave race",()=>this.g.toMenu(),e)}),()=>this.g.resume())}end({rows:t,me:e,time:i,best:n,broke:r,trial:a}){let o=a?`<div class="table">${e.laps.map((c,h)=>`<div class="${c===n?"you":""}"><span class="n">${h+1}</span><span></span><span>Lap</span><span>${xi(c)}</span></div>`).join("")}</div>`:`<div class="table">${t.map(c=>`<div class="${c.you?"you":""}"><span class="n">${c.place}</span><img alt="" src="${this.g.faces[c.who.id]||""}" style="--c:${c.who.paint[0]}"><span>${c.who.name}</span><span>${xi(c.time)}</span></div>`).join("")}</div>`,l=c=>c?' <span class="new">New record</span>':"";this.show(this.on(Xi(`<div class="screen end"><div><div class="big place">${a?xi(i):ec(t.find(c=>c.you).place)}</div><p class="best" style="margin-top:14px">Race <b>${xi(i)}</b>${l(r.race)}</p><p class="best">Best lap <b>${xi(n)}</b>${l(r.lap)}</p></div>${o}<div class="row"><button class="btn main" autofocus id="re">Race again</button><button class="btn" id="pick">Change driver</button><button class="btn" id="menu">Main menu</button></div></div>`),{"#re":()=>this.g.restart(),"#pick":()=>this.g.pick(a),"#menu":()=>this.g.toMenu()}),()=>this.g.toMenu())}error(t){this.show(this.on(Xi(`<div class="screen"><div class="sheet"><h2>The game could not start</h2><p>${t}</p><div class="row" style="margin-top:20px"><button class="btn main" id="go">Try again</button></div></div></div>`),{"#go":()=>location.reload()}))}move(t){let e=[...this.page?.querySelectorAll("button, input, a")||[]].filter(n=>n.offsetParent);if(!e.length)return;let i=e.indexOf(document.activeElement);e[(i+t+e.length)%e.length].focus(),this.g.sound.play("hover")}};var mu=Object.keys(As),lr=s=>document.querySelector(s),Da=class{constructor(t,e){this.g=e,t.insertAdjacentHTML("beforeend",`<div id="hud" class="hide"><div id="bars" class="hide"></div><div id="slot"></div><div id="slotkey"></div><div id="rank"></div><div id="laps"><b></b><span></span><small></small></div><canvas id="map" width="380" height="300"></canvas><div id="speed"><div id="nuts">${cn.nut}<span>0</span></div><b>0</b><small>km/h</small><div id="gauge"><i></i></div></div><div id="msg" role="status"></div><div id="count"></div><div id="warn" class="hide">Wrong way</div><div id="tip" class="hide"></div><div id="fps" class="hide"></div><div id="skip" class="hide"></div></div><div id="touch" class="hide"><div id="steer"></div><div id="ringpad"><i></i></div><button class="tb" id="tlook" aria-label="Look behind">${cn.look}</button><button class="tb" id="tbrake" aria-label="Brake">${cn.brake}</button><button class="tb" id="titem" aria-label="Use item"></button><button class="tb" id="tdrift">Drift</button><button class="tb" id="tpause" aria-label="Pause">${cn.pause}</button></div>`),this.e=Object.fromEntries(["hud","slot","slotkey","rank","laps","map","speed","nuts","gauge","msg","count","warn","tip","fps","skip","bars","touch","titem","ringpad"].map(i=>[i,lr("#"+i)])),this.last={},this.seen=new Set,this.touchSetup()}put(t,e,i){return this.last[t]===i?!1:(this.last[t]=i,e.textContent=i,!0)}show(t){this.e.hud.classList.toggle("hide",!t),this.e.touch.classList.toggle("hide",!t||!this.g.phone),document.body.classList.toggle("racing",t)}reset(t){this.last={},this.e.msg.className="",this.e.count.textContent="",this.e.count.className="",this.e.warn.classList.add("hide"),this.tip(""),this.drawMap(t.track),this.e.slot.innerHTML="",this.e.titem.innerHTML="",this.item=void 0,this.e.rank.classList.toggle("hide",t.solo)}finish(){this.tip("");for(let t of["slot","slotkey","map","speed","warn","touch"])this.e[t].style.visibility="hidden"}intro(t){this.e.warn.style.visibility="";for(let e of["slot","slotkey","rank","laps","map","speed"])this.e[e].style.visibility=t?"hidden":"";this.e.bars.classList.toggle("hide",!t),this.e.skip.classList.toggle("hide",!t),this.e.skip.textContent=this.g.phone?"Tap to skip":"Press any key to skip",this.e.touch.style.visibility=t?"hidden":""}bounce(t){let e=this.e[t];e.classList.remove("hop"),e.offsetWidth,e.classList.add("hop")}say(t){let e=this.e.msg;e.textContent=t,e.className="",e.offsetWidth,e.className="show"}countdown(t){let e=this.e.count;e.textContent=t,e.className="",e.offsetWidth,e.className="tick"}tip(t,e=0){this.e.tip.innerHTML=t,this.e.tip.classList.toggle("hide",!t),this.tipT=e}teach(t,e,i=4.5){this.seen.has(t)||this.tipT>0||(this.seen.add(t),this.tipKey=t,this.tip(e,i))}update(t,e,i){let n=this.e,r=t.laps,[a,o,l]=n.laps.children;if(!t.solo&&this.put("rank",n.rank,"")|0,!t.solo&&this.rankNow!==e.rank+"/"+!!this.last.r){let u=ec(e.rank);n.rank.innerHTML=`${e.rank}<small>${u.slice(-2)}</small>`,n.rank.className=e.rank===1?"first pop":"pop",this.rankNow=e.rank+"/"+!!this.last.r}this.put("lap",a,`Lap ${Math.max(1,Math.min(r,e.lap))}/${r}`),this.put("time",o,xi(Math.max(1e-4,e.done||t.time))==="\u2013"?"0:00.00":xi(Math.max(1e-4,e.done||t.time))),this.put("bl",l,e.laps.length?`Best ${xi(Math.min(...e.laps))}`:"");let c=Math.round(Math.abs(e.v)*5.2);this.put("kmh",n.speed.querySelector("b"),c),this.put("nuts",n.nuts.lastElementChild,e.bolts);let h=Math.min(1,Math.abs(e.v)/58);n.gauge.firstChild.style.transform=`scaleX(${h.toFixed(3)})`,n.gauge.classList.toggle("hot",e.boost>0||e.comet>0),n.speed.classList.toggle("fast",e.boost>0||e.comet>0),this.slot(e),n.warn.classList.toggle("hide",!(e.wrong>.9)),this.tipT>0&&((this.tipT-=i)<=0||this.tipKey==="item"&&!e.item)&&this.tip(""),this.mapDots(t,e)}slot(t){let e=this.e,i=t.roll>0,n=i?mu[Math.floor(performance.now()/75)%mu.length]:t.item,r=n+(i?"r":"")+t.count;if(r===this.item)return;i&&this.g.sound.play("roll"),this.item=r;let a=n?cn[n==="nitro3"&&t.count===1?"nitro":n]:"";e.slot.innerHTML=a,e.titem.innerHTML=a,e.slot.className=n?i?"rolling":"full":"none",e.slotkey.innerHTML=n&&!i?`<b>${As[n]}${t.count>1?" \xD7"+t.count:""}</b>${this.g.padUsed?"X":"E"} to use`:""}drawMap(t){let e=1e9,i=-1e9,n=1e9,r=-1e9;for(let d=0;d<t.n;d++)e=Math.min(e,t.x[d]),i=Math.max(i,t.x[d]),n=Math.min(n,t.z[d]),r=Math.max(r,t.z[d]);let a=Math.min(340/(i-e),260/(r-n));this.mp=(d,f)=>[190+(d-(e+i)/2)*a,150+(f-(n+r)/2)*a];let o=this.base=document.createElement("canvas");o.width=380,o.height=300;let l=o.getContext("2d");l.lineJoin="round";let c=()=>{l.beginPath();for(let d=0;d<=t.n;d+=3)l[d?"lineTo":"moveTo"](...this.mp(t.x[d%t.n],t.z[d%t.n]));l.closePath()};c(),l.strokeStyle="#12182a",l.lineWidth=19,l.stroke(),c(),l.strokeStyle="#fff6e0",l.lineWidth=9,l.stroke();let h=t.point(t.start,-14),u=t.point(t.start,14);l.beginPath(),l.moveTo(...this.mp(h.x,h.z)),l.lineTo(...this.mp(u.x,u.z)),l.strokeStyle="#e3122c",l.lineWidth=8,l.stroke()}mapDots(t,e){if((this.mt=(this.mt||0)+1)%3)return;let i=this.e.map.getContext("2d");i.clearRect(0,0,380,300),i.drawImage(this.base,0,0);for(let n of[...t.cars.filter(r=>r!==e),e]){let[r,a]=this.mp(n.x,n.z),o=n===e?15:10;i.beginPath(),i.arc(r,a,o,0,7),i.fillStyle=n.who.paint[0],i.fill(),i.lineWidth=n===e?6:4,i.strokeStyle=n===e?"#ffd21f":"#12182a",i.stroke()}}touchSetup(){let t=this.g.input.touch,e=lr("#steer"),i=this.e.ringpad.firstChild,n=null,r=0,a=l=>{t.steer=l,i.style.transform=`translateX(${l*38}px)`};e.addEventListener("pointerdown",l=>{n=l.pointerId,r=l.clientX;try{e.setPointerCapture(n)}catch{}a(0)}),e.addEventListener("pointermove",l=>{if(l.pointerId!==n)return;let c=l.clientX-r,h=Math.max(-1,Math.min(1,c/52));Math.abs(c)>74&&(r=l.clientX-Math.sign(c)*74),a(Math.sign(h)*Math.abs(h)**1.25)});let o=l=>{l.pointerId===n&&(n=null,a(0))};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o);for(let[l,c]of[["#tdrift","drift"],["#tbrake","brake"],["#tlook","look"]]){let h=lr(l),u=d=>f=>{if(f.preventDefault(),t[c]=d,h.classList.toggle("on",d),d)try{h.setPointerCapture(f.pointerId)}catch{}};h.addEventListener("pointerdown",u(!0)),h.addEventListener("pointerup",u(!1)),h.addEventListener("pointercancel",u(!1))}lr("#titem").addEventListener("pointerdown",l=>{l.preventDefault(),this.g.input.tap.add("item")}),lr("#tpause").addEventListener("click",()=>this.g.pause())}};var av=(s,t)=>{let e=s.race.human,i=t.x??t.car?.x??e.x,n=t.z??t.car?.z??e.z,r=Math.hypot(i-e.x,n-e.z);return r>60?0:1/(1+r*.09)};function gu(s,t,e){let i=s.sound,n=s.race.human,r=t.car===n,a=s.dir,o=av(s,t);switch(t.type){case"beep":i.play("beep"),s.hud.countdown(t.n);break;case"go":i.play("go"),s.hud.countdown("GO!"),s.music.play(s.trial?1:0);break;case"boost":r?(i.play("boost",.9),a.bump(.22),a.punch=Math.max(a.punch,.9),t.kind==="start"&&s.hud.say("Perfect start!"),t.kind==="draft"&&s.hud.say("Slingshot!")):o>.3&&i.play("boost",o*.3);break;case"flood":i.play("sad"),s.hud.say("Too much gas!");break;case"hop":r&&i.play("hop");break;case"charge":r&&i.play("charge",t.level);break;case"fly":r&&s.race.track.gap(t.car.s,s.race.track.lip)>-3&&Math.abs(s.race.track.gap(t.car.s,s.race.track.lip))<6&&(i.play("fly"),a.punch=1.2,s.save.settings.slow&&!s.race.over&&(s.slowFor=.62),i.cheer=.14);break;case"trick":r&&i.play("trick");break;case"land":if(r){let l=Math.min(1.2,t.hard/12);i.play("land",l),a.bump(.75*l)}else o>.25&&i.play("land",o*.4);break;case"wall":if(r){let l=Math.min(1,t.into/14);i.play("wall",.35+l*.65),a.bump(.25+l*.5)}break;case"bump":if(o>.3){let l=r||t.other===n;i.play("bump",(l?1:.4)*o),l&&a.bump(Math.min(.5,.15+t.rel*.03))}break;case"hit":r?(i.play("hit"),a.bump(1),a.punch=2,s.freeze=.07):(o>.25&&i.play("hit",o),t.by===n&&(s.views[s.race.cars.indexOf(n)].actor.act("cheer",.8),s.hud.say("Got "+t.car.who.name+"!"),a.bump(.2)));break;case"box":r&&i.play("box");break;case"item":r&&i.play("item");break;case"bolt":r&&(i.play("bolt"),s.hud.bounce("nuts"));break;case"airbag":o>.3&&i.play("airbag");break;case"pop":o>.25&&i.play("pop");break;case"bounce":o>.35&&i.play("bump",.5*o);break;case"use":if(r||o>.4){let l={tyre:"tyre",hornet:"hornet",oil:"oil",airbag:"airbagUp",horn:"horn",comet:"comet"}[t.item];l&&i.play(l),t.item==="horn"&&a.bump(r?.7:.4)}break;case"splash":r?(i.play("splash"),s.hud.say("Splash!"),s.slowFor=0):o>.25&&i.play("splash");break;case"rank":r&&!s.race.over&&i.play(t.to<t.from?"up":"down");break;case"lap":r&&(t.lap===s.race.laps?(i.play("last"),s.hud.say("Final lap!"),s.music.finalLap()):(i.play("lap"),s.hud.say(`Lap ${t.lap}`),s.music.heat=1));break;case"finish":if(r){let l=t.place===1||s.trial;i.play(l||t.place<=3?"win":"lose"),s.music.stop(),s.hud.say(s.trial?"Finish!":l?"You win!":"Finish!"),s.dir.cut("podium"),e.actor.act("cheer",9),s.slowFor=.5;let c=s.race.track.point(s.race.track.start+16);s.fx.confetti(c.x,c.y+6,c.z,l?220:120),s.input.clear(),s.hud.finish()}break}}function vu(s){let t=s.race,e=t.human,i=s.hud,n=t.track,r=s.phone;if(t.time<0||t.over)return;let a=o=>s.padUsed?"":`<kbd>${o}</kbd>`;t.time>3&&Math.abs(n.get("curve",e.s+30))>.014&&e.v>20&&i.teach("drift",r?"Hold Drift while you steer, then let go for a boost":`Hold ${a("Space")} while you steer, then let go for a boost`,5),e.item&&i.teach("item",r?"Tap the round item button to use it":`Press ${a("E")} to use your item`,4),n.gap(n.lip,e.s)>0&&n.gap(n.lip,e.s)<75&&i.teach("jump",r?"Tap Drift in the air for a trick boost":`Tap ${a("Space")} in the air for a trick boost`,3.5)}var ic=null;try{ic=window.localStorage}catch{ic=null}var nc=class{constructor(){this.save=new ca(ic),this.track=kl(),this.input=new ha(window),this.sound=new ua,this.music=new da(this.sound),this.faces={},this.views=[],this.mode="load",this.time=0,this.acc=0,this.scale=1,this.freeze=0,this.slowFor=0,this.driver=Ks[this.save.records.driver]?this.save.records.driver:"zizi";let t=document.getElementById("ui");this.hud=new Da(t,this),this.menus=new La(t,this),this.phone=!1,this.input.onKey=e=>this.key(e),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.mode==="race"&&this.pause(),this.sound.ctx?.suspend()):this.sound.ctx?.resume()}),addEventListener("pointerdown",()=>{this.mode==="intro"&&(this.skip=!0)})}async load(){let t=this.save.settings;this.q={...tu[t.quality]};let e=document.getElementById("view"),i;try{i=new $r({canvas:e,powerPreference:"high-performance",antialias:!1})}catch{throw new Error("Your browser could not start 3D graphics. Try Chrome or Edge, and check that hardware acceleration is on.")}i.toneMapping=bi,i.shadowMap.enabled=!0,i.shadowMap.type=Sl,i.info.autoReset=!1,this.r=i,e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.mode="lost",this.menus.error("The graphics card stopped for a moment.")}),await Promise.all([600,800,900].map(r=>document.fonts.load(`${r>600?"italic ":""}${r} 20px "Barlow Condensed"`))),this.world=await eu(i,this.track,this.q,(r,a)=>{document.querySelector("#bar i").style.transform=`scaleX(${r})`,document.querySelector("#load p").textContent=a}),this.models={cars:this.world.cars,folk:this.world.folk,world:this.world.world,mats:this.world.mats},this.scene=this.world.scene,this.post=new Ss(i,this.q),this.props=new Sa(this.scene,this.models,this.track),this.fx=new Aa(this.scene),this.life=new Ra(this.scene,this.models,this.track,this.fx,this.world.yachts,t.quality==="low"?.5:1),this.podium=new Ca(this.scene,this.track),this.dir=new Ia(this.track,t),this.faces=du(i,this.models,this.scene.environment),this.change("sound",t.sound),this.change("steer",t.steer),this.demo(),this.resize(),i.compile(this.scene,this.dir.cam),this.frame(.016),document.querySelector("#bar i").style.transform="scaleX(1)";let n=document.getElementById("load");n.style.opacity=0,setTimeout(()=>n.remove(),520),this.menus.start(),this.lastT=performance.now(),this.r.setAnimationLoop(r=>this.loop(r))}resize(){if(!this.post)return;let t=Math.min(devicePixelRatio||1,this.phone?1.5:2)*this.q.scale,e=Math.min(1,2560/(innerWidth*t)),i=Math.max(320,Math.round(innerWidth*t*e)),n=Math.max(180,Math.round(innerHeight*t*e));this.r.setSize(i,n,!1),this.post.size(i,n),this.dir.cam.aspect=innerWidth/innerHeight,this.dir.cam.updateProjectionMatrix()}chooseDevice(t){this.phone=t==="phone",document.body.classList.toggle("phone",this.phone),this.input.touch.on=this.phone;let e=!this.save.settings.device;this.save.set("device",t),this.phone&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),this.resize(),this.music.play(0),e&&this.phone&&this.save.settings.quality==="high"&&this.change("quality","low"),this.menus.main()}change(t,e){let i=this.save.settings,n=i[t];e=this.save.set(t,e),this.dir&&(this.dir.set=this.save.settings),(t==="music"||t==="sound")&&this.sound.levels(this.save.settings.music,this.save.settings.sound),(t==="steer"||t==="help")&&this.wheel(),t==="counter"&&this.hud.e.fps.classList.toggle("hide",!e),t==="quality"&&e!==n&&this.reload()}wheel(){let t=this.race?.human,e=this.save.settings;t&&!this.race.auto&&(t.sens=.6+.4*e.steer,t.bite=e.steer,t.assist=e.help)}reload(){let t=new URL(location.href);document.getElementById("ui").style.opacity=0,setTimeout(()=>location.replace(t.pathname),60)}resetSettings(){let t=this.save.settings.quality;this.save.reset();let e=this.save.settings;for(let i of["sound","steer","help","counter"])this.change(i,e[i]);t!==e.quality&&this.reload()}clear(){for(let t of this.views)t.free();this.views=[],this.props?.clear(),this.fx?.clear()}stage(t){this.clear(),this.podium?.hide(),this.race=t,this.views=t.cars.map(e=>new wa(e,this.models,this.scene,this.q.far3d)),this.view=this.views[t.cars.indexOf(t.focus)],this.acc=0,this.freeze=0,this.slowFor=0,this.scale=1}demo(){this.stage(new on({player:this.driver,level:"hard",seed:Math.random()*1e6|0,demo:!0,laps:99})),this.race.time=-.5;for(let t=0;t<420;t++)this.race.update();this.race.drain(),this.views.forEach(t=>{t.snap(),t.snap()}),this.mode="menu",this.dir.cut("side"),this.dir.spot=null,this.hud.show(!1),this.sound.hush()}toMenu(){this.demo(),this.menus.main(),this.music.play(0,!this.music.on||this.music.bpm!==152)}pick(t){this.trial=t,this.mode!=="pick"&&(this.mode="pick",this.hud.show(!1),this.sound.hush()),this.music.on||this.music.play(0),this.menus.pick(t,this.driver)}preview(t){this.driver=t,this.save.records.driver=t,this.save.write();let e=new on({player:t,solo:!0,seed:3}),i=e.human;this.stage(e),i.place(this.track.start-46,-1),this.view.still=!0,this.view.drop=2.4,this.view.onDrop=()=>{this.fx.event({type:"land",hard:9},this.view),this.view.actor.act("cheer",1.1),this.sound.play("land",.5)},this.view.snap(),this.view.snap(),this.dir.cut("show"),this.dir.offset=this.phone?[-1.25,-.3]:innerWidth<1100?[-.9,-.3]:[-.95,-.62],this.dir.wide=innerWidth/innerHeight<1.5}startRace({trial:t}={}){this.trial=t??this.trial;let e=this.save.settings;this.menus.show(null),this.stage(new on({player:this.driver,level:e.level,laps:e.laps,seed:Math.random()*1e9|0,solo:this.trial})),this.wheel(),this.hud.reset(this.race),this.hud.show(!0),this.sound.start(),this.sound.setCars(this.trial?1:4),this.input.clear(),this.input.active=!0,this.ended=0,this.skip=!1,this.dir.offset=null,this.music.stop(),this.sawIntro?this.grid():(this.sawIntro=!0,this.mode="intro",this.dir.cut("intro"),this.hud.intro(!0))}grid(){this.mode="race",this.hud.intro(!1),this.dir.cut("chase"),this.input.clear(),this.hud.teach("go",this.phone?"The car drives by itself. Slide your left thumb to steer":"Hold <kbd>W</kbd> to drive, <kbd>A</kbd> <kbd>D</kbd> to steer",6)}restart(){this.startRace({})}pause(){if(this.mode!=="race"||this.race.over)return;this.mode="pause",this.sound.hush(),this.input.clear(),this.input.active=!1;let t=this.race.human;this.hud.show(!1),this.menus.pause(`Lap ${Math.max(1,t.lap)} of ${this.race.laps}${this.trial?"":`, place ${t.rank} of ${this.race.cars.length}`}`)}resume(){this.menus.show(null),this.mode="race",this.hud.show(!0),this.input.clear(),this.input.active=!0,this.lastT=performance.now()}finish(){let t=this.race,e=t.human,i=Math.min(...e.laps),n=this.save.finish({mode:this.trial?"trial":t.level,laps:t.laps,time:e.done,best:i,place:e.finish});this.mode="end",this.hud.show(!1),this.input.active=!1;let r=t.results();this.prize(r),this.menus.end({rows:r,me:e,time:e.done,best:i,broke:n,trial:this.trial})}prize(t){this.sound.hush(),this.stage(this.podium.race(t)),this.podium.g.visible=!0,this.dir.stage={x:this.podium.at.x,y:this.podium.at.y,z:this.podium.at.z,yaw:this.podium.g.rotation.y},this.dir.cut("prize"),this.dir.offset=this.phone?[0]:[-3.9],this.music.play(1)}key(t){if(this.mode==="intro")return this.skip=!0,!0;if(t.code==="Escape"||t.code==="KeyP")return this.mode==="race"?this.pause():this.menus.back&&(this.sound.play("back"),this.menus.back()),!0;if(this.mode==="race"||!this.menus.page||t.target?.type==="range")return!1;let e={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[t.code];return e?(this.menus.move(e),!0):!1}loop(t){let e=this.save.settings.fps;if(e&&t-this.lastT<1e3/e-1.5)return;let i=Math.min(.1,(t-this.lastT)/1e3);this.lastT=t,!(i<=0)&&(this.fpsN=(this.fpsN||0)+1,this.fpsT=(this.fpsT||0)+i,this.fpsT>.5&&(this.save.settings.counter&&(this.hud.e.fps.textContent=`${Math.round(this.fpsN/this.fpsT)} frames a second`),this.fpsN=this.fpsT=0),this.mode==="race"&&!document.hidden&&this.ease(e),this.frame(i),this.music.tick())}ease(t){let e=performance.now(),i=this.pace||={t:e,n:0,low:0};if(i.n++,e-i.t<1500)return;let n=i.n*1e3/(e-i.t);if(i.t=e,i.n=0,n<12||i.stop){i.low=0;return}if(i.was){n<i.was*1.08&&(this.q.scale=i.scale,this.resize(),i.stop=!0),i.was=0,i.low=0;return}i.low=n<(t===30?26:48)?i.low+1:0,!(i.low<2||this.q.scale<=.5)&&(i.was=n,i.scale=this.q.scale,this.q.scale=Math.max(.5,this.q.scale*.8),this.q.detail-=25,this.resize())}frame(t){if(this.mode==="lost")return;let e=this.mode!=="pause",i=this.input.read();if(i.pause&&this.mode==="race")return this.pause();let n=0;if(e)if(this.time+=t,this.freeze>0)this.freeze-=t;else{let l=this.slowFor>0?.42:1;this.slowFor-=t,this.scale+=(l-this.scale)*Math.min(1,t*(l<1?16:7)),n=t*this.scale}if(this.mode!=="pick"&&this.mode!=="intro"){this.acc+=n;let l=0;for(;this.acc>=Ne&&l++<7;)this.acc-=Ne,this.advance(i),i.item=!1;l>=7&&(this.acc=0)}this.mode==="intro"&&(this.dir.introDone||this.skip)&&(this.dir.introDone=!1,this.grid());let r=this.acc/Ne;for(let l of this.views)l.draw(r,n||1e-4,this.time,this.views);this.dir.update(this.view,e?t:0,this.mode==="race"&&i.back);let a=this.dir.cam;for(let l of this.views)l.detail(a.position);this.view&&this.world.sun.follow(this.mode==="intro"?a.position:this.focusPoint(a)),this.world.update(this.time,a),this.props.sync(this.race,this.time,n),this.fx.drive(this.views,n,a.position),this.life.update(n,this.time,this.views,this.race,(l,c,h)=>this.near(l,c,h)),this.podium.update(n,this.views,this.fx,l=>this.sound.play(l),a),this.fx.sparks.update(n),this.mode==="race"&&(this.hud.update(this.race,this.race.human,t),this.sound.drive(this.race,this.race.human,a,t),this.race.over&&(this.ended+=t)>3.2&&this.finish());let o=this.post.last.uniforms;o.speed.value=this.dir.speed,o.punch.value=this.dir.punch,o.time.value=this.time,this.r.info.reset(),this.post.render(this.scene,a)}focusPoint(t){let e=this.view.at,i=this.dir.mode==="chase"?9:0;return new C(e.x+Math.sin(e.yaw)*i,e.y,e.z+Math.cos(e.yaw)*i)}near(t,e,i){if(this.mode!=="race")return;let n=this.race.human,r=Math.hypot(e-n.x,i-n.z);r<55&&this.sound.play(t,1/(1+r*.05))}advance(t){let e=this.race;if(!e.parade){e.update(this.mode==="race"?t:null);for(let i of this.views)i.snap();for(let i of e.drain()){let n=i.car?this.views[e.cars.indexOf(i.car)]:null;this.fx.event(i,n),this.mode==="race"&&gu(this,i,n)}this.mode==="race"&&vu(this)}}},xu=window.game=new nc;xu.load().catch(s=>{console.error(s),document.getElementById("load")?.remove(),xu.menus.error(s.message?.length<160?s.message:"Something went wrong while loading.")});})();
