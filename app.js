var Hf=0,lh=1,Vf=2;var lu=1,Gf=2,gi=3,Sn=0,We=1,ce=2,Ui=0,Us=1,hh=2,uh=3,fh=4,Si=5,ns=100,Wf=101,qf=102,Xf=103,Yf=104,Br=200,Xn=201,Zf=202,$f=203,Nr=204,Vn=205,Kf=206,Jf=207,Qf=208,jf=209,td=210,ed=211,nd=212,id=213,sd=214,ec=0,nc=1,ic=2,Bs=3,sc=4,rc=5,ac=6,oc=7,hu=0,rd=1,ad=2,ti=0,od=1,cd=2,ld=3,hd=4,ud=5,fd=6,dd=7;var uu=300,zs=301,Hs=302,cc=303,lc=304,ja=306,ei=1e3,pn=1001,hc=1002,Fe=1003,pd=1004;var fa=1005;var Re=1006,Eo=1007;var an=1008;var Ne=1009,fu=1010,du=1011,Ur=1012,ul=1013,In=1014,Mn=1015,Dn=1016,fl=1017,dl=1018,Vs=1020,pu=35902,mu=1021,gu=1022,Te=1023,vu=1024,xu=1025,Fs=1026,Gs=1027,Ks=1028,pl=1029,yu=1030,ml=1031;var gl=1033,Na=33776,Ua=33777,Fa=33778,ka=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,vc=37496,xc=37808,yc=37809,_c=37810,bc=37811,Mc=37812,Sc=37813,wc=37814,Ec=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Ic=37821,Oa=36492,Lc=36494,Dc=36495,_u=36283,Nc=36284,Uc=36285,Fc=36286;var Ba=2300,kc=2301,To=2302,dh=2400,ph=2401,mh=2402;var md=3200,gd=3201;var vd=0,xd=1,Hn="",nn="srgb",Oi="srgb-linear",to="linear",ge="srgb";var _s=7680;var gh=519,yd=512,_d=513,bd=514,bu=515,Md=516,Sd=517,wd=518,Ed=519,vh=35044,ni=35048;var xh="300 es",yi=2e3,za=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ao=Math.PI/180,Oc=180/Math.PI;function zr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function Ro(i,t,e){return(1-e)*i+e*t}function Tr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],u=s[6],b=s[1],x=s[4],y=s[7],M=s[2],E=s[5],T=s[8];return r[0]=a*v+o*b+l*M,r[3]=a*m+o*x+l*E,r[6]=a*u+o*y+l*T,r[1]=c*v+h*b+f*M,r[4]=c*m+h*x+f*E,r[7]=c*u+h*y+f*T,r[2]=d*v+p*b+g*M,r[5]=d*m+p*x+g*E,r[8]=d*u+p*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Co.makeScale(t,e)),this}rotate(t){return this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Co=new Xt;function Mu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=Ha("canvas");return i.style.display="block",i}var yh={};function Ir(i){i in yh||(yh[i]=!0,console.warn(i))}function Rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?to:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _h=[.64,.33,.3,.6,.15,.06],bh=[.2126,.7152,.0722],Mh=[.3127,.329],Sh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Oi]:{primaries:_h,whitePoint:Mh,transfer:to,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:bh,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:_h,whitePoint:Mh,transfer:ge,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:bh,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var bs,Bc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=Ha("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Id=0,Va=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Po(s[a].image)):r.push(Po(s[a]))}else r=Po(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ld=0,wn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pn,s=pn,r=Re,a=an,o=Te,l=Ne,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=zr(),this.name="",this.source=new Va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=uu;wn.DEFAULT_ANISOTROPY=1;var Qt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(p+1)/2,M=(u+1)/2,E=(h+d)/4,T=(f+v)/4,C=(g+m)/4;return x>y&&x>M?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=T/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=C/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=T/r,s=C/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Va(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends zc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bi=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fr=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(f!==v||l!==d||c!==p||h!==g){let m=1-o,u=l*d+c*p+h*g+f*v,b=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let M=Math.sqrt(x),E=Math.atan2(M,u*b);m=Math.sin(m*E)/M,o=Math.sin(o*E)/M}let y=o*b;if(l=l*m+d*y,c=c*m+p*y,h=h*m+g*y,f=f*m+v*y,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*p-c*d,t[e+1]=l*g+h*d+c*f-o*p,t[e+2]=c*g+h*p+o*d-l*f,t[e+3]=h*g-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Io=new z,Eh=new ae,rs=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),pa.subVectors(this.max,Ar),Ms.subVectors(t.a,Ar),Ss.subVectors(t.b,Ar),ws.subVectors(t.c,Ar),Ci.subVectors(Ss,Ms),Pi.subVectors(ws,Ss),$i.subVectors(Ms,ws);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-$i.z,$i.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,$i.z,0,-$i.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-$i.y,$i.x,0];return!Lo(e,Ms,Ss,ws,pa)||(e=[1,0,0,0,1,0,0,0,1],!Lo(e,Ms,Ss,ws,pa))?!1:(ma.crossVectors(Ci,Pi),e=[ma.x,ma.y,ma.z],Lo(e,Ms,Ss,ws,pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new z,new z,new z,new z,new z,new z,new z,new z],On=new z,da=new rs,Ms=new z,Ss=new z,ws=new z,Ci=new z,Pi=new z,$i=new z,Ar=new z,pa=new z,ma=new z,Ki=new z;function Lo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dd=new rs,Rr=new z,Do=new z,kr=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Do.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(Do)),this.expandByPoint(Rr.copy(t.center).sub(Do))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new z,No=new z,ga=new z,Ii=new z,Uo=new z,va=new z,Fo=new z,Hc=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){No.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(No);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ga),o=Ii.dot(this.direction),l=-Ii.dot(ga),c=Ii.lengthSq(),h=Math.abs(1-a*a),f,d,p,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let v=1/h;f*=v,d*=v,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(No).addScaledVector(ga,d),p}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){Uo.subVectors(e,t),va.subVectors(n,t),Fo.crossVectors(Uo,va);let a=this.direction.dot(Fo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ii.subVectors(this.origin,t);let l=o*this.direction.dot(va.crossVectors(Ii,va));if(l<0)return null;let c=o*this.direction.dot(Uo.cross(Ii));if(c<0||l+c>a)return null;let h=-o*Ii.dot(Fo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,d,p,g,v,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,g=c*h,v=c*f;e[0]=d+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,g=c*h,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Ud)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Li.crossVectors(n,_n),Li.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Li.crossVectors(n,_n)),Li.normalize(),xa.crossVectors(_n,Li),s[0]=Li.x,s[4]=xa.x,s[8]=_n.x,s[1]=Li.y,s[5]=xa.y,s[9]=_n.y,s[2]=Li.z,s[6]=xa.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],b=n[3],x=n[7],y=n[11],M=n[15],E=s[0],T=s[4],C=s[8],S=s[12],_=s[1],R=s[5],L=s[9],D=s[13],O=s[2],q=s[6],V=s[10],$=s[14],B=s[3],et=s[7],ct=s[11],yt=s[15];return r[0]=a*E+o*_+l*O+c*B,r[4]=a*T+o*R+l*q+c*et,r[8]=a*C+o*L+l*V+c*ct,r[12]=a*S+o*D+l*$+c*yt,r[1]=h*E+f*_+d*O+p*B,r[5]=h*T+f*R+d*q+p*et,r[9]=h*C+f*L+d*V+p*ct,r[13]=h*S+f*D+d*$+p*yt,r[2]=g*E+v*_+m*O+u*B,r[6]=g*T+v*R+m*q+u*et,r[10]=g*C+v*L+m*V+u*ct,r[14]=g*S+v*D+m*$+u*yt,r[3]=b*E+x*_+y*O+M*B,r[7]=b*T+x*R+y*q+M*et,r[11]=b*C+x*L+y*V+M*ct,r[15]=b*S+x*D+y*$+M*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],u=t[15];return g*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*p-n*l*p)+v*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*f-e*o*p-r*a*f+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-e*l*f+e*o*d+s*a*f-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],u=t[15],b=f*m*c-v*d*c+v*l*p-o*m*p-f*l*u+o*d*u,x=g*d*c-h*m*c-g*l*p+a*m*p+h*l*u-a*d*u,y=h*v*c-g*f*c+g*o*p-a*v*p-h*o*u+a*f*u,M=g*f*l-h*v*l-g*o*d+a*v*d+h*o*m-a*f*m,E=e*b+n*x+s*y+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=b*T,t[1]=(v*d*r-f*m*r-v*s*p+n*m*p+f*s*u-n*d*u)*T,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*u+n*l*u)*T,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*p-n*l*p)*T,t[4]=x*T,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*u+e*d*u)*T,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*u-e*l*u)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*T,t[8]=y*T,t[9]=(g*f*r-h*v*r-g*n*p+e*v*p+h*n*u-e*f*u)*T,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*u+e*o*u)*T,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*p-e*o*p)*T,t[12]=M*T,t[13]=(h*v*s-g*f*s+g*n*d-e*v*d-h*n*m+e*f*m)*T,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*T,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*d+e*o*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,p=r*h,g=r*f,v=a*h,m=a*f,u=o*f,b=l*c,x=l*h,y=l*f,M=n.x,E=n.y,T=n.z;return s[0]=(1-(v+u))*M,s[1]=(p+y)*M,s[2]=(g-x)*M,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(d+u))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+x)*T,s[9]=(m-b)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),o=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let c=1/r,h=1/a,f=1/o;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=yi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(o===yi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===za)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=yi){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),d=(e+t)*c,p=(n+s)*h,g,v;if(o===yi)g=(a+r)*f,v=-2*f;else if(o===za)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new z,Bn=new Nt,Nd=new z(0,0,0),Ud=new z(1,1,1),Li=new z,xa=new z,_n=new z,Th=new Nt,Ah=new ae,Ke=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fd=0,Rh=new z,Ts=new ae,di=new Nt,ya=new z,Cr=new z,kd=new z,Od=new ae,Ch=new z(1,0,0),Ph=new z(0,1,0),Ih=new z(0,0,1),Lh={type:"added"},Bd={type:"removed"},As={type:"childadded",child:null},ko={type:"childremoved",child:null},Gn=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Ke,n=new ae,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Xt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ya.copy(t):ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Cr,ya,this.up):di.lookAt(ya,Cr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(di),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bd),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Gn.DEFAULT_UP=new z(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new z,pi=new z,Oo=new z,mi=new z,Rs=new z,Cs=new z,Dh=new z,Bo=new z,zo=new z,Ho=new z,Vo=new Qt,Go=new Qt,Wo=new Qt,is=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),pi.subVectors(n,e),Oo.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(pi),l=zn.dot(Oo),c=pi.dot(pi),h=pi.dot(Oo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vo.setScalar(0),Go.setScalar(0),Wo.setScalar(0),Vo.fromBufferAttribute(t,e),Go.fromBufferAttribute(t,n),Wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vo,r.x),a.addScaledVector(Go,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),pi.subVectors(t,e),zn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),zn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),Bo.subVectors(t,n);let l=Rs.dot(Bo),c=Cs.dot(Bo);if(l<=0&&c<=0)return e.copy(n);zo.subVectors(t,s);let h=Rs.dot(zo),f=Cs.dot(zo);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Rs,a);Ho.subVectors(t,r);let p=Rs.dot(Ho),g=Cs.dot(Ho);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Cs,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Dh.subVectors(r,s),o=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Dh,o);let u=1/(m+v+d);return a=v*u,o=d*u,e.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},_a={h:0,s:0,l:0};function qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Td(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qo(a,r,t+1/3),this.g=qo(a,r,t),this.b=qo(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return se.fromWorkingColorSpace($e.copy(this),t),Math.round(sn($e.r*255,0,255))*65536+Math.round(sn($e.g*255,0,255))*256+Math.round(sn($e.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=nn){se.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(_a);let n=Ro(Di.h,_a.h,e),s=Ro(Di.s,_a.s,e),r=Ro(Di.l,_a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new ne;ne.NAMES=Su;var zd=0,Ws=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=zr(),this.name="",this.blending=Us,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Vn,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Vn&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Wa=class extends Ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xi=Hd();function Hd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Vd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=sn(i,-65504,65504),xi.floatView[0]=i;let t=xi.uint32View[0],e=t>>23&511;return xi.baseTable[e]+((t&8388607)>>xi.shiftTable[e])}function Gd(i){let t=i>>10;return xi.uint32View[0]=xi.mantissaTable[xi.offsetTable[t]+(i&1023)]+xi.exponentTable[t],xi.floatView[0]}var wu={toHalfFloat:Vd,fromHalfFloat:Gd},De=new z,ba=new $t,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vh&&(t.usage=this.usage),t}};var qa=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xa=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wd=0,Pn=new Nt,Xo=new Gn,Ps=new z,bn=new rs,Pr=new rs,Ve=new z,Je=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mu(t)?Xa:qa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(bn.min,Pr.min),bn.expandByPoint(Ve),Ve.addVectors(bn.max,Pr.max),bn.expandByPoint(Ve)):(bn.expandByPoint(Pr.min),bn.expandByPoint(Pr.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ve.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),Ve.add(Ps)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new z,l[C]=new z;let c=new z,h=new z,f=new z,d=new $t,p=new $t,g=new $t,v=new z,m=new z;function u(C,S,_){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,_),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(c),f.sub(c),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(v),o[S].add(v),o[_].add(v),l[C].add(m),l[S].add(m),l[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,S=b.length;C<S;++C){let _=b[C],R=_.start,L=_.count;for(let D=R,O=R+L;D<O;D+=3)u(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new z,y=new z,M=new z,E=new z;function T(C){M.fromBufferAttribute(s,C),E.copy(M);let S=o[C];x.copy(S),x.sub(M.multiplyScalar(M.dot(S))).normalize(),y.crossVectors(E,S);let R=y.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,R)}for(let C=0,S=b.length;C<S;++C){let _=b[C],R=_.start,L=_.count;for(let D=R,O=R+L;D<O;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new re(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nh=new Nt,Ji=new Hc,Ma=new kr,Uh=new z,Sa=new z,wa=new z,Ea=new z,Yo=new z,Ta=new z,Fh=new z,Aa=new z,le=class extends Gn{constructor(t=new Je,e=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Yo.fromBufferAttribute(f,t),a?Ta.addScaledVector(Yo,h):Ta.addScaledVector(Yo.sub(e),h))}e.add(Ta)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Ma.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Ma,Uh)===null||Ji.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],u=a[m.materialIndex],b=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,M=x;y<M;y+=3){let E=o.getX(y),T=o.getX(y+1),C=o.getX(y+2);s=Ra(this,u,t,n,c,h,f,E,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let b=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=Ra(this,a,t,n,c,h,f,b,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],u=a[m.materialIndex],b=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,M=x;y<M;y+=3){let E=y,T=y+1,C=y+2;s=Ra(this,u,t,n,c,h,f,E,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let b=m,x=m+1,y=m+2;s=Ra(this,a,t,n,c,h,f,b,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function qd(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Sn,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:i}}function Ra(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Sa),i.getVertexPosition(l,wa),i.getVertexPosition(c,Ea);let h=qd(i,t,e,n,Sa,wa,Ea,Fh);if(h){let f=new z;is.getBarycoord(Fh,Sa,wa,Ea,f),s&&(h.uv=is.getInterpolatedAttribute(s,o,l,c,f,new $t)),r&&(h.uv1=is.getInterpolatedAttribute(r,o,l,c,f,new $t)),a&&(h.normal=is.getInterpolatedAttribute(a,o,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};is.getNormal(Sa,wa,Ea,d.normal),h.face=d,h.barycoord=f}return h}var Or=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(f,2));function g(v,m,u,b,x,y,M,E,T,C,S){let _=y/T,R=M/C,L=y/2,D=M/2,O=E/2,q=T+1,V=C+1,$=0,B=0,et=new z;for(let ct=0;ct<V;ct++){let yt=ct*R-D;for(let Ut=0;Ut<q;Ut++){let Kt=Ut*_-L;et[v]=Kt*b,et[m]=yt*x,et[u]=O,c.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[u]=E>0?1:-1,h.push(et.x,et.y,et.z),f.push(Ut/T),f.push(1-ct/C),$+=1}}for(let ct=0;ct<C;ct++)for(let yt=0;yt<T;yt++){let Ut=d+yt+q*ct,Kt=d+yt+q*(ct+1),Z=d+(yt+1)+q*(ct+1),it=d+(yt+1)+q*ct;l.push(Ut,Kt,it),l.push(Kt,Z,it),B+=6}o.addGroup(p,B,S),p+=B,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=qs(i[e]);for(let s in n)t[s]=n[s]}return t}function Xd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Yd={clone:qs,merge:en},Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xs=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new z,kh=new $t,Oh=new $t,rn=class extends Xs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oc*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,kh,Oh),e.subVectors(Oh,kh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ls=1,Vc=class extends Gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Is,Ls,t,e);s.layers=this.layers,this.add(s);let r=new rn(Is,Ls,t,e);r.layers=this.layers,this.add(r);let a=new rn(Is,Ls,t,e);a.layers=this.layers,this.add(a);let o=new rn(Is,Ls,t,e);o.layers=this.layers,this.add(o);let l=new rn(Is,Ls,t,e);l.layers=this.layers,this.add(l);let c=new rn(Is,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ya=class extends wn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gc=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Re}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Or(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Ui});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===an&&(e.minFilter=Re),new Vc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Zo=new z,Kd=new z,Jd=new Xt,vi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zo.subVectors(n,e).cross(Kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Zo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jd.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new kr,Ca=new z,Za=class{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],u=s[12],b=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-p,y-u).normalize(),n[1].setComponents(l+r,d+c,m+p,y+u).normalize(),n[2].setComponents(l+a,d+h,m+g,y+b).normalize(),n[3].setComponents(l-a,d-h,m-g,y-b).normalize(),n[4].setComponents(l-o,d-f,m-v,y-x).normalize(),e===yi)n[5].setComponents(l+o,d+f,m+v,y+x).normalize();else if(e===za)n[5].setComponents(o,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Tu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qd(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let v=f[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ys=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,p=[],g=[],v=[],m=[];for(let u=0;u<h;u++){let b=u*d-a;for(let x=0;x<c;x++){let y=x*f-r;g.push(y,-b,0),v.push(0,0,1),m.push(x/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let x=b+c*u,y=b+c*(u+1),M=b+1+c*(u+1),E=b+1+c*u;p.push(x,y,E),p.push(y,M,E)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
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
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,Jp=`struct PhysicalMaterial {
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
}`,Qp=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cm=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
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
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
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
}`,r0=`#if DEPTH_PACKING == 3200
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
}`,a0=`#define DISTANCE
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
}`,o0=`#define DISTANCE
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`uniform float scale;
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
}`,u0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,x0=`#define NORMAL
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
}`,y0=`#define NORMAL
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
}`,_0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,M0=`#define STANDARD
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
}`,S0=`#define STANDARD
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
}`,w0=`#define TOON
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
}`,E0=`#define TOON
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
}`,T0=`uniform float size;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 color;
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
}`,P0=`uniform float rotation;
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
}`,I0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:jd,alphahash_pars_fragment:tp,alphamap_fragment:ep,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:ap,batching_pars_vertex:op,batching_vertex:cp,begin_vertex:lp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:fp,bumpmap_pars_fragment:dp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:vp,color_fragment:xp,color_pars_fragment:yp,color_pars_vertex:_p,color_vertex:bp,common:Mp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:wp,displacementmap_pars_vertex:Ep,displacementmap_vertex:Tp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Rp,colorspace_fragment:Cp,colorspace_pars_fragment:Pp,envmap_fragment:Ip,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Dp,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:Up,fog_vertex:Fp,fog_pars_vertex:kp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Hp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Wp,lights_toon_fragment:Xp,lights_toon_pars_fragment:Yp,lights_phong_fragment:Zp,lights_phong_pars_fragment:$p,lights_physical_fragment:Kp,lights_physical_pars_fragment:Jp,lights_fragment_begin:Qp,lights_fragment_maps:jp,lights_fragment_end:tm,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:am,map_particle_fragment:om,map_particle_pars_fragment:cm,metalnessmap_fragment:lm,metalnessmap_pars_fragment:hm,morphinstance_vertex:um,morphcolor_vertex:fm,morphnormal_vertex:dm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:vm,normal_pars_fragment:xm,normal_pars_vertex:ym,normal_vertex:_m,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Em,opaque_fragment:Tm,packing:Am,premultiplied_alpha_fragment:Rm,project_vertex:Cm,dithering_fragment:Pm,dithering_pars_fragment:Im,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Um,shadowmap_vertex:Fm,shadowmask_pars_fragment:km,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:Hm,specularmap_fragment:Vm,specularmap_pars_fragment:Gm,tonemapping_fragment:Wm,tonemapping_pars_fragment:qm,transmission_fragment:Xm,transmission_pars_fragment:Ym,uv_pars_fragment:Zm,uv_pars_vertex:$m,uv_vertex:Km,worldpos_vertex:Jm,background_vert:Qm,background_frag:jm,backgroundCube_vert:t0,backgroundCube_frag:e0,cube_vert:n0,cube_frag:i0,depth_vert:s0,depth_frag:r0,distanceRGBA_vert:a0,distanceRGBA_frag:o0,equirect_vert:c0,equirect_frag:l0,linedashed_vert:h0,linedashed_frag:u0,meshbasic_vert:f0,meshbasic_frag:d0,meshlambert_vert:p0,meshlambert_frag:m0,meshmatcap_vert:g0,meshmatcap_frag:v0,meshnormal_vert:x0,meshnormal_frag:y0,meshphong_vert:_0,meshphong_frag:b0,meshphysical_vert:M0,meshphysical_frag:S0,meshtoon_vert:w0,meshtoon_frag:E0,points_vert:T0,points_frag:A0,shadow_vert:R0,shadow_frag:C0,sprite_vert:P0,sprite_frag:I0},ut={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},jn={basic:{uniforms:en([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:en([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new ne(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:en([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:en([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:en([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new ne(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:en([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:en([ut.points,ut.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:en([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:en([ut.common,ut.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:en([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:en([ut.sprite,ut.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:en([ut.common,ut.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:en([ut.lights,ut.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};jn.physical={uniforms:en([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Pa={r:0,b:0,g:0},ji=new Ke,L0=new Nt;function D0(i,t,e,n,s,r,a){let o=new ne(0),l=r===!0?0:1,c,h,f=null,d=0,p=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?e:t).get(x)),x}function v(b){let x=!1,y=g(b);y===null?u(o,l):y&&y.isColor&&(u(y,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===ja)?(h===void 0&&(h=new le(new Or(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:qs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(x.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(ji)),h.material.toneMapped=se.getTransfer(y.colorSpace)!==ge,(f!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new le(new Ys(2,2),new Le({name:"BackgroundMaterial",uniforms:qs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(y.colorSpace)!==ge,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function u(b,x){b.getRGB(Pa,Eu(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),l=x,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,u(o,l)},render:v,addToRenderList:m}}function N0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,R,L,D,O){let q=!1,V=f(D,L,R);r!==V&&(r=V,c(r.object)),q=p(_,D,L,O),q&&g(_,D,L,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(_,R,L,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function f(_,R,L){let D=L.wireframe===!0,O=n[_.id];O===void 0&&(O={},n[_.id]=O);let q=O[R.id];q===void 0&&(q={},O[R.id]=q);let V=q[D];return V===void 0&&(V=d(l()),q[D]=V),V}function d(_){let R=[],L=[],D=[];for(let O=0;O<e;O++)R[O]=0,L[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:_,attributes:{},index:null}}function p(_,R,L,D){let O=r.attributes,q=R.attributes,V=0,$=L.getAttributes();for(let B in $)if($[B].location>=0){let ct=O[B],yt=q[B];if(yt===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(yt=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(yt=_.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function g(_,R,L,D){let O={},q=R.attributes,V=0,$=L.getAttributes();for(let B in $)if($[B].location>=0){let ct=q[B];ct===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor));let yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),O[B]=yt,V++}r.attributes=O,r.attributesNum=V,r.index=D}function v(){let _=r.newAttributes;for(let R=0,L=_.length;R<L;R++)_[R]=0}function m(_){u(_,0)}function u(_,R){let L=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;L[_]=1,D[_]===0&&(i.enableVertexAttribArray(_),D[_]=1),O[_]!==R&&(i.vertexAttribDivisor(_,R),O[_]=R)}function b(){let _=r.newAttributes,R=r.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==_[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function x(_,R,L,D,O,q,V){V===!0?i.vertexAttribIPointer(_,R,L,O,q):i.vertexAttribPointer(_,R,L,D,O,q)}function y(_,R,L,D){v();let O=D.attributes,q=L.getAttributes(),V=R.defaultAttributeValues;for(let $ in q){let B=q[$];if(B.location>=0){let et=O[$];if(et===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),et!==void 0){let ct=et.normalized,yt=et.itemSize,Ut=t.get(et);if(Ut===void 0)continue;let Kt=Ut.buffer,Z=Ut.type,it=Ut.bytesPerElement,St=Z===i.INT||Z===i.UNSIGNED_INT||et.gpuType===ul;if(et.isInterleavedBufferAttribute){let lt=et.data,Dt=lt.stride,Ot=et.offset;if(lt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<B.locationSize;Yt++)u(B.location+Yt,lt.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Yt=0;Yt<B.locationSize;Yt++)m(B.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let Yt=0;Yt<B.locationSize;Yt++)x(B.location+Yt,yt/B.locationSize,Z,ct,Dt*it,(Ot+yt/B.locationSize*Yt)*it,St)}else{if(et.isInstancedBufferAttribute){for(let lt=0;lt<B.locationSize;lt++)u(B.location+lt,et.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let lt=0;lt<B.locationSize;lt++)m(B.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let lt=0;lt<B.locationSize;lt++)x(B.location+lt,yt/B.locationSize,Z,ct,yt*it,yt/B.locationSize*lt*it,St)}}else if(V!==void 0){let ct=V[$];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(B.location,ct);break;case 3:i.vertexAttrib3fv(B.location,ct);break;case 4:i.vertexAttrib4fv(B.location,ct);break;default:i.vertexAttrib1fv(B.location,ct)}}}}b()}function M(){C();for(let _ in n){let R=n[_];for(let L in R){let D=R[L];for(let O in D)h(D[O].object),delete D[O];delete R[L]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let L in R){let D=R[L];for(let O in D)h(D[O].object),delete D[O];delete R[L]}delete n[_.id]}function T(_){for(let R in n){let L=n[R];if(L[_.id]===void 0)continue;let D=L[_.id];for(let O in D)h(D[O].object),delete D[O];delete L[_.id]}}function C(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function U0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,n,1)}function l(c,h,f,d){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function F0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Te&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ne&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Mn&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:M,maxSamples:E}}function k0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vi,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,x=b*4,y=u.clippingState||null;l.value=y,y=h(g,d,x,p);for(let M=0;M!==x;++M)y[M]=e[M];u.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let u=p+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let x=0,y=p;x!==v;++x,y+=4)a.copy(f[x]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function O0(i){let t=new WeakMap;function e(a,o){return o===cc?a.mapping=zs:o===lc&&(a.mapping=Hs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===cc||o===lc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Gc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zs=class extends Xs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ns=4,Bh=[.125,.215,.35,.446,.526,.582],ss=20,$o=new Zs,zh=new ne,Ko=null,Jo=0,Qo=0,jo=!1,es=(1+Math.sqrt(5))/2,Ds=1/es,Hh=[new z(-es,Ds,0),new z(es,Ds,0),new z(-Ds,0,es),new z(Ds,0,es),new z(0,es,-Ds),new z(0,es,Ds),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],$a=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ko=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ko,Jo,Qo),this._renderer.xr.enabled=jo,t.scissorTest=!1,Ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ko=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Re,minFilter:Re,generateMipmaps:!1,type:Dn,format:Te,colorSpace:Oi,depthBuffer:!1},s=Vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B0(r)),this._blurMaterial=z0(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,$o)}_sceneToCubeUV(t,e,n,s){let o=new rn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(zh),h.toneMapping=ti,h.autoClear=!1;let p=new Wa({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new le(new Or,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(zh),v=!0);for(let u=0;u<6;u++){let b=u%3;b===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):b===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));let x=this._cubeSize;Ia(s,b*x,u>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ia(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,$o)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hh[(s-r-1)%Hh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new le(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ss-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ss;m>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);let u=[],b=0;for(let T=0;T<ss;++T){let C=T/v,S=Math.exp(-C*C/2);u.push(S),T===0?b+=S:T<m&&(b+=2*S)}for(let T=0;T<u.length;T++)u[T]=u[T]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let y=this._sizeLods[s],M=3*y*(s>x-Ns?s-x+Ns:0),E=4*(this._cubeSize-y);Ia(e,M,E,3*y,2*y),l.setRenderTarget(e),l.render(f,$o)}};function B0(i){let t=[],e=[],n=[],s=i,r=i-Ns+1+Bh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ns?l=Bh[a-i+Ns-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,v=3,m=2,u=1,b=new Float32Array(v*g*p),x=new Float32Array(m*g*p),y=new Float32Array(u*g*p);for(let E=0;E<p;E++){let T=E%3*2/3-1,C=E>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];b.set(S,v*g*E),x.set(d,m*g*E);let _=[E,E,E,E,E,E];y.set(_,u*g*E)}let M=new Je;M.setAttribute("position",new re(b,v)),M.setAttribute("uv",new re(x,m)),M.setAttribute("faceIndex",new re(y,u)),t.push(M),s>Ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vh(i,t,e){let n=new mn(i,t,e);return n.texture.mapping=ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function z0(i,t,e){let n=new Float32Array(ss),s=new z(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Gh(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Wh(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function H0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===cc||l===lc,h=l===zs||l===Hs;if(c||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new $a(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new $a(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function V0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function G0(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,u=v.length;m<u;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let g in p){let v=p[g];for(let m=0,u=v.length;m<u;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,g=f.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let x=0,y=b.length;x<y;x+=3){let M=b[x+0],E=b[x+1],T=b[x+2];d.push(M,E,E,T,T,M)}}else if(g!==void 0){let b=g.array;v=g.version;for(let x=0,y=b.length/3-1;x<y;x+=3){let M=x+0,E=x+1,T=x+2;d.push(M,E,E,T,T,M)}}else return;let m=new(Mu(d)?Xa:qa)(d,1);m.version=v;let u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function W0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function f(d,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/a,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let u=0;for(let b=0;b<g;b++)u+=p[b]*v[b];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function q0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X0(i,t,e){let n=new WeakMap,s=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*M*4*f),T=new bi(E,y,M,f);T.type=Mn,T.needsUpdate=!0;let C=x*4;for(let _=0;_<f;_++){let R=m[_],L=u[_],D=b[_],O=y*M*4*_;for(let q=0;q<R.count;q++){let V=q*C;p===!0&&(s.fromBufferAttribute(R,q),E[O+V+0]=s.x,E[O+V+1]=s.y,E[O+V+2]=s.z,E[O+V+3]=0),g===!0&&(s.fromBufferAttribute(L,q),E[O+V+4]=s.x,E[O+V+5]=s.y,E[O+V+6]=s.z,E[O+V+7]=0),v===!0&&(s.fromBufferAttribute(D,q),E[O+V+8]=s.x,E[O+V+9]=s.y,E[O+V+10]=s.z,E[O+V+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:T,size:new $t(y,M)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Y0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Mi=class extends wn{constructor(t,e,n,s,r,a,o,l,c,h=Fs){if(h!==Fs&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fs&&(n=In),n===void 0&&h===Gs&&(n=Vs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=l!==void 0?l:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Au=new wn,qh=new Mi(1,1),Ru=new bi,Cu=new Fr,Pu=new Ya,Xh=[],Yh=[],Zh=new Float32Array(16),$h=new Float32Array(9),Kh=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xh[s];if(r===void 0&&(r=new Float32Array(s),Xh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eo(i,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Kh.set(n),i.uniformMatrix2fv(this.addr,!1,Kh),Be(e,n)}}function j0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;$h.set(n),i.uniformMatrix3fv(this.addr,!1,$h),Be(e,n)}}function tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),Be(e,n)}}function eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qh.compareFunction=bu,r=qh):r=Au,e.setTexture2D(t||r,s)}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cu,s)}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pu,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ru,s)}function dg(i){switch(i){case 5126:return Z0;case 35664:return $0;case 35665:return K0;case 35666:return J0;case 35674:return Q0;case 35675:return j0;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return fg}}function pg(i,t){i.uniform1fv(this.addr,t)}function mg(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function gg(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function vg(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function xg(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yg(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _g(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bg(i,t){i.uniform1iv(this.addr,t)}function Mg(i,t){i.uniform2iv(this.addr,t)}function Sg(i,t){i.uniform3iv(this.addr,t)}function wg(i,t){i.uniform4iv(this.addr,t)}function Eg(i,t){i.uniform1uiv(this.addr,t)}function Tg(i,t){i.uniform2uiv(this.addr,t)}function Ag(i,t){i.uniform3uiv(this.addr,t)}function Rg(i,t){i.uniform4uiv(this.addr,t)}function Cg(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Au,r[a])}function Pg(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cu,r[a])}function Ig(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Pu,r[a])}function Lg(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ru,r[a])}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return vg;case 35674:return xg;case 35675:return yg;case 35676:return _g;case 5124:case 35670:return bg;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return wg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}var Wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dg(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dg(e.type)}},Xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},tc=/(\w+)(\])?(\[|\.)?/g;function Jh(i,t){i.seq.push(t),i.map[t.id]=t}function Ng(i,t,e){let n=i.name,s=n.length;for(tc.lastIndex=0;;){let r=tc.exec(n),a=tc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jh(e,c===void 0?new Wc(o,i,t):new qc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Xc(o),Jh(e,f)),e=f}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ng(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ug=37297,Fg=0;function kg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jh=new Xt;function Og(i){se._getMatrix(jh,se.workingColorSpace,i);let t=`mat3( ${jh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+kg(i.getShaderSource(t),a)}else return s}function Bg(i,t){let e=Og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zg(i,t){let e;switch(t){case od:e="Linear";break;case cd:e="Reinhard";break;case ld:e="Cineon";break;case hd:e="ACESFilmic";break;case fd:e="AgX";break;case dd:e="Neutral";break;case ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var La=new z;function Hg(){se.getLuminanceCoefficients(La);let i=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function Gg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Lr(i){return i!==""}function eu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(qg,Yg)}var Xg=new Map;function Yg(i,t){let e=Zt[t];if(e===void 0){let n=Xg.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yc(e)}var Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(i){return i.replace(Zg,$g)}function $g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Kg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function Jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Hs:t="ENVMAP_TYPE_CUBE";break;case ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hs&&(t="ENVMAP_MODE_REFRACTION"),t}function jg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hu:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case ad:t="ENVMAP_BLENDING_ADD";break}return t}function tv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ev(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Kg(e),c=Jg(e),h=Qg(e),f=jg(e),d=tv(e),p=Vg(e),g=Gg(r),v=s.createProgram(),m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lr).join(`
`),u.length>0&&(u+=`
`)):(m=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),u=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ti?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Bg("linearToOutputTexel",e.outputColorSpace),Hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Yc(a),a=eu(a,e),a=nu(a,e),o=Yc(o),o=eu(o,e),o=nu(o,e),a=iu(a),o=iu(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=b+m+a,y=b+u+o,M=Qh(s,s.VERTEX_SHADER,x),E=Qh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,M),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(M).trim(),O=s.getShaderInfoLog(E).trim(),q=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,E);else{let $=tu(s,M,"vertex"),B=tu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+$+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||O==="")&&(V=!1);V&&(R.diagnostics={runnable:q,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:u}})}s.deleteShader(M),s.deleteShader(E),C=new Os(s,v),S=Wg(s,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Ug)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=E,this}var nv=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}};function iv(i,t,e,n,s,r,a){let o=new Ga,l=new Zc,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,_,R,L,D){let O=L.fog,q=D.geometry,V=S.isMeshStandardMaterial?L.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),B=$&&$.mapping===ja?$.image.height:null,et=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yt=ct!==void 0?ct.length:0,Ut=0;q.morphAttributes.position!==void 0&&(Ut=1),q.morphAttributes.normal!==void 0&&(Ut=2),q.morphAttributes.color!==void 0&&(Ut=3);let Kt,Z,it,St;if(et){let me=jn[et];Kt=me.vertexShader,Z=me.fragmentShader}else Kt=S.vertexShader,Z=S.fragmentShader,l.update(S),it=l.getVertexShaderID(S),St=l.getFragmentShaderID(S);let lt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),Ot=D.isInstancedMesh===!0,Yt=D.isBatchedMesh===!0,xe=!!S.map,te=!!S.matcap,we=!!$,F=!!S.aoMap,Ge=!!S.lightMap,jt=!!S.bumpMap,Jt=!!S.normalMap,Lt=!!S.displacementMap,ue=!!S.emissiveMap,Rt=!!S.metalnessMap,P=!!S.roughnessMap,w=S.anisotropy>0,H=S.clearcoat>0,Q=S.dispersion>0,tt=S.iridescence>0,K=S.sheen>0,bt=S.transmission>0,ft=w&&!!S.anisotropyMap,_t=H&&!!S.clearcoatMap,rt=H&&!!S.clearcoatNormalMap,Y=H&&!!S.clearcoatRoughnessMap,st=tt&&!!S.iridescenceMap,dt=tt&&!!S.iridescenceThicknessMap,wt=K&&!!S.sheenColorMap,gt=K&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,kt=!!S.specularColorMap,ie=!!S.specularIntensityMap,N=bt&&!!S.transmissionMap,ht=bt&&!!S.thicknessMap,X=!!S.gradientMap,j=!!S.alphaMap,vt=S.alphaTest>0,pt=!!S.alphaHash,Wt=!!S.extensions,Ie=ti;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let Ye={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:Z,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:St,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Yt,batchingColor:Yt&&D._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&D.instanceColor!==null,instancingMorph:Ot&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Oi,alphaToCoverage:!!S.alphaToCoverage,map:xe,matcap:te,envMap:we,envMapMode:we&&$.mapping,envMapCubeUVHeight:B,aoMap:F,lightMap:Ge,bumpMap:jt,normalMap:Jt,displacementMap:d&&Lt,emissiveMap:ue,normalMapObjectSpace:Jt&&S.normalMapType===xd,normalMapTangentSpace:Jt&&S.normalMapType===vd,metalnessMap:Rt,roughnessMap:P,anisotropy:w,anisotropyMap:ft,clearcoat:H,clearcoatMap:_t,clearcoatNormalMap:rt,clearcoatRoughnessMap:Y,dispersion:Q,iridescence:tt,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:K,sheenColorMap:wt,sheenRoughnessMap:gt,specularMap:Gt,specularColorMap:kt,specularIntensityMap:ie,transmission:bt,transmissionMap:N,thicknessMap:ht,gradientMap:X,opaque:S.transparent===!1&&S.blending===Us&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:vt,alphaHash:pt,combine:S.combine,mapUv:xe&&v(S.map.channel),aoMapUv:F&&v(S.aoMap.channel),lightMapUv:Ge&&v(S.lightMap.channel),bumpMapUv:jt&&v(S.bumpMap.channel),normalMapUv:Jt&&v(S.normalMap.channel),displacementMapUv:Lt&&v(S.displacementMap.channel),emissiveMapUv:ue&&v(S.emissiveMap.channel),metalnessMapUv:Rt&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:ft&&v(S.anisotropyMap.channel),clearcoatMapUv:_t&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&v(S.sheenRoughnessMap.channel),specularMapUv:Gt&&v(S.specularMap.channel),specularColorMapUv:kt&&v(S.specularColorMap.channel),specularIntensityMapUv:ie&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:ht&&v(S.thicknessMap.channel),alphaMapUv:j&&v(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Jt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(xe||j),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Dt,skinning:D.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ut,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:xe&&S.map.isVideoTexture===!0&&se.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:ue&&S.emissiveMap.isVideoTexture===!0&&se.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ce,flipSided:S.side===We,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&S.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function u(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)_.push(R),_.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(_,S),x(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function b(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function x(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let _=g[S.type],R;if(_){let L=jn[_];R=Yd.clone(L.uniforms)}else R=S.uniforms;return R}function M(S,_){let R;for(let L=0,D=h.length;L<D;L++){let O=h[L];if(O.cacheKey===_){R=O,++R.usedTimes;break}}return R===void 0&&(R=new ev(i,_,S,r),h.push(R)),R}function E(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:C}}function sv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function au(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,p,g,v,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=v,u.group=m),t++,u}function o(f,d,p,g,v,m){let u=a(f,d,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(f,d,p,g,v,m){let u=a(f,d,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,d){e.length>1&&e.sort(f||rv),n.length>1&&n.sort(d||ru),s.length>1&&s.sort(d||ru)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function av(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new au,i.set(n,[a])):s>=r.length?(a=new au,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new ne};break;case"SpotLight":e={position:new z,direction:new z,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lv=0;function hv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function uv(i){let t=new ov,e=cv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Nt,a=new Nt;function o(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,b=0,x=0,y=0,M=0,E=0,T=0;c.sort(hv);for(let S=0,_=c.length;S<_;S++){let R=c[S],L=R.color,D=R.intensity,O=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*D,f+=L.g*D,d+=L.b*D;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],D);T++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,B=e.get(R);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=R.shadow.matrix,b++}n.directional[p]=V,p++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(L).multiplyScalar(D),V.distance=O,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[v]=V;let $=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,$.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=$.matrix,R.castShadow){let B=e.get(R);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=q,y++}v++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(L).multiplyScalar(D),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let $=R.shadow,B=e.get(R);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,B.shadowCameraNear=$.camera.near,B.shadowCameraFar=$.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(D),V.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[u]=V,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==u||C.numDirectionalShadows!==b||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=u,C.numDirectionalShadows=b,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=T,n.version=lv++)}function l(c,h){let f=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let x=c[u];if(x.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(x.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function ou(i){let t=new uv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function fv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ou(i),t.set(s,[o])):r>=a.length?(o=new ou(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kc=class extends Ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends Ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
}`;function mv(i,t,e){let n=new Za,s=new $t,r=new $t,a=new Qt,o=new Kc({depthPacking:gd}),l=new Jc,c={},h=e.maxTextureSize,f={[Sn]:We,[We]:Sn,[ce]:ce},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:dv,fragmentShader:pv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let u=this.type;this.render=function(E,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ui),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=u!==gi&&this.type===gi,O=u===gi&&this.type!==gi;for(let q=0,V=E.length;q<V;q++){let $=E[q],B=$.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let et=B.getFrameExtents();if(s.multiply(et),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,B.mapSize.y=r.y)),B.map===null||D===!0||O===!0){let yt=this.type!==gi?{minFilter:Fe,magFilter:Fe}:{};B.map!==null&&B.map.dispose(),B.map=new mn(s.x,s.y,yt),B.map.texture.name=$.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ct=B.getViewportCount();for(let yt=0;yt<ct;yt++){let Ut=B.getViewport(yt);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),L.viewport(a),B.updateMatrices($,yt),n=B.getFrustum(),y(T,C,B.camera,$,this.type)}B.isPointLightShadow!==!0&&this.type===gi&&b(B,C),B.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,R)};function b(E,T){let C=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new mn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,C,p,v,null)}function x(E,T,C,S){let _=null,R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)_=R;else if(_=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let L=_.uuid,D=T.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let q=O[D];q===void 0&&(q=_.clone(),O[D]=q,T.addEventListener("dispose",M)),_=q}if(_.visible=T.visible,_.wireframe=T.wireframe,S===gi?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:f[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=C}return _}function y(E,T,C,S,_){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===gi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let D=t.update(E),O=E.material;if(Array.isArray(O)){let q=D.groups;for(let V=0,$=q.length;V<$;V++){let B=q[V],et=O[B.materialIndex];if(et&&et.visible){let ct=x(E,et,S,_);E.onBeforeShadow(i,E,T,C,D,ct,B),i.renderBufferDirect(C,null,D,ct,E,B),E.onAfterShadow(i,E,T,C,D,ct,B)}}}else if(O.visible){let q=x(E,O,S,_);E.onBeforeShadow(i,E,T,C,D,q,null),i.renderBufferDirect(C,null,D,q,E,null),E.onAfterShadow(i,E,T,C,D,q,null)}}let L=E.children;for(let D=0,O=L.length;D<O;D++)y(L[D],T,C,S,_)}function M(E){E.target.removeEventListener("dispose",M);for(let C in c){let S=c[C],_=E.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var gv={[ec]:nc,[ic]:ac,[sc]:oc,[Bs]:rc,[nc]:ec,[ac]:ic,[oc]:sc,[rc]:Bs};function vv(i,t){function e(){let N=!1,ht=new Qt,X=null,j=new Qt(0,0,0,0);return{setMask:function(vt){X!==vt&&!N&&(i.colorMask(vt,vt,vt,vt),X=vt)},setLocked:function(vt){N=vt},setClear:function(vt,pt,Wt,Ie,Ye){Ye===!0&&(vt*=Ie,pt*=Ie,Wt*=Ie),ht.set(vt,pt,Wt,Ie),j.equals(ht)===!1&&(i.clearColor(vt,pt,Wt,Ie),j.copy(ht))},reset:function(){N=!1,X=null,j.set(-1,0,0,0)}}}function n(){let N=!1,ht=!1,X=null,j=null,vt=null;return{setReversed:function(pt){if(ht!==pt){let Wt=t.get("EXT_clip_control");ht?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let Ie=vt;vt=null,this.setClear(Ie)}ht=pt},getReversed:function(){return ht},setTest:function(pt){pt?lt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(pt){X!==pt&&!N&&(i.depthMask(pt),X=pt)},setFunc:function(pt){if(ht&&(pt=gv[pt]),j!==pt){switch(pt){case ec:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case ac:i.depthFunc(i.GREATER);break;case oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=pt}},setLocked:function(pt){N=pt},setClear:function(pt){vt!==pt&&(ht&&(pt=1-pt),i.clearDepth(pt),vt=pt)},reset:function(){N=!1,X=null,j=null,vt=null,ht=!1}}}function s(){let N=!1,ht=null,X=null,j=null,vt=null,pt=null,Wt=null,Ie=null,Ye=null;return{setTest:function(me){N||(me?lt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(me){ht!==me&&!N&&(i.stencilMask(me),ht=me)},setFunc:function(me,Fn,li){(X!==me||j!==Fn||vt!==li)&&(i.stencilFunc(me,Fn,li),X=me,j=Fn,vt=li)},setOp:function(me,Fn,li){(pt!==me||Wt!==Fn||Ie!==li)&&(i.stencilOp(me,Fn,li),pt=me,Wt=Fn,Ie=li)},setLocked:function(me){N=me},setClear:function(me){Ye!==me&&(i.clearStencil(me),Ye=me)},reset:function(){N=!1,ht=null,X=null,j=null,vt=null,pt=null,Wt=null,Ie=null,Ye=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,p=[],g=null,v=!1,m=null,u=null,b=null,x=null,y=null,M=null,E=null,T=new ne(0,0,0),C=0,S=!1,_=null,R=null,L=null,D=null,O=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=$>=1):B.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=$>=2);let et=null,ct={},yt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Kt=new Qt().fromArray(yt),Z=new Qt().fromArray(Ut);function it(N,ht,X,j){let vt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(N,pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<X;Wt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ht+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return pt}let St={};St[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Bs),jt(!1),Jt(lh),lt(i.CULL_FACE),F(Ui);function lt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ot(N,ht){return f[N]!==ht?(i.bindFramebuffer(N,ht),f[N]=ht,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ht),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Yt(N,ht){let X=p,j=!1;if(N){X=d.get(ht),X===void 0&&(X=[],d.set(ht,X));let vt=N.textures;if(X.length!==vt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Wt=vt.length;pt<Wt;pt++)X[pt]=i.COLOR_ATTACHMENT0+pt;X.length=vt.length,j=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,j=!0);j&&i.drawBuffers(X)}function xe(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let te={[ns]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};te[Xf]=i.MIN,te[Yf]=i.MAX;let we={[Br]:i.ZERO,[Xn]:i.ONE,[Zf]:i.SRC_COLOR,[Nr]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[Kf]:i.DST_ALPHA,[$f]:i.ONE_MINUS_SRC_COLOR,[Vn]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function F(N,ht,X,j,vt,pt,Wt,Ie,Ye,me){if(N===Ui){v===!0&&(Dt(i.BLEND),v=!1);return}if(v===!1&&(lt(i.BLEND),v=!0),N!==Si){if(N!==m||me!==S){if((u!==ns||y!==ns)&&(i.blendEquation(i.FUNC_ADD),u=ns,y=ns),me)switch(N){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hh:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,x=null,M=null,E=null,T.set(0,0,0),C=0,m=N,S=me}return}vt=vt||ht,pt=pt||X,Wt=Wt||j,(ht!==u||vt!==y)&&(i.blendEquationSeparate(te[ht],te[vt]),u=ht,y=vt),(X!==b||j!==x||pt!==M||Wt!==E)&&(i.blendFuncSeparate(we[X],we[j],we[pt],we[Wt]),b=X,x=j,M=pt,E=Wt),(Ie.equals(T)===!1||Ye!==C)&&(i.blendColor(Ie.r,Ie.g,Ie.b,Ye),T.copy(Ie),C=Ye),m=N,S=!1}function Ge(N,ht){N.side===ce?Dt(i.CULL_FACE):lt(i.CULL_FACE);let X=N.side===We;ht&&(X=!X),jt(X),N.blending===Us&&N.transparent===!1?F(Ui):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let j=N.stencilWrite;o.setTest(j),j&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(N){_!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),_=N)}function Jt(N){N!==Hf?(lt(i.CULL_FACE),N!==R&&(N===lh?i.cullFace(i.BACK):N===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),R=N}function Lt(N){N!==L&&(V&&i.lineWidth(N),L=N)}function ue(N,ht,X){N?(lt(i.POLYGON_OFFSET_FILL),(D!==ht||O!==X)&&(i.polygonOffset(ht,X),D=ht,O=X)):Dt(i.POLYGON_OFFSET_FILL)}function Rt(N){N?lt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function P(N){N===void 0&&(N=i.TEXTURE0+q-1),et!==N&&(i.activeTexture(N),et=N)}function w(N,ht,X){X===void 0&&(et===null?X=i.TEXTURE0+q-1:X=et);let j=ct[X];j===void 0&&(j={type:void 0,texture:void 0},ct[X]=j),(j.type!==N||j.texture!==ht)&&(et!==X&&(i.activeTexture(X),et=X),i.bindTexture(N,ht||St[N]),j.type=N,j.texture=ht)}function H(){let N=ct[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(N){Kt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Kt.copy(N))}function gt(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function Gt(N,ht){let X=c.get(ht);X===void 0&&(X=new WeakMap,c.set(ht,X));let j=X.get(N);j===void 0&&(j=i.getUniformBlockIndex(ht,N.name),X.set(N,j))}function kt(N,ht){let j=c.get(ht).get(N);l.get(ht)!==j&&(i.uniformBlockBinding(ht,j,N.__bindingPointIndex),l.set(ht,j))}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,ct={},f={},d=new WeakMap,p=[],g=null,v=!1,m=null,u=null,b=null,x=null,y=null,M=null,E=null,T=new ne(0,0,0),C=0,S=!1,_=null,R=null,L=null,D=null,O=null,Kt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Dt,bindFramebuffer:Ot,drawBuffers:Yt,useProgram:xe,setBlending:F,setMaterial:Ge,setFlipSided:jt,setCullFace:Jt,setLineWidth:Lt,setPolygonOffset:ue,setScissorTest:Rt,activeTexture:P,bindTexture:w,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:tt,texImage2D:st,texImage3D:dt,updateUBOMapping:Gt,uniformBlockBinding:kt,texStorage2D:rt,texStorage3D:Y,texSubImage2D:K,texSubImage3D:bt,compressedTexSubImage2D:ft,compressedTexSubImage3D:_t,scissor:wt,viewport:gt,reset:ie}}function cu(i,t,e,n){let s=xv(n);switch(e){case mu:return i*t;case vu:return i*t;case xu:return i*t*2;case Ks:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case yu:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case gu:return i*t*3/s.components*s.byteLength;case Te:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case pc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case dc:return Math.max(i,8)*Math.max(t,8)/2;case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oa:case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _u:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xv(i){switch(i){case Ne:case fu:return{byteLength:1,components:1};case Ur:case du:case Dn:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case In:case ul:case Mn:return{byteLength:4,components:1};case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function yv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return p?new OffscreenCanvas(P,w):Ha("canvas")}function v(P,w,H){let Q=1,tt=Rt(P);if((tt.width>H||tt.height>H)&&(Q=H/Math.max(tt.width,tt.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor(Q*tt.width),bt=Math.floor(Q*tt.height);f===void 0&&(f=g(K,bt));let ft=w?g(K,bt):f;return ft.width=K,ft.height=bt,ft.getContext("2d").drawImage(P,0,0,K,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+bt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function m(P){return P.generateMipmaps}function u(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,w,H,Q,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=w;if(w===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),w===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),w===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),w===i.RGBA){let bt=tt?to:se.getTransfer(Q);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=bt===ge?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(P,w){let H;return P?w===null||w===In||w===Vs?H=i.DEPTH24_STENCIL8:w===Mn?H=i.DEPTH32F_STENCIL8:w===Ur&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===In||w===Vs?H=i.DEPTH_COMPONENT24:w===Mn?H=i.DEPTH_COMPONENT32F:w===Ur&&(H=i.DEPTH_COMPONENT16),H}function M(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Fe&&P.minFilter!==Re?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){let w=P.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&h.delete(w)}function T(P){let w=P.target;w.removeEventListener("dispose",T),_(w)}function C(P){let w=n.get(P);if(w.__webglInit===void 0)return;let H=P.source,Q=d.get(H);if(Q){let tt=Q[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(P),Object.keys(Q).length===0&&d.delete(H)}n.remove(P)}function S(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let H=P.source,Q=d.get(H);delete Q[w.__cacheKey],a.memory.textures--}function _(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let tt=0;tt<w.__webglFramebuffer[Q].length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[Q][tt]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=P.textures;for(let Q=0,tt=H.length;Q<tt;Q++){let K=n.get(H[Q]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(P)}let R=0;function L(){R=0}function D(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function O(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function q(P,w){let H=n.get(P);if(P.isVideoTexture&&Lt(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){let Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,P,w);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function V(P,w){let H=n.get(P);if(P.version>0&&H.__version!==P.version){Z(H,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function $(P,w){let H=n.get(P);if(P.version>0&&H.__version!==P.version){Z(H,P,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function B(P,w){let H=n.get(P);if(P.version>0&&H.__version!==P.version){it(H,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let et={[ei]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},ct={[Fe]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[Eo]:i.LINEAR_MIPMAP_NEAREST,[an]:i.LINEAR_MIPMAP_LINEAR},yt={[yd]:i.NEVER,[Ed]:i.ALWAYS,[_d]:i.LESS,[bu]:i.LEQUAL,[bd]:i.EQUAL,[wd]:i.GEQUAL,[Md]:i.GREATER,[Sd]:i.NOTEQUAL};function Ut(P,w){if(w.type===Mn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Re||w.magFilter===Eo||w.magFilter===fa||w.magFilter===an||w.minFilter===Re||w.minFilter===Eo||w.minFilter===fa||w.minFilter===an)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,et[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,et[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,et[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ct[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ct[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fe||w.minFilter!==fa&&w.minFilter!==an||w.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Kt(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));let Q=w.source,tt=d.get(Q);tt===void 0&&(tt={},d.set(Q,tt));let K=O(w);if(K!==P.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[K].usedTimes++;let bt=tt[P.__cacheKey];bt!==void 0&&(tt[P.__cacheKey].usedTimes--,bt.usedTimes===0&&S(w)),P.__cacheKey=K,P.__webglTexture=tt[K].texture}return H}function Z(P,w,H){let Q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=i.TEXTURE_3D);let tt=Kt(P,w),K=w.source;e.bindTexture(Q,P.__webglTexture,i.TEXTURE0+H);let bt=n.get(K);if(K.version!==bt.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);let ft=se.getPrimaries(se.workingColorSpace),_t=w.colorSpace===Hn?null:se.getPrimaries(w.colorSpace),rt=w.colorSpace===Hn||ft===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Y=v(w.image,!1,s.maxTextureSize);Y=ue(w,Y);let st=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),wt=x(w.internalFormat,st,dt,w.colorSpace,w.isVideoTexture);Ut(Q,w);let gt,Gt=w.mipmaps,kt=w.isVideoTexture!==!0,ie=bt.__version===void 0||tt===!0,N=K.dataReady,ht=M(w,Y);if(w.isDepthTexture)wt=y(w.format===Gs,w.type),ie&&(kt?e.texStorage2D(i.TEXTURE_2D,1,wt,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,wt,Y.width,Y.height,0,st,dt,null));else if(w.isDataTexture)if(Gt.length>0){kt&&ie&&e.texStorage2D(i.TEXTURE_2D,ht,wt,Gt[0].width,Gt[0].height);for(let X=0,j=Gt.length;X<j;X++)gt=Gt[X],kt?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,st,dt,gt.data):e.texImage2D(i.TEXTURE_2D,X,wt,gt.width,gt.height,0,st,dt,gt.data);w.generateMipmaps=!1}else kt?(ie&&e.texStorage2D(i.TEXTURE_2D,ht,wt,Y.width,Y.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y.width,Y.height,st,dt,Y.data)):e.texImage2D(i.TEXTURE_2D,0,wt,Y.width,Y.height,0,st,dt,Y.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){kt&&ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,wt,Gt[0].width,Gt[0].height,Y.depth);for(let X=0,j=Gt.length;X<j;X++)if(gt=Gt[X],w.format!==Te)if(st!==null)if(kt){if(N)if(w.layerUpdates.size>0){let vt=cu(gt.width,gt.height,w.format,w.type);for(let pt of w.layerUpdates){let Wt=gt.data.subarray(pt*vt/gt.data.BYTES_PER_ELEMENT,(pt+1)*vt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,pt,gt.width,gt.height,1,st,Wt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,Y.depth,st,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,wt,gt.width,gt.height,Y.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,Y.depth,st,dt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,wt,gt.width,gt.height,Y.depth,0,st,dt,gt.data)}else{kt&&ie&&e.texStorage2D(i.TEXTURE_2D,ht,wt,Gt[0].width,Gt[0].height);for(let X=0,j=Gt.length;X<j;X++)gt=Gt[X],w.format!==Te?st!==null?kt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,st,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,wt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,gt.width,gt.height,st,dt,gt.data):e.texImage2D(i.TEXTURE_2D,X,wt,gt.width,gt.height,0,st,dt,gt.data)}else if(w.isDataArrayTexture)if(kt){if(ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,wt,Y.width,Y.height,Y.depth),N)if(w.layerUpdates.size>0){let X=cu(Y.width,Y.height,w.format,w.type);for(let j of w.layerUpdates){let vt=Y.data.subarray(j*X/Y.data.BYTES_PER_ELEMENT,(j+1)*X/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,Y.width,Y.height,1,st,dt,vt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,dt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,Y.width,Y.height,Y.depth,0,st,dt,Y.data);else if(w.isData3DTexture)kt?(ie&&e.texStorage3D(i.TEXTURE_3D,ht,wt,Y.width,Y.height,Y.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,dt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,wt,Y.width,Y.height,Y.depth,0,st,dt,Y.data);else if(w.isFramebufferTexture){if(ie)if(kt)e.texStorage2D(i.TEXTURE_2D,ht,wt,Y.width,Y.height);else{let X=Y.width,j=Y.height;for(let vt=0;vt<ht;vt++)e.texImage2D(i.TEXTURE_2D,vt,wt,X,j,0,st,dt,null),X>>=1,j>>=1}}else if(Gt.length>0){if(kt&&ie){let X=Rt(Gt[0]);e.texStorage2D(i.TEXTURE_2D,ht,wt,X.width,X.height)}for(let X=0,j=Gt.length;X<j;X++)gt=Gt[X],kt?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,st,dt,gt):e.texImage2D(i.TEXTURE_2D,X,wt,st,dt,gt);w.generateMipmaps=!1}else if(kt){if(ie){let X=Rt(Y);e.texStorage2D(i.TEXTURE_2D,ht,wt,X.width,X.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,dt,Y)}else e.texImage2D(i.TEXTURE_2D,0,wt,st,dt,Y);m(w)&&u(Q),bt.__version=K.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function it(P,w,H){if(w.image.length!==6)return;let Q=Kt(P,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let K=n.get(tt);if(tt.version!==K.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);let bt=se.getPrimaries(se.workingColorSpace),ft=w.colorSpace===Hn?null:se.getPrimaries(w.colorSpace),_t=w.colorSpace===Hn||bt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let rt=w.isCompressedTexture||w.image[0].isCompressedTexture,Y=w.image[0]&&w.image[0].isDataTexture,st=[];for(let j=0;j<6;j++)!rt&&!Y?st[j]=v(w.image[j],!0,s.maxCubemapSize):st[j]=Y?w.image[j].image:w.image[j],st[j]=ue(w,st[j]);let dt=st[0],wt=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),Gt=x(w.internalFormat,wt,gt,w.colorSpace),kt=w.isVideoTexture!==!0,ie=K.__version===void 0||Q===!0,N=tt.dataReady,ht=M(w,dt);Ut(i.TEXTURE_CUBE_MAP,w);let X;if(rt){kt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Gt,dt.width,dt.height);for(let j=0;j<6;j++){X=st[j].mipmaps;for(let vt=0;vt<X.length;vt++){let pt=X[vt];w.format!==Te?wt!==null?kt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,pt.width,pt.height,wt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,Gt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,pt.width,pt.height,wt,gt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,Gt,pt.width,pt.height,0,wt,gt,pt.data)}}}else{if(X=w.mipmaps,kt&&ie){X.length>0&&ht++;let j=Rt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Gt,j.width,j.height)}for(let j=0;j<6;j++)if(Y){kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,st[j].width,st[j].height,wt,gt,st[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,st[j].width,st[j].height,0,wt,gt,st[j].data);for(let vt=0;vt<X.length;vt++){let Wt=X[vt].image[j].image;kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,Wt.width,Wt.height,wt,gt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,Gt,Wt.width,Wt.height,0,wt,gt,Wt.data)}}else{kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,wt,gt,st[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,wt,gt,st[j]);for(let vt=0;vt<X.length;vt++){let pt=X[vt];kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,wt,gt,pt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,Gt,wt,gt,pt.image[j])}}}m(w)&&u(i.TEXTURE_CUBE_MAP),K.__version=tt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function St(P,w,H,Q,tt,K){let bt=r.convert(H.format,H.colorSpace),ft=r.convert(H.type),_t=x(H.internalFormat,bt,ft,H.colorSpace),rt=n.get(w),Y=n.get(H);if(Y.__renderTarget=w,!rt.__hasExternalTextures){let st=Math.max(1,w.width>>K),dt=Math.max(1,w.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,_t,st,dt,w.depth,0,bt,ft,null):e.texImage2D(tt,K,_t,st,dt,0,bt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Jt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,tt,Y.__webglTexture,0,jt(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,tt,Y.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let Q=w.depthTexture,tt=Q&&Q.isDepthTexture?Q.type:null,K=y(w.stencilBuffer,tt),bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=jt(w);Jt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,K,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,P)}else{let Q=w.textures;for(let tt=0;tt<Q.length;tt++){let K=Q[tt],bt=r.convert(K.format,K.colorSpace),ft=r.convert(K.type),_t=x(K.internalFormat,bt,ft,K.colorSpace),rt=jt(w);H&&Jt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,_t,w.width,w.height):Jt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,_t,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_t,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);let tt=Q.__webglTexture,K=jt(w);if(w.depthTexture.format===Fs)Jt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(w.depthTexture.format===Gs)Jt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ot(P){let w=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let Q=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",tt)};Q.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=Q}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Dt(w.__webglFramebuffer,P)}else if(H){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=i.createRenderbuffer(),lt(w.__webglDepthbuffer[Q],P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),lt(w.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(P,w,H){let Q=n.get(P);w!==void 0&&St(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ot(P)}function xe(P){let w=P.texture,H=n.get(P),Q=n.get(w);P.addEventListener("dispose",T);let tt=P.textures,K=P.isWebGLCubeRenderTarget===!0,bt=tt.length>1;if(bt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=w.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ft]=[];for(let _t=0;_t<w.mipmaps.length;_t++)H.__webglFramebuffer[ft][_t]=i.createFramebuffer()}else H.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)H.__webglFramebuffer[ft]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(bt)for(let ft=0,_t=tt.length;ft<_t;ft++){let rt=n.get(tt[ft]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Jt(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){let _t=tt[ft];H.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ft]);let rt=r.convert(_t.format,_t.colorSpace),Y=r.convert(_t.type),st=x(_t.internalFormat,rt,Y,_t.colorSpace,P.isXRRenderTarget===!0),dt=jt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,st,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,H.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)St(H.__webglFramebuffer[ft][_t],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,_t);else St(H.__webglFramebuffer[ft],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(w)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ft=0,_t=tt.length;ft<_t;ft++){let rt=tt[ft],Y=n.get(rt);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture),Ut(i.TEXTURE_2D,rt),St(H.__webglFramebuffer,P,rt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(rt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Q.__webglTexture),Ut(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)St(H.__webglFramebuffer[_t],P,w,i.COLOR_ATTACHMENT0,ft,_t);else St(H.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ft,0);m(w)&&u(ft),e.unbindTexture()}P.depthBuffer&&Ot(P)}function te(P){let w=P.textures;for(let H=0,Q=w.length;H<Q;H++){let tt=w[H];if(m(tt)){let K=b(P),bt=n.get(tt).__webglTexture;e.bindTexture(K,bt),u(K),e.unbindTexture()}}}let we=[],F=[];function Ge(P){if(P.samples>0){if(Jt(P)===!1){let w=P.textures,H=P.width,Q=P.height,tt=i.COLOR_BUFFER_BIT,K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(P),ft=w.length>1;if(ft)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let rt=n.get(w[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,tt,i.NEAREST),l===!0&&(we.length=0,F.length=0,we.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.resolveDepthBuffer===!1&&(we.push(K),F.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let rt=n.get(w[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function jt(P){return Math.min(s.maxSamples,P.samples)}function Jt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Lt(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function ue(P,w){let H=P.colorSpace,Q=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Oi&&H!==Hn&&(se.getTransfer(H)===ge?(Q!==Te||tt!==Ne)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=B,this.rebindTextures=Yt,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Jt}function _v(i,t){function e(n,s=Hn){let r,a=se.getTransfer(s);if(n===Ne)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.BYTE;if(n===du)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===Te)return i.RGBA;if(n===vu)return i.LUMINANCE;if(n===xu)return i.LUMINANCE_ALPHA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===Ks)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===yu)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===Fa||n===ka)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xc||n===yc||n===_c||n===bc||n===Mc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Lc||n===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===Nc||n===Uc||n===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Qc=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ce=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bv={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:Mv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tl=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null,v=new jc,m=e.getContextAttributes(),u=null,b=null,x=[],y=[],M=new $t,E=null,T=new rn;T.viewport=new Qt;let C=new rn;C.viewport=new Qt;let S=[T,C],_=new Qc,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=x[Z];return it===void 0&&(it=new Dr,x[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=x[Z];return it===void 0&&(it=new Dr,x[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=x[Z];return it===void 0&&(it=new Dr,x[Z]=it),it.getHandSpace()};function D(Z){let it=y.indexOf(Z.inputSource);if(it===-1)return;let St=x[it];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<x.length;Z++){let it=y[Z];it!==null&&(y[Z]=null,x[Z].disconnect(it))}R=null,L=null,v.reset(),t.setRenderTarget(u),p=null,d=null,f=null,s=null,b=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0){let it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new mn(p.framebufferWidth,p.framebufferHeight,{format:Te,type:Ne,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,St=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Gs:Fs,St=m.stencil?Vs:In);let Dt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new mn(d.textureWidth,d.textureHeight,{format:Te,type:Ne,depthTexture:new Mi(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(Z){for(let it=0;it<Z.removed.length;it++){let St=Z.removed[it],lt=y.indexOf(St);lt>=0&&(y[lt]=null,x[lt].disconnect(St))}for(let it=0;it<Z.added.length;it++){let St=Z.added[it],lt=y.indexOf(St);if(lt===-1){for(let Ot=0;Ot<x.length;Ot++)if(Ot>=y.length){y.push(St),lt=Ot;break}else if(y[Ot]===null){y[Ot]=St,lt=Ot;break}if(lt===-1)break}let Dt=x[lt];Dt&&Dt.connect(St)}}let V=new z,$=new z;function B(Z,it,St){V.setFromMatrixPosition(it.matrixWorld),$.setFromMatrixPosition(St.matrixWorld);let lt=V.distanceTo($),Dt=it.projectionMatrix.elements,Ot=St.projectionMatrix.elements,Yt=Dt[14]/(Dt[10]-1),xe=Dt[14]/(Dt[10]+1),te=(Dt[9]+1)/Dt[5],we=(Dt[9]-1)/Dt[5],F=(Dt[8]-1)/Dt[0],Ge=(Ot[8]+1)/Ot[0],jt=Yt*F,Jt=Yt*Ge,Lt=lt/(-F+Ge),ue=Lt*-F;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ue),Z.translateZ(Lt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Rt=Yt+Lt,P=xe+Lt,w=jt-ue,H=Jt+(lt-ue),Q=te*xe/P*Rt,tt=we*xe/P*Rt;Z.projectionMatrix.makePerspective(w,H,Q,tt,Rt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function et(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,St=Z.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(St=v.depthFar)),_.near=C.near=T.near=it,_.far=C.far=T.far=St,(R!==_.near||L!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,L=_.far),T.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,_.layers.mask=T.layers.mask|C.layers.mask;let lt=Z.parent,Dt=_.cameras;et(_,lt);for(let Ot=0;Ot<Dt.length;Ot++)et(Dt[Ot],lt);Dt.length===2?B(_,T,C):_.projectionMatrix.copy(T.projectionMatrix),ct(Z,_,lt)};function ct(Z,it,St){St===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Oc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let yt=null;function Ut(Z,it){if(h=it.getViewerPose(c||a),g=it,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let lt=!1;St.length!==_.cameras.length&&(_.cameras.length=0,lt=!0);for(let Ot=0;Ot<St.length;Ot++){let Yt=St[Ot],xe=null;if(p!==null)xe=p.getViewport(Yt);else{let we=f.getViewSubImage(d,Yt);xe=we.viewport,Ot===0&&(t.setRenderTargetTextures(b,we.colorTexture,d.ignoreDepthValues?void 0:we.depthStencilTexture),t.setRenderTarget(b))}let te=S[Ot];te===void 0&&(te=new rn,te.layers.enable(Ot),te.viewport=new Qt,S[Ot]=te),te.matrix.fromArray(Yt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Yt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(xe.x,xe.y,xe.width,xe.height),Ot===0&&(_.matrix.copy(te.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),lt===!0&&_.cameras.push(te)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Ot=f.getDepthInformation(St[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,s.renderState)}}for(let St=0;St<x.length;St++){let lt=y[St],Dt=x[St];lt!==null&&Dt!==void 0&&Dt.update(lt,it,c||a)}yt&&yt(Z,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let Kt=new Tu;Kt.setAnimationLoop(Ut),this.setAnimationLoop=function(Z){yt=Z},this.dispose=function(){}}},ts=new Ke,wv=new Nt;function Ev(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Eu(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,x,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,b,x):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===We&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===We&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let b=t.get(u),x=b.envMap,y=b.envMapRotation;x&&(m.envMap.value=x,ts.copy(y),ts.x*=-1,ts.y*=-1,ts.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),m.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(ts)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,b,x){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=x*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===We&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let y=x.program;n.uniformBlockBinding(b,y)}function c(b,x){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let M=x.program;n.updateUBOMapping(b,M);let E=t.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function h(b){let x=f();b.__bindingPointIndex=x;let y=i.createBuffer(),M=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let x=s[b.id],y=b.uniforms,M=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,T=y.length;E<T;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,_=C.length;S<_;S++){let R=C[S];if(p(R,E,S,M)===!0){let L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],O=0;for(let q=0;q<D.length;q++){let V=D[q],$=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,L+O,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,x,y,M){let E=b.value,T=x+"_"+y;if(M[T]===void 0)return typeof E=="number"||typeof E=="boolean"?M[T]=E:M[T]=E.clone(),!0;{let C=M[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return M[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(b){let x=b.uniforms,y=0,M=16;for(let T=0,C=x.length;T<C;T++){let S=Array.isArray(x[T])?x[T]:[x[T]];for(let _=0,R=S.length;_<R;_++){let L=S[_],D=Array.isArray(L.value)?L.value:[L.value];for(let O=0,q=D.length;O<q;O++){let V=D[O],$=v(V),B=y%M,et=B%$.boundary,ct=B+et;y+=et,ct!==0&&M-ct<$.storage&&(y+=M-ct),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=$.storage}}}let E=y%M;return E>0&&(y+=M-E),b.__size=y,b.__cache={},this}function v(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Ka=class{constructor(t={}){let{canvas:e=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,u=null,b=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=ti,this.toneMappingExposure=1;let y=this,M=!1,E=0,T=0,C=null,S=-1,_=null,R=new Qt,L=new Qt,D=null,O=new ne(0),q=0,V=e.width,$=e.height,B=1,et=null,ct=null,yt=new Qt(0,0,V,$),Ut=new Qt(0,0,V,$),Kt=!1,Z=new Za,it=!1,St=!1,lt=new Nt,Dt=new Nt,Ot=new z,Yt=new Qt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function we(){return C===null?B:1}let F=n;function Ge(A,U){return e.getContext(A,U)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){let U="webgl2";if(F=Ge(U,A),F===null)throw Ge(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let jt,Jt,Lt,ue,Rt,P,w,H,Q,tt,K,bt,ft,_t,rt,Y,st,dt,wt,gt,Gt,kt,ie,N;function ht(){jt=new V0(F),jt.init(),kt=new _v(F,jt),Jt=new F0(F,jt,t,kt),Lt=new vv(F,jt),Jt.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),ue=new q0(F),Rt=new sv,P=new yv(F,jt,Lt,Rt,Jt,kt,ue),w=new O0(y),H=new H0(y),Q=new Qd(F),ie=new N0(F,Q),tt=new G0(F,Q,ue,ie),K=new Y0(F,tt,Q,ue),wt=new X0(F,Jt,P),Y=new k0(Rt),bt=new iv(y,w,H,jt,Jt,ie,Y),ft=new Ev(y,Rt),_t=new av,rt=new fv(jt),dt=new D0(y,w,H,Lt,K,p,l),st=new mv(y,K,Jt),N=new Tv(F,ue,Jt,Lt),gt=new U0(F,jt,ue),Gt=new W0(F,jt,ue),ue.programs=bt.programs,y.capabilities=Jt,y.extensions=jt,y.properties=Rt,y.renderLists=_t,y.shadowMap=st,y.state=Lt,y.info=ue}ht();let X=new tl(y,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=jt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=jt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(V,$,!1))},this.getSize=function(A){return A.set(V,$)},this.setSize=function(A,U,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,$=U,e.width=Math.floor(A*B),e.height=Math.floor(U*B),G===!0&&(e.style.width=A+"px",e.style.height=U+"px"),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(V*B,$*B).floor()},this.setDrawingBufferSize=function(A,U,G){V=A,$=U,B=G,e.width=Math.floor(A*G),e.height=Math.floor(U*G),this.setViewport(0,0,A,U)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(yt)},this.setViewport=function(A,U,G,W){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,U,G,W),Lt.viewport(R.copy(yt).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(Ut)},this.setScissor=function(A,U,G,W){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,U,G,W),Lt.scissor(L.copy(Ut).multiplyScalar(B).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(A){Lt.setScissorTest(Kt=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){ct=A},this.getClearColor=function(A){return A.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(A=!0,U=!0,G=!0){let W=0;if(A){let k=!1;if(C!==null){let at=C.texture.format;k=at===gl||at===ml||at===pl}if(k){let at=C.texture.type,mt=at===Ne||at===In||at===Ur||at===Vs||at===fl||at===dl,Et=dt.getClearColor(),Tt=dt.getClearAlpha(),Ht=Et.r,qt=Et.g,At=Et.b;mt?(g[0]=Ht,g[1]=qt,g[2]=At,g[3]=Tt,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=Ht,v[1]=qt,v[2]=At,v[3]=Tt,F.clearBufferiv(F.COLOR,0,v))}else W|=F.COLOR_BUFFER_BIT}U&&(W|=F.DEPTH_BUFFER_BIT),G&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),_t.dispose(),rt.dispose(),Rt.dispose(),w.dispose(),H.dispose(),K.dispose(),ie.dispose(),N.dispose(),bt.dispose(),X.dispose(),X.removeEventListener("sessionstart",eh),X.removeEventListener("sessionend",nh),Zi.stop()};function j(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=ue.autoReset,U=st.enabled,G=st.autoUpdate,W=st.needsUpdate,k=st.type;ht(),ue.autoReset=A,st.enabled=U,st.autoUpdate=G,st.needsUpdate=W,st.type=k}function pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Wt(A){let U=A.target;U.removeEventListener("dispose",Wt),Ie(U)}function Ie(A){Ye(A),Rt.remove(A)}function Ye(A){let U=Rt.get(A).programs;U!==void 0&&(U.forEach(function(G){bt.releaseProgram(G)}),A.isShaderMaterial&&bt.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,G,W,k,at){U===null&&(U=xe);let mt=k.isMesh&&k.matrixWorld.determinant()<0,Et=Of(A,U,G,W,k);Lt.setMaterial(W,mt);let Tt=G.index,Ht=1;if(W.wireframe===!0){if(Tt=tt.getWireframeAttribute(G),Tt===void 0)return;Ht=2}let qt=G.drawRange,At=G.attributes.position,oe=qt.start*Ht,ye=(qt.start+qt.count)*Ht;at!==null&&(oe=Math.max(oe,at.start*Ht),ye=Math.min(ye,(at.start+at.count)*Ht)),Tt!==null?(oe=Math.max(oe,0),ye=Math.min(ye,Tt.count)):At!=null&&(oe=Math.max(oe,0),ye=Math.min(ye,At.count));let be=ye-oe;if(be<0||be===1/0)return;ie.setup(k,W,Et,G,Tt);let fn,de=gt;if(Tt!==null&&(fn=Q.get(Tt),de=Gt,de.setIndex(fn)),k.isMesh)W.wireframe===!0?(Lt.setLineWidth(W.wireframeLinewidth*we()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(k.isLine){let Ct=W.linewidth;Ct===void 0&&(Ct=1),Lt.setLineWidth(Ct*we()),k.isLineSegments?de.setMode(F.LINES):k.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else k.isPoints?de.setMode(F.POINTS):k.isSprite&&de.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)de.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))de.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ct=k._multiDrawStarts,hi=k._multiDrawCounts,pe=k._multiDrawCount,kn=Tt?Q.get(Tt).bytesPerElement:1,ys=Rt.get(W).currentProgram.getUniforms();for(let yn=0;yn<pe;yn++)ys.setValue(F,"_gl_DrawID",yn),de.render(Ct[yn]/kn,hi[yn])}else if(k.isInstancedMesh)de.renderInstances(oe,be,k.count);else if(G.isInstancedBufferGeometry){let Ct=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,hi=Math.min(G.instanceCount,Ct);de.renderInstances(oe,be,hi)}else de.render(oe,be)};function me(A,U,G){A.transparent===!0&&A.side===ce&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,ua(A,U,G),A.side=Sn,A.needsUpdate=!0,ua(A,U,G),A.side=ce):ua(A,U,G)}this.compile=function(A,U,G=null){G===null&&(G=A),u=rt.get(G),u.init(U),x.push(u),G.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),A!==G&&A.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),u.setupLights();let W=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let at=k.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){let Et=at[mt];me(Et,G,k),W.add(Et)}else me(at,G,k),W.add(at)}),x.pop(),u=null,W},this.compileAsync=function(A,U,G=null){let W=this.compile(A,U,G);return new Promise(k=>{function at(){if(W.forEach(function(mt){Rt.get(mt).currentProgram.isReady()&&W.delete(mt)}),W.size===0){k(A);return}setTimeout(at,10)}jt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Fn=null;function li(A){Fn&&Fn(A)}function eh(){Zi.stop()}function nh(){Zi.start()}let Zi=new Tu;Zi.setAnimationLoop(li),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(A){Fn=A,X.setAnimationLoop(A),A===null?Zi.stop():Zi.start()},X.addEventListener("sessionstart",eh),X.addEventListener("sessionend",nh),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,U,C),u=rt.get(A,x.length),u.init(U),x.push(u),Dt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Dt),St=this.localClippingEnabled,it=Y.init(this.clippingPlanes,St),m=_t.get(A,b.length),m.init(),b.push(m),X.enabled===!0&&X.isPresenting===!0){let at=y.xr.getDepthSensingMesh();at!==null&&wo(at,U,-1/0,y.sortObjects)}wo(A,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(et,ct),te=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,te&&dt.addToRenderList(m,A),this.info.render.frame++,it===!0&&Y.beginShadows();let G=u.state.shadowsArray;st.render(G,A,U),it===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,k=m.transmissive;if(u.setupLights(),U.isArrayCamera){let at=U.cameras;if(k.length>0)for(let mt=0,Et=at.length;mt<Et;mt++){let Tt=at[mt];sh(W,k,A,Tt)}te&&dt.render(A);for(let mt=0,Et=at.length;mt<Et;mt++){let Tt=at[mt];ih(m,A,Tt,Tt.viewport)}}else k.length>0&&sh(W,k,A,U),te&&dt.render(A),ih(m,A,U);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,U),ie.resetDefaultState(),S=-1,_=null,x.pop(),x.length>0?(u=x[x.length-1],it===!0&&Y.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function wo(A,U,G,W){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)u.pushLight(A),A.castShadow&&u.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){W&&Yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Dt);let mt=K.update(A),Et=A.material;Et.visible&&m.push(A,mt,Et,G,Yt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){let mt=K.update(A),Et=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Yt.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Yt.copy(mt.boundingSphere.center)),Yt.applyMatrix4(A.matrixWorld).applyMatrix4(Dt)),Array.isArray(Et)){let Tt=mt.groups;for(let Ht=0,qt=Tt.length;Ht<qt;Ht++){let At=Tt[Ht],oe=Et[At.materialIndex];oe&&oe.visible&&m.push(A,mt,oe,G,Yt.z,At)}}else Et.visible&&m.push(A,mt,Et,G,Yt.z,null)}}let at=A.children;for(let mt=0,Et=at.length;mt<Et;mt++)wo(at[mt],U,G,W)}function ih(A,U,G,W){let k=A.opaque,at=A.transmissive,mt=A.transparent;u.setupLightsView(G),it===!0&&Y.setGlobalState(y.clippingPlanes,G),W&&Lt.viewport(R.copy(W)),k.length>0&&ha(k,U,G),at.length>0&&ha(at,U,G),mt.length>0&&ha(mt,U,G),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function sh(A,U,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[W.id]===void 0&&(u.state.transmissionRenderTarget[W.id]=new mn(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?Dn:Ne,minFilter:an,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let at=u.state.transmissionRenderTarget[W.id],mt=W.viewport||R;at.setSize(mt.z,mt.w);let Et=y.getRenderTarget();y.setRenderTarget(at),y.getClearColor(O),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),te&&dt.render(G);let Tt=y.toneMapping;y.toneMapping=ti;let Ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),u.setupLightsView(W),it===!0&&Y.setGlobalState(y.clippingPlanes,W),ha(A,G,W),P.updateMultisampleRenderTarget(at),P.updateRenderTargetMipmap(at),jt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let At=0,oe=U.length;At<oe;At++){let ye=U[At],be=ye.object,fn=ye.geometry,de=ye.material,Ct=ye.group;if(de.side===ce&&be.layers.test(W.layers)){let hi=de.side;de.side=We,de.needsUpdate=!0,rh(be,G,W,fn,de,Ct),de.side=hi,de.needsUpdate=!0,qt=!0}}qt===!0&&(P.updateMultisampleRenderTarget(at),P.updateRenderTargetMipmap(at))}y.setRenderTarget(Et),y.setClearColor(O,q),Ht!==void 0&&(W.viewport=Ht),y.toneMapping=Tt}function ha(A,U,G){let W=U.isScene===!0?U.overrideMaterial:null;for(let k=0,at=A.length;k<at;k++){let mt=A[k],Et=mt.object,Tt=mt.geometry,Ht=W===null?mt.material:W,qt=mt.group;Et.layers.test(G.layers)&&rh(Et,U,G,Tt,Ht,qt)}}function rh(A,U,G,W,k,at){A.onBeforeRender(y,U,G,W,k,at),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(y,U,G,W,A,at),k.transparent===!0&&k.side===ce&&k.forceSinglePass===!1?(k.side=We,k.needsUpdate=!0,y.renderBufferDirect(G,U,W,k,A,at),k.side=Sn,k.needsUpdate=!0,y.renderBufferDirect(G,U,W,k,A,at),k.side=ce):y.renderBufferDirect(G,U,W,k,A,at),A.onAfterRender(y,U,G,W,k,at)}function ua(A,U,G){U.isScene!==!0&&(U=xe);let W=Rt.get(A),k=u.state.lights,at=u.state.shadowsArray,mt=k.state.version,Et=bt.getParameters(A,k.state,at,U,G),Tt=bt.getProgramCacheKey(Et),Ht=W.programs;W.environment=A.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(A.isMeshStandardMaterial?H:w).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",Wt),Ht=new Map,W.programs=Ht);let qt=Ht.get(Tt);if(qt!==void 0){if(W.currentProgram===qt&&W.lightsStateVersion===mt)return oh(A,Et),qt}else Et.uniforms=bt.getUniforms(A),A.onBeforeCompile(Et,y),qt=bt.acquireProgram(Et,Tt),Ht.set(Tt,qt),W.uniforms=Et.uniforms;let At=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(At.clippingPlanes=Y.uniform),oh(A,Et),W.needsLights=zf(A),W.lightsStateVersion=mt,W.needsLights&&(At.ambientLightColor.value=k.state.ambient,At.lightProbe.value=k.state.probe,At.directionalLights.value=k.state.directional,At.directionalLightShadows.value=k.state.directionalShadow,At.spotLights.value=k.state.spot,At.spotLightShadows.value=k.state.spotShadow,At.rectAreaLights.value=k.state.rectArea,At.ltc_1.value=k.state.rectAreaLTC1,At.ltc_2.value=k.state.rectAreaLTC2,At.pointLights.value=k.state.point,At.pointLightShadows.value=k.state.pointShadow,At.hemisphereLights.value=k.state.hemi,At.directionalShadowMap.value=k.state.directionalShadowMap,At.directionalShadowMatrix.value=k.state.directionalShadowMatrix,At.spotShadowMap.value=k.state.spotShadowMap,At.spotLightMatrix.value=k.state.spotLightMatrix,At.spotLightMap.value=k.state.spotLightMap,At.pointShadowMap.value=k.state.pointShadowMap,At.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=qt,W.uniformsList=null,qt}function ah(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Os.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function oh(A,U){let G=Rt.get(A);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function Of(A,U,G,W,k){U.isScene!==!0&&(U=xe),P.resetTextureUnits();let at=U.fog,mt=W.isMeshStandardMaterial?U.environment:null,Et=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Oi,Tt=(W.isMeshStandardMaterial?H:w).get(W.envMap||mt),Ht=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),At=!!G.morphAttributes.position,oe=!!G.morphAttributes.normal,ye=!!G.morphAttributes.color,be=ti;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(be=y.toneMapping);let fn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=fn!==void 0?fn.length:0,Ct=Rt.get(W),hi=u.state.lights;if(it===!0&&(St===!0||A!==_)){let Cn=A===_&&W.id===S;Y.setState(W,A,Cn)}let pe=!1;W.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==hi.state.version||Ct.outputColorSpace!==Et||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==Tt||W.fog===!0&&Ct.fog!==at||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Y.numPlanes||Ct.numIntersection!==Y.numIntersection)||Ct.vertexAlphas!==Ht||Ct.vertexTangents!==qt||Ct.morphTargets!==At||Ct.morphNormals!==oe||Ct.morphColors!==ye||Ct.toneMapping!==be||Ct.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Ct.__version=W.version);let kn=Ct.currentProgram;pe===!0&&(kn=ua(W,U,k));let ys=!1,yn=!1,wr=!1,Me=kn.getUniforms(),Qn=Ct.uniforms;if(Lt.useProgram(kn.program)&&(ys=!0,yn=!0,wr=!0),W.id!==S&&(S=W.id,yn=!0),ys||_!==A){Lt.buffers.depth.getReversed()?(lt.copy(A.projectionMatrix),Cd(lt),Pd(lt),Me.setValue(F,"projectionMatrix",lt)):Me.setValue(F,"projectionMatrix",A.projectionMatrix),Me.setValue(F,"viewMatrix",A.matrixWorldInverse);let Ai=Me.map.cameraPosition;Ai!==void 0&&Ai.setValue(F,Ot.setFromMatrixPosition(A.matrixWorld)),Jt.logarithmicDepthBuffer&&Me.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Me.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,yn=!0,wr=!0)}if(k.isSkinnedMesh){Me.setOptional(F,k,"bindMatrix"),Me.setOptional(F,k,"bindMatrixInverse");let Cn=k.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Me.setValue(F,"boneTexture",Cn.boneTexture,P))}k.isBatchedMesh&&(Me.setOptional(F,k,"batchingTexture"),Me.setValue(F,"batchingTexture",k._matricesTexture,P),Me.setOptional(F,k,"batchingIdTexture"),Me.setValue(F,"batchingIdTexture",k._indirectTexture,P),Me.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&Me.setValue(F,"batchingColorTexture",k._colorsTexture,P));let Er=G.morphAttributes;if((Er.position!==void 0||Er.normal!==void 0||Er.color!==void 0)&&wt.update(k,G,kn),(yn||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,Me.setValue(F,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Qn.envMap.value=Tt,Qn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(Qn.envMapIntensity.value=U.environmentIntensity),yn&&(Me.setValue(F,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&Bf(Qn,wr),at&&W.fog===!0&&ft.refreshFogUniforms(Qn,at),ft.refreshMaterialUniforms(Qn,W,B,$,u.state.transmissionRenderTarget[A.id]),Os.upload(F,ah(Ct),Qn,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Os.upload(F,ah(Ct),Qn,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Me.setValue(F,"center",k.center),Me.setValue(F,"modelViewMatrix",k.modelViewMatrix),Me.setValue(F,"normalMatrix",k.normalMatrix),Me.setValue(F,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Cn=W.uniformsGroups;for(let Ai=0,Ri=Cn.length;Ai<Ri;Ai++){let ch=Cn[Ai];N.update(ch,kn),N.bind(ch,kn)}}return kn}function Bf(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function zf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,U,G){Rt.get(A.texture).__webglTexture=U,Rt.get(A.depthTexture).__webglTexture=G;let W=Rt.get(A);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,U){let G=Rt.get(A);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,G=0){C=A,E=U,T=G;let W=!0,k=null,at=!1,mt=!1;if(A){let Tt=Rt.get(A);if(Tt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(Tt.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Tt.__hasExternalTextures)P.rebindTextures(A,Rt.get(A.texture).__webglTexture,Rt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let At=A.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&Rt.has(At)&&(A.width!==At.image.width||A.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(mt=!0);let qt=Rt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[U])?k=qt[U][G]:k=qt[U],at=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?k=Rt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?k=qt[G]:k=qt,R.copy(A.viewport),L.copy(A.scissor),D=A.scissorTest}else R.copy(yt).multiplyScalar(B).floor(),L.copy(Ut).multiplyScalar(B).floor(),D=Kt;if(Lt.bindFramebuffer(F.FRAMEBUFFER,k)&&W&&Lt.drawBuffers(A,k),Lt.viewport(R),Lt.scissor(L),Lt.setScissorTest(D),at){let Tt=Rt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Tt.__webglTexture,G)}else if(mt){let Tt=Rt.get(A.texture),Ht=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.__webglTexture,G||0,Ht)}S=-1},this.readRenderTargetPixels=function(A,U,G,W,k,at,mt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){Lt.bindFramebuffer(F.FRAMEBUFFER,Et);try{let Tt=A.texture,Ht=Tt.format,qt=Tt.type;if(!Jt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-W&&G>=0&&G<=A.height-k&&F.readPixels(U,G,W,k,kt.convert(Ht),kt.convert(qt),at)}finally{let Tt=C!==null?Rt.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(A,U,G,W,k,at,mt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){let Tt=A.texture,Ht=Tt.format,qt=Tt.type;if(!Jt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=A.width-W&&G>=0&&G<=A.height-k){Lt.bindFramebuffer(F.FRAMEBUFFER,Et);let At=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,At),F.bufferData(F.PIXEL_PACK_BUFFER,at.byteLength,F.STREAM_READ),F.readPixels(U,G,W,k,kt.convert(Ht),kt.convert(qt),0);let oe=C!==null?Rt.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,oe);let ye=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Rd(F,ye,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,At),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,at),F.deleteBuffer(At),F.deleteSync(ye),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,U=null,G=0){A.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,A=arguments[1]);let W=Math.pow(2,-G),k=Math.floor(A.image.width*W),at=Math.floor(A.image.height*W),mt=U!==null?U.x:0,Et=U!==null?U.y:0;P.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,mt,Et,k,at),Lt.unbindTexture()},this.copyTextureToTexture=function(A,U,G=null,W=null,k=0){A.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1],U=arguments[2],k=arguments[3]||0,G=null);let at,mt,Et,Tt,Ht,qt,At,oe,ye,be=A.isCompressedTexture?A.mipmaps[k]:A.image;G!==null?(at=G.max.x-G.min.x,mt=G.max.y-G.min.y,Et=G.isBox3?G.max.z-G.min.z:1,Tt=G.min.x,Ht=G.min.y,qt=G.isBox3?G.min.z:0):(at=be.width,mt=be.height,Et=be.depth||1,Tt=0,Ht=0,qt=0),W!==null?(At=W.x,oe=W.y,ye=W.z):(At=0,oe=0,ye=0);let fn=kt.convert(U.format),de=kt.convert(U.type),Ct;U.isData3DTexture?(P.setTexture3D(U,0),Ct=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),Ct=F.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),Ct=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let hi=F.getParameter(F.UNPACK_ROW_LENGTH),pe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),kn=F.getParameter(F.UNPACK_SKIP_PIXELS),ys=F.getParameter(F.UNPACK_SKIP_ROWS),yn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,be.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Tt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),F.pixelStorei(F.UNPACK_SKIP_IMAGES,qt);let wr=A.isDataArrayTexture||A.isData3DTexture,Me=U.isDataArrayTexture||U.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Qn=Rt.get(A),Er=Rt.get(U),Cn=Rt.get(Qn.__renderTarget),Ai=Rt.get(Er.__renderTarget);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let Ri=0;Ri<Et;Ri++)wr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(A).__webglTexture,k,qt+Ri),A.isDepthTexture?(Me&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(U).__webglTexture,k,ye+Ri),F.blitFramebuffer(Tt,Ht,at,mt,At,oe,at,mt,F.DEPTH_BUFFER_BIT,F.NEAREST)):Me?F.copyTexSubImage3D(Ct,k,At,oe,ye+Ri,Tt,Ht,at,mt):F.copyTexSubImage2D(Ct,k,At,oe,ye+Ri,Tt,Ht,at,mt);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Me?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ct,k,At,oe,ye,at,mt,Et,fn,de,be.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ct,k,At,oe,ye,at,mt,Et,fn,be.data):F.texSubImage3D(Ct,k,At,oe,ye,at,mt,Et,fn,de,be):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,k,At,oe,at,mt,fn,de,be.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,k,At,oe,be.width,be.height,fn,be.data):F.texSubImage2D(F.TEXTURE_2D,k,At,oe,at,mt,fn,de,be);F.pixelStorei(F.UNPACK_ROW_LENGTH,hi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,kn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ys),F.pixelStorei(F.UNPACK_SKIP_IMAGES,yn),k===0&&U.generateMipmaps&&F.generateMipmap(Ct),Lt.unbindTexture()},this.copyTextureToTexture3D=function(A,U,G=null,W=null,k=0){return A.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,A=arguments[2],U=arguments[3],k=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,U,G,W,k)},this.initRenderTarget=function(A){Rt.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Lt.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,Lt.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var ki=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ln=class extends wn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,h=Fe,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class extends re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ja=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,d=new z,p=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){let b=[],x=u/n,y=0;u===0&&a===0?y=.5/e:u===n&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let E=M/e;f.x=-t*Math.cos(s+E*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(s+E*r)*Math.sin(a+x*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(E+y,1-x),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){let x=h[u][b+1],y=h[u][b],M=h[u+1][b],E=h[u+1][b+1];(u!==0||a>0)&&p.push(x,y,E),(u!==n-1||l<Math.PI)&&p.push(y,M,E)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Da(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Av(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends $s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ph:r=t,o=2*e-n;break;case mh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:a=t,l=2*n-e;break;case mh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,u=-d*m+2*d*v-d*g,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let M=0;M!==o;++M)r[M]=u*a[h+M]+b*a[c+M]+x*a[l+M]+y*a[f+M];return r}},nl=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},il=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Da(e,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Da(t.times,Array),values:Da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ba:e=this.InterpolantFactoryMethodDiscrete;break;case kc:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Av(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=kc;var as=class extends Wn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ba;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Wn{};sl.prototype.ValueTypeName="color";var rl=class extends Wn{};rl.prototype.ValueTypeName="number";var al=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ae.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qa=class extends Wn{InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Wn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ba;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Wn{};ol.prototype.ValueTypeName="vector";var cl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Rv=new cl,ll=class{constructor(t){this.manager=t!==void 0?t:Rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var qn=class extends Je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var xl="\\[\\]\\.:\\/",Cv=new RegExp("["+xl+"]","g"),yl="[^"+xl+"]",Pv="[^"+xl.replace("\\.","")+"]",Iv=/((?:WC+[\/:])*)/.source.replace("WC",yl),Lv=/(WCOD+)?/.source.replace("WCOD",Pv),Dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),Nv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),Uv=new RegExp("^"+Iv+Lv+Dv+Nv+"$"),Fv=["material","materials","bones","map"],hl=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cv,"")}static parseTrackName(t){let e=Uv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=hl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var kv={Int8Array,Uint8Array,Int16Array,Uint16Array,Uint32Array,Float32Array};async function no(i){let t=new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")));return new Uint8Array(await t.arrayBuffer())}var Iu=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Qs=class{constructor(t){this.dv=t;let e=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0);this.h=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),this.o=4+e}raw(t){return this.dv.subarray(this.o+t[0],this.o+t[0]+t[1])}get(t){let[e,n,s,r]=t,a=kv[r],o=new a(n),l=a.BYTES_PER_ELEMENT,c=n/s,h=this.dv,f=this.o+e;for(let d=0;d<s;d++){let p=0;if(l===1)for(let g=0;g<c;g++)p=p+h[f++]&255,o[g*s+d]=p;else{let g=f+c,v=f+2*c,m=f+3*c;for(let u=0;u<c;u++){let b=h[f+u]|h[g+u]<<8;l===4&&(b|=h[v+u]<<16|h[m+u]<<24),p=p+(b>>>1^-(b&1))|0,o[u*s+d]=p}f+=c*l}}return o}};async function js(i,t,e,n=1){let s=await globalThis.__decode(i),r=t||Math.max(1,s.width*n|0),a=e||Math.max(1,s.height*n|0),o=globalThis.__canvas(r,a),l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(s,0,0,r,a),s.close?.();let c=l.getImageData(0,0,r,a);return{data:new Uint8Array(c.data.buffer,c.data.byteOffset,r*a*4),width:r,height:a}}globalThis.__decode||=async i=>{let t=i instanceof Uint8Array?new Blob([i]):await(await fetch(i)).blob();try{return await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{return new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=n,s.src=URL.createObjectURL(t)})}};globalThis.__canvas||=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};function Zn(i,t={}){let e=new Ln(i.data,i.width,i.height,t.format||Te,t.type||Ne);return e.internalFormat=null,e.colorSpace=t.srgb?nn:Hn,e.wrapS=e.wrapT=t.clamp?pn:ei,e.magFilter=Re,e.minFilter=t.nomip?Re:an,e.generateMipmaps=!t.nomip,e.anisotropy=t.an??8,e.needsUpdate=!0,e}function wi(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*4*i.length);i.forEach((a,o)=>s.set(a.data,o*e*n*4));let r=new bi(s,e,n,i.length);return r.format=Te,r.type=Ne,r.colorSpace=t.srgb?nn:Hn,r.wrapS=r.wrapT=t.clamp?pn:ei,r.magFilter=Re,r.minFilter=t.nomip?Re:an,r.generateMipmaps=!t.nomip,r.anisotropy=t.an??8,r.needsUpdate=!0,r}function Lu(i){let t=new Uint16Array(i.length);for(let e=0;e<i.length;e++)t[e]=wu.toHalfFloat(Math.min(65e3,i[e]));return t}function Du(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*i.length);i.forEach((a,o)=>{for(let l=0,c=o*e*n,h=e*n;l<h;l++)s[c+l]=a.data[l*4]});let r=new bi(s,e,n,i.length);return r.format=Ks,r.type=Ne,r.unpackAlignment=1,r.wrapS=ei,r.wrapT=pn,r.magFilter=Re,r.minFilter=an,r.generateMipmaps=!0,r.anisotropy=t.an??8,r.needsUpdate=!0,r}var Nu=38*Math.PI/180,_l=5.5*Math.PI/180,xt=(i=0,t=0,e=0)=>new z(i,t,e),Vt={uSunD:{value:xt(Math.sin(Nu)*Math.cos(_l),Math.sin(_l),-Math.cos(Nu)*Math.cos(_l))},uSunE:{value:xt(7.2,3.15,1.35).multiplyScalar(.86/Math.PI)},tSky:{value:null},tSkyD:{value:null},tProbe:{value:null},tShR:{value:null},tShG:{value:null},tShB:{value:null},tSunV:{value:null},uBd:{value:Array.from({length:52},()=>new Qt)},uZn:{value:new Qt(1e6,0,0,0)},tRt:{value:null},uS0:{value:0},uElev:{value:0},uCamZ:{value:0},uMir:{value:0},uDay:{value:0},uTime:{value:0},uHead:{value:0},uFog:{value:1},uBike:{value:new Qt},uBikeR:{value:new Qt},tShadow:{value:null},uShM:{value:new Nt},uRes:{value:new $t(1,1)},uTail:{value:new Qt},uLamp:{value:new Qt(0,0,0,0)},uLampD:{value:new $t(0,1)},tDyn:{value:null},uDynM:{value:new Nt},uDynK:{value:0},uOc:{value:Array.from({length:20},()=>new Qt(0,9e3,0,0))}};var tr={day:{n:"Day",az:122,el:50,e:[10.6,10,9],exp:.9,lamp:0,pre:"d_",sh:[-36,36,20,-20]},sunset:{n:"Sunset",az:38,el:5.5,e:[7.2,3.15,1.35],exp:.94,lamp:1.5,pre:"",sh:[-36,36,6.5,-6.5]}};function Uu(i){let t=i.az*Math.PI/180,e=i.el*Math.PI/180;Vt.uSunD.value.set(Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)),Vt.uSunE.value.set(...i.e).multiplyScalar(.86/Math.PI),Vt.uDay.value=i.pre?1:0}var on=`uniform vec4 uBd[52]; uniform float uCamZ,uMir; 
 vec3 bend(vec3 p){ float f=clamp((uCamZ-p.z+40.)/14.,0.,50.); int i=int(f); f-=float(i); vec4 a=uBd[i],b=uBd[i+1]; float h=f*f*(3.-2.*f); vec2 o=mix(a.xz,b.xz,h)+14.*(a.yw*(f*f*f-2.*f*f+f)+b.yw*(f*f*f-f*f)); return vec3(p.x+o.x,p.y+o.y,p.z); }`,bl="uniform highp sampler2D tRt; uniform float uS0; vec4 zw(float z,out float h){ float f=clamp((uS0-z)/8.,0.,2046.); int i=int(f); f-=float(i); h=mix(texelFetch(tRt,ivec2(i,1),0).r,texelFetch(tRt,ivec2(i+1,1),0).r,f); return mix(texelFetch(tRt,ivec2(i,0),0),texelFetch(tRt,ivec2(i+1,0),0),f); }",cn="vec4 place(vec3 w){ if(uMir>.5) w.y=-.30-w.y; return projectionMatrix*viewMatrix*vec4(bend(w),1.); }",Tn=`
 uniform vec3 uSunD,uSunE; uniform sampler2D tSky; uniform highp sampler2DArray tProbe; uniform highp sampler3D tShR,tShG,tShB,tSunV; uniform float uTime,uHead,uFog,uMir,uDay; uniform vec4 uBike,uBikeR,uTail; uniform highp sampler2D tShadow; uniform mat4 uShM; uniform vec4 uLamp; uniform vec2 uLampD; uniform highp sampler2D tDyn; uniform mat4 uDynM; uniform float uDynK;
 float sq(float x){ return x*x; }
 uniform vec4 uZn; float zl(float z){ return z>uZn.x?uZn.y:uZn.z; }
 vec2 octE(vec3 d){ d/=abs(d.x)+abs(d.y)+abs(d.z); vec2 p=d.xz; if(d.y<0.) p=(1.-abs(d.zx))*vec2(d.x>=0.?1.:-1.,d.z>=0.?1.:-1.); return p*.5+.5; }
 vec3 dec(vec3 c){ return c*c*8.; }
 vec3 skyLow(vec3 d){ d.y=max(d.y,0.); float az=atan(d.x,-d.z)-uHead; return textureLod(tSky,vec2(az/6.2831853+.5,sqrt(asin(clamp(d.y,0.,1.))/1.5707963)*.96+.02),0.).rgb; }
 // path-traced surroundings, one map every 12 m, blended along the road and shifted for where the surface really is
 vec3 probe(vec3 P,vec3 R,float r){ float f=-P.z/12.-.5; float a=floor(f); float k=f-a; vec3 c=vec3(0.); float l=clamp(r*1.35-.05,0.,1.)*5.; 
  for(int i=0;i<2;i++){ float ia=a+float(i); vec3 C=vec3(0.,.95,-(ia*12.+6.)); vec3 q=P-C; vec3 inv=1./(R+vec3(1e-5)); vec3 lo=vec3(-10.,-.2,-60.)+vec3(0.,0.,C.z),hi=vec3(400.,90.,60.)+vec3(0.,0.,C.z); vec3 t=max((lo-P)*inv,(hi-P)*inv); float d=min(min(t.x,t.y),t.z); vec3 v=normalize(q+R*max(d,.5)); vec2 u=octE(v); float n=128./exp2(l); u=mix(vec2(.5/n),vec2(1.-.5/n),u); c+=dec(textureLod(tProbe,vec3(u,mod(ia+20.,20.)+20.*zl(C.z)),l).rgb)*(i==0?1.-k:k); } return c; }
 float gZ=0.; vec4 vol(highp sampler3D t,vec3 P){ float y=P.x; float v=y<-3.?(y+7.8)/4.8:y<3.?1.+(y+3.)/6.:2.+(y-3.)/4.2; return texture(t,vec3(-P.z/240.,(clamp(v,0.,3.)+.5)/4.,(clamp((P.y-1.)/3.,0.,1.)+.5+2.*gZ)/10.)); }
 vec3 irz(vec3 P,vec3 N,float z){ gZ=z; vec4 b=vec4(1.,N); return max(vec3(dot(vol(tShR,P),b),dot(vol(tShG,P),b),dot(vol(tShB,P),b)),vec3(.004)); }
 vec3 irr(vec3 P,vec3 N){ float d=P.z-uZn.x; if(abs(d)<16.) return mix(irz(P,N,uZn.z),irz(P,N,uZn.y),smoothstep(-16.,16.,d)); return irz(P,N,zl(P.z)); }
 // long shadows of everything that moves
 float dyn(vec3 P){ if(uDynK<.5) return 1.; vec3 q=(uDynM*vec4(P,1.)).xyz*.5+.5; if(q.x<.002||q.x>.998||q.y<.004||q.y>.996||q.z>1.) return 1.; float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831,s=0.; for(int i=0;i<5;i++){ float r=sqrt((float(i)+.5)/5.),t=a+float(i)*2.39996; s+=step(q.z-.0007,texture2D(tDyn,q.xy+vec2(cos(t)*.0011,sin(t)*mix(.0050,.0018,uDay))*r).r); } return s*.2; }
 float sunAt(vec3 P){ return dyn(P)* texture(tSunV,vec3(-P.z/240.,(P.x+9.)/18.,(clamp(P.y,.0,3.15)/3.2*3.+.5+4.*zl(P.z))/20.)).r; }
 float shBias=.0016; float shBike(vec3 P,float sf){ vec4 c=uShM*vec4(P,1.); vec3 q=c.xyz*.5+.5; if(q.x<.01||q.x>.99||q.y<.01||q.y>.99||q.z>1.) return 1.; float s=0.; float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; for(int i=0;i<10;i++){ float r=sqrt((float(i)+.5)/10.); float t=a+float(i)*2.39996; float d=texture2D(tShadow,q.xy+vec2(cos(t),sin(t))*r*sf).r; s+=step(q.z-shBias-sf*.25*step(.0001,shBias),d); } return s*.1; }
 float dGGX(float nh,float a){ float d=nh*nh*(a*a-1.)+1.; return a*a/max(d*d,1e-7); }
 vec3 F_(vec3 f0,float c){ return f0+(1.-f0)*pow(1.-c,5.); }
 vec2 envB(float r,float nv){ vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04); vec4 q=r*c0+c1; float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y; return vec2(-1.04,1.04)*a+q.zw; }
 vec3 sunSpec(vec3 N,vec3 V,vec3 f0,float r,float nl){ if(nl<=0.) return vec3(0.); vec3 H=normalize(V+uSunD); float a=max(r*r,.0036); float nh=max(dot(N,H),0.),vh=max(dot(V,H),0.),nv=max(dot(N,V),.02); float k=a*.5; float g=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)); return F_(f0,vh)*min(dGGX(nh,a)*g*.25,220.)*nl; }
 // wet air: thin veil, thicker toward the sun and near the ground
 vec3 fogged(vec3 c,vec3 rel,float h){ float d=length(rel); vec3 v=rel/max(d,.001); float s=max(dot(v,uSunD),0.); float od=d*.00125*(.45+.9*exp(-max(h,0.)*.035))*uFog*mix(1.,.42,uDay); float f=1.-exp(-od-sq(d*mix(.00085,.00062,uDay))*uFog); vec3 fc=skyLow(normalize(vec3(v.x,max(v.y,0.)*.6+.035,v.z)))*mix(vec3(.72),vec3(.86,.90,.94),uDay)+mix(vec3(1.,.42,.20)*(.10*pow(s,5.)+.55*pow(s,40.)),vec3(.10,.095,.085)*pow(s,4.),uDay); return mix(c,fc,f); }
 // the bike's own headlamp: a low beam that opens up the road and catches whatever stands in it
 vec3 lampL(vec3 P,vec3 N){ if(uLamp.w<.01) return vec3(0.); vec3 d=P-uLamp.xyz; float f=d.x*uLampD.x-d.z*uLampD.y; if(f<.5) return vec3(0.); float s=(d.x*uLampD.y+d.z*uLampD.x)/f,h=d.y/f; float a=smoothstep(.62,.05,abs(s))*(.35+.65*exp(-s*s*22.))*smoothstep(.075,-.004,h)*smoothstep(-.62,-.13,h); float nl=max(dot(N,-normalize(d)),0.); return vec3(1.,.86,.66)*uLamp.w*a*(nl*.75+.25*smoothstep(0.,.06,nl))/(1.+f*f/240.); }
 vec3 tailL(vec3 P,vec3 N){ vec3 d=uTail.xyz-P; float l=length(d); return vec3(1.,.03,.015)*uTail.w*max(dot(N,d/l)*.6+.4,0.)/(1.+l*l*3.5)*smoothstep(9.,0.,l)+lampL(P,N); }
`,qe="precision highp float; precision highp sampler2DArray; precision highp sampler3D;";function ze(i){return new Le({glslVersion:null,...i,uniforms:{...Vt,...i.uniforms}})}var Fu=`attribute vec4 pos; attribute vec4 nrm; attribute vec2 uv0,luv; attribute vec4 col; attribute vec4 iA; attribute vec2 iB; uniform float uSc; uniform vec3 uOff; ${on} ${cn} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB;
 void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.y; vM=pos.w; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s, 0.,1.,0., s,0.,c); vec3 w=R*p+iA.xyz; w=vec3(w.x,w.y,w.z); vP=w; vN=R*nrm.xyz; vU=uv0; vL=luv; vC=col; vB=iB; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,Ov=`${qe} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; uniform sampler2DArray tC,tN,tLm; uniform sampler2D tGr,tSg; ${Tn}
 const float TL[8]=float[8](2.,2.,1.,1.,1.,1.,1.,.4); const vec3 NE[5]=vec3[5](vec3(1.,.055,.30),vec3(.03,.72,1.),vec3(1.,.33,.03),vec3(.10,1.,.22),vec3(1.,.80,.58));
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int m=int(vM+.5); vec3 N=normalize(vN); vec3 V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(!gl_FrontFacing&&m==13) N=-N; vec3 Ng=N; vec3 tint=vC.rgb*2.; float A=vC.a; if(vB.x>=0.&&m<2){ int h=int(fract(vB.x)*4.+.1); tint*=h==0?vec3(1.):h==1?vec3(.80,.98,1.10):h==2?vec3(1.10,.88,.80):vec3(.92,1.06,.84); } vec3 base=tint; float r=.6,me=0.; float ao=1.; vec3 em=vec3(0.);
  if(m>=16&&m<=20){ float f=pow(1.-abs(dot(N,V)),1.5); vec3 c=NE[m-16]; float dv=length(vRel); em=mix(mix(c,vec3(1.),.62),c,smoothstep(.0,.55,f))*mix(9.,3.,smoothstep(40.,160.,dv))*(uMir>.5?.66:1.)*mix(1.,.13,uDay); gl_FragColor=vec4(fogged(em,vRel,vP.y),1.); return; }
  if(m==15){ gl_FragColor=vec4(fogged(vC.rgb*mix(8.,1.1,uDay)*mix(.62,.30,smoothstep(40.,160.,length(vRel))),vRel,vP.y),1.); return; }
  vec2 uv=vU*(m==8?1./16384.:1./512.);
  if(m<8){ vec2 u=uv/TL[m]; float l=float(m); vec3 c=texture(tC,vec3(u,l)).rgb; vec4 n=texture(tN,vec3(u,l)); vec4 g=texture2D(tGr,vec2(uv.x,uv.y-1.)*.25); base=c*tint; float kr=(m==7||m==3)?.45:1.; float kg=m==7?0.:m==3?.4:m==4?.5:m==5?.6:1.; float f=min(A*(.22+1.5*g.r)*kr+A*A*g.g*.55*kg,.93); base=mix(base,base*vec3(.17,.145,.115),f); r=clamp(n.b+.12*f,.05,1.);
   vec3 q0=dFdx(vRel),q1=dFdy(vRel); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 nv=N; if(uMir>.5) nv.y=-nv.y; vec3 a=cross(q1,nv),b=cross(nv,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); vec2 t=(n.rg*2.-1.)*vec2(1.,-1.); vec3 nn=normalize(T*iv*t.x+B*iv*t.y+nv*sqrt(max(1.-dot(t,t),.05))); if(uMir>.5) nn.y=-nn.y; N=nn; }
  else if(m==8){ vec3 c=texture2D(tSg,uv).rgb; vec4 g=texture2D(tGr,uv*2.); base=c*tint; base*=1.-.6*min(A*(.2+g.r),.8); r=.42; }
  else { base=mix(base,base*vec3(.5,.45,.38),A*.6); if(m==9){ r=.16; me=1.; } else if(m==10){ r=.42; me=.9; } else if(m==11) r=.42; else if(m==12) r=.7; else if(m==13) r=.5; else if(m==14) r=.05; }
  vec3 E; float S; if(vB.x>=0.){ vec4 L=texture(tLm,vec3(vL.x,vL.y,floor(vB.x))); E=max(L.rgb*L.rgb*3.,irr(vP,N)*.26); S=L.a*dyn(vP); float gl=max(dot(Ng,uSunD),.12); S=min(S/gl,1.1)*max(dot(N,uSunD),0.); } else { E=irr(vP,N)*(.55+.45*smoothstep(0.,.5,vP.y)); S=sunAt(vP)*max(dot(N,uSunD),0.); if(m==13) S=max(S,sunAt(vP)*.35*max(dot(-N,uSunD),0.)); }
  float nv=max(dot(N,V),.02); vec3 f0=mix(vec3(.04),base,me); vec3 dc=base*(1.-me); float r2=r; 
  vec3 c=dc*(E+uSunE*S+tailL(vP,N)); float fd=smoothstep(45.,150.,length(vRel)); r2=mix(r2,max(r2,.62),fd); if(vB.x<0.&&vP.y<.08) r2=max(r2,.72); vec3 R=reflect(-V,N); vec2 eb=envB(r2,nv); float occ=clamp(dot(E,vec3(.5))*2.6,0.,1.); if(r2<.72||me>.1) c+=probe(vP,R,r2)*(f0*eb.x+eb.y)*mix(occ,1.,.35); c+=uSunE*3.14159*sunSpec(N,V,f0,r2,S);
  gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`,Bv=`${qe} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; ${Tn} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN),V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(dot(N,V)<0.) N=-N; N=normalize(N+.012*vec3(sin(vP.y*5.+vP.z*2.),sin(vP.z*4.1),0.)); float f=.04+.96*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.03)*f*1.1+uSunE*3.14*sunSpec(N,V,vec3(.04),.09,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(fogged(c,vRel,vP.y)*1.,min(f+.10,1.)); }`;function ku(i,t){let e={tC:{value:t.c},tN:{value:t.n},tLm:{value:t.lm},tGr:{value:t.gr},tSg:{value:t.sg}},n={},s=new Ce;s.matrixAutoUpdate=!1;for(let r in i.h.mesh){let a=i.h.mesh[r],o=(g,v,m,u=re)=>new u(i.get(g),v,m),l={pos:o(a.pos,4,!1),nrm:o(a.nrm,4,!0),uv0:o(a.uv,2,!1),luv:o(a.luv,2,!0),col:o(a.col,4,!0)},c=g=>{let v=new qn;for(let x in l)v.setAttribute(x,l[x]);v.setAttribute("position",l.pos);let m=i.get(g);if(!m.length)return null;v.setIndex(new re(m,1));let u=new En(new Float32Array(256*4),4),b=new En(new Float32Array(256*2),2);return u.setUsage(ni),b.setUsage(ni),v.setAttribute("iA",u),v.setAttribute("iB",b),v.instanceCount=0,v},h={...e,uSc:{value:a.sc},uOff:{value:new z(...a.off)}},f=ze({vertexShader:Fu,fragmentShader:Ov,uniforms:h,side:r[0]==="b"&&r.length===2?Sn:ce}),d=ze({vertexShader:Fu,fragmentShader:Bv,uniforms:h,transparent:!0,depthWrite:!1,side:ce,blending:Si,blendSrc:Xn,blendDst:Vn}),p=n[r]={h:a,set:[]};for(let[g,v,m]of[["near",a.idx,f],["far",a.far,f],["glass",a.glass,d]]){let u=c(v);if(!u)continue;let b=new le(u,m);b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.renderOrder=g==="glass"?6:1,s.add(b),p[g]=b}}return{group:s,kinds:n,uni:e}}function Ou(i){let t=[],e=[],n=[],s=(c,h,f,d,p,g=1)=>{for(let v=0;v<76;v++)for(let m=0;m<g;m++){let u=304-v*16,b=u-16,x=c+(h-c)*m/g,y=c+(h-c)*(m+1)/g,M=f+(d-f)*m/g,E=f+(d-f)*(m+1)/g,T=t.length/3;t.push(x,M,u,y,E,u,y,E,b,x,M,b),e.push(p,p,p,p),n.push(T,T+1,T+2,T,T+2,T+3)}},r=(c,h)=>{for(let f=1;f<c.length;f++)s(c[f-1],c[f],0,0,h(c[f-1],c[f]))};s(-5.8,5.8,-.15,-.15,0),r([-420,-230,-130,-75,-48,-33,-26],()=>5),r([-26,-22,-19,-16.5,-14,-12,-10.4,-9,-7.4,-6.7,-5.98],()=>1),r([5.98,6.7,7.8,9,10.2,12],()=>2),r([12,14,16,18.5,21,24,27,30,34,40,52],()=>3);for(let c of[-13.5,13.5])for(let h=0;h<76;h++){let f=304-h*16,d=f-16,p=t.length/3;t.push(c,0,f,c,0,d,c,8.2,d,c,8.2,f),e.push(4,4,4,4),n.push(p,p+1,p+2,p,p+2,p+3)}let a=new Je;a.setAttribute("position",new ke(t,3)),a.setAttribute("k",new ke(e,1)),a.setIndex(n);let o=ze({side:ce,uniforms:{tAc:{value:i.ac},tAn:{value:i.an},tAh:{value:i.ah},tRm:{value:i.rm},tC:{value:i.c},tN:{value:i.n},tGr:{value:i.gr},tGl:{value:i.gl},tGs:{value:i.gs},tRef:{value:null},uZ0:{value:0},uNoRef:{value:0},uSmear:{value:0}},vertexShader:`attribute float k; uniform float uZ0; ${on} ${cn} ${bl} varying vec3 vP,vRel; varying vec4 vZ; flat varying float vK; 
     void main(){ vec3 w=position; w.z+=uZ0; float H; vec4 q=zw(w.z,H); float town=1.-q.x-q.y-q.z-q.w; vZ=q; vK=k; float x=w.x;
      if(k>.5&&k<3.5){ float sea=-3.4-H; if(x>0.){ float beach=x<9.?0.:mix(-1.0,-2.0,smoothstep(9.,30.,x))-.9*smoothstep(28.,40.,x)-.8*smoothstep(40.,52.,x); beach=x<9.?0.:mix(beach,beach-H,smoothstep(9.,26.,x)); float grove=-1.1*smoothstep(8.4,14.,x)-.9*smoothstep(14.,30.,x)-.9*smoothstep(28.,40.,x)-.8*smoothstep(40.,52.,x); grove-=H*smoothstep(8.6,26.,x); float drop=mix(-.05*step(7.,x),sea,pow(smoothstep(8.8,24.,x),.8)); float water=x<6.8?0.:-14.; w.y=town*beach+q.x*grove+q.y*drop+q.z*water+q.w*0.; }
       else { float cut=x>-9.8?0.:mix(0.,10.1,smoothstep(-10.,-17.,x))+1.1*smoothstep(-19.,-26.,x); float water=x>-6.8?0.:-14.; w.y=q.y*cut+q.z*water; } }
      if(k>4.5){ w.y=q.x*(-.05+.25*sin(x*.11+w.z*.02)*smoothstep(-26.,-60.,x))+q.y*(11.2+3.*sin(w.z*.013+x*.02)*smoothstep(-26.,-90.,x))-14.*q.z-3.*(town+q.w); }
      if(k>3.5&&k<4.5){ float on=x<0.?town+q.w:q.w; w.y=mix(-22.,w.y,smoothstep(.85,.99,on)); }
      vP=w; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${qe} varying vec3 vP,vRel; varying vec4 vZ; flat varying float vK; uniform sampler2D tAc,tAn,tAh,tRm,tGr,tRef; uniform highp sampler2DArray tC,tN,tGl,tGs; uniform vec2 uRes; uniform float uNoRef,uSmear; uniform vec4 uOc[20]; ${Tn}
     float hs(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
     // bare earth and dry grass, in patches
     void earth(vec2 q,out vec3 b,out float r,out vec3 n){ float a=vn(q*.23)*.5+vn(q*.9)*.3+vn(q*4.1)*.2,g=smoothstep(.26,.74,a+.22*(vn(q*17.)-.5)+.12*(vn(q*43.)-.5)); float bl=vn(vec2(q.x*9.+q.y*2.,q.y*31.))*.55+vn(vec2(q.x*27.,q.y*7.))*.45; vec3 so=mix(vec3(.155,.105,.062),vec3(.20,.098,.052),vZ.y)*(.65+.6*vn(q*6.)),gr=mix(vec3(.078,.098,.034),vec3(.128,.124,.052),vn(q*.41+3.))*(.35+1.1*bl); b=mix(so,gr,g); r=.92; vec2 t=vec2(vn(q*11.)-.5,vn(q*11.+7.)-.5)*mix(.5,1.5,g); n=normalize(vec3(t.y,1.4,-t.x)); }
     void main(){ if(uMir>.5) discard; float d=length(vRel); if(vK>3.5&&vK<4.5){ vec2 u=vec2(-vP.z,vP.y)*.5; u.y=-u.y; vec3 c=texture(tC,vec3(u,0.)).rgb; vec4 g=texture2D(tGr,vec2(-vP.z,-vP.y)*.13); c*=vec3(.62,.50,.42)*(1.-.75*min(g.r+g.g*.6,1.)); float t=clamp(vP.y/8.,0.,1.); c*=mix(vec3(.12,.075,.10)+vec3(.42,.26,.30)*t*t,vec3(.55,.60,.72)+vec3(1.2,1.1,.95)*t,uDay); gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); return; } vec3 V=-vRel/d; vec2 q=vec2(-vP.z,vP.x); vec3 N=vec3(0.,1.,0.); vec3 base; float r=.7; vec3 f0=vec3(.04); float pud=0.; float wet=0.;
      vec2 gu=vec2(-vP.z/240.,1.-(9.-vP.x)/19.); float ly=zl(vP.z),zd=vP.z-uZn.x; vec4 A=texture(tGl,vec3(gu,ly)); vec3 E=A.rgb*A.rgb*3.; float S=texture(tGs,vec3(gu,ly)).r; if(abs(zd)<9.){ float o=uZn.y+uZn.z-ly,t=.5+.5*smoothstep(0.,9.,abs(zd)); vec4 A2=texture(tGl,vec3(gu,o)); E=mix(A2.rgb*A2.rgb*3.,E,t); S=mix(texture(tGs,vec3(gu,o)).r,S,t); }
      if(vK>2.5||vP.x<-9.9||vP.x>8.95){ vec3 Eo=mix(mix(vec3(.30,.18,.30),vec3(.24,.15,.24),vZ.y),vec3(.30,.46,.76),uDay); float sx=dot(vP.xz,vec2(.788,.616)),sy=dot(vP.xz,vec2(.616,-.788)); float so=mix(1.,smoothstep(.34,.62,mix(vn(vec2(sx*.55,sy*.035)),vn(vP.xz*.42)*.7+vn(vP.xz*1.7)*.3,uDay)),clamp(vZ.x*step(vP.x,30.)+vZ.y,0.,1.)); so*=mix(.096,.85,uDay)*(vP.x>0.?smoothstep(9.,16.,vP.x):1.); float t=vP.x>0.?smoothstep(8.6,9.4,vP.x):smoothstep(-9.6,-10.4,vP.x); if(vK>2.5) t=1.; E=mix(E,Eo,t); S=mix(S,so,t); }
      // the machine above keeps light off the ground
      vec2 bp=vec2(vP.x-uBike.x,vP.z-uBike.z); float cy=uBikeR.x,sy=uBikeR.y; vec2 l=vec2(bp.x*cy-bp.y*sy,bp.x*sy+bp.y*cy); float occ=1.-.86*exp(-sq(l.x/.30))*smoothstep(1.35,.55,abs(l.y))*uBike.w; float tyre=1.-.93*exp(-sq(l.x/.085))*(exp(-sq((l.y+.74)/.15))+exp(-sq((l.y-.70)/.17)))*uBike.w; occ*=tyre;
      if(vK<2.5&&d<90.) for(int i=0;i<20;i++){ vec4 b=uOc[i]; if(b.w<=0.) break; vec2 q=abs(vP.xz-b.xy)-vec2(b.z,b.w); float sd=length(max(q,0.))+min(max(q.x,q.y),0.); float w=min(b.z,.6); occ*=1.-.84*smoothstep(w*.75+.10,-w*.55,sd); } shBias=0.; float lb=length(bp); float sh=lb<12.?mix(shBike(vP,.0012+.0011*lb),1.,smoothstep(7.,11.5,lb)):1.;
      float keep=smoothstep(.25,.95,vK<2.5?min(sh,occ):1.);
      if(vK<.5){ vec2 u=q/1.2; vec2 u2=vec2(u.x*.31+u.y*.12,u.y*.31-u.x*.12); vec3 c=texture2D(tAc,u).rgb; vec3 n=texture2D(tAn,u).rgb; float h=texture2D(tAh,u).r; if(keep<.98){ float ll=log2(1024.*max(length(dFdx(u)),length(dFdy(u)))); vec3 cs=vec3(0.),ns=vec3(0.); float hh=0.,jj=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=0;i<10;i++){ vec2 w=u+vec2((float(i)+jj-5.)*uSmear/12.,0.); cs+=textureLod(tAc,w,ll).rgb; ns+=textureLod(tAn,w,ll).rgb; hh+=textureLod(tAh,w,ll).r; } float kk=1.-keep; c=mix(c,cs*.1,kk); n=mix(n,ns*.1,kk); h=mix(h,hh*.1,kk); } c=mix(c,texture2D(tAc,u2).rgb,.35+.35*smoothstep(12.,40.,d)); vec3 M=texture2D(tRm,vec2(q.x/60.,(q.y+5.8)/11.6)).rgb; float mac=vn(q*vec2(.05,.35))*.6+vn(q*vec2(.35,.9)+7.)*.4;
       base=c/1.6*(.80+.5*mac); base=mix(base,vec3(.012),M.b*.72); vec3 pc=vec3(.50,.47,.40)*(.7+.3*h); float pt=M.g*smoothstep(.10,.45,h+M.g*.45); base=mix(base,pc,pt*.86); r=mix(n.b,.62,pt); r=mix(r,.55,M.b*.8); vec2 t=(n.rg*2.-1.)*mix(1.,.35,max(pt,M.b*.7));
       float lev=(M.r-.5)/.16; float water=smoothstep(.10,-.55,lev+(h-.5)*.55); wet=smoothstep(1.7,-.2,lev+mac*.6-.3); water*=1.-uDay; wet*=1.-uDay; base*=mix(vec3(1.),vec3(1.66,1.50,1.32),uDay); pud=water; base*=mix(1.,.42,wet); r=mix(r,.24,wet*.85); r=mix(r,.045,pud); 
       vec2 rp=(vec2(vn(q*7.+uTime*.6),vn(q*7.+9.-uTime*.5))-.5)*.012; t=mix(t,rp,pud); float fl=smoothstep(60.,8.,d); N=normalize(vec3(t.y,1./mix(.35,1.,fl),-t.x)); if(pud>.5) N=normalize(vec3(rp.x,1.,rp.y)); f0=vec3(mix(.04,.022,max(wet,pud))); }
      else if(vK<2.5){ vec2 u=q*.5; u.y=-u.y; vec3 c=texture(tC,vec3(u,3.)).rgb; vec3 n=texture(tN,vec3(u,3.)).rgb; vec4 g=texture2D(tGr,q*.13); vec3 tint=vK<1.5||vZ.w>.5?vec3(.62,.60,.56):vec3(.72,.62,.55); base=c*tint; float f=min(.55*(.2+g.r)*.5+.3*g.g*.6,.9); base=mix(base,base*vec3(.17,.145,.115),f); vec2 t=n.rg*2.-1.; wet=smoothstep(.45,.85,g.g*.7+vn(q*.4)*.5)*(1.-uDay); r=mix(n.b,.22,wet*.8); base*=mix(1.,.55,wet); N=normalize(vec3(-t.y,1.4,-t.x)); f0=vec3(.035); float wild=vZ.x+vZ.y; if(wild>.01){ vec3 b2; float r2; vec3 n2; earth(q,b2,r2,n2); float e=smoothstep(.25,.75,wild+(vn(q*1.3)-.5)*.5); base=mix(base,b2,e); r=mix(r,r2,e); N=normalize(mix(N,n2,e)); } if(vZ.z>.5){ base=c*vec3(.55,.52,.46)*.8; } }
      else if(vK>4.5){ float r2; vec3 n2; earth(q,base,r2,n2); r=r2; N=n2; }
      else { float a=vn(q*1.1)*.5+vn(q*4.3)*.3+vn(q*13.)*.2; float w=smoothstep(25.,33.,vP.x+vn(q*.12)*5.); base=mix(vec3(.46,.33,.22),vec3(.17,.12,.085),w)*(.72+.45*a); r=mix(.9,.16,w); N=normalize(vec3((vn(q*3.)-.5)*.5*(1.-w),1.,(vn(q*3.+5.)-.5)*.5*(1.-w))); if(vZ.y>.01){ vec3 b2; float r2; vec3 n2; earth(q,b2,r2,n2); vec3 fc=normalize(cross(dFdx(vP),dFdy(vP))); if(fc.y<0.) fc=-fc; float st=smoothstep(.95,.7,fc.y); b2=mix(b2,vec3(.17,.085,.05)*(.6+.8*vn(vec2(q.x*.5,vP.y*1.7))),st); base=mix(base,b2,vZ.y); r=mix(r,.9,vZ.y); N=normalize(mix(N,normalize(fc+n2*.4),vZ.y)); } }
      S*=dyn(vP)*sh*mix(1.,tyre,.9*step(vK,2.5)); E*=occ; E+=tailL(vP,vec3(0.,1.,0.));
      float gl=max(uSunD.y,.02); float nl=max(dot(N,uSunD),0.); float nv=max(dot(N,V),.02); vec3 c=base*(E+uSunE*S*mix(1.,min(nl/gl,3.),.8)); vec2 eb=envB(r,nv); vec3 fr=f0*eb.x+eb.y;
      vec3 R=reflect(-V,N); R.y=abs(R.y)+.003; vec3 e;
      if(vK<.5&&uNoRef<.5){ // mirrored picture of the street, smeared as rough tar smears it
        vec2 uv=gl_FragCoord.xy/uRes; vec2 o=N.xz*vec2(.9,1.)*(.05+.10*pud); o.y=abs(o.y)*1.; float rr=clamp(r*1.25-.03,0.,1.); vec3 a=vec3(0.),w=vec3(0.); float bl=rr*(.05+.55/(1.+d*.09)); for(int i=-3;i<=3;i++){ float fi=float(i)+.35*(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5); float k=exp(-fi*fi*.18); vec2 s=uv+vec2(N.x*.10*(1.-pud)+o.x*.4,-N.z*.08*(1.-pud)+fi*bl*.33); s.y=min(s.y,.995); a+=min(textureLod(tRef,s,clamp(rr*6.5,0.,5.)).rgb,vec3(24.))*k; w+=k; } e=a/w; vec3 pe=probe(vP+vec3(0.,.15,0.),R,r); e=mix(e,pe,smoothstep(.34,.6,r)); }
      else if(vK>2.5||vP.x<-9.9) e=skyLow(R)*(vK>4.5?.6:1.); else e=probe(vP,R,r);
      float so=clamp(dot(E,vec3(.4))*2.6,0.,1.)*mix(1.,occ,.6); c+=e*fr*mix(so,1.,max(pud,vK<.5?.5:0.)*occ); vec3 sp=uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),nl)*min(S*(vK>2.5?mix(1.,1.2,uDay):mix(10.,1.2,uDay)),1.); c+=min(sp,vec3(16.))*.62;
      gl_FragColor=vec4(fogged(c,vRel,vP.y),keep); }`}),l=new le(a,o);return l.frustumCulled=!1,l.renderOrder=2,l}function Bu(){let i=new Ys(1,1,60,90),t=i.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s)+.5,a=t.getY(s)+.5;t.setXYZ(s,r<.3?-5200*((.3-r)/.3)**2.6+6:6+5200*((r-.3)/.7)**3.4,-2.45,220-5200*a**2.4)}i.computeVertexNormals();let e=ze({side:ce,uniforms:{uSun0:{value:1}},vertexShader:`${on} ${cn} ${bl} uniform float uElev; varying float vOp; varying vec3 vP,vRel; void main(){ vec3 w=position; w.z+=uCamZ; vP=w; float H; vec4 q=zw(w.z,H); vOp=q.z+q.y; vec3 b=bend(vec3(w.x,w.y,max(w.z,uCamZ-650.))); b.z=w.z; b.y=w.y-uElev; vRel=b-cameraPosition; if(uMir>.5){ gl_Position=vec4(2.,2.,2.,1.); return; } gl_Position=projectionMatrix*viewMatrix*vec4(b,1.); }`,fragmentShader:`${qe} varying vec3 vP,vRel; varying float vOp; ${Tn} float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } vec3 nd(vec2 p){ vec2 i=floor(p),f=fract(p); vec2 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=hs(i),b=hs(i+vec2(1,0)),c=hs(i+vec2(0,1)),d=hs(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx)); }
     void main(){ float d=length(vRel); vec3 V=-vRel/d; vec2 p=vec2(vP.x,vP.z); vec2 s=vec2(0.); float h=0.; float a=.55,f=.055; vec2 w=vec2(-.9,.25); for(int i=0;i<7;i++){ float fw=smoothstep(.9,.25,f*d*.0032); if(fw<=0.) break; vec3 n=nd(p*f*vec2(1.6,.7)+w*uTime*(.5+.12*float(i))+float(i)*17.); h+=(n.x-.5)*a; s+=n.yz*vec2(1.6,.7)*a*f*fw; a*=.52; f*=1.93; p=mat2(.86,.5,-.5,.86)*p; w=w.yx*vec2(1.,-1.); }
      float vr=.035+.10*smoothstep(20.,700.,d); vec3 N=normalize(vec3(-s.x*1.5,1.,-s.y*1.5)); float nv=max(dot(N,V),.0); float F=.02+.98*pow(1.-nv,5.); F=mix(F,mix(.42,.20,uDay),smoothstep(60.,900.,d)*.75); vec3 R=reflect(-V,N); R.y=abs(R.y)+vr*.8; vec3 c=skyLow(normalize(R))*F*mix(1.,.72,uDay); float sh=max(smoothstep(33.,64.,vP.x+h*5.),clamp(vOp,0.,1.)); c+=mix(mix(vec3(.13,.115,.085),vec3(.012,.040,.045),sh),mix(vec3(.20,.62,.60),vec3(.022,.24,.40),sh),uDay)*(.8+.5*h)*(1.-F); vec3 Ns=N; vec3 H=normalize(V+uSunD); float al=vr*vr*1.4+.004; float sp=dGGX(max(dot(Ns,H),0.),sqrt(al)*1.05); c+=uSunE*3.14*min(sp*.05,14.)*(.35+.65*pow(1.-max(dot(V,H),0.),2.));
      // surf: three lines of broken white running in
      float fo=0.; for(int i=0;i<3;i++){ float t=fract(uTime*.045+float(i)*.333); float x=mix(72.,34.,t)+nd(vec2(vP.z*.03,float(i)*9.+floor(uTime*.045+float(i)*.333))).x*9.+nd(vec2(vP.z*.16,float(i)*5.)).x*2.; float k=vP.x-x; float n=nd(vP.xz*vec2(1.3,.8)+uTime*.2).x*.6+nd(vP.xz*4.).x*.4; fo=max(fo,(smoothstep(-.4,.2,k)*smoothstep(5.+6.*t,0.,k)*smoothstep(.30,.75,n+smoothstep(3.,0.,k)*.5))*smoothstep(0.,.25,t)*smoothstep(1.,.85,t)); } c=mix(c,mix(vec3(.86,.70,.72)*.75+uSunE*.10,vec3(2.),uDay),fo*.9*smoothstep(500.,60.,d)*(1.-clamp(vOp*1.5,0.,1.))); gl_FragColor=vec4(fogged(c,vRel,0.),1.); }`}),n=new le(i,e);return n.frustumCulled=!1,n.renderOrder=3,n}function zu(){let i=ze({side:ce,depthWrite:!1,vertexShader:"uniform float uMir; varying vec3 v; void main(){ v=position; vec3 p=position; if(uMir>.5) p.y=-p.y; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*p,1.); gl_Position=q.xyww; }",fragmentShader:`${qe} varying vec3 v; uniform sampler2D tSkyD; ${Tn}
   void main(){ vec3 d=normalize(v); float az=atan(d.x,-d.z)-uHead; float t=sqrt(asin(clamp(d.y,0.,1.))/1.5707963); vec3 c=skyLow(d); if(uMir<.5){ float dt=textureLod(tSkyD,vec2(az/6.2831853+.5,t),clamp(log2(4096./6.2831853*length(fwidth(d))*1.1),0.,3.)).r; c*=dt*dt*4.; } float s=dot(d,uSunD); float cl=1.; c+=mix(vec3(1.,.62,.32),vec3(1.),uDay)*smoothstep(.99988,.99994,s)*60.; c+=mix(vec3(1.,.50,.24),vec3(1.,.97,.9),uDay)*(1.6*pow(max(s,0.),2600.)+.9*pow(max(s,0.),420.)+.30*pow(max(s,0.),70.)); 
    // far headland, a lighthouse and the first lights over there
    float a=az+uHead; float hh=0.; { float x=a*24.; float n=sin(x*.9+1.)*.5+sin(x*2.3)*.3+sin(x*5.7+2.)*.12+sin(x*13.)*.05; hh=(.0135+.0075*n)*smoothstep(.30,.02,a)*smoothstep(-.9,-.55,a); hh+=.0022*smoothstep(.7,.3,a)*smoothstep(-.3,.2,a)*(1.+.6*sin(x*9.)); } float e=d.y; float w=fwidth(e)*1.2+1e-5; float mk=smoothstep(w,-w,e-hh); float lx=abs(a-.155); float lt=smoothstep(.0011,.0008,lx)*smoothstep(.031,.0305,e); mk=max(mk,lt*step(0.,e)); vec3 hc=mix(mix(vec3(.16,.10,.17),vec3(.16,.30,.30),uDay),c,mix(.62,.45,uDay)); c=mix(c,hc,mk); if(e<hh&&e>0.){ vec2 g=vec2(a*420.,e*900.); vec2 i=floor(g); float r=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5); if(r>.955&&uDay<.5) c+=vec3(1.,.62,.28)*smoothstep(.5,.1,length(fract(g)-.5))*1.6*(uMir>.5?0.:1.); } float bl=pow(max(sin(uTime*1.1),0.),24.); c+=(1.-uDay)*vec3(1.,.85,.6)*bl*3.*smoothstep(.004,0.,length(vec2(a-.155,e-.0315)));
    gl_FragColor=vec4(c,1.); }`}),t=new le(new Ja(1,48,32),i);return t.frustumCulled=!1,t.renderOrder=4,t}function Hu(i,t){let e=new Ce,n=[],s=ze({side:ce,vertexShader:`attribute vec4 pos,nrm,col; attribute vec4 iA; attribute vec2 iB; uniform float uSc,uTime; uniform vec3 uOff; ${on} ${cn} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.x; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=R*p; float h=w.y; vW=col.a; vH=length(p.xz); float g=sin(uTime*.9+iA.x+iA.z*.13)*.5+sin(uTime*2.1+iA.z*.31)*.25; w.x-=(.10+.10*g)*pow(h/10.,2.); float k=vW; w+=vec3(-.32,.05,.10)*k*k*(.8+.6*g)+vec3(.05,.07,.05)*k*k*sin(uTime*vec3(5.1,4.3,6.2)+dot(p,vec3(1.7,.9,2.3))+iA.z); w+=iA.xyz; vP=w; vN=R*nrm.xyz; vM=nrm.w*127.; vC=col.rgb*col.rgb; vU=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${qe} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; ${Tn} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN); vec3 V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); vec3 b=vC; float nl=dot(N,uSunD); if(!gl_FrontFacing&&vM>.5){ N=-N; nl=-nl; } vec3 E; float S; float low=smoothstep(3.2,.4,vP.y)*step(abs(vP.x),9.); E=mix(mix(vec3(.25,.155,.26)*(.85+.25*N.y)+vec3(.20,.075,.03)*max(N.x*.8-N.z*.6,0.),vec3(.26,.38,.60)*(.8+.4*N.y)+vec3(.20,.19,.13)*max(-N.y*.6+.4,0.),uDay),irr(vP,N),low); S=mix(1.,sunAt(vP),low); if(vP.x>9.) S*=smoothstep(-1.5,2.5,vP.y); vec3 c;
      if(vM<.5){ float g=fract(sin(dot(floor(vP.yy*vec2(30.,7.)),vec2(12.9,78.2)))*43758.5); b*=.8+.35*g; c=b*(E+uSunE*S*max(nl,0.)); }
      else { float deep=smoothstep(.1,2.6,vH); E*=mix(.22,.80,deep); S*=mix(.18,.80,deep); c=b*.68*(E+uSunE*S*max(nl,0.))+b*vec3(1.7,1.9,.7)*.34*(uSunE*S*max(-nl,0.)+E); float nv=max(dot(N,V),.03); vec3 R=reflect(-V,N); c+=skyLow(R)*(.03+.22*pow(1.-nv,5.))*.7*deep; c+=min(uSunE*3.14*sunSpec(N,V,vec3(.04),.46,max(nl,0.))*S,vec3(mix(1.6,.9,uDay)))*.6; }
      c*=mix(1.,.8,step(.5,vM)); gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`}),r=3;for(let a=0;a<r;a++)for(let o=0;o<3;o++){let l=i.h.palm[a][o],c=new qn;c.setAttribute("pos",new re(i.get(l.pos),4)),c.setAttribute("position",c.attributes.pos),c.setAttribute("nrm",new re(i.get(l.nrm),4,!0)),c.setAttribute("col",new re(i.get(l.col),4,!0)),c.setIndex(new re(i.get(l.idx),1));let h=new En(new Float32Array(800),4),f=new En(new Float32Array(400),2);h.setUsage(ni),f.setUsage(ni),c.setAttribute("iA",h),c.setAttribute("iB",f),c.instanceCount=0;let d=s.clone();d.uniforms={...s.uniforms,uSc:{value:l.sc},uOff:{value:new z(...l.off)}};let p=new le(c,d);p.frustumCulled=!1,p.renderOrder=1,e.add(p),(n[a]||=[])[o]=p}return{group:e,L:n}}function Vu(i){let t=[],e=[],n=[];for(let o of i){let l=o.length;for(let c=0;c<l;c++){let h=o[Math.max(0,c-1)],f=o[Math.min(l-1,c+1)];for(let d of[-1,1])t.push(...o[c]),e.push(f[0]-h[0],f[1]-h[1],f[2]-h[2],d);if(c){let d=t.length/3;n.push(d-4,d-3,d-2,d-3,d-1,d-2)}}}let s=new qn;s.setAttribute("position",new ke(t,3)),s.setAttribute("d",new ke(e,4)),s.setIndex(n),s.setAttribute("iz",new En(new Float32Array(4),1)),s.instanceCount=0;let r=ze({transparent:!0,depthWrite:!1,side:ce,vertexShader:`attribute vec4 d; attribute float iz; uniform vec2 uRes; ${on} ${cn} varying float a; varying vec3 vRel; void main(){ vec3 w=position; w.z+=iz; vec4 A=place(w),B=place(w+normalize(d.xyz)*.3); vec2 t=normalize((B.xy/B.w-A.xy/A.w)*uRes+1e-5); vRel=bend(w)-cameraPosition; float r=.011; float px=r*uRes.y*projectionMatrix[1][1]/A.w*.5; float w0=max(px,.7); a=min(px/w0,1.)*.95; A.xy+=vec2(-t.y,t.x)*d.w*w0/uRes*2.*A.w; gl_Position=A; }`,fragmentShader:`${qe} varying float a; varying vec3 vRel; ${Tn} void main(){ vec3 c=vec3(.012,.010,.012); gl_FragColor=vec4(fogged(c,vRel,8.),a); }`}),a=new le(s,r);return a.frustumCulled=!1,a.renderOrder=5,a}var Gu=(i,t,e)=>i<t?t:i>e?e:i,Ml=(i,t,e)=>i+(t-i)*e,gn=(i,t,e)=>(e=Gu((e-i)/(t-i),0,1),e*e*(3-2*e));var zv=[[-9.35,7.96],[-9.6,8.7],[-6.95,7.02],[-6.32,6.32],[-9.35,9.35]],Bi={sunset:{name:"Monsoon Coast",seg:[[0,6,"Seafront"],[1,9,"Palm Mile"],[2,10,"Red Cliffs"],[3,4,"Estuary Bridge"],[4,5,"Lamp Bazaar"],[1,8,"Long Beach"],[0,9,"Lighthouse Point"]],start:52,len:11400,seed:5,tune:"sunset",note:"Seafront to lighthouse, a bit of everything.",hard:2},cliffs:{name:"Red Cliff Run",seg:[[1,4,"Fishing Beach"],[2,13,"Red Cliffs"],[3,3,"Gorge Bridge"],[2,12,"Old Quarry Pass"],[1,6,"Shell Beach"]],start:52,len:8760,seed:23,tune:"cliffs",note:"Two long climbs, blind crests and bends.",hard:3},lamps:{name:"Harbour Dash",seg:[[0,7,"Harbour Street"],[4,9,"Lamp Bazaar"],[3,3,"Ferry Bridge"],[0,6,"Customs Road"],[4,8,"Spice Market"],[1,6,"Lighthouse Beach"]],start:52,len:9e3,seed:41,tune:"lamps",note:"Narrow and busy. Watch the autos.",hard:2}},io=class{constructor(t){Object.assign(this,t),this.S=[];let e=0;for(let[p,g,v]of t.seg)this.S.push({z:p,a:e*240,b:(e+g)*240,name:v}),e+=g;this.cells=e,this.total=e*240,this.end=this.start+this.len;let n=this.n=this.total/2+2,s=this.K=new Float32Array(n),r=this.H=new Float32Array(n),a=t.seed*7919,o=()=>(a=a*16807%2147483647)/2147483647,l=(p,g,v)=>{for(let m=Math.floor(p/2);m*2<p+g&&m<n;m++)if(m>=0){let u=(m*2-p)/g;s[m]+=v*gn(0,.3,u)*(1-gn(.7,1,u))}},c=1,h=0,f=(p,g,v)=>{let m=Math.abs(h)>.16?-Math.sign(h):c;l(p,g,m*v),h+=m*v*g*.7,c=-m};for(let p of this.S){let g=p.a+(p.a?60:330),v=p.b-40;for(;g<v;){let[m,u,b,x,y,M]={0:[110,230,130,210,.0012,.0022],1:[260,470,200,320,.0013,.0024],2:[30,100,140,230,.0022,.0036],3:[900,900,1,1,0,0],4:[90,170,90,150,.0016,.0028]}[p.z],E=Ml(b,x,o());if(g+E>v)break;f(g,E,Ml(y,M,o())),g+=E+Ml(m,u,o())}}for(let p=0;p<n;p++){let g=p*2;r[p]=0;for(let v of this.S){let m=g-v.a,u=v.b-v.a;v.z===1&&(r[p]+=1.1*(Math.sin(g*.021)*.5+Math.sin(g*.0092+1))*gn(0,160,m)*(1-gn(u-160,u,m))),v.z===2&&(r[p]+=25*gn(-40,u*.42,m)*(1-gn(u*.55,u+40,m))+1.3*Math.sin(m*.034)*gn(60,260,m)*(1-gn(u-260,u-60,m))),v.z===3&&(r[p]+=4.2*gn(-90,u*.5,m)*(1-gn(u*.5,u+90,m))+3.5*gn(-200,20,m)*(1-gn(u-20,u+190,m)))}}let d=(p,g,v)=>{for(let m=Math.floor(p/2);m*2<p+g;m++)m>=0&&m<n&&(r[m]+=v*.5*(1-Math.cos(Math.PI*2*(m*2-p)/g)))};this.humps=[];for(let p of this.S){let g=p.z===1?[.34,.72]:p.z===2?[.5]:[];for(let v of g){let m=p.a+(p.b-p.a)*v;d(m,52,1.45),this.humps.push(m+26)}}for(let p=0;p<3;p++){let g=r[0];for(let v=1;v<n-1;v++){let m=r[v];r[v]=g*.25+m*.5+r[v+1]*.25,g=m}}}g(t,e){let n=Gu(e/2,0,this.n-1.001),s=n|0;return t[s]+(t[s+1]-t[s])*(n-s)}curv(t){return this.g(this.K,t)}height(t){return this.g(this.H,t)}slope(t){return(this.g(this.H,t+2)-this.g(this.H,t-2))/4}conv(t){return(this.g(this.H,t+3)+this.g(this.H,t-3)-2*this.g(this.H,t))/9}at(t){for(let e of this.S)if(t<e.b)return e;return this.S[this.S.length-1]}zone(t){return this.at(Math.max(0,t)).z}lim(t){return zv[this.zone(t)]}weights(t){let e=[0,0,0,0,0];for(let n of this.S){let r=(n.a?gn(n.a-22,n.a+22,t):1)*(n.b<this.total?1-gn(n.b-22,n.b+22,t):1);e[n.z]+=r}return e}},Hr=i=>{let t=Bi[i]||Bi.sunset;return ee.k!==i&&(ee.k=i,ee.r=new io(t)),ee.r},ee={k:"sunset",r:new io(Bi.sunset)},ln=i=>ee.r.curv(i),Vr=i=>ee.r.slope(i),Sl=i=>ee.r.conv(i),so=i=>ee.r.lim(i),wl=i=>ee.r.height(i);var It=1/120,J=(i,t,e)=>i<t?t:i>e?e:i,Ft=(i,t,e)=>i+(t-i)*e,Bt=(i,t,e)=>(e=J((e-i)/(t-i),0,1),e*e*(3-2*e)),he=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),Nn=i=>i<0?-1:1,ro=i=>{let t=Math.floor(i),e=i-t,n=s=>{let r=Math.sin(s*127.1)*43758.5453;return r-Math.floor(r)};return Ft(n(t),n(t+1),e*e*(3-2*e))},Qe=[{n:"Street",t:"Balanced: leans in, holds the turn and comes upright when you let go",G:25,side:1.4,max:.86,turn:4.9,roll:1.2,w:11,on:.45,up:3.2,off:8,str:1.6,sc:2.3,vm:9,bend:.94,edge:.8,acc:13,brk:18,mu:.94,slide:.5,help:.75,lift:.34},{n:"Quick",t:"Light: tips in faster and turns harder, easiest to ride",G:34,side:1.2,max:.9,turn:7,roll:1.75,w:12,on:.4,up:3.6,off:7,str:1.9,sc:4.2,vm:10,bend:.96,edge:1,acc:17,brk:25,mu:1.1,slide:.3,help:.92,lift:.2},{n:"Raw",t:"Heavy: holds its line until you steer it back, slides out if you brake hard in a bend. For experts",G:12.5,side:1.02,max:.92,turn:6.4,roll:.95,w:7.5,lean:1,on:.25,up:2,off:4,str:.55,sc:1.6,vm:12,bend:.55,edge:.4,acc:10.5,brk:12.5,mu:1.32,slide:.9,help:.58,lift:.62}],Hv=["s","d","y","psi","lean","yaw","pitch","cf","cr","bar","hang","tuck","v","spin","hf","hr","rpm"],El=.5,ao=5.7,nr=i=>Math.abs(i)>5.84?.15:0,Gr=.48,Wr=.52,Vv=.43,qr=14,er=9.81,Wu=.62,oo=.62,Xr=[0,.2,.37,.54,.71,.86,1.2],Gv=[1.42,1.2,1.05,.96,.89,.84],zi=class{constructor(){this.obs=null,this.near=null,this.live=[],this.nb=[],this.nbS=1e9,this.ev=[],this.feel=Qe[0],this.top=54,this.pull=1,this.han=1,this.wetAt=null,this.reset(20,.9,0),this.t=0,this.acc=0}reset(t,e,n){for(Object.assign(this,{s:t,y:e,d:e,psi:0,v:n,vx:0,lean:0,leanV:0,plan:0,r:0,beta:0,betaV:0,yaw:0,pitch:0,pitchV:0,tr:0,cf:.04,cr:.04,cfV:0,crV:0,bar:0,hang:0,tuck:.1,spin:this.spin||0,kap:0,lock:0,gear:0,rpm:.1,cut:0,wob:0,wobA:0,pud:0,brk:0,aL:0,h:0,hf:nr(e),hr:nr(e),gf:nr(e),gb:nr(e),lagT:0,air:!1,airT:0,hfV:0,hrV:0,side:Math.abs(e)>5.8?Nn(e):0,boost:!1,down:null,over:0,use:0,rub:0,jolt:0,inp:0});this.gear<5&&n/this.top>Xr[this.gear+1]*.95;)this.gear++;this.nbS=1e9,this.pr||={},this.save()}save(){for(let t of Hv)this.pr[t]=this[t]}at(t,e){return Ft(this.pr[t],this[t],e)}update(t,e){for(this.acc+=Math.min(e,.1);this.acc>=It;)this.acc-=It,this.save(),this.step(t);return this.acc/It}fall(t,e,n,s,r){this.down||(this.down={why:t,vx:e,vs:n,n:s||[0,0],u:r||0,t:0},this.ev.push({type:"fall",why:t}))}shake(t){this.wobA=Math.min(1,Math.max(this.wobA,t))}shove(t,e=0,n=1){this.vx+=t,this.leanV+=t*.42*n,this.betaV+=t*e*.5,this.shake(Math.min(.8,Math.abs(t)*.14)),this.jolt=Math.max(this.jolt,Math.min(1,Math.abs(t)*.12))}step(t){this.t+=It;let e=this;if(e.down){e.down.t+=It;return}let n=e.feel,s=n.G,r=ln(e.s),a=ln(e.s+e.v*.3),o=Vr(e.s),[l,c]=so(e.s),h=e.hf-e.gf<.03?1:0,f=e.hr-e.gb<.03?1:0,d=e.air=!h&&!f,p=e.top*(t.boost?1.17:1),g=Bt(.6,5,e.v),v=Math.sin(e.psi),m=Math.cos(e.psi),u=Math.abs(e.lean),b=d?0:e.side?.1:e.wetAt?e.wetAt(e.s+.74,e.d+.74*v):0,x=d?0:e.side?.1:e.wetAt?e.wetAt(e.s-.7,e.d-.7*v):0;e.pud=Math.max(b,x);let y=n.mu*(1-.3*b),M=n.mu*(1-.3*x),E=h*Math.max(0,Gr-e.tr)*J(1+e.cfV*.22,.6,1.25),T=Math.max(.02,f*(Wr+e.tr))*J(1+e.crV*.22,.6,1.25),C=er*n.side,S=er*Math.abs(Math.tan(e.lean)),_=J(S*Gr/(y*C*Math.max(E,.05)),0,.97),R=J(S*Wr/(M*C*Math.max(T,.05)),0,.97),L=y*s*E*Math.sqrt(1-_*_),D=M*s*T*Math.sqrt(1-R*R);{let rt=e.v/e.top;e.cut=Math.max(0,e.cut-It),rt>Xr[e.gear+1]*.985&&e.gear<5?(e.gear++,e.cut=.085,e.ev.push({type:"shift",up:1})):e.gear&&rt<Xr[e.gear]*.8&&(e.gear--,e.ev.push({type:"shift",up:0}));let Y=e.gear?Xr[e.gear]*.62:0;e.rpm=he(e.rpm,J((rt-Y)/(Xr[e.gear+1]-Y)+e.kap*.35,0,1.12),26,It)}let O=.84+.22*Math.sin(Math.PI*J(e.rpm,.12,1)*.86),q=t.thr*n.acc*e.pull*Gv[e.gear]*O*(t.boost?1.6:1)*(e.cut>0?.3:1),V=0;{let rt=1-Math.pow(J(e.v/p,0,1.4),2.2);rt<0?(V=Math.min(9,-q*rt),q=0):q*=rt}q*=1-n.help*Bt(n.lift*.55,n.lift,e.pitch+e.pitchV*.1),q>D?(e.kap=he(e.kap,J((q-D)/Math.max(D,2)*(1.3-n.help*.6),0,1.3),12,It),q=D*(1-.18*Math.min(1,e.kap))):e.kap=he(e.kap,0,14,It),e.brk=he(e.brk,t.brk,13,It);let $=0;if(e.brk>.01&&e.v>.1){let rt=n.brk*e.brk*(1-.38*n.help*Bt(.12,.55,u))*(1-n.help*Bt(.1,.24,-e.pitch-e.pitchV*.1)),Y=E/(E+T),st=rt*Ft(.62,Y,n.help),dt=rt-st,wt=st>L*1.02,gt=dt>D*1.05;if($=Math.min(st,L)*(wt?.88:1)+Math.min(dt,D)*(gt?.75:1),e.lock=he(e.lock,gt||wt?1:0,10,It),e.tuckT=wt&&u>.3&&n.help<.5?(e.tuckT||0)+It:0,e.tuckT>.28&&e.v>8){e.fall("slide",e.v*v,e.v*m);return}}else e.lock=he(e.lock,0,12,It);let B=q-V-$;d?B=-.4:t.thr||(B-=1.5+e.v*.042+1.6*e.rpm*(6-e.gear)/6),e.rub>0&&(B-=5*e.rub),B-=Math.abs(e.beta)*e.v*.16+(d?0:o*8),e.v=Math.max(0,e.v+B*It),e.v<.15&&!t.thr&&(e.v=0),e.aL=he(e.aL,e.v>.3?B:0,22,It),e.boost=!!t.boost,e.tr=he(e.tr,J(Vv*e.aL/qr,-.52,.8),15,It);{let rt=J(t.steer,-1,1),Y=Nn(rt),st=e.inp;if(Math.abs(rt)<.02)e.inp=Math.abs(st)<n.off*It?0:st-Nn(st)*n.off*It;else if(st*Y<0)e.inp=st+Y*(n.off+n.up)*It;else{let dt=Math.abs(rt),wt=Math.abs(st);e.inp=Y*(wt<dt?Math.min(dt,Math.max(wt,Math.min(dt,n.on))+n.up*It):Math.max(dt,wt-n.off*It))}}let et=e.inp,ct=Math.max(e.v,3),yt=Math.abs(t.steer)>.02,Ut=n.turn*e.han*Bt(1,12,e.v)*(1-.12*Bt(38,60,e.v)),Kt=.5*Math.abs(e.leanV)/n.roll*.25+1.7/n.w,Z=ct*(e.psi+e.r*Kt-r*e.v*Kt*(1-n.bend))+e.vx*.5,it;if(yt){let rt=Nn(et||t.steer),Y=Math.min(n.vm,ct*.42);it=et*Ut*(1-Bt(.7,1.05,rt*Z/Y))}else it=-J(Z*n.str,-n.sc,n.sc)*Bt(2,10,e.v)-(e.v<10?e.psi*e.v*1.2*(1-Bt(2,10,e.v)):0)+et*Ut*.35;if(n.edge&&(yt||n.edge>.3)){let rt=Nn(Z),Y=Math.max(.1,(e.side?rt===e.side?rt>0?c:-l:30:ao-.12)-rt*e.y-.12),st=Z*Z/(2*Y),dt=Ut*.95;if(rt*Z>.12){let wt=Bt(.42,.85,st/Math.max(dt,.5))*Math.min(1,n.edge+.2);it=Ft(it,-rt*Math.min(st*1.12,n.turn*1.45),wt)}yt&&rt*et>0&&(it=rt*Math.min(rt*it,dt*Bt(0,.9,Y-.1)))}{let rt=a*e.v*e.v*n.bend,Y=Z*rt<0&&!yt?Bt(.8,3,Math.abs(rt)):0;it=it*(1+Y*.8)+rt}let St=J(Math.atan(it/er),-n.max,n.max)*g*(1-.15*e.brk),lt=n.w*Ft(.8,1,Bt(2,12,e.v)),Dt=n.roll*e.han*Ft(1.12,.74,Bt(10,55,e.v)),Ot=St-e.plan,Yt=Ot*e.plan<0?Dt*Ft(1.45,1,Bt(16,50,e.v)):Dt;e.plan+=J(Ot*8.5,-Yt,Yt)*It;let xe=lt*lt*(e.plan-e.lean)-1.9*lt*e.leanV;e.leanV+=xe*It+Math.sin(e.t*2.7)*.5*Bt(4.5,1.5,e.v)*Bt(.3,1.5,e.v)*It,e.leanV=J(e.leanV,-5,5),e.lean+=e.leanV*It;let te=er*Math.tan(e.lean),we=Math.min(.95,$*E/(E+T)/Math.max(y*s*E,.5)),F=Math.min(.95,Math.max(q,$*T/(E+T))/Math.max(M*s*T,.5)),Ge=h*y*C*Math.max(E,n.help*.52)*Math.sqrt(1-we*we)/Gr*(1-(.75-.5*n.help)*Bt(.02,.25,e.pitch)),jt=M*C*Math.max(T,f*n.help*.34)*Math.sqrt(1-F*F)/Wr,Jt=J(te,-Ge,Ge);e.use=Math.min(1,Math.abs(Jt)/Math.max(1,Math.min(Ge,jt))),e.over=Math.max(0,Math.abs(te)-Ge)/er;let Lt=Math.max(0,Math.abs(Jt)-jt)/er;e.r=e.v<.3?0:J(Jt/ct,-1.5,1.5)*g+(d?r*e.v:0),e.psi+=(e.r-r*e.v)*It;let ue=Math.cos(e.psi),Rt=Math.sin(e.psi);e.vx*=Math.exp(-6.5*It*(1-.3*e.pud)),e.y+=(e.v*Rt+e.vx)*It,e.s+=e.v*ue/(1-r*e.y)*It;{let rt=Nn(Math.abs(e.beta)>.05?e.beta:e.lean),Y=Math.abs(e.beta),st=rt*et<0||!t.thr?1:0,dt=J(Lt*1.7+e.kap*Bt(.1,.45,u)*.42+e.lock*Bt(.1,.42,u)*.34,0,.7);if(Y>.36&&!st&&(dt+=(Y-.36)*.8),dt*=n.slide*rt*Bt(4,13,e.v),e.betaV+=((dt-e.beta)*95*(st&&Math.abs(dt)<Y?1.25:1)-e.betaV*15)*It,e.beta+=e.betaV*It,Y>.26&&e.betaV*rt<-2.2&&e.v>12&&(e.leanV-=rt*5*It*(1.2-n.help),e.shake(.35+Y*.5)),n.slide>.8&&Math.abs(e.beta)>.62&&e.v>8){e.fall("slide",e.v*Rt,e.v*ue);return}}e.wobA>.004?(e.wobA*=1-3.4*It,e.wob=Math.sin(e.t*43)*e.wobA*.3*g):e.wob=0,e.d=e.y-El*Math.sin(e.lean);let P=e.v*Rt+e.vx-El*Math.cos(e.lean)*e.leanV*.35;if(e.rub=Math.max(0,e.rub-It*5),e.jolt=he(e.jolt,0,6,It),e.side){e.side*e.d<5.52&&(e.side=0,e.ev.push({type:"drop"}));let rt=e.y+.16*Math.sin(e.lean);if(rt>c||rt<l){let Y=Nn(rt),st=Y>0?c:l,dt=Y*P;if(e.y+=st-rt,dt>5.5){e.fall("wall",e.v*Rt,e.v*ue,[-Y,0],dt);return}dt>.05&&(e.bounce(Y,dt,.3,.5,-1),e.ev.push({type:"scrape",u:dt})),e.rub=1}}else{let rt=Nn(e.d);if(rt*e.d>ao){let Y=rt*P,st=Y/Math.max(e.v,1);Y>(n.edge>.5?5:e.v<7?.7:2.6)&&st>.07?(e.side=rt,e.ev.push({type:"kerb",u:Y}),e.v-=Math.min(e.v*.06,2),e.leanV-=rt*Y*.16,e.jolt=1,e.shake(.3)):(e.y-=rt*(rt*e.d-ao),e.d=rt*ao,Y>0&&(e.bounce(rt,Y,.18,.3,1),Y>.5&&e.ev.push({type:"scuff",u:Y})))}}if(e.hit(),e.down)return;{let rt=e.side?.15:0;e.gf=rt,rt!==e.gb&&(e.lagT+=e.v*It)>1.44?(e.gb=rt,e.lagT=0):rt===e.gb&&(e.lagT=0);let Y=J(e.v*.45,1,5),st=e.v*e.v,dt=(Gt,kt,ie,N,ht)=>{if(Gt<ie-1e-4)return[Math.min(ie,Gt+Y*It),0];if(Gt>ie+1e-4||N<0){if(kt-=N*It,Gt+=kt*It,Gt<=ie){if(kt<-1.4){let X=-kt;e.ev.push({type:"land",u:X,w:ht}),ht?e.crV+=Math.min(2.6,X*.55):e.cfV+=Math.min(2.6,X*.5),e.jolt=Math.max(e.jolt,Math.min(1,X*.16)),Math.abs(e.lean)>.2&&X>2.5&&e.shake(.2+X*.06)}return[ie,0]}return[Gt,kt]}return[ie,0]},wt=e.hf,gt=e.hr;[e.hf,e.hfV]=dt(e.hf,e.hfV,rt,16+st*Sl(e.s+.74),0),[e.hr,e.hrV]=dt(e.hr,e.hrV,e.gb,16+st*Sl(e.s-.7),1),e.hf>wt&&e.hf<=rt&&(e.cfV+=(e.hf-wt)*9),e.hr>gt&&e.hr<=e.gb&&(e.crV+=(e.hr-gt)*9),e.airT=e.air?e.airT+It:0}e.yaw=e.psi+e.beta-J(El*Math.cos(e.lean)*e.leanV/Math.max(e.v,9),-.16,.16)*.8,e.bar=he(e.bar,J(J(-xe*.0085,-.11,.11)*g+Math.atan(1.44*e.r/ct)*1.1-e.beta*.9+et*.3*(1-Bt(1,5,e.v))+e.wob*.8,-.5,.5),16,It),e.hang=he(e.hang,J(e.lean*.07-J(e.leanV,-1.6,1.6)*.035+Nn(e.lean)*Math.max(0,Math.abs(e.lean)-.36)*.24,-.2,.2)*g,5.5,It),e.tuck=he(e.tuck,t.brk>.3?.02:Bt(12,52,e.v)*.8+(t.boost?.2:0),3.5,It);{let rt=B>0?(Wu*(q-V)-qr*Gr*1.32*Math.cos(e.pitch))/oo:0,Y=$>0?(Wu*$-qr*Wr*1.36)/oo:0;if(e.pitch>0||rt>0&&e.pitch>=0){if(e.pitchV+=((B>0?rt:-qr*Gr*1.44/oo)-e.pitchV*1.1)*It,e.pitch+=e.pitchV*It,e.pitch<=0){let st=-e.pitchV;e.pitch=e.pitchV=0,st>.5&&(e.cfV+=Math.min(2.4,st*1.1),e.ev.push({type:"plant",u:st}),u>.12&&e.shake(.25+st*.08))}if(e.pitch>1.15){e.fall("loop",e.v*Rt,e.v*ue);return}}else if(e.pitch<0||Y>0){if(e.pitchV-=(($>0?Y:-qr*Wr*1.44/oo)+e.pitchV*1.1)*It,e.pitch+=e.pitchV*It,e.pitch>=0){let st=e.pitchV;e.pitch=e.pitchV=0,st>.4&&(e.crV+=Math.min(2,st))}if(e.pitch<-.95){e.fall("loop",e.v*Rt,e.v*ue);return}}}let w=Bt(3,40,e.v),H=e.side?2.2:1,Q=((ro(e.s*1.7)-.5)*.2*w+(ro(e.s*.31+9)-.5)*.22)*H,tt=((ro((e.s-1.44)*1.7)-.5)*.2*w+(ro((e.s-1.44)*.31+9)-.5)*.22)*H,K=(1/Math.cos(e.lean)-1)*.16,bt=24,ft=e.pitch>.02?0:J(.038-e.tr*.092+K,0,.112),_t=e.pitch<-.02?0:J(.038+e.tr*.066+K,0,.1);e.cfV+=((ft-e.cf)*bt*bt-e.cfV*bt*.62+Q*26)*It,e.cf=J(e.cf+e.cfV*It,-.005,.12),e.crV+=((_t-e.cr)*bt*bt-e.crV*bt*.62+tt*26)*It,e.cr=J(e.cr+e.crV*It,-.005,.11),e.spin+=e.v*(1+e.kap*.6)*It/.3175}bounce(t,e,n,s,r){let a=this,o=-t*n*e;a.v=Math.max(1,a.v-s*e),a.psi=Math.asin(J(o/Math.max(a.v,2),-.5,.5)),a.vx*=-.3,a.leanV+=t*r*e*.28,a.jolt=Math.max(a.jolt,J(e/4,0,1)),a.cfV+=e*.12}hit(){let t=this,e=Math.sin(t.psi),n=Math.cos(t.psi),s=(t.s%240+240)%240;if(Math.abs(t.s-t.nbS)>6){t.nbS=t.s;let r=t.near?t.near(t.s):t.obs||[];t.nb=r.filter(a=>{let o=Math.abs(a.s-s);return o>120&&(o=240-o),o<a.R+9})}for(let r of[t.nb,t.live])for(let a of r){let o=a.s-(a.live?t.s:s);if(a.live||(o>120?o-=240:o<-120&&(o+=240)),Math.abs(o)>a.R+1.6)continue;let l=a.x-t.y,c=a.live?1:a.c,h=a.live?0:a.n;if(!(Math.abs(l)>a.R+1.6))for(let[f,d]of[[.86,.2],[.1,.33],[-.8,.22]]){let p=f*e-l,g=f*n-o,v=p*c-g*h,m=p*h+g*c,u=J(v,-a.a,a.a),b=J(m,-a.b,a.b),x=v-u,y=m-b,M=Math.hypot(x,y);if(M>d)continue;let E;if(M<1e-4){let B=a.a-Math.abs(v),et=a.b-Math.abs(m);B<et?(x=Nn(v),y=0,E=B+d):(x=0,y=Nn(m),E=et+d)}else x/=M,y/=M,E=d-M;let T=x*c+y*h,C=-x*h+y*c;if(Math.abs(C)>.5){let B=Math.abs(a.a*c)+Math.abs(a.b*h)+d-Math.abs(p);B<(t.feel.edge>.5?.42:.26)&&(T=Nn(p),C=0,E=B,t.v*=f>0?.8:.97,t.leanV+=T*1.1)}let S=t.v*e+t.vx-(a.vx||0),_=t.v*n-(a.vs||0),R=-(S*T+_*C);if(t.y+=T*E,t.s+=C*E,R<=0)continue;if(R>(a.soft?7:4.2)){t.hitO=a,t.fall(a.k||"hit",t.v*e,t.v*n,[T,C],R);return}let L=S+T*R*1.2,D=_+C*R*1.2,O=Math.hypot(L,D),q=Math.max(0,1-.3*R/Math.max(O,.5)),V=L*q+(a.vx||0),$=D*q+(a.vs||0);t.v=Math.max(.2,Math.hypot(V,Math.max($,0))),t.psi=J(Math.atan2(V,Math.max($,.3)),-.6,.6),t.vx*=.3,t.shake(.3),t.leanV-=T*R*.3,t.jolt=Math.max(t.jolt,J(R/3,.2,1)),t.ev.push({type:"knock",u:R,k:a.k});return}}}};var Wv=["body","steer","forkLow","wheelF","wheelR","swing","chain"],Tl=`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; uniform mat4 uM; ${on} ${cn} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM; void main(){ vO=pos.xyz*uSc; vec3 w=(uM*vec4(vO,1.)).xyz; vP=w; vN=mat3(uM)*nrm.xyz; vU=uv0/4096.; vC=col; vM=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,Al="vec3 shirt(vec3 a,vec3 b,float st,vec3 o){ float t=dot(o-vec3(0.,.912,.205),vec3(0.,.90,-.44)),x=abs(o.x),w=max(fwidth(t),.002),k=0.; if(st>4.5) k=max(smoothstep(-w,w,t-.33),smoothstep(-w,w,x-.215)); else if(st>3.5) k=smoothstep(-w,w,o.x); else if(st>2.5) k=smoothstep(-w,w,x-.212); else if(st>1.5) k=smoothstep(-w,w,abs(fract(t/.15)-.5)*.15-.0375); else if(st>.5) k=smoothstep(-w,w,t-.20)*smoothstep(w,-w,t-.33); return mix(a,b,k); }",Yr=`varying vec3 vP,vN,vRel; ${Tn}
 float hs3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hs3(i),hs3(i+vec3(1,0,0)),f.x),mix(hs3(i+vec3(0,1,0)),hs3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs3(i+vec3(0,0,1)),hs3(i+vec3(1,0,1)),f.x),mix(hs3(i+vec3(0,1,1)),hs3(i+vec3(1,1,1)),f.x),f.y),f.z); }
 vec3 tbn(vec3 N,vec2 uv,vec2 t){ t.y=-t.y; vec3 q0=dFdx(vRel),q1=dFdy(vRel); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 nv=N; if(uMir>.5) nv.y=-nv.y; vec3 a=cross(q1,nv),b=cross(nv,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-16)); vec3 n=normalize(T*iv*t.x+B*iv*t.y+nv*sqrt(max(1.-dot(t,t),.05))); if(uMir>.5) n.y=-n.y; return n; }
 vec3 eye(){ return -normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); }`,Rl=i=>{let t=i.length,e=n=>i.findIndex(s=>s.n===n);return`${qe} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; uniform vec4 uC[${t}],uQ[${t}]; uniform vec3 uE[${t}]; uniform sampler2D tHeat,tLea,tScr,tPla,tTyr; uniform float uPart;
   #ifndef GANG
   uniform float uBrk;
   #else
   flat varying vec3 vPa,vPb; flat varying float vBr;
   #define uBrk vBr
   #endif
 ${Yr}
   uniform vec2 uFan; void main(){ if(uMir>.5&&vP.y<-.17) discard; float rr=length(vO.yz); 
   #ifndef GANG
   bool zone=uFan.x>.5&&rr>.07&&rr<.225; if(uFan.y>.5?!zone:zone) discard;
   #endif
    int m=int(vM+.5); vec3 N=normalize(vN),V=eye(); if(dot(N,V)<-.2&&!gl_FrontFacing) N=-N; vec4 c4=uC[m]; vec3 base=c4.rgb; float r=c4.a,me=uQ[m].x,cc=uQ[m].y; float ao=vC.r,gr=vC.g,ed=vC.b; vec2 uv=vU; vec3 em=uE[m];
   #ifdef GANG
   if(m==${e("paint")}) base=vPa; else if(m==${e("paint2")}) base=vPb;
   #endif
  
    float nz=n3(vO*34.)*.6+n3(vO*140.)*.4,nf=n3(vO*420.);
    if(m==${e("heat")}) base=texture2D(tHeat,uv).rgb; else if(m==${e("plate")}) base=texture2D(tPla,uv).rgb; else if(m==${e("screen")}){ base=vec3(.01); em=texture2D(tScr,uv).rgb*1.2; }
    if(m==${e("leather")}){ vec2 t=texture2D(tLea,uv).rg*2.-1.; N=tbn(N,uv,t); base*=.8+.6*nz; r+=.12*nz-.1*ed; } else if(m==${e("tyre")}){ vec2 t=texture2D(tTyr,uv).rg*2.-1.; N=tbn(N,uv,t); base=mix(vec3(.012),vec3(.045,.040,.036),.35*nz+.4*gr); r=.72+.2*nz; }
    if(m==${e("taillight")}) em*=.8+uBrk*7.; if(m==${e("headlight")}) em*=1.6;
    // dust, oil and rubbed edges
    float dirt=clamp(gr*(.45+.9*nz),0.,1.); bool pt=m==${e("paint")}||m==${e("paint2")}; if(pt){ base*=.93+.14*nf; r=mix(r,.34,dirt*.5); float wear=smoothstep(.72,1.,ed*(.55+.7*nz)); base=mix(base,vec3(.42,.38,.35),wear*.55); } else if(me>.5){ r=clamp(r+.16*nz*(.4+dirt)-.05,.04,1.); base*=.86+.24*nz; } else r=clamp(r+.1*(nz-.5),.05,1.);
    if(m==${e("black")}){ float w=smoothstep(.70,1.,ed*(.5+.7*nz)); base=mix(base,vec3(.32,.31,.30),w*.5); me=mix(me,1.,w*.5); base+=.006; }
    base=mix(base,vec3(.115,.082,.055),dirt*(pt?.30:.46)); me*=1.-.55*dirt; r=mix(r,.82,dirt*(pt?.35:.62)); float ccw=cc*(1.-.55*dirt);
    float nv=max(dot(N,V),.02); vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me); vec3 E=irr(vP,N)*ao*ao*1.05; float S=sunAt(vP)*shBike(vP+N*.006,.0022); float nl=max(dot(N,uSunD),0.); vec3 R=reflect(-V,N); vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.); 
    // the ground and the rider block part of what a low surface can see
    float gd=smoothstep(-.02,-.35,R.y)*.35; vec3 c=dc*(E+uSunE*S*nl+tailL(vP,N)*step(.5,1.)); c+=probe(vP,R,r)*(f0*eb.x+eb.y)*so*(1.-gd); c+=uSunE*3.14159*sunSpec(N,V,f0,max(r,.07),nl)*S;
    if(pt){ float fl=hs3(floor(vO*900.)); vec3 H=normalize(V+uSunD); c+=base*uSunE*S*nl*pow(max(dot(N,H),0.),18.)*(fl>.72?5.:.6)*.8; }
    if(ccw>0.){ float F=.04+.96*pow(1.-nv,5.); vec3 nn=normalize(N+(vec3(n3(vO*9.),n3(vO*9.+4.),n3(vO*9.+8.))-.5)*.012); vec3 Rc=reflect(-V,nn); c*=1.-F*ccw; c+=probe(vP,Rc,.035)*F*ccw*so*(1.-gd); c+=uSunE*3.14159*sunSpec(N,V,vec3(.04),.085,nl)*S*ccw; }
    c+=em;
   #ifdef GANG
   gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); return;
   #endif
   if(uFan.y>.5){ gl_FragColor=vec4(c,.30); return; } gl_FragColor=vec4(c,uMir>.5?1.:0.); }`};function Yu(i,t){let e=i.h.mat,n=new Ce,s={},r=new Ce,a={uC:{value:e.map(u=>new Qt(...u.c,u.r))},uQ:{value:e.map(u=>new Qt(u.m,u.cc,0,0))},uE:{value:e.map(u=>new z(...u.e))},tHeat:{value:t.heat},tLea:{value:t.leather},tScr:{value:t.screen},tPla:{value:t.plate},tTyr:{value:t.tyre},uBrk:{value:0},uSpin:{value:0}},o=Rl(e),l=`${qe} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; ${Yr} void main(){ vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; float F=.05+.95*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.02)*F+uSunE*3.14*sunSpec(N,V,vec3(.05),.06,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(c,F+.06); }`,c=new Le({side:ce,uniforms:{},vertexShader:"attribute vec4 pos; uniform float uSc; uniform mat4 uM; void main(){ gl_Position=projectionMatrix*viewMatrix*uM*vec4(pos.xyz*uSc,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),h=[],f=0,d=u=>{let b=new Je;for(let[x,y,M,E]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["col","col",4,!0],["uv0","uv",2,!1]])b.setAttribute(x,new re(i.get(u[y]),M,E));return b.setAttribute("position",b.attributes.pos),b.setIndex(new re(i.get(u.idx),1)),b};for(let u of Wv){let b=i.h.part[u],x=d(b),y=i.h.far?.[u],M=y&&d(y),E=new Nt,T={...a,uSc:{value:b.sc},uM:{value:E},uFan:{value:new $t}},C=new le(x,ze({uniforms:T,vertexShader:Tl,fragmentShader:o,side:ce}));C.frustumCulled=!1,n.add(C),s[u]={m:E,at:xt(...b.at),mesh:C,near:x,far:M||x,sc:b.sc,fsc:y?y.sc:b.sc,u:T};let S=i.get(b.glass);if(S.length){let R=x.clone();R.setIndex(new re(S,1));let L=new le(R,ze({uniforms:T,vertexShader:Tl,fragmentShader:l,transparent:!0,depthWrite:!1,side:ce,blending:Si,blendSrc:Xn,blendDst:Vn,blendSrcAlpha:Br,blendDstAlpha:Xn}));L.frustumCulled=!1,L.renderOrder=7,n.add(L)}if(u==="wheelF"||u==="wheelR")for(let R=0;R<9;R++){let L=new Nt,D=new le(x,ze({uniforms:{...T,uM:{value:L},uFan:{value:new $t(1,1)}},vertexShader:Tl,fragmentShader:o,side:ce,transparent:!0,depthWrite:!1,blending:Si,blendSrc:Nr,blendDst:Vn,blendSrcAlpha:Br,blendDstAlpha:Xn}));D.frustumCulled=!1,D.renderOrder=5,D.visible=!1,n.add(D),h.push({z:D,m:L,i:R,p:u,u:T})}let _=new le(M||x,c.clone());_.material.uniforms={uSc:{value:y?y.sc:b.sc},uM:T.uM},_.frustumCulled=!1,r.add(_)}let p=e.findIndex(u=>u.n==="paint"),g=e.findIndex(u=>u.n==="paint2"),v=a.uC.value.map(u=>u.clone());return{g:n,sh:r,parts:s,uni:a,wear:(u,b,x={})=>{a.uC.value.forEach((E,T)=>E.copy(v[T]));let y=(E,T)=>{E>=0&&(M.set(...T),a.uC.value[E].x=M.x,a.uC.value[E].y=M.y,a.uC.value[E].z=M.z)},M=xt();u&&y(p,u),b&&y(g,b);for(let E in x)y(e.findIndex(T=>T.n===E),x[E])},spin(u,b){f=u>.01?1:0;for(let x of h)x.u.uFan.value.x=f,x.m.copy(s[x.p].m).multiply(new Nt().makeRotationX((x.i-4)*.105*u)),x.z.visible=!!f},fan(u){for(let b of h)b.z.visible=u&&!!f,b.u.uFan.value.x=u?f:0},lod(u){for(let b in s){let x=s[b];x.mesh.geometry=u?x.far:x.near,x.u.uSc.value=u?x.fsc:x.sc}}}}async function Zu(i,t){let e=i.h,n=e.bones,s=n.length,r=Object.fromEntries(n.map((R,L)=>[R.n,L])),a=Array.from({length:s},()=>new Nt),o=new Ce,l=new Ce,c=e.anim,h=512,f=Math.ceil(c.verts/h),d=f*c.frames,p=new Float32Array(h*d*4),g=new Uint8Array(h*d*4),v=i.get(c.p),m=i.get(c.n),u=new Int16Array(c.verts*3),b=new Int8Array(c.verts*3);for(let R=0;R<c.frames;R++)for(let L=0;L<c.verts;L++){let D=(R*f*h+L)*4;for(let O=0;O<3;O++){let q=L*3+O,V=(R*c.verts+L)*3+O;u[q]+=v[V],b[q]+=m[V],p[D+O]=c.offset[O]+c.scale[O]*u[q],g[D+O]=b[q]+128}}let x=new Ln(Lu(p.map((R,L)=>L%4===3?0:R)),h,d,Te,Dn);x.needsUpdate=!0;let y=new Ln(g,h,d,Te,Ne);y.needsUpdate=!0;for(let R of[x,y])R.minFilter=R.magFilter=Fe;let M={uBn:{value:a},tAp:{value:x},tAnm:{value:y},uFr:{value:0},uWnd:{value:new $t},uTn:{value:0},uTA:{value:new Qt(0,0,0,1)},uTB:{value:xt()},uTS:{value:0},uTJ:{value:xt()},uTH:{value:xt()},uTX:{value:xt()}},E=R=>{M.uTn.value=R?1:0,R&&(M.uTA.value.set(...R.sd,R.k),M.uTB.value.set(...R.sl),M.uTS.value=R.st||0,M.uTJ.value.set(...R.j),M.uTH.value.set(...R.h),M.uTX.value.set(...R.x))},T=(R,L,D)=>`attribute vec4 pos,nrm,ji,wt; attribute vec2 uv0; uniform float uSc,uFr; uniform vec2 uWnd; uniform mat4 uBn[${s}]; ${L?"uniform highp sampler2D tAp,tAnm;":""} ${R?"":on+cn+"varying vec3 vP,vN,vRel,vO; varying vec2 vU;"}
   void main(){ vec3 p=pos.xyz*uSc,n=nrm.xyz; ${L?`int id=gl_VertexID; int f0=int(uFr)%${c.frames},f1=(f0+1)%${c.frames}; float fk=fract(uFr); ivec2 a=ivec2(id%${h},id/${h}); p=mix(texelFetch(tAp,a+ivec2(0,f0*${f}),0).xyz,texelFetch(tAp,a+ivec2(0,f1*${f}),0).xyz,fk); n=normalize(mix(texelFetch(tAnm,a+ivec2(0,f0*${f}),0).xyz,texelFetch(tAnm,a+ivec2(0,f1*${f}),0).xyz,fk)*2.-1.004); { float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z); float a1=p.y*24.+p.x*7.-uWnd.x,a2=p.x*21.-p.y*13.+uWnd.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*uWnd.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*uWnd.y); }`:""} ${D?"p-=n*.013*smoothstep(.93,1.0,p.y);":""} mat4 M=uBn[int(ji.x)]*wt.x+uBn[int(ji.y)]*wt.y+uBn[int(ji.z)]*wt.z+uBn[int(ji.w)]*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${R?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=p; vP=w; vN=mat3(M)*n; vU=uv0; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,C={skin:1,shirt:2,tank:2,jeans:2,hair:3,visor:4},S=`${qe} varying vec3 vO; varying vec2 vU; uniform sampler2D tB,tNm,tO; uniform float uTn; uniform vec4 uTA; uniform float uTS; uniform vec3 uTB,uTJ,uTH,uTX; ${Al} ${Yr} 
   void main(){ if(uMir>.5&&vP.y<-.17) discard; vec2 uv=vU; vec4 b4=texture2D(tB,uv); 
    #if KIND==3
     if(b4.a<.42) discard;
    #endif
    vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; vec3 Ng=N; N=tbn(N,uv,texture2D(tNm,uv).rg*2.-1.); vec3 o=texture2D(tO,uv).rgb; vec3 base=b4.rgb; float r=clamp(o.g,.06,1.),me=o.b,ao=o.r; 
    // other riders wear the same clothes cut from other cloth
    if(uTn>.5){ float lm=dot(base,vec3(.35,.5,.15));
    #if LAY==6
     base=shirt(uTA.rgb,uTB,uTS,vO);
    #elif LAY==5
     base=uTJ*clamp(lm*17.,.25,2.4);
    #elif LAY==4
     float sat=(base.r-base.b)/max(base.r,.02),red=smoothstep(.62,.85,sat)*step(.03,base.r),cr=smoothstep(.12,.30,lm)*(1.-red); base=mix(base,uTH*(lm/.52),cr); base=mix(base,uTX*(base.r/.22),red);
    #elif LAY==7
     base*=uTA.a;
    #elif LAY==0
     base*=mix(vec3(1.),uTX*2.,.25);
    #endif
    }
    #if CLOTH==1
     ao=.45+.55*ao;
    #endif
 float nv=max(dot(N,V),.03);
    vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me); vec3 E=irr(vP,N)*ao; float vis=sunAt(vP); float nl=dot(N,uSunD); float S=vis*shBike(vP+Ng*.008,.0035); vec3 D;
    #if KIND==1
     vec3 wr=vec3(.42,.17,.09); vec3 sc=clamp((vec3(nl)+wr)/((1.+wr)*(1.+wr)),0.,1.); D=uSunE*vis*sc*mix(vec3(S/max(vis,.01)),vec3(1.),vec3(.18,.05,.02)); f0=vec3(.028); r=max(r*1.15,.44);
    #elif KIND==2
     float tr=max(-nl,0.)*.35; D=uSunE*(S*max(nl,0.)+vis*tr*vec3(.9,.8,.6)*float(CLOTH)); 
    #else
     D=uSunE*S*max(nl,0.);
    #endif
    vec3 R=reflect(-V,N); vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.); vec3 c=dc*(E+D+tailL(vP,N)*.5); vec3 pr=probe(vP,R,r); c+=pr*(f0*eb.x+eb.y)*so; c+=uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),max(nl,0.))*S;
    #if KIND==2
     float rim=pow(1.-nv,3.5); c+=base*(E*.9+uSunE*vis*.5*max(dot(-V,uSunD),0.))*rim*.9;
    #elif KIND==3
     c+=uSunE*vis*.04*pow(1.-nv,2.);
    #endif
    #if KIND==4
     float F=.05+.95*pow(1.-nv,5.); float ta=max(b4.a,.58); c=vec3(.012,.010,.012)*(E*2.+.3)+probe(vP,R,.05)*F*1.15+uSunE*3.14159*sunSpec(N,V,vec3(.04),.10,max(nl,0.))*S; gl_FragColor=vec4(c,max(ta,F)); return;
    #endif
    gl_FragColor=vec4(c,uMir>.5?1.:0.); }`;for(let R in e.mesh){let L=e.mesh[R],D=new Je;for(let[et,ct,yt,Ut]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["uv0","uv",2,!0],["ji","ji",4,!1],["wt","wt",4,!0]])D.setAttribute(et,new re(i.get(L[ct]),yt,Ut));D.setAttribute("position",D.attributes.pos),D.setIndex(new re(i.get(L.idx),1));let O=R==="shirt",q=t[R],V={...M,uSc:{value:L.sc},tB:{value:q.b},tNm:{value:q.n},tO:{value:q.o}},$=C[R]||0,B=new le(D,ze({uniforms:V,defines:{KIND:$,CLOTH:O?1:0,LAY:["boots","extras","gloves","hair","helmet","jeans","shirt","skin","tank","visor"].indexOf(R)},vertexShader:T(!1,O,R==="tank"),fragmentShader:S,side:ce,...R==="visor"?{transparent:!0,depthWrite:!1,blending:Si,blendSrc:Xn,blendDst:Vn,blendSrcAlpha:Br,blendDstAlpha:Xn}:{}}));if(B.frustumCulled=!1,B.renderOrder=R==="visor"?8:0,B.userData.small="hair extras tank visor gloves".includes(R),o.add(B),R!=="visor"){let et=new le(D,new Le({side:ce,uniforms:{...M,uSc:V.uSc},vertexShader:T(!0,O),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}));et.frustumCulled=!1,l.add(et)}}let _=n.map(R=>xt(...R.p));return{g:o,sh:l,pal:a,uni:M,idx:r,P0:_,anim:c,wear:E}}var Vx=new ae,Gx=new ae,qu=xt(),qv=xt(),cs=xt(),Wx=new Nt,qx=xt(1,1,1),ir=(i,t,e,n)=>{let s=i.idx[t],r=i.P0[s];i.pal[s].makeRotationFromQuaternion(e),qu.copy(r).negate().applyQuaternion(e).add(n),i.pal[s].setPosition(qu)};function Xu(i,t,e,n,s,r,a,o,l=0){let c=i.P0[i.idx[t]],h=i.P0[i.idx[e]],f=i.P0[i.idx[n]],d=c.distanceTo(h),p=h.distanceTo(f);cs.subVectors(r,s);let g=Math.min(cs.length(),(d+p)*.999);cs.normalize();let v=(d*d-p*p+g*g)/(2*g),m=Math.sqrt(Math.max(0,d*d-v*v)),u=qv.copy(a).addScaledVector(cs,-a.dot(cs)).normalize(),b=xt().copy(s).addScaledVector(cs,v).addScaledVector(u,m),x=xt().copy(s).addScaledVector(cs,g),y=new ae().setFromUnitVectors(xt().subVectors(h,c).normalize(),xt().subVectors(b,s).normalize()),M=new ae().setFromUnitVectors(xt().subVectors(f,h).normalize(),xt().subVectors(x,b).normalize());ir(i,t,y,s),ir(i,e,M,b),ir(i,n,l>0?o.clone().slerp(M,l):o,x)}function $u(i,t){let e=_=>i.P0[i.idx[_]],n=new ae,s=e("hips").clone().add(xt(t.hang*.55,t.bob*.6+Math.sin(t.t*1.7)*.0015,t.tuck*.02)),r=t.atk,a=r?r.side:0,o=t.ap||0,l=r&&r.type==="kick",c=r?Bt(0,.26,o):0,h=r?Bt(.27,.42,o):0,f=r?1-Bt(.56,.96,o):0,d=c*(1-h),p=h*f,g=(t.hit||0)*(t.dir||0),v=new ae().setFromEuler(new Ke(-t.tuck*.16+t.bob*1.2+(l?.1*p:.12*c*f)+(t.hit||0)*.12,-t.hang*.35+a*(l?.1:1)*(.42*d-.46*p)+g*.35,-t.hang*1-a*(l?-.3:.34)*p+a*.1*d-g*.55));ir(i,"hips",new ae().slerp(v,.35),s);let m=s.clone(),u="hips",b=["spine","chest","neck"],x=new ae().slerp(v,.35),y=[.62,1,.8];b.forEach((_,R)=>{m=m.clone().add(xt().subVectors(e(_),e(u)).applyQuaternion(x)),x=new ae().slerp(v,1).multiply(n.clone()),R===0&&(x=new ae().slerp(v,.7)),R===2&&(x=new ae().slerp(v,.6)),ir(i,_,x,m),u=_});let M=m.clone().add(xt().subVectors(e("head"),e("neck")).applyQuaternion(x)),E=new ae().setFromEuler(new Ke(.02+t.tuck*.05+Math.sin(t.t*23)*t.shk+(t.hit||0)*.2,t.look-a*.85*c*f+g*.5,-t.lean*-.62-g*.7,"YXZ"));ir(i,"head",E,M);let T=new ae().slerp(v,1),C=i.idx.chest,S=i.pal[C];for(let _ of["L","R"]){let R=_==="L"?-1:1,L=e("upperarm_"+_).clone().applyMatrix4(S),D=xt(0,.96,-.47),O=xt(0,.91,.4147).normalize(),q=e("hand_"+_).clone().sub(D).applyAxisAngle(O,-t.bar).add(D),V=new ae().setFromAxisAngle(O,-t.bar),$=xt().subVectors(e("forearm_"+_),e("upperarm_"+_).clone().add(e("hand_"+_)).multiplyScalar(.5)),B=0;if(r&&!l&&R===a){let Kt=r.type==="swing",Z=L.clone().add(Kt?xt(R*.16,.26,.3):xt(R*.12,-.1,.24)),it=L.clone().add(Kt?xt(R*.52,-.06,-.2):xt(R*.55,.03,-.12));q.lerp(Z,c*f).lerp(it,h*f),Kt&&(q.y+=.22*Math.sin(Math.PI*h)*f),$.lerp(xt(R*.6,Kt?.1:-.7,.5),c*f),B=c*f}else g&&q.add(xt(0,0,0));Xu(i,"upperarm_"+_,"forearm_"+_,"hand_"+_,L,q,$,V,B);let et=e("thigh_"+_).clone().applyMatrix4(i.pal[i.idx.hips]),ct=xt().subVectors(e("shin_"+_),e("thigh_"+_).clone().add(e("foot_"+_)).multiplyScalar(.5));ct.x+=R*Math.max(0,t.hang*R)*1.4;let yt=e("foot_"+_).clone(),Ut=n;t.stop>.01&&R<0&&(yt.lerp(t.gp,t.stop),ct.lerp(xt(-.25,.1,-.6),t.stop)),l&&R===a&&(yt.lerp(et.clone().add(xt(R*.26,-.16,-.34)),c*f).lerp(et.clone().add(xt(R*.66,-.1,-.16)),h*f),ct.lerp(xt(R*.5,.8,-.6),c*f),Ut=new ae().setFromEuler(new Ke(.35*c*f,-R*.5*h*f,R*1.1*h*f))),Xu(i,"thigh_"+_,"shin_"+_,"foot_"+_,et,yt,ct,Ut)}for(let _ of i.pal)_.premultiply(t.M)}var Xv="varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Yv="precision highp float; varying vec2 v; ",co=class{constructor(t){this.r=t,this.cam=new Xs,this.sc=new ki;let e=new Je;e.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3)),this.q=new le(e),this.q.frustumCulled=!1,this.sc.add(this.q);let n=()=>({value:null}),s=()=>({value:new $t}),r=(a,o)=>new Le({vertexShader:Xv,fragmentShader:Yv+a,uniforms:o,depthTest:!1,depthWrite:!1});this.mb=r(`uniform sampler2D tC; uniform highp sampler2D tD; uniform mat4 uIV,uPV; uniform vec2 uPx; uniform float uK,uCap,uLane; uniform vec3 uCp; float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
     void main(){ vec4 c=texture2D(tC,v); float z=texture2D(tD,v).r; vec4 w=uIV*vec4(v*2.-1.,z*2.-1.,1.); w/=w.w; vec4 p=uPV*vec4(w.xyz,1.); float ln=smoothstep(9.2,7.4,abs(w.x))*smoothstep(7.,2.,w.y)*uLane; vec2 vel=(v-(p.xy/p.w*.5+.5))*uK*c.a*mix(1.,w.y<-.09?.30:.06,ln); float l=length(vel/uPx); if(l<.8){ gl_FragColor=vec4(c.rgb,c.a); return; } vel*=min(1.,uCap/l); l=min(l,uCap); int nn=int(clamp(l*.55,6.,22.)); float j=hs(gl_FragCoord.xy)-.5; vec3 s=c.rgb; float n=1.; for(int i=1;i<=nn;i++){ float t=(float(i)-.5+j)/float(nn)-.5; vec4 q=texture2D(tC,v+vel*t); float k=mix(.0,1.,smoothstep(.2,.8,q.a)); s+=min(q.rgb,vec3(30.))*k; n+=k; } gl_FragColor=vec4(s/n,c.a); }`,{tC:n(),tD:n(),uIV:{value:new Nt},uPV:{value:new Nt},uPx:s(),uK:{value:1},uCap:{value:30},uLane:{value:1},uCp:{value:new z}}),this.dn=r("uniform sampler2D tC; uniform vec2 uPx; uniform float uF; vec3 s(vec2 o){ vec3 c=texture2D(tC,v+o*uPx).rgb; if(uF>.5){ c=min(c,vec3(40.)); float l=max(c.r,max(c.g,c.b)); c*=1./(1.+l*.06); } return c; } void main(){ vec3 a=s(vec2(-2.,-2.)),b=s(vec2(0.,-2.)),c=s(vec2(2.,-2.)),d=s(vec2(-2.,0.)),e=s(vec2(0.)),f=s(vec2(2.,0.)),g=s(vec2(-2.,2.)),h=s(vec2(0.,2.)),i=s(vec2(2.,2.)),j=s(vec2(-1.,-1.)),k=s(vec2(1.,-1.)),l=s(vec2(-1.,1.)),m=s(vec2(1.,1.)); gl_FragColor=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }",{tC:n(),uPx:s(),uF:{value:0}}),this.up=r("uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uW; void main(){ vec3 s=vec3(0.); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) s+=texture2D(tC,v+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y))); gl_FragColor=vec4(mix(texture2D(tB,v).rgb,s/16.,uW),1.); }",{tC:n(),tB:n(),uPx:s(),uW:{value:.6}}),this.ray=r("uniform sampler2D tC; uniform highp sampler2D tD; uniform vec2 uS,uA; uniform float uOn; float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 d=(uS-v); float j=hs(gl_FragCoord.xy); vec3 s=vec3(0.); float w=1.; for(int i=0;i<28;i++){ vec2 p=v+d*(float(i)+j)/28.*.92; if(p.x>1.||p.y>1.||p.x<0.||p.y<0.) { vec2 e=clamp(p,vec2(.002),vec2(.998)); p=e; } float z=step(.99995,texture2D(tD,p).r); float f=smoothstep(.62,0.,length((p-uS)*uA)); s+=min(texture2D(tC,p).rgb,vec3(5.))*z*f*w; w*=.972; } gl_FragColor=vec4(s/18.*uOn,1.); }",{tC:n(),tD:n(),uS:s(),uA:s(),uOn:{value:1}}),this.co=r(`uniform sampler2D tC,tB,tR,tDirt; uniform highp sampler2D tD; uniform vec2 uPx; uniform float uT,uExp,uRz,uA,uLane,uDy; float hs(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
     vec3 agx(vec3 x){ const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); x=A*max(x,0.); x=clamp((log2(max(x,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=x*x,x4=x2*x2; x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; float l=dot(x,vec3(.2126,.7152,.0722)); x=pow(max(x,0.),vec3(1.27)); x=l+(x-l)*1.0+(x-l)*.18; const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return clamp(I*x,0.,1.); }
     void main(){ vec2 d=v-.5; float am=texture2D(tC,v).a*step(texture2D(tD,v).r,.99999); vec2 dr=d*uRz*smoothstep(.0,1.,am); vec3 c=vec3(0.); float ww=0.; if(uRz*am>.002){ for(int i=0;i<9;i++){ float t=(float(i)+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))/9.; vec4 q=texture2D(tC,v-dr*t*smoothstep(uLane>.5?.34:.12,uLane>.5?.8:.7,length((d-vec2(0.,.14*uLane))*vec2(1.,.8)))); float k=.02+q.a; c+=q.rgb*k; ww+=k; } c/=ww; } else c=texture2D(tC,v).rgb;
       vec3 b=texture2D(tB,v).rgb; c=mix(c,b,.05)+b*.006; c+=texture2D(tR,v).rgb*vec3(1.,.62,.40)*.034; c*=uExp; c*=1.-dot(d,d)*mix(.62,.34,uLane); c=agx(c);
      if(uDy>.5){ float q=dot(c,vec3(.25,.65,.10)); c=clamp(q+(c-q)*1.14,0.,1.)*1.09; c=c/(1.+max(c-.93,0.)); } c=mix(c,c*c*(3.-2.*c),.22); vec3 sh=mix(vec3(.90,.99,1.12),vec3(1.,1.,1.01),uDy),hl=vec3(1.015,1.,.985); float l=dot(c,vec3(.3,.6,.1)); c*=mix(sh,hl,smoothstep(.15,.75,l)); c+=(hs(vec3(gl_FragCoord.xy,fract(uT)*61.))-.5)*.011*(1.-l*.6); gl_FragColor=vec4(c,dot(c,vec3(.299,.587,.114))); }`,{tC:n(),tB:n(),tR:n(),tD:n(),uPx:s(),uT:{value:0},uExp:{value:1},uRz:{value:0},uLane:{value:1},uDy:{value:0},uA:{value:1}}),this.fx=r("uniform sampler2D tC; uniform vec2 uPx; void main(){ vec4 m=texture2D(tC,v); float n=texture2D(tC,v+vec2(0.,uPx.y)).a,s=texture2D(tC,v-vec2(0.,uPx.y)).a,e=texture2D(tC,v+vec2(uPx.x,0.)).a,w=texture2D(tC,v-vec2(uPx.x,0.)).a; float mx=max(max(n,s),max(e,w)),mn=min(min(n,s),min(e,w)); mx=max(mx,m.a); mn=min(mn,m.a); vec3 c=m.rgb; if(mx-mn>max(.045,mx*.13)){ vec2 d=vec2(-(n-s),(e-w)); float k=max((n+s+e+w)*.03,.008); float r=1./(min(abs(d.x),abs(d.y))+k); d=clamp(d*r,vec2(-6.),vec2(6.))*uPx; vec3 a=.5*(texture2D(tC,v+d*(1./3.-.5)).rgb+texture2D(tC,v+d*(2./3.-.5)).rgb); vec4 q=.5*vec4(a,0.)+.25*(texture2D(tC,v-d*.5)+texture2D(tC,v+d*.5)); float l=dot(q.rgb,vec3(.299,.587,.114)); c=l<mn||l>mx?a:q.rgb; } else { vec3 a=texture2D(tC,v+vec2(uPx.x,0.)).rgb+texture2D(tC,v-vec2(uPx.x,0.)).rgb+texture2D(tC,v+vec2(0.,uPx.y)).rgb+texture2D(tC,v-vec2(0.,uPx.y)).rgb; c=max(c+(c*4.-a)*.09,0.); } gl_FragColor=vec4(c,1.); }",{tC:n(),uPx:s()}),this.pv=new Nt,this.cur=new Nt,this.first=!0,this.lv=6}size(t,e,n){this.W=t,this.H=e;for(let l of this.all||[])l.dispose();this.all=[];let s={type:Dn,minFilter:Re,magFilter:Re,depthBuffer:!1},r=(l,c,h={})=>{let f=new mn(Math.max(1,l|0),Math.max(1,c|0),{...s,...h});return this.all.push(f),f};this.main=r(t,e,{samples:n,depthBuffer:!0}),this.main.depthTexture=new Mi(t,e,In),this.ref=r(t*.5,e*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:an,samples:0}),this.a=r(t,e),this.b=[],this.c=[];let a=t/2,o=e/2;for(let l=0;l<this.lv;l++,a/=2,o/=2)this.b.push(r(a,o)),this.c.push(r(a,o));this.s=r(t/4,e/4),this.l=r(t,e,{type:Ne}),this.first=!0}run(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}finish(t,e,n=null){let s=this.mb.uniforms,r=(f,d)=>f.value.set(1/d.width,1/d.height);this.cur.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.uIV.value.copy(this.cur).invert(),this.first&&(this.pv.copy(this.cur),this.first=!1),s.uPV.value.copy(this.pv),e.prev&&s.uPV.value.multiply(e.prev),s.tC.value=this.main.texture,s.tD.value=this.main.depthTexture,r(s.uPx,this.main),s.uK.value=e.blur,s.uLane.value=this.co.uniforms.uLane.value=e.lane?1:0,s.uCap.value=this.W*.021,this.run(this.mb,this.a),this.pv.copy(this.cur);let a=this.dn.uniforms,o=this.a;for(let f=0;f<this.lv;f++)a.tC.value=o.texture,r(a.uPx,o),a.uF.value=f?0:1,this.run(this.dn,this.b[f]),o=this.b[f];let l=this.up.uniforms;for(let f=this.lv-2;f>=0;f--)l.tC.value=o.texture,l.tB.value=this.b[f].texture,r(l.uPx,o),l.uW.value=.64,this.run(this.up,this.c[f]),o=this.c[f];let c=this.ray.uniforms;c.tC.value=this.b[0].texture,c.tD.value=this.main.depthTexture,c.uS.value.copy(e.sun),c.uA.value.set(this.W/this.H,1),c.uOn.value=e.sunOn,this.run(this.ray,this.s);let h=this.co.uniforms;h.tC.value=this.a.texture,h.tB.value=o.texture,h.tR.value=this.s.texture,h.tD.value=this.main.depthTexture,h.uT.value=e.t%97,h.uExp.value=e.exp,h.uDy.value=e.day?1:0,h.uRz.value=e.rad,this.run(this.co,this.l),this.fx.uniforms.tC.value=this.l.texture,r(this.fx.uniforms.uPx,this.l),this.run(this.fx,n)}};var ve=(i=0,t=0,e=0)=>new z(i,t,e),He=1/120,Pl=i=>nr(i)-.15,$n={l:-9.75,r:8.26},Ku={PEL:0,NECK:1,HEAD:2,SL:3,SR:4,EL:5,ER:6,HL:7,HR:8,HPL:9,HPR:10,KL:11,KR:12,FL:13,FR:14},ii=15,Ju=["hips","neck","head","upperarm_L","upperarm_R","forearm_L","forearm_R","hand_L","hand_R","thigh_L","thigh_R","shin_L","shin_R","foot_L","foot_R"],sr=()=>Array.from({length:ii},()=>ve()),Cl=ve(0,.13,-.01),Zr=[.13,.11,.165,.08,.08,.055,.055,.05,.05,.11,.11,.075,.075,.07,.07],Kr=[.34,.34,.8,.6,.6,1.5,1.5,2.2,2.2,.6,.6,1.1,1.1,1.7,1.7],rr=Kr.map(i=>1/i),$r=rr.reduce((i,t)=>i+t,0),Gi=ve(),Il=ve(),je=ve(),ls=ve(),hs=ve(),Ei=ve(),Qu=ve(),Vi=new ae,Zv=new Nt,Hi=ve();function ju(i,t,e,n,s,r){je.subVectors(t,i);let a=je.length()||.001,o=(e+n)*.99;a>o&&(t.copy(i).addScaledVector(je,o/a),a=o,je.subVectors(t,i)),je.divideScalar(a);let l=J((e*e-n*n+a*a)/(2*a),-e,e),c=Math.sqrt(Math.max(0,e*e-l*l));return Qu.copy(s).addScaledVector(je,-s.dot(je)).normalize(),r.copy(i).addScaledVector(je,l).addScaledVector(Qu,c)}var lo=class{constructor(t){this.R=t;let e=o=>t.P0[t.idx[o]],n=this.rest=Ju.map((o,l)=>l===2?e(o).clone().add(Cl):e(o).clone()),s=(o,l)=>n[o].distanceTo(n[l]);this.L={torso:s(0,1),head:s(1,2),shW:n[Ku.SR].x,hipW:n[Ku.HPR].x,ua:s(3,5),fa:s(5,7),th:s(9,11),sh:s(11,13)};let r=[[0,1],[1,2],[1,3],[1,4],[3,4],[0,9],[0,10],[9,10],[3,9],[4,10],[3,10],[4,9],[3,5],[5,7],[4,6],[6,8],[9,11],[11,13],[10,12],[12,14]];this.sticks=r.map(([o,l])=>[o,l,s(o,l)]),this.apart=[[0,2,.66],[3,7,.22],[4,8,.22],[9,13,.36],[10,14,.36],[11,12,.17],[13,14,.15],[1,11,.36],[1,12,.36],[7,0,.2],[8,0,.2],[5,0,.3],[6,0,.3]],this.p=sr(),this.q=sr(),this.w=sr(),this.o=sr(),this.e=sr();let a=(o,l,c,h)=>{let f=sr(),d=this.L;f[1].set(0,d.torso,0),f[2].set(0,d.torso+d.head*.96,-.06);for(let p of[-1,1]){let g=p<0?0:1,v=f[3+g].set(p*d.shW,d.torso-.06,0),m=f[9+g].set(p*d.hipW,-.02,-.02);ju(v,f[7+g].set(...o[g]),d.ua,d.fa,Il.set(p*.7,h,.7),f[5+g]),ju(m,f[13+g].set(...l[g]),d.th,d.sh,Il.set(p*.25,.2,c),f[11+g])}return f};this.TUCK=a([[-.12,.62,-.3],[.14,.58,-.28]],[[-.15,-.4,-.14],[.16,-.52,-.06]],-1,-.4),this.SPRD=a([[-.46,.72,-.1],[.5,.22,-.08]],[[-.24,-.8,-.05],[.2,-.68,-.16]],-1,.1),this.LIMP=a([[-.42,.3,-.05],[.36,.12,-.1]],[[-.2,-.85,.02],[.17,-.76,-.08]],-1,-.2),this.f0=this.frames(this.rest).map(o=>o.clone().invert())}start(t,e,n){let s=this.R,r=ve();Ju.forEach((a,o)=>{let l=s.idx[a];this.p[o].copy(s.P0[l]),o===2&&this.p[o].add(Cl),this.p[o].applyMatrix4(s.pal[l]),r.addScaledVector(this.p[o],rr[o]/$r)});for(let a=0;a<ii;a++)je.subVectors(this.p[a],r),Gi.crossVectors(e,je).add(t),this.q[a].copy(this.p[a]).addScaledVector(Gi,-He);for(let a=0;a<ii;a++)this.o[a].copy(this.p[a]),this.e[a].copy(this.p[a]);this.gT=0,this.air=0,this.flip=n,this.speed=t.length(),this.v0=0,this.still=0}step(){let t=this.p,e=this.q,n=15*He*He,s=0,r=0,a=0,o=0,l=0;for(let g=0;g<ii;g++){let v=rr[g]/$r;a+=(t[g].x-e[g].x)*v,o+=(t[g].y-e[g].y)*v,l+=(t[g].z-e[g].z)*v}let c=this.gT>0&&this.air<.06,h=1-(c?3.4:.5)*He,f=Math.hypot(a,l),d=f/He;c&&!this.v0&&(this.v0=d);let p=c?Math.min(f,Math.max(9,this.v0/2.7)*He*He)/(f||1):0;for(let g=0;g<ii;g++){let v=t[g],m=e[g],u=a+(v.x-m.x-a)*h-a*p,b=o+(v.y-m.y-o)*h,x=l+(v.z-m.z-l)*h-l*p;m.copy(v),v.x+=u,v.y+=b-n,v.z+=x}{hs.subVectors(t[1],t[0]).normalize(),ls.subVectors(t[10],t[9]).add(Gi.subVectors(t[4],t[3])),ls.addScaledVector(hs,-ls.dot(hs)).normalize(),Ei.crossVectors(ls,hs);let g=Bt(0,.22,this.gT),v=c?Bt(5,1.2,d):0,m=Ft(Ft(.075,.05,g),.012,v),u=this.flip,b=0,x=0,y=0;for(let M=2;M<ii;M++){let E=u>0||M<3?M:M%2?M+1:M-1,T=this.TUCK[E],C=this.SPRD[E],S=this.LIMP[E],_=M<3?1:u,R=Ft(Ft(T.x,C.x,g),S.x,v)*_,L=Ft(Ft(T.y,C.y,g),S.y,v),D=Ft(Ft(T.z,C.z,g),S.z,v);Hi.copy(t[0]).addScaledVector(ls,R).addScaledVector(hs,L).addScaledVector(Ei,D).sub(t[M]).multiplyScalar(m);let O=Hi.length();O>.03&&Hi.multiplyScalar(.03/O),t[M].add(Hi),e[M].addScaledVector(Hi,.72),b+=Hi.x*.28*rr[M],x+=Hi.y*.28*rr[M],y+=Hi.z*.28*rr[M]}b/=$r,x/=$r,y/=$r;for(let M=0;M<ii;M++)e[M].x+=b,e[M].y+=x,e[M].z+=y}for(let g=0;g<6;g++){let v=(m,u,b,x)=>{let y=t[m],M=t[u],E=M.x-y.x,T=M.y-y.y,C=M.z-y.z,S=Math.sqrt(E*E+T*T+C*C)||.001;if(x&&S>=b)return;let _=(S-b)/S/(Kr[m]+Kr[u]),R=_*Kr[m],L=_*Kr[u];y.x+=E*R,y.y+=T*R,y.z+=C*R,M.x-=E*L,M.y-=T*L,M.z-=C*L};for(let[m,u,b]of this.sticks)v(m,u,b);for(let[m,u,b]of this.apart)v(m,u,b,!0);if(g===2||g===5)for(let m=0;m<ii;m++){let u=t[m],b=e[m];u.x>$n.r-Zr[m]?(u.x=$n.r-Zr[m],b.x<u.x&&(b.x=u.x+(u.x-b.x)*.2)):u.x<$n.l+Zr[m]&&(u.x=$n.l+Zr[m],b.x>u.x&&(b.x=u.x+(u.x-b.x)*.2));let x=u.y-Pl(u.x)-Zr[m];if(x>=0||(x<-.1&&u.y-Pl(u.x)>-.12,u.y-=x,g<5))continue;r++;let y=u.x-b.x,M=u.z-b.z,E=Math.min(0,u.y-b.y+x);E<-.03&&m<3&&(s=Math.max(s,-E/He));let T=Math.hypot(y,M),C=T>0?Math.max(0,1-(3*He*He+Math.max(0,-E)*.25)/T):0,S=m<2?-E*.1:0;b.x=u.x-y*C,b.y=u.y-S,b.z=u.z-M*C}}hs.subVectors(t[1],t[0]),ls.subVectors(t[10],t[9]),Ei.crossVectors(hs,ls).normalize();for(let[g,v,m,u]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let b=t[g],x=t[v],y=t[m];je.addVectors(b,y).multiplyScalar(.5);let M=((x.x-je.x)*Ei.x+(x.y-je.y)*Ei.y+(x.z-je.z)*Ei.z)*u;if(M<.02){let E=(.02-M)*.5*u;x.addScaledVector(Ei,E),b.addScaledVector(Ei,-E*.5),y.addScaledVector(Ei,-E*.5)}}{let g=this.e,v=this.o,m=g[0].x,u=g[0].y,b=g[0].z;for(let x=ii-1;x>=0;x--){v[x].copy(g[x]);let y=x?.3:1;g[x].set(t[0].x+Ft(g[x].x-m,t[x].x-t[0].x,y),t[0].y+Ft(g[x].y-u,t[x].y-t[0].y,y),t[0].z+Ft(g[x].z-b,t[x].z-t[0].z,y))}}return r>1?(this.gT+=He,this.air=0):this.air+=He,this.speed=d,this.still=d<1&&c?this.still+He:0,s}shove(t,e,n,s){this.p[s].x+=t*n,this.p[s].z+=e*n}frames(t){let e=[],n=(l,c)=>{let h=l.clone().normalize(),f=c.clone().addScaledVector(h,-c.dot(h)).normalize(),d=ve().crossVectors(f,h);return new ae().setFromRotationMatrix(Zv.makeBasis(f,h,d))},s=(l,c)=>ve().subVectors(t[c],t[l]),r=s(0,1),a=s(9,10).normalize(),o=s(3,4).normalize();e[0]=n(r,a),e[1]=n(r,o),e[2]=n(s(1,2),o);for(let[l,c,h,f,d]of[[3,5,7,o,3],[4,6,8,o,5],[9,11,13,a,7],[10,12,14,a,9]]){let p=s(l,c),g=s(c,h),v=ve().crossVectors(p,g).multiplyScalar((d>5,1)),m=p.length()*g.length();v.divideScalar(m||1),this.sg||(this.tmp=1);let u=(this.sgn||={})[d]||=v.dot(f)<0?-1:1,b=v.multiplyScalar(u).addScaledVector(f,.18);e[d]=n(p,b),e[d+1]=n(g,b)}return e}place(t=1){let e=this.R,n=this.w;for(let p=0;p<ii;p++)n[p].lerpVectors(this.o[p],this.e[p],t);let s=this.frames(n),r=p=>Vi.copy(s[p]).multiply(this.f0[p]).clone(),a=(p,g,v)=>{let m=e.idx[p];e.pal[m].makeRotationFromQuaternion(g),Gi.copy(e.P0[m]).negate().applyQuaternion(g).add(v),e.pal[m].setPosition(Gi)},o=p=>e.P0[e.idx[p]],l=r(0),c=r(1),h=l.clone().slerp(c,.5);a("hips",l,n[0]);let f=n[0].clone().add(ve().subVectors(o("spine"),o("hips")).applyQuaternion(l));a("spine",h,f),f.add(ve().subVectors(o("chest"),o("spine")).applyQuaternion(h)),a("chest",c,f),a("neck",c.clone().slerp(r(2),.5),n[1]);let d=r(2);a("head",d,n[2].clone().sub(Cl.clone().applyQuaternion(d))),[["L",3,5,7,3],["R",4,6,8,5]].forEach(([p,g,v,m,u])=>{a("upperarm_"+p,r(u),n[g]);let b=r(u+1);a("forearm_"+p,b,n[v]),a("hand_"+p,b,n[m])}),[["L",9,11,13,7],["R",10,12,14,9]].forEach(([p,g,v,m,u])=>{a("thigh_"+p,r(u),n[g]);let b=r(u+1);a("shin_"+p,b,n[v]),a("foot_"+p,b,n[m])})}},uo=[];for(let i of[-.74,.7])for(let t=0;t<8;t++){let e=t/8*Math.PI*2;uo.push([0,.318+Math.sin(e)*.316,i+Math.cos(e)*.316,.75])}for(let i of[-1,1])uo.push([i*.43,1.02,-.4,.5],[i*.3,.36,.12,.45],[i*.2,.86,-.2,.5],[i*.16,.8,.55,.5],[i*.27,.42,.75,.45],[i*.19,.55,-.6,.5]);uo.push([0,.9,.86,.5],[0,.92,-.74,.5],[0,1.18,-.4,.5]);var ho=class{constructor(){this.p=ve(),this.q=new ae,this.v=ve(),this.w=ve(),this.op=ve(),this.oq=new ae,this.C=ve(0,.52,0),this.I=ve(1/.3,1/.34,1/.13)}start(t,e,n){t.decompose(this.p,this.q,Gi),this.p.add(Gi.copy(this.C).applyQuaternion(this.q)),this.v.copy(e),this.w.copy(n),this.spin=1,this.op.copy(this.p),this.oq.copy(this.q)}inv(t,e){return Vi.copy(this.q).invert(),e.copy(t).applyQuaternion(Vi).multiply(this.I).applyQuaternion(this.q)}step(){let t=ve(),e=ve(0,1,0),n=ve(),s=ve(),r=ve();this.op.copy(this.p),this.oq.copy(this.q),this.v.y-=15*He;let a=0,o=0;for(let h=0;h<3;h++)for(let[f,d,p,g]of uo){t.set(f,d,p).sub(this.C).applyQuaternion(this.q);let v=this.p.x+t.x,m=this.p.y+t.y,u=(x,y)=>{r.crossVectors(this.w,t).add(this.v);let M=r.dot(x);if(M>0&&y<.02)return;let E=(L,D)=>(n.crossVectors(t,L),this.inv(n,s),1+Il.crossVectors(s,t).dot(L)),T=(L,D)=>{this.v.addScaledVector(L,D),n.crossVectors(t,L),this.inv(n,s),this.w.addScaledVector(s,D)},C=M<-1.2?.16:0,S=Math.max(0,(-(1+C)*M+Math.min(y,.05)*14)/E(x));h===0&&(a=Math.max(a,-M)),T(x,S),r.crossVectors(this.w,t).add(this.v);let _=r.addScaledVector(x,-r.dot(x)).clone(),R=_.length();if(R>.02){_.divideScalar(-R);let L=Math.min(g*S,R/E(_));T(_,L),o=Math.max(o,R)}},b=Pl(v);m<b&&u(e,b-m),v>$n.r?u(je.set(-1,0,0).clone(),v-$n.r):v<$n.l&&u(je.set(1,0,0).clone(),$n.l-v)}this.p.addScaledVector(this.v,He),this.w.multiplyScalar(1-.5*He);let l=this.w.length();l>14&&this.w.multiplyScalar(14/l);let c=this.w;return Vi.set(c.x*He/2,c.y*He/2,c.z*He/2,0).multiply(this.q),this.q.set(this.q.x+Vi.x,this.q.y+Vi.y,this.q.z+Vi.z,this.q.w+Vi.w).normalize(),this.rub=$v(this.rub||0,o,.12),a}mat(t,e=1){let n=this.iq||=new ae,s=this.ip||=ve();return n.copy(this.oq).slerp(this.q,e),s.lerpVectors(this.op,this.p,e),t.makeRotationFromQuaternion(n).setPosition(Gi.copy(this.C).negate().applyQuaternion(n).add(s))}},$v=(i,t,e)=>i+(t-i)*e;var tf=24.5*Math.PI/180,Ll=xt(0,Math.cos(tf),Math.sin(tf)),Dl=xt(0,.32,.7),ef=i=>i<0?-1:1,us=1/120,Jr=class{constructor(t,e,n,s,r){this.w=t,this.b=e,this.R=n,this.P=s,this.at=r,this.M=new Nt,this.B=new Nt,this.Bi=new Nt,this.gp=xt(),this.pos=xt(),this.com=xt(),this.who=xt(),this.wk=0,this.fa=0,this.fade=0,this.fx=null,this.look=0,this.lh=this.lg=-1,this.up=0}machine(t){let e=this.b,n=this.w,s=this.wk,r=_=>e.at(_,s?1:t),a=-(r("s")-n.Z),o=r("d"),l=s?0:1-Bt(.5,3,e.v),c=r("lean")-.075*l,h=this.M,f=this.P,d=this.at;if(s)this.wreck.mat(h,this.fa/us),this.pos.set(h.elements[12],-.15,h.elements[14]);else{let _=Math.atan((r("hf")-r("hr"))/1.44),R=r("pitch")+_;h.makeRotationFromQuaternion(new ae().setFromEuler(new Ke(0,-r("yaw"),0)).multiply(new ae().setFromEuler(new Ke(R,0,-c,"ZXY"))));let L=r("pitch")<0,D=xt(0,0,L?-.74:.7).applyMatrix4(h);h.setPosition(o,-.158-D.y+r(L?"hf":"hr")+Math.abs(Math.sin(c))*.03,a),this.pos.set(o,-.15+r("hr"),a),this.com.set(r("y"),0,a)}let p=r("cf"),g=r("cr"),v=(g-p)/1.44,m=(_,R)=>_.multiply(new Nt().makeTranslation(R.x,R.y,R.z)),u=this.B.multiplyMatrices(h,new Nt().makeRotationX(v).setPosition(0,-(g+(p-g)*.486),0)),b=r("bar"),x=-r("spin");f[0].copy(u);let y=m(u.clone(),d[1]).multiply(new Nt().makeRotationAxis(Ll,-b));f[1].copy(y);let M=m(y.clone(),Ll.clone().multiplyScalar(p/Ll.y));f[2].copy(M),f[3].copy(m(M.clone(),d[3].clone().sub(d[1]))).multiply(new Nt().makeRotationX(x));let E=Dl.clone();E.y+=g;let T=Math.atan2(E.y-d[5].y,E.z-d[5].z)-Math.atan2(Dl.y-d[5].y,Dl.z-d[5].z);f[5].copy(m(u.clone(),d[5])).multiply(new Nt().makeRotationX(-T)),f[6].copy(f[5]).multiply(new Nt().makeTranslation(-d[5].x,-d[5].y,-d[5].z)),f[4].copy(m(u.clone(),E)).multiply(new Nt().makeRotationX(x*.99));let C=this.fx,S=C&&C.atk;$u(this.R,{M:u,hang:r("hang"),lean:c,bob:(e.cfV+e.crV)*-.018,tuck:S?r("tuck")*.5:r("tuck"),bar:b,look:J(-c*.34-e.r*.25,-.42,.42)+this.look,t:n.t+(C?C.i*3.1:0),shk:Bt(20,60,e.v)*.004+e.jolt*.05,atk:S,ap:S?J(S.p+(t-1)*us/S.dur,0,1):0,hit:C?Math.exp(-C.hitT*5)*Bt(-.02,.05,C.hitT):0,dir:C?C.hitDir:0,wpn:C&&C.wpn,stop:l,gp:l>.01?this.gp.set(o-.37,-.15+r("hr")+.1,a+.1).applyMatrix4(this.Bi.copy(u).invert()):null}),s&&(this.body.place(this.fa/us),this.who.copy(this.body.w[0])),this.x=o,this.z=a,this.lean=c,this.spin=x,this.hr=r("hr"),this.yaw=r("yaw"),this.psi=r("psi")}loose(){let t=this.b,e=t.down,n=this.M;this.wreck||=new ho,this.body||=new lo(this.R),this.wk=1,this.fa=0;let s=-e.vs,r=e.u,a=e.n[0],o=-e.n[1],l=Math.sign(t.lean)||Math.sign(a)||1,c=xt(e.vx,0,s);if(e.why==="slide"||e.why==="loop")this.wreck.start(n,c.clone(),xt(e.why==="loop"?ef(t.pitch)*3:0,-t.r-t.beta*4,-l*3.2)),this.body.start(xt(e.vx*.98-l*.4,.2,s*.97),xt(-.4,-t.r,-l*2.4),l);else if(e.why==="ko"){let h=ef(a);this.wreck.start(n,xt(e.vx+h*.5,.1,s*.99),xt(0,-h*.5,-h*1.7)),this.body.start(xt(e.vx+h*(1.4+r*.25),1.2,s*.955),xt(-.8,0,-h*2.6),h)}else{let h=Math.abs(o),f=xt(e.vx+a*r*1.13,J(r*.05,.3,2.2)*h,s+o*r*1.13);this.wreck.start(n,f,xt(-J(r*.2,.5,5)*h,-Math.sign(a||.5)*(1-h)*2.5-(this.w.t*7%1-.5)*2*h,-Math.sign(a||l)*-(1-h)*3-l*h)),this.body.start(xt(e.vx+a*r*.45*(1-h),.8+J(r*.09,0,2.8)*(.35+.65*h),s+o*r*.22),xt(-J(r*.22,.8,4.6)*h-.3,0,-Math.sign(a||l)*(1-h)*2.2),l)}}tumble(t){let e=this.b,n=e.down;this.wk||this.loose();{let s=so(this.w.Z-this.wreck.p.z);$n.l=s[0]-.4,$n.r=s[1]+.3}for(this.fa+=Math.min(t,.1);this.fa>=us;){this.fa-=us;let s=this.wreck,r=s.step();this.block(s);let a=this.body.step();this.bump(this.body),r>2.2&&n.t-this.lh>.12&&(this.lh=n.t,e.ev.push({type:"clank",u:r})),a>2&&n.t-this.lg>.15&&(this.lg=n.t,e.ev.push({type:"thud",u:a}))}e.v=this.wreck.v.length(),e.rub=this.wreck.rub||0}get lying(){let t=this.b.down;return t&&t.t>1.6&&(this.b.v<.6&&this.body?.still>.7||t.t>5.6)}stand(t,e,n){let s=this.b,r=s.feel;this.wk=0,this.lh=this.lg=-1,s.reset(t,e,n),s.feel=r,s.ev.push({type:"up"})}rebase(t){if(this.wk)for(let e of[this.wreck.p,this.wreck.op,...this.body.p,...this.body.q,...this.body.o,...this.body.e])e.z+=t}near(t,e,n,s,r){let a=this.w.Z-e,o=(a%240+240)%240,l=(c,h)=>{let f=c.live?1:c.c,d=c.live?0:c.n,p=t-c.x;if(Math.abs(h)>c.R+s||Math.abs(p)>c.R+s||n>c.h)return;let g=p*f-h*d,v=p*d+h*f,m=g-J(g,-c.a,c.a),u=v-J(v,-c.b,c.b),b=Math.hypot(m,u),x;if(!(b>s)){if(b<1e-4){let y=c.a-Math.abs(g),M=c.b-Math.abs(v);y<M?(m=g<0?-1:1,u=0,x=y+s):(m=0,u=v<0?-1:1,x=M+s)}else m/=b,u/=b,x=s-b;r(m*f+u*d,-(-m*d+u*f),x,c,c.h-n)}};if(Math.abs(t)>5)for(let c of this.w.solids(a)){let h=o-c.s;h>120?h-=240:h<-120&&(h+=240),l(c,h)}for(let c of this.b.live)l(c,a-c.s)}block(t){let e=xt(0,0,1).applyQuaternion(t.q);for(let n of[-.65,0,.65]){let s=t.p.x+e.x*n,r=t.p.z+e.z*n;this.near(s,r,t.p.y+e.y*n-.2,.36,(a,o,l,c)=>{t.p.x+=a*l,t.p.z+=o*l;let h=t.v.x*a+(t.v.z+(c.vs||0))*o;h<0&&(t.v.x-=a*h*1.2,t.v.z-=o*h*1.2,t.v.multiplyScalar(.96),t.w.y+=(a*e.z-o*e.x)*n*-h*.8)})}}bump(t){for(let e=0;e<15;e++){let n=t.p[e],s=t.q[e];this.near(n.x,n.z,n.y,.09,(r,a,o,l,c)=>{let h=n.y-s.y;if(c<.3&&c<o+.12&&h<.02){let p=Math.min(c,.03);n.y+=p,s.y=n.y-Math.max(h,0);let g=.02;s.x+=(n.x-s.x)*g,s.z+=(n.z+(l.vs||0)*us-s.z)*g;return}let f=Math.min(o,.035);n.x+=r*f,n.z+=a*f,s.x+=r*f,s.z+=a*f;let d=(n.x-s.x)*r+(n.z-s.z+(l.vs||0)*us)*a;d<0&&(s.x+=r*d,s.z+=a*d)})}}};var Nl=80,fo=16,Kv=["boots","extras","gloves","hair","helmet","jeans","shirt","skin","tank","visor"],fs=i=>{let t=new ne(i);return[t.r,t.g,t.b]},rf="uniform highp sampler2D tT; attribute float iR; vec4 tb(int c){ return texelFetch(tT,ivec2(c,int(iR+.5)),0); } mat4 m4(int k){ vec4 a=tb(k*3),b=tb(k*3+1),c=tb(k*3+2); return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.); }",af="vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);",nf=i=>`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; ${rf} ${i?"":on+cn+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM,vBr; flat varying vec3 vPa,vPb;"} void main(){ int id=int(pos.w+.5); mat4 M=m4(id/32); vec3 o=pos.xyz*uSc; vec3 w=(M*vec4(o,1.)).xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":`vO=o; vP=w; vN=mat3(M)*nrm.xyz; vU=uv0/4096.; vC=col; vM=float(id%32); vPa=tb(77).rgb; vPb=tb(78).rgb; vBr=tb(73).a; ${af}`} }`,sf=i=>`attribute vec4 pos,nrm,ji,wt; attribute vec2 uv0; uniform float uSc; ${rf} ${i?"":on+cn+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; flat varying int vL; flat varying vec4 vA,vB; flat varying vec3 vJ,vH,vX; flat varying float vSt;"}
 void main(){ int l=int(pos.w+.5); vec3 p=pos.xyz*uSc,n=nrm.xyz; if(l==6){ vec4 q=tb(79); float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z),a1=p.y*24.+p.x*7.-q.x,a2=p.x*21.-p.y*13.+q.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*q.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*q.y); } if(l==8) p-=n*.013*smoothstep(.93,1.0,p.y);
  mat4 M=m4(7+int(ji.x))*wt.x+m4(7+int(ji.y))*wt.y; if(wt.z>0.) M+=m4(7+int(ji.z))*wt.z; if(wt.w>0.) M+=m4(7+int(ji.w))*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${i?"gl_Position=l==9?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);":`vO=p; vP=w; vN=mat3(M)*n; vU=uv0/4096.; vL=l; vA=tb(72); vB=tb(73); vJ=tb(74).rgb; vSt=tb(74).a; vH=tb(75).rgb; vX=tb(76).rgb; ${af}`} }`,Jv=`${qe} varying vec3 vO; varying vec2 vU; flat varying int vL; flat varying vec4 vA,vB; flat varying vec3 vJ,vH,vX; flat varying float vSt; uniform highp sampler2DArray tB,tNm,tO; ${Yr} ${Al}
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int l=vL; vec3 q=vec3(vU,float(l)); vec4 b4=texture(tB,q); if(l==3&&b4.a<.42) discard; vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; vec3 Ng=N; N=tbn(N,vU,(texture(tNm,q).rg*2.-1.)*vec2(1.,1.)); vec3 o=texture(tO,q).rgb,base=b4.rgb; float r=clamp(o.g,.06,1.),me=o.b,ao=o.r,lm=dot(base,vec3(.35,.5,.15));
  if(l==6){ ao=.45+.55*ao; base=shirt(vA.rgb,vB.rgb,vSt,vO); }
  else if(l==5) base=vJ*clamp(lm*17.,.25,2.4);
  else if(l==4){ float sat=(base.r-base.b)/max(base.r,.02); float red=smoothstep(.62,.85,sat)*step(.03,base.r); float cr=smoothstep(.12,.30,lm)*(1.-red); base=mix(base,vH*(lm/.52),cr); base=mix(base,vX*(base.r/.22),red); }
  else if(l==7) base*=vA.a; else if(l==0) base*=mix(vec3(1.),vX*2.,.25);
  float nv=max(dot(N,V),.03); vec3 E=irr(vP,N)*ao; float vis=sunAt(vP),nl=dot(N,uSunD),S=vis*shBike(vP+Ng*.008,.0035); vec3 R=reflect(-V,N);
  if(l==9){ float F=.05+.95*pow(1.-nv,5.); vec3 c=vec3(.010,.009,.012)*(E*2.+.3)+probe(vP,R,.05)*F*1.15+uSunE*3.14159*sunSpec(N,V,vec3(.04),.10,max(nl,0.))*S; gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); return; }
  vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me),D; if(l==7){ vec3 wr=vec3(.42,.17,.09),sc=clamp((vec3(nl)+wr)/((1.+wr)*(1.+wr)),0.,1.); D=uSunE*vis*sc*mix(vec3(S/max(vis,.01)),vec3(1.),vec3(.18,.05,.02)); f0=vec3(.028); r=max(r*1.15,.44); } else if(l==5||l==6||l==8) D=uSunE*(S*max(nl,0.)+vis*max(-nl,0.)*.35*vec3(.9,.8,.6)*float(l==6)); else D=uSunE*S*max(nl,0.);
  vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.); vec3 c=dc*(E+D+tailL(vP,N)*.5)+probe(vP,R,r)*(f0*eb.x+eb.y)*so+uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),max(nl,0.))*S; if(l==5||l==6||l==8) c+=base*(E*.9+uSunE*vis*.5*max(dot(-V,uSunD),0.))*pow(1.-nv,3.5)*.9;
  gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); }`;async function of(i,t,e,n,s=512){let r=new Float32Array(Nl*fo*4),a=new Ln(r,Nl,fo,Te,Mn);a.minFilter=a.magFilter=Fe,a.needsUpdate=!0;let o=async x=>{let y=[];for(let M of Kv)y.push(await js(await n(`r_${M}_${x}.webp`),s,s));return y},l=wi(await o("b"),{srgb:!0,an:4}),c=wi(await o("n"),{an:4}),h=wi(await o("o"),{an:2}),f=new Ce,d=new Ce,p=[],g={tT:{value:a},uC:{value:t.map(x=>new Qt(...x.c,x.r))},uQ:{value:t.map(x=>new Qt(x.m,x.cc,0,0))},uE:{value:t.map(x=>new z(...x.e))},tHeat:{value:e.heat},tLea:{value:e.leather},tScr:{value:e.screen},tPla:{value:e.plate},tTyr:{value:e.tyre}},v={tT:{value:a},tB:{value:l},tNm:{value:c},tO:{value:h}};f.matrixAutoUpdate=d.matrixAutoUpdate=!1;for(let x=0;x<3;x++){let y=new En(new Float32Array(fo),1);y.setUsage(ni);let M=[];for(let E of["bike","rider"]){let T=i.h[E].l[x],C=new qn,S=[["pos",4,!1],["nrm",4,!0],["col",4,!0],["uv",2,!1]];T.ji&&S.push(["ji",4,!1],["wt",4,!0]);for(let[L,D,O]of S)C.setAttribute(L==="uv"?"uv0":L,new re(i.get(T[L]),D,O));C.setAttribute("position",C.attributes.pos),C.setAttribute("iR",y),C.setIndex(new re(i.get(T.idx),1)),C.instanceCount=0;let _={...E==="bike"?g:v,uSc:{value:T.sc}},R=(L,D)=>{let O=new le(C,L);O.frustumCulled=!1,O.matrixAutoUpdate=!1,D.add(O),M.push(O)};R(ze({uniforms:_,defines:{GANG:1},vertexShader:(E==="bike"?nf:sf)(0),fragmentShader:E==="bike"?Rl(t):Jv,side:ce}),f),x&&R(new Le({side:ce,uniforms:{...Vt,..._},vertexShader:(E==="bike"?nf:sf)(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),d)}p.push({iR:y,ms:M,n:0})}return{group:f,sh:d,look:x=>({sd:fs(x.shirt[0]),sl:fs(x.shirt[1]),st:x.shirt[2]||0,j:fs(x.jeans),h:fs(x.helmet),x:fs(x.accent),p:fs(x.paint),p2:fs(x.paint2),k:x.skin||1}),write:(x,y)=>{x.slice(0,fo).forEach((M,E)=>{M.row=E;let T=E*Nl*4,C=L=>{let D=L.elements;for(let O=0;O<3;O++)r[T++]=D[O],r[T++]=D[4+O],r[T++]=D[8+O],r[T++]=D[12+O]};for(let L of M.P)C(L);for(let L of M.R.pal)C(L);let S=M.col,_=Qv(M.b.v/45),R=(L,D)=>{r[T++]=L[0],r[T++]=L[1],r[T++]=L[2],r[T++]=D};R(S.sd,S.k),R(S.sl,M.b.brk),R(S.j,S.st),R(S.h,0),R(S.x,0),R(S.p,0),R(S.p2,0),r[T++]=(y+E*2.7)*(9+13*_),r[T++]=_}),a.needsUpdate=!0},fill:(x,y)=>{for(let M of p)M.n=0;for(let M of x){if(M.off||M.ds>420||M.row===void 0)continue;let E=y(M);if(E<0)continue;let T=p[E];T.iR.array[T.n++]=M.row}for(let M of p){M.iR.needsUpdate=!0;for(let E of M.ms)E.geometry.instanceCount=M.n,E.visible=M.n>0}}}}var Qv=i=>i<0?0:i>1?1:i;var po=["paint","paint2","black","rubber","chrome","steel","glass","head","tail","ind","cloth","sign","canvas","dark","inside","cargo","lamp","rim"],cf=24,Ul={paint:[1,1,1,.42,0,1],paint2:[1,1,1,.42,0,1],black:[.018,.018,.019,.55,0,0],rubber:[.013,.013,.013,.82,0,0],chrome:[.72,.71,.69,.16,1,0],steel:[.36,.35,.34,.42,1,0],glass:[.01,.012,.012,.04,0,0],head:[.9,.9,.88,.12,.6,1],tail:[.38,.012,.01,.16,0,1],ind:[.62,.2,.015,.18,0,1],cloth:[1,1,1,.88,0,0],sign:[1,1,1,.5,0,.5],canvas:[.03,.031,.034,.62,0,0],dark:[.008,.008,.008,.9,0,0],inside:[1,1,1,.7,0,0],cargo:[1,1,1,.8,0,0],lamp:[1,.85,.6,.4,0,0],rim:[.46,.46,.47,.34,1,0]},Fl=i=>`attribute vec4 pos,nrm,col,iA,iB,iC,iD; attribute vec2 uv0; uniform float uSc; uniform vec3 uW[8]; ${i?"":on+cn+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2;"}
 void main(){ int id=int(pos.w+.5),m=id%32,g=id/32; vec3 p=pos.xyz*uSc,n=nrm.xyz; if(g>0&&g<9){ vec3 w=uW[g-1]; float a=-iB.y*.29/w.z,c=cos(a),s=sin(a); mat3 R=mat3(1.,0.,0.,0.,c,s,0.,-s,c); if(w.y>0.){ float q=-iB.x,cc=cos(q),ss=sin(q); R=mat3(cc,0.,-ss,0.,1.,0.,ss,0.,cc)*R; } p=R*p+vec3(w.x,w.z,-w.y); n=R*n; } else { vec3 o=vec3(0.,.42,0.); vec3 q=p-o; float cp=cos(iB.w),sp=sin(iB.w),cr=cos(iC.w),sr=sin(iC.w); mat3 R=mat3(1.,0.,0.,0.,cp,sp,0.,-sp,cp)*mat3(cr,sr,0.,-sr,cr,0.,0.,0.,1.); p=R*q+o; p.y+=iD.w; n=R*n; }
  float c=cos(iA.w),s=sin(iA.w); mat3 Y=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=Y*p+iA.xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=pos.xyz*uSc; vP=w; vN=Y*n; vU=uv0; vC=col; vI=iB; vT=iC; vT2=iD.xyz; vM=m; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,lf=`${qe} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2; uniform vec4 uC[${po.length}]; uniform vec2 uQ[${po.length}]; uniform sampler2D tAt; ${Tn}
 float hs3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hs3(i),hs3(i+vec3(1,0,0)),f.x),mix(hs3(i+vec3(0,1,0)),hs3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs3(i+vec3(0,0,1)),hs3(i+vec3(1,0,1)),f.x),mix(hs3(i+vec3(0,1,1)),hs3(i+vec3(1,1,1)),f.x),f.y),f.z); }
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int m=vM; vec3 N=normalize(vN),V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); bool back=dot(N,V)<-.02&&!gl_FrontFacing; if(!gl_FrontFacing&&dot(N,V)<0.) N=-N; float ao=vC.a; vec3 tc=vC.rgb*vC.rgb; vec4 c4=uC[m]; vec3 base=c4.rgb*tc; float r=c4.a,me=uQ[m].x,cc=uQ[m].y; vec3 em=vec3(0.); float d=length(vRel);
  float nz=n3(vO*9.)*.55+n3(vO*37.)*.45,nf=d<30.?n3(vO*170.):.5;
  if(m==0) base*=vT.rgb; else if(m==1) base*=vT2; else if(m==11){ vec4 q=texture2D(tAt,vec2(vU.x,vU.y*1.6516)); base=mix(vT.rgb,q.rgb/max(q.a,.01),q.a); if(q.a<.5) cc=1.; r=.45; }
  #ifdef GLASS
   float F=.045+.955*pow(1.-max(dot(N,V),0.),5.); vec3 Rg=reflect(-V,N); vec3 g=probe(vP,Rg,.03)*F*1.1+uSunE*3.14159*sunSpec(N,V,vec3(.045),.07,max(dot(N,uSunD),0.))*sunAt(vP); g+=vec3(.004,.005,.005); float al=clamp(F+.34,0.,1.); gl_FragColor=vec4(fogged(g,vRel,vP.y),al); return;
  #endif
  if(back&&m<2){ base=vec3(.045,.040,.036); r=.8; cc=0.; me=0.; }
  // road dirt climbs from below, streaks down the sides, gathers in corners
  float low=smoothstep(.85,.18,vO.y)*.55,dirt=clamp((low+.45*(1.-ao))*(.45+1.1*nz)+.12*nz,0.,1.); bool pt=m<2; vec3 mud=vec3(.105,.076,.052);
  if(pt){ float ed=smoothstep(.62,.95,n3(vO*vec3(5.,3.,5.)+3.)*.6+nf*.5); base*=.94+.12*nz; base=mix(base,vec3(.055,.028,.016),ed*low*.9); r=mix(r,.62,dirt*.6); base=mix(base,mud,dirt*.42); cc*=1.-.75*dirt; }
  else { base=mix(base,mud*.8,dirt*(m==3?.45:m==4||m==5||m==17?.5:.35)); me*=1.-.6*dirt; r=clamp(mix(r,.85,dirt*.6)+.10*(nz-.5),.04,1.); cc*=1.-.6*dirt; }
  if(m==7){ vec2 q=fract(vO.xy*vec2(46.,58.)); float rb=.75+.5*abs(q.x-.5)+.25*abs(q.y-.5); base*=rb*.8; float on=step(1.5,vI.z); em=vec3(1.,.80,.52)*(on>.5?mix(14.,1.2,uDay):.0)*rb*max(dot(N,V),.25)*mix(1.,.45,smoothstep(40.,200.,d)); }
  if(m==8) em=vec3(1.,.035,.018)*(.55+fract(vI.z*.5)*2.*3.2)*(.85+.3*smoothstep(.2,.8,abs(fract(vO.y*40.)-.5)*2.)*smoothstep(26.,8.,d))*(1.+d*.016);
  if(m==9) em=vec3(1.,.36,.03)*vT2.x*0.;
  if(m==16) em=vec3(1.,.80,.5)*1.5;
  float nv=max(dot(N,V),.02); vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me); vec3 E=irr(vP,N)*ao*1.05; float nl=max(dot(N,uSunD),0.),S=sunAt(vP+N*.03)*smoothstep(.0,.35,ao+.1); vec3 R=reflect(-V,N); vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.),gd=smoothstep(-.02,-.35,R.y)*.35;
  vec3 c=dc*(E+uSunE*S*nl+tailL(vP,N)); c+=probe(vP,R,r)*(f0*eb.x+eb.y)*so*(1.-gd); c+=uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),nl)*S;
  if(cc>.02){ float F=.04+.96*pow(1.-nv,5.); vec3 nn=normalize(N+(vec3(n3(vO*2.3),n3(vO*2.3+4.),n3(vO*2.3+8.))-.5)*.022); vec3 Rc=reflect(-V,nn); c*=1.-F*cc; c+=probe(vP,Rc,.05)*F*cc*so*(1.-gd); c+=uSunE*3.14159*sunSpec(N,V,vec3(.04),.10,nl)*S*cc; }
  gl_FragColor=vec4(fogged(c+em,vRel,vP.y),1.); }`;function hf(i,t){let e={uC:{value:po.map(o=>new Qt(...Ul[o].slice(0,4)))},uQ:{value:po.map(o=>new $t(Ul[o][4],Ul[o][5]))},tAt:{value:t}},n={},s=new Ce,r=new Ce;s.matrixAutoUpdate=r.matrixAutoUpdate=!1;for(let o in i.h.v){let l=i.h.v[o],c=Array.from({length:8},(f,d)=>new z(...l.w[d]||[0,0,1])),h=n[o]={l:[],w:l.w};l.l.forEach((f,d)=>{let p={};for(let M of["iA","iB","iC","iD"])p[M]=new En(new Float32Array(cf*4),4),p[M].setUsage(ni);let g={pos:[f.pos,4,!1],nrm:[f.nrm,4,!0],uv0:[f.uv,2,!0],col:[f.col,4,!0]},v={};for(let M in g)v[M]=new re(i.get(g[M][0]),g[M][1],g[M][2]);let m=M=>{let E=i.get(M);if(!E.length)return null;let T=new qn;for(let C in v)T.setAttribute(C,v[C]);T.setAttribute("position",v.pos);for(let C in p)T.setAttribute(C,p[C]);return T.setIndex(new re(E,1)),T.instanceCount=0,T},u={...e,uSc:{value:f.sc},uW:{value:c}},b={ia:p,n:0,ms:[]},x=(M,E,T,C)=>{if(!M)return;let S=new le(M,E);S.frustumCulled=!1,S.matrixAutoUpdate=!1,S.renderOrder=T,C.add(S),b.ms.push(S)},y=m(f.idx);x(y,ze({uniforms:u,vertexShader:Fl(0),fragmentShader:lf,side:ce}),0,s),x(m(f.glass),ze({uniforms:u,defines:{GLASS:1},vertexShader:Fl(0),fragmentShader:lf,side:ce,transparent:!0,depthWrite:!1,blending:Si,blendSrc:Xn,blendDst:Vn}),6,s),d>0&&x(y,new Le({uniforms:{...Vt,...u},vertexShader:Fl(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",side:ce}),0,r),h.l.push(b)})}return{group:s,sh:r,kinds:n,fill:(o,l)=>{for(let c in n)for(let h of n[c].l)h.n=0;for(let c of o){let h=n[c.k];if(!h)continue;let f=l(c);if(f<0)continue;let d=h.l[Math.min(f,h.l.length-1)],p=d.n;if(p>=cf)continue;d.n++;let g=d.ia;g.iA.setXYZW(p,c.x,c.y,c.z,c.yaw),g.iB.setXYZW(p,c.steer||0,c.spin||0,(c.lamp?2:0)+(c.brk?.999:0),c.pitch||0),g.iC.setXYZW(p,...c.c,c.roll||0),g.iD.setXYZW(p,...c.c2||c.c,c.heave||0)}for(let c in n)for(let h of n[c].l){for(let f of h.ms)f.geometry.instanceCount=h.n,f.visible=h.n>0;if(h.n)for(let f in h.ia)h.ia[f].needsUpdate=!0}}}}var ar=i=>(globalThis.__load||(async t=>new Uint8Array(await(await fetch(t)).arrayBuffer())))(i),ds=[{px:.85,ms:0,pal:[0,26],near:20,far:260,cars:[7,24,220],sh:1024,bike:1,gang:[0,16],mir:.4},{px:1,ms:2,pal:[13,48],near:40,far:380,cars:[14,42,330],gang:[6,30],sh:1536,mir:.5},{px:1.25,ms:4,pal:[22,72],near:62,far:520,cars:[22,62,460],gang:[10,46],sh:2048,mir:.5},{px:1.75,ms:4,pal:[36,110],near:110,far:640,cars:[32,90,560],gang:[16,64],sh:2048,mir:.5}],or=[{n:"Road view",roll:.07,lag:.012},{n:"Low view",roll:.24,lag:.02},{n:"Rider's eye",roll:.55,lag:0}];var go=class{constructor(t,e){let n=this.r=new Ka({canvas:t,context:e,antialias:!1,powerPreference:"high-performance",stencil:!1});n.outputColorSpace=Oi,n.toneMapping=ti,n.autoClear=!1,n.sortObjects=!0,n.debug.checkShaderErrors=!!globalThis.__SHADERLOG,n.info.autoReset=!1,this.scene=new ki,this.scene.matrixWorldAutoUpdate=!1,this.cam=new rn(60,1.7,.08,6e3),this.post=new co(n),this.q=3,this.sim=new zi,this.t=0,this.gangL=[],this.play=null,this.cs={d:.9,roll:0,fov:58,lag:0,y:0,ps:0,j:0},this.fade=0,this.Z=0,this.mode="ride",this.view=0}get pos(){return this.me.pos}get com(){return this.me.com}get who(){return this.me.who}get wk(){return this.me.wk}set look(t){this.me.look=t}async build(t=()=>{},e="day"){let n=async M=>new Qs(await no(await ar(M+".gz"))),s=async M=>js(await ar(M),0,0,this.half&&!/road_m|asphalt/.test(M)?.5:1);t(.02);let[r,a,o,l,c]=await Promise.all(["town","env","bike","rider","cast"].map(n));t(.35);let h=["plaster","concrete","brick","tiles","wood","metalpaint","rust","fabric"];this.pe=a;let[f,d,p]=await Promise.all([Promise.all(h.map(M=>s(`t_${M}_c.webp`))),Promise.all(h.map(M=>s(`t_${M}_n.webp`))),Promise.all(["t_grime.webp","t_signs.webp","t_asphalt_c.webp","t_asphalt_n.webp","t_asphalt_h.webp","t_road_m.webp"].map(M=>s(M))),this.light(e)]),g=a.h;t(.6);let v=this.lit,m={c:wi(f,{srgb:!0}),n:wi(d),lm:v.lm,gr:Zn(p[0]),sg:Zn(p[1],{srgb:!0}),ac:Zn(p[2],{srgb:!0,an:16}),an:Zn(p[3],{an:16}),ah:Zn(p[4],{an:16}),rm:Zn(p[5],{an:16}),gl:v.gl,gs:v.gs};t(.7),this.tw=ku(r,m),this.gr=Ou(m),this.sea=Bu(),this.sky=zu(),this.sky.material.uniforms.tSkyD.value=v.sd,this.pl=Hu(a);for(let M of[this.tw.group,this.gr,this.sea,this.sky,this.pl.group])this.scene.add(M);t(.8),this.cars=hf(c,Zn(await s("v_atlas.webp"),{srgb:!0})),this.scene.add(this.cars.group),this.dy=new ki,this.dy.matrixWorldAutoUpdate=!1,this.dy.add(this.cars.sh),this.dc=new Zs(...this.H.sh,1,200),this.act=[],this.wr=g.layout.map((M,E)=>{let T=M.inst.filter(D=>D.n==="pole").map(D=>D.p).sort((D,O)=>D[0]-O[0]);if(!T.length)return null;let C=[],S=(D,O,q,V)=>{let $=[];for(let B=0;B<=V;B++){let et=B/V;$.push([Ft(D[0],O[0],et),Ft(D[1],O[1],et)-q*4*et*(1-et),Ft(D[2],O[2],et)])}C.push($)},_=5,R=()=>(_=_*16807%2147483647)/2147483647;T.forEach((D,O)=>{let q=T[(O+1)%T.length],V=q[0]+(O===T.length-1?240:0);for(let[$,B]of[[-.95,9.05],[-.35,9.05],[.45,9.05],[.95,9.05],[-.95,8.25],[.95,8.25]])S([-(D[1]+$*.3)-10,B,-D[0]],[-(q[1]+$*.3)-10,B,-V],1.1+R()*.4,18);if(E===0||E===4)for(let $=0;$<5;$++)S([-D[1]-10,7.2+.05*$,-D[0]],[-9.9,4.3+R()*3,-(D[0]+R()*18-9)],.35,10)});let L=Vu(C);return this.scene.add(L),L});let u=async(M,E)=>Zn(await js(o.raw(M)),E),b=o.h.tex;this.bk=Yu(o,{heat:await u(b.mk_heat_col,{srgb:!0}),leather:await u(b.mk_leather_nor),screen:await u(b.mk_screen_col,{srgb:!0}),plate:await u(b.mk_plate_col,{srgb:!0}),tyre:await u(b.mk_tyre_nor)}),t(.88);let x={};await Promise.all(Object.keys(l.h.mesh).map(async M=>{let[E,T,C]=await Promise.all(["b","n","o"].map(_=>s(`r_${M}_${_}.webp`))),S=(_,R)=>{let L=Zn(_,R);return L.flipY=!1,L};x[M]={b:S(E,{srgb:!0}),n:S(T),o:S(C)}})),this.rd=await Zu(l,x),this.actor=new Ce,this.actor.add(this.bk.g,this.rd.g),this.scene.add(this.actor),this.shs=new ki,this.shs.add(this.bk.sh,this.rd.sh),this.shs.matrixWorldAutoUpdate=!1,this.sc=new Zs(-1.35,1.35,1.1,-1.1,.1,14),this.Z5=g.layout.map((M,E)=>({items:M.inst.map(T=>({n:T.n,x:-T.p[1]-10,y:T.p[2],z:-T.p[0],r:Math.PI/2+T.r,s:T.s,b:T.n[0]==="b"&&T.n.length===2,zone:E})),pals:M.palms.map(([T,C,S,_,R,L])=>({v:T%3,x:-S-10,y:_,z:-C,r:R,s:L}))})),this.solid(r),this.setRoute();let y=["body","steer","forkLow","wheelF","wheelR","swing","chain"];this.at=y.map(M=>this.bk.parts[M].at),this.me=new Jr(this,this.sim,this.rd,y.map(M=>this.bk.parts[M].m),this.at),this.gang=await of(new Qs(await no(await ar("gang.gz"))),o.h.mat,{heat:this.bk.uni.tHeat.value,leather:this.bk.uni.tLea.value,screen:this.bk.uni.tScr.value,plate:this.bk.uni.tPla.value,tyre:this.bk.uni.tTyr.value},M=>ar(M),this.half?256:512),this.scene.add(this.gang.group),this.dy.add(this.gang.sh),this.setQ(this.q),t(1)}async light(t){if(this.tod===t)return;let e=tr[t]||tr.day,n=e.pre,s=this.ask=t,r=async y=>js(await ar(n+y),0,0,1),a=(y,M)=>Promise.all([...Array(M)].map((E,T)=>r(y+T+".webp"))),[o,l,c,h,f,d,p,g]=await Promise.all([n?ar(n+"env.gz").then(no).then(y=>new Qs(y)):this.pe,a("lm",16),a("ls",16),a("lg",5),a("gs",5),a("zp",6),r("sky_d.webp"),r("zsun.webp")]);if(this.ask!==s)return;let v=o.h,m=(y,M,E,T,C,S)=>{let _=new Fr(y,M,E,T);return _.format=C,_.type=S,_.minFilter=_.magFilter=Re,_.wrapS=ei,_.wrapT=_.wrapR=pn,_.unpackAlignment=1,_.needsUpdate=!0,_},u=(y,M)=>{y.value?.dispose?.(),y.value=M};l.forEach((y,M)=>{for(let E=0;E<y.data.length;E+=4)y.data[E+3]=c[M].data[E]});{let y=new Ln(o.get(v.sky.d),v.sky.w,v.sky.h,Te,Dn);y.wrapS=ei,y.minFilter=y.magFilter=Re,y.needsUpdate=!0,u(Vt.tSky,y)}{let M=100,E=d.map((C,S)=>{let _=128>>S,R=new Uint8Array(_*_*M*4),L=C.width*4;for(let D=0;D<M;D++){let O=D%20*_*4,q=(D/20|0)*_;for(let V=0;V<_;V++)R.set(C.data.subarray((q+V)*L+O,(q+V)*L+O+_*4),(D*_+V)*_*4)}return R}),T=new bi(E[0],128,128,M);T.format=Te,T.type=Ne,T.minFilter=an,T.magFilter=Re,T.generateMipmaps=!0,T.needsUpdate=!0,T.onUpdate=()=>{let C=this.r.getContext();for(let S=1;S<6;S++)C.texSubImage3D(C.TEXTURE_2D_ARRAY,S,0,0,0,128>>S,128>>S,M,C.RGBA,C.UNSIGNED_BYTE,E[S]);C.texParameteri(C.TEXTURE_2D_ARRAY,C.TEXTURE_MAX_LEVEL,5)},u(Vt.tProbe,T)}["tShR","tShG","tShB"].forEach((y,M)=>u(Vt[y],m(o.get(v.sh[M]),40,4,10,Te,Dn)));{let y=new Uint8Array(276480*5);for(let M=0;M<y.length;M++)y[M]=g.data[M*4];u(Vt.tSunV,m(y,960,72,20,Ks,Ne))}let b=this.lit,x=this.lit={lm:wi(l,{clamp:!0,an:4}),gl:wi(h,{an:4}),gs:Du(f,{an:16}),sd:Zn(p,{an:1})};if(x.gl.wrapT=x.sd.wrapT=pn,this.H=e,this.tod=t,Uu(e),!!b){for(let y in b)b[y].dispose();this.tw.uni.tLm.value=x.lm,this.gr.material.uniforms.tGl.value=x.gl,this.gr.material.uniforms.tGs.value=x.gs,this.sky.material.uniforms.tSkyD.value=x.sd,[this.dc.left,this.dc.right,this.dc.top,this.dc.bottom]=e.sh,this.dc.updateProjectionMatrix(),this.setQ(this.q),this.post.first=!0}}solid(t){let e={cart:1,menu:1,chairs:1,bin:1,stall0:1,stall1:1,stall2:1},n={lamp:.13,pole:.16,roadsign:.07,bollard:.13},s=/^(kerb|wall|boat|manhole|drain|rk\d|guard|truss|can\d|grass|shrub)$/,r={};for(let a of this.Z5){let o=a.obs=[];for(let l of a.items){if(l.b||s.test(l.n)||Math.abs(l.x)>9.6)continue;let c=r[l.n]||=(()=>{let d=t.h.mesh[l.n],p=t.get(d.pos),g=9e9,v=-9e9,m=9e9,u=-9e9;for(let x=0;x<p.length;x+=4){let y=p[x]*d.sc+d.off[0],M=p[x+2]*d.sc+d.off[2];p[x+1]*d.sc+d.off[1]>1.6||(g=Math.min(g,y),v=Math.max(v,y),m=Math.min(m,M),u=Math.max(u,M))}let b=n[l.n];return b?[0,0,b,b]:[(g+v)/2,(m+u)/2,(v-g)/2*.94,(u-m)/2*.94]})(),h=Math.cos(l.r),f=Math.sin(l.r);o.push({k:l.n,x:l.x+h*c[0]+f*c[1],s:-(l.z-f*c[0]+h*c[1]),c:h,n:-f,a:c[2],b:c[3],R:Math.hypot(c[2],c[3])+.4,soft:e[l.n],h:n[l.n]?6:1.5})}for(let l of a.pals)Math.abs(l.x)<9.6&&l.y>-.5&&o.push({k:"palm",x:l.x,s:-l.z,c:1,n:0,a:.19*l.s,b:.19*l.s,R:.7,h:9});for(let l of o)l.s=(l.s%240+240)%240}}solids(t){return this.Z5[ee.r.zone(t)].obs}setRoute(){let t=ee.r,e=new Float32Array(2048*2*4);for(let l=0;l<2048;l++){let c=t.weights(l*8),h=l*4;e[h]=c[1],e[h+1]=c[2],e[h+2]=c[3],e[h+3]=c[4],e[8192+h]=t.height(l*8)}Vt.tRt.value?.dispose();let n=Vt.tRt.value=new Ln(e,2048,2,Te,Mn);n.minFilter=n.magFilter=Fe,n.needsUpdate=!0,this.one=[{n:"start",s:t.start,x:0,y:0,r:Math.PI/2},{n:"finish",s:t.end,x:0,y:0,r:Math.PI/2},{n:"tower",s:t.end+62,x:27,y:-1.2,r:Math.PI/2}];for(let l of t.S)l.z===3&&this.one.push({n:"bhead",s:l.a+1,x:0,y:0,r:Math.PI/2},{n:"bhead",s:l.b-1,x:0,y:0,r:Math.PI/2});this.sim.near=l=>this.solids(l);let s=[16,12,19,14,11,20,13,15];this.rows=[];let r=77,a=()=>(r=r*16807%2147483647)/2147483647,o=-1;for(let l=0;l<t.cells;l++){let c=[];if(t.zone(l*240+1)===0)for(let h=0;h<2;h++){let f=[0,1,2,3,4,5,6,7];for(let p=7;p>0;p--){let g=a()*(p+1)|0;[f[p],f[g]]=[f[g],f[p]]}f[0]===o&&f.push(f.shift()),o=f[7];let d=h*120;for(let p of f)c.push({n:"b"+p,x:-10,y:0,z:-d,r:Math.PI/2,s:1,b:1,zone:0,tint:a()*4|0}),d+=s[p]}this.rows.push(c)}for(let l of this.Z5[4].items)l.b&&(l.tint=a()*4|0)}setQ(t){this.q=t,this.sh&&(this.sh.dispose(),this.sh.depthTexture.dispose());let e=ds[t].sh;this.sh=new mn(e,e),this.sh.depthTexture=new Mi(e,e,In),Vt.tShadow.value=this.sh.depthTexture,this.ds&&(this.ds.dispose(),this.ds.depthTexture.dispose());let n=t<1?1024:2048,s=this.H.pre?n/2:n/4;this.ds=new mn(n,s),this.ds.depthTexture=new Mi(n,s,In),Vt.tDyn.value=this.ds.depthTexture,this.w&&this.resize(this.w,this.h,this.dpr)}resize(t,e,n=1){this.w=t,this.h=e,this.dpr=n;let s=Math.min(n,ds[this.q].px)*(this.sc_||1),r=Math.round(t*s),a=Math.round(e*s);this.r.setPixelRatio(1),this.r.setSize(r,a,!1),this.post.size(r,a,ds[this.q].ms),this.cam.aspect=t/e,Vt.uRes.value.set(r,a)}addRider(t,e){let n={P0:this.rd.P0,idx:this.rd.idx,pal:this.rd.pal.map(()=>new Nt)},s=new Jr(this,t,n,this.at.map(()=>new Nt),this.at);return s.col=this.gang.look(e),this.gangL.push(s),s}machine(t){let e=this.sim,n=this.me;n.machine(t);let s=n.wk,r=n.B,a=n.x,o=n.z,l=n.lean;this.bk.uni.uBrk.value=e.brk,this.rd.uni.uFr.value=this.t*20*Ft(.35,1.15,J(e.v/45,0,1))%this.rd.anim.frames;let c=s?n.pos.clone().lerp(n.who,.5).setY(.3):xt(a+Math.sin(l)*.5,.42+n.hr,o),h=s?J(.8+n.pos.distanceTo(n.who)*.62,1.35,4):1.35;h!==this.sz&&(this.sz=h,this.sc.left=-h,this.sc.right=h,this.sc.top=h*.815,this.sc.bottom=-h*.815,this.sc.updateProjectionMatrix()),Vt.uBike.value.set(a,0,o,s||this.gone?0:1-J(n.hr*3,0,.3)),Vt.uBikeR.value.set(Math.cos(n.yaw),Math.sin(n.yaw),0,0);let f=xt(0,.8,.86).applyMatrix4(r);this.rd.uni.uWnd.value.set(this.t*Ft(9,24,J(e.v/50,0,1)),J(e.v/45,0,1)),this.bk.spin(this.mode!=="ride"?J((e.v-5)/8,0,1):0,n.spin),Vt.uTail.value.set(f.x,f.y,f.z,this.gone?0:.16+e.brk*1.5);{let p=xt(0,.86,-.72).applyMatrix4(r);Vt.uLamp.value.set(p.x,p.y,p.z,s||this.gone?0:this.lamp??this.H.lamp),Vt.uLampD.value.set(Math.sin(n.psi),Math.cos(n.psi))}let d=this.sc;d.position.copy(c).addScaledVector(Vt.uSunD.value,6),d.up.set(0,1,0),d.lookAt(c),d.updateMatrixWorld(),Vt.uShM.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)}wear(t,e){this.rd.wear(t&&t.id!=="kili"?this.gang.look(t.look):null);let n=r=>{let a=new ne(r);return[a.r,a.g,a.b]},s={};for(let r in e.fin||{})s[r]=n(e.fin[r]);this.bk.wear(e.paint&&n(e.paint),e.paint2&&n(e.paint2),s)}show(t){this.actor.visible=!!t,this.rd.g.visible=this.rd.sh.visible=t==="all",this.bk.sh.visible=!!t,this.gone=!t}falling(t){let e=this.sim;if(!e.down){this.fade=Math.max(0,this.fade-t*2.6);return}if(this.me.wk||(this.cs.f=null),this.me.tumble(t),(this.fade>0||(this.play?this.play.canStand:this.me.lying))&&(this.fade=Math.min(1,this.fade+t*3),this.fade>=1)){let s=this.Z-this.me.body.p[0].z+9;this.play?this.play.back(s):this.me.stand(s,.9,9),this.cs.f=this.cs.g=null,this.cs.d=e.y,this.cs.ps=0,this.cs.h=this.cs.sl=0,this.post.first=!0}}place(t){let e=ds[this.q],n=t?{near:-9,far:170,pal:[0,16]}:e,s=this.cam.position.z,r=this.Z-s,a=this.tw.kinds,o={},l=ee.r,c=this.mode==="ride"?34:270;for(let u in a)o[u]={near:0,far:0,glass:0};let h={kerb:n.far*.7,wall:n.far*.7,guard:n.far*.7,truss:n.far,lamp:n.far,pole:n.far,rk0:n.far,rk1:n.far,rk2:n.far,can0:n.far*.8,can1:n.far*.8,can2:n.far*.8,grass:t?0:Math.min(130,n.far*.3),shrub:n.far*.4,start:900,finish:900,tower:1500,bhead:900},f={truss:26,rk0:22,rk1:22,rk2:22,can0:12,can1:12,can2:12,tower:30},d=(u,b)=>{let x=a[u.n],y=o[u.n],M=s-b,E=u.b?20:f[u.n]||3,T=u.b?n.far:u.n==="boat"?Math.min(200,n.far):h[u.n]??n.far*.45;if(M>T||M<(this.mode==="ride"?-E-14:-270))return;let C=u.b?n.near:u.n==="boat"?200:u.n==="grass"?n.near*.4:f[u.n]?n.near*.8:n.near*.55,S=Math.abs(M)<C?"near":"far",_=x[S]||x.near,R=y[x[S]?S:"near"]++;if(R<256&&(_.geometry.attributes.iA.setXYZW(R,u.x,u.y,b,u.r),_.geometry.attributes.iB.setXY(R,u.b?+u.n[1]+(u.zone===4?8:0)+(u.tint||0)*.25:-1,u.s??1)),x.glass&&Math.abs(M)<C){let L=y.glass++;L<256&&(x.glass.geometry.attributes.iA.setXYZW(L,u.x,u.y,b,u.r),x.glass.geometry.attributes.iB.setXY(L,-1,u.s??1))}},p=[[0,0,0],[0,0,0],[0,0,0]],g=Math.max(0,Math.floor((r-c)/240)),v=Math.min(l.cells-1,Math.floor((r+n.far)/240)),m=[0,0,0,0,0];for(let u=g;u<=v;u++){let b=l.zone(u*240+1),x=this.Z5[b],y=this.Z-u*240;for(let M of this.rows[u])d(M,y+M.z);for(let M of x.items)M.b&&b===0||d(M,y+M.z);for(let M of x.pals){let E=y+M.z,T=s-E;if(T>n.far||T<(this.mode==="ride"?-16:-270))continue;let C=Math.hypot(T,M.x-this.cam.position.x),S=C<n.pal[0]?0:C<n.pal[1]?1:2,_=this.pl.L[M.v][S],R=p[M.v][S]++;R<200&&(_.geometry.attributes.iA.setXYZW(R,M.x,M.y,E,M.r),_.geometry.attributes.iB.setXY(R,M.s,0))}!t&&this.wr[b]&&m[b]<4&&this.wr[b].geometry.attributes.iz.setX(m[b]++,y)}for(let u of this.one)d({...u,s:1},this.Z-u.s);for(let u in a)for(let b of["near","far","glass"]){let x=a[u][b];x&&(x.geometry.instanceCount=Math.min(256,o[u][b]),x.visible=o[u][b]>0,x.visible&&(x.geometry.attributes.iA.needsUpdate=x.geometry.attributes.iB.needsUpdate=!0))}for(let u=0;u<3;u++)for(let b=0;b<3;b++){let x=this.pl.L[u][b];x.geometry.instanceCount=Math.min(200,p[u][b]),x.visible=p[u][b]>0,x.geometry.attributes.iA.needsUpdate=x.geometry.attributes.iB.needsUpdate=!0}t||(this.wr.forEach((u,b)=>{u&&(u.geometry.instanceCount=m[b],u.visible=m[b]>0,u.geometry.attributes.iz.needsUpdate=!0)}),this.gr.material.uniforms.uZ0.value=Math.round(s/16)*16)}camera(t,e){let n=this.sim,s=this.cs,r=f=>n.at(f,t),a=this.pos.z,o=this.pos.x,l=r("v"),c=r("lean"),h=this.cam;if(this.wk){let f=this.who,d=xt().lerpVectors(f,this.pos,J(1.6/(1+f.distanceTo(this.pos)),0,.4));s.f||=h.position.clone(),s.g||=d.clone(),s.g.lerp(d,1-Math.exp(-9*e));let p=J(this.pos.z-f.z,-4,6.5),g=xt(J(d.x*.72+.5,-5.5,5.5),1.55+Math.max(0,p)*.12,Math.max(d.z+4.2,f.z+Math.max(0,p)+3.2));s.f.lerp(g,1-Math.exp(-(3.2+s.f.distanceTo(g)*.25)*e)),h.position.copy(s.f),h.up.set(0,1,0),h.lookAt(s.g.x,Math.max(s.g.y,.1)+.1,s.g.z),s.roll=he(s.roll,0,4,e),h.rotateZ(s.roll),s.fov=he(s.fov,52+J((1.1-h.aspect)/.6,0,1)*16,4,e),h.fov=s.fov}else if(this.mode==="ride"){let f=n.feel,d=or[this.view],p=this.view===0,g=this.view===2;s.f=s.g=null;{let C=l*Math.sin(n.psi)+n.vx;s.d+=C*e*.55,s.d=he(s.d,this.com.x,5,e);let S=s.d-this.com.x;Math.abs(S)>4?s.d=this.com.x:s.d=this.com.x+J(S,-.9,.9)}s.ps=he(s.ps,r("psi")*(p?.5:.62),6,e),s.lag=he(s.lag,J(n.aL*d.lag,-.45,.5),3.5,e),s.y=he(s.y,(n.cf+n.cr)*.5,9,e),s.h=he(s.h||0,r("hr"),7,e),s.j=Math.max(n.jolt,he(s.j,0,7,e));let v=J((1.1-h.aspect)/.6,0,1),m=Math.sin(s.ps),u=Math.cos(s.ps),b=this.t,x=Bt(8,54,l),y=(p?0:Bt(25,60,l)*.004)+s.j*(p?.01:.022),M=-c*d.roll*Bt(4,20,l),E=Math.sin(b*61)*y,T=Math.sin(b*73+1)*y;if(p){let C=Ft(4.6,5.55,x)+s.lag+v*1.2,S=Ft(2.62,3.12,x)+v*.35,_=.34,R=J(s.d+_*u-m*C*.6,-7.6,7.4);s.fov=he(s.fov,Ft(49,52,x)+(n.boost?4:0)+v*9,4,e),h.position.set(R+E,-.15+s.h*.7+S+T,a+C*u+_*m);let L=Math.tan(s.fov*Math.PI/360),D=Math.atan(L*Ft(.36,.3,v)),O=30+l*.5,q=ln(n.s+O*.5),V=s.ps+J(q*O*.55,-.05,.05);h.up.set(0,1,0);let $=this.Z-h.position.z,B=(wl($+34)-wl($))/34;s.sl=he(s.sl||0,B,7,e),h.lookAt(h.position.x+Math.sin(V),h.position.y-Math.tan(D)+s.sl*.9,h.position.z-Math.cos(V))}else if(g){let C=xt(0,1.62,-.06).applyMatrix4(this.rd.pal[4]);s.fov=he(s.fov,70+x*6+v*10,4,e),h.position.set(C.x+E*.5,C.y+T*.5,C.z),h.up.set(0,1,0),h.lookAt(C.x+m*10,C.y-2.6+Vr(n.s+8)*10,C.z-u*10)}else{let C=2.95+l*.006+s.lag+v*.9,S=1.36-Bt(15,60,l)*.16,_=.26,R=J(s.d+_*u-m*C,-9.1,8),L=10+l*.05;h.position.set(R+E,-.15+s.h+S-(s.y-.04)*.35+T,a+C*u+_*m),s.fov=he(s.fov,52+Bt(10,60,l)*14+(n.boost?5:0)+v*12,4,e),h.up.set(0,1,0),h.lookAt(s.d+_*.3+m*L,-.15+s.h*.6+.98+v*.1+Vr(n.s+6)*L,a-u*L)}s.roll=he(s.roll,M,9,e),h.rotateZ(s.roll),h.fov=s.fov}else this.shot&&this.shot(h,this.pos,this);h.near=this.mode==="ride"&&this.view===2&&!this.wk?.31:.08,h.updateProjectionMatrix(),h.updateMatrixWorld()}bends(){let t=this.cam.position.z,e=this.Z-t,n=Vt.uBd.value,s=ee.r,r=2,a=s.height(e),o=[],l=[],c=0,h=0;for(let v=0,m=e;v<372;v++,m+=r)v%7===0&&o.push([h,c,s.height(m)-a,s.slope(m)]),c+=ln(m)*r,h+=c*r;let f=0,d=0;for(let v=0,m=e;v<=24;v++,m-=r)l.push([d,f,s.height(m)-a,s.slope(m)]),f-=ln(m)*r,d-=f*r;for(let v=0;v<52;v++){let m=v*14-40;if(m<0)n[v].fromArray(l[Math.min(24,Math.round(-m/r))]);else{let u=m/14,b=Math.floor(u),x=u-b,y=o[b],M=o[b+1]||y;n[v].set(Ft(y[0],M[0],x),Ft(y[1],M[1],x),Ft(y[2],M[2],x),Ft(y[3],M[3],x))}}Vt.uCamZ.value=t,Vt.uHead.value=-(this.head||0),Vt.uS0.value=this.Z,Vt.uElev.value=a;let p=null;for(let v of s.S)v.a&&(!p||Math.abs(v.a-e-170)<Math.abs(p.a-e-170))&&(p=v);let g=s.S[s.S.indexOf(p)-1];Vt.uZn.value.set(this.Z-p.a,g.z,p.z,0)}bent(t){let e=Vt.uBd.value,n=J((Vt.uCamZ.value-t.z+40)/14,0,50),s=n|0;n-=s;let r=e[s],a=e[s+1],o=n*n*(3-2*n),l=n*n*n-2*n*n+n,c=n*n*n-n*n;return t.x+=Ft(r.x,a.x,o)+14*(r.y*l+a.y*c),t.y+=Ft(r.z,a.z,o)+14*(r.w*l+a.w*c),t}advance(t,e){if(this.falling(t),this.t+=t,Vt.uTime.value=this.t%3600,Math.abs(this.sim.s-this.Z)>2400){let n=Math.floor((this.sim.s-this.Z)/240)*240;this.Z+=n,this.post.shift=-n;for(let s of this.act)s.z+=n;for(let s of[this.me,...this.gangL])s.rebase(n)}this.machine(e);for(let n of this.gangL)n.off||(n.ds=Math.abs(n.b.s-this.sim.s),n.ds<420&&n.machine(e));this.camera(e,t),this.head=(this.head||0)+ln(this.sim.s)*this.sim.v*t,this.head=J(this.head,-.35,.35)}draw(t,e){let n=this.r;n.info.reset(),this.advance(t,e),this.bends(),this.scene.updateMatrixWorld(),this.shs.updateMatrixWorld(),this.movers(),n.setRenderTarget(this.sh),n.clear(),n.render(this.shs,this.sc);let s=this.post;Vt.uMir.value=1,this.gr.visible=this.sea.visible=!1;for(let h of this.wr)h&&(h.visible=!1);this.bk.fan(!1),this.place(!0),this.cars.fill(this.act,this.pickM),this.gang.fill(this.gangL,this.gpickM),this.bk.lod(!0);for(let h of this.rd.g.children)h.userData.small&&(h.visible=!1);this.q<1&&(this.pl.group.visible=!1),n.setRenderTarget(s.ref),n.setClearColor(0,1),n.clear(),this.swap(!0),n.render(this.scene,this.cam),this.swap(!1),Vt.uMir.value=0,this.gr.visible=this.sea.visible=this.pl.group.visible=!0;for(let h of this.rd.g.children)h.visible=!0;this.bk.lod(!!ds[this.q].bike),this.bk.fan(!0),this.place(),this.cars.fill(this.act,this.pick),this.gang.fill(this.gangL,this.gpick),this.gr.material.uniforms.tRef.value=s.ref.texture,this.gr.material.uniforms.uSmear.value=Math.max(.002,this.mode==="ride"?this.sim.v*.0085:this.sim.v*.0085),n.setRenderTarget(s.main),n.setClearColor(0,1),n.clear(),n.render(this.scene,this.cam);let r=Vt.uSunD.value.clone(),a=Math.sin(Vt.uHead.value),o=this.cam.position.clone().addScaledVector(r,1e3).project(this.cam),l=r.clone().applyQuaternion(this.cam.quaternion.clone().conjugate()).z<0,c=new Nt;s.shift&&(s.first=!0,s.shift=0),s.finish(this.cam,{lane:this.mode==="ride"&&this.view!==1,t:this.t,exp:this.exp||this.H.exp,day:!!this.H.pre,blur:J(.0062/Math.max(t,.004),.12,.6),rad:Bt(34,62,this.sim.v)*.035+(this.sim.boost?.06:0),sun:new $t(o.x*.5+.5,o.y*.5+.5),sunOn:l?Bt(2.2,1,Math.max(Math.abs(o.x),Math.abs(o.y))):0,prev:c},this.out||null)}movers(){let t=this.act,e=this.cam.position,n=this.r,s=g=>Math.hypot(g.x-e.x,g.z-e.z),r=new z(0,0,-1).applyQuaternion(this.cam.quaternion),a=this.dc,o=e.x+r.x*30,l=Math.round((e.z+r.z*34)*4)/4,c=ds[this.q].cars;Vt.uDynK.value=0;for(let g of t)g.ds=s(g);let h=this.gangL.filter(g=>!g.off&&g.ds<420);for(let g of h)g.dc=Math.hypot(g.pos.x-e.x,g.pos.z-e.z);this.gang.write(h,this.t),(t.length||h.length)&&(a.position.set(o*.3,0,l).addScaledVector(Vt.uSunD.value,100),a.up.set(0,1,0),a.lookAt(o*.3,0,l),a.updateMatrixWorld(),Vt.uDynM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this.cars.fill(t,g=>g.ds>130?-1:g.ds<30?1:2),this.gang.fill(this.gangL,g=>g.dc>130?-1:g.dc<24?1:2),n.setRenderTarget(this.ds),n.clear(),n.render(this.dy,a),Vt.uDynK.value=1);let f=Vt.uOc.value,d=t.concat(h.map(g=>({x:g.pos.x,z:g.pos.z,hw:g.wk?.5:.16,hl:.82,ds:g.dc}))).filter(g=>g.ds<95&&r.x*(g.x-e.x)+r.z*(g.z-e.z)>-6).sort((g,v)=>g.ds-v.ds);for(let g=0;g<20;g++){let v=d[g];v?f[g].set(v.x,v.z,v.hw,v.hl):f[g].w=0}this.pick=g=>r.x*(g.x-e.x)+r.z*(g.z-e.z)<-8||g.ds>c[2]?-1:g.ds<c[0]?0:g.ds<c[1]?1:2,this.pickM=g=>g.ds>110?-1:g.ds<26?1:2;let p=ds[this.q].gang;this.gpick=g=>r.x*(g.pos.x-e.x)+r.z*(g.pos.z-e.z)<-4?-1:g.dc<p[0]?0:g.dc<p[1]?1:2,this.gpickM=g=>g.dc>90?-1:g.dc<14?1:2}swap(t){let e=this.tw.kinds;for(let n in e)for(let s of["near"]){let r=e[n][s];r&&r.material.side===(t?Sn:We)&&(r.material.side=t?We:Sn)}}};var Ue=Math.PI*2,Pe=(i,t,e)=>i<t?t:i>e?e:i,uf=(i,t,e)=>i+(t-i)*e,jv=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),Ol=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},tx=Ol,_e=32e3,I={buf:i=>new Float32Array(Math.round(i*_e)),noise(i,t,e=1){for(let n=0;n<i.length;n++)i[n]+=(t()*2-1)*e;return i},lp(i,t,e=t){let n=0;for(let s=0;s<i.length;s++){let r=1-Math.exp(-Ue*uf(t,e,s/i.length)/_e);n+=(i[s]-n)*r,i[s]=n}return i},hp(i,t){let e=0,n=1-Math.exp(-Ue*t/_e);for(let s=0;s<i.length;s++)e+=(i[s]-e)*n,i[s]-=e;return i},env(i,t,e){for(let n=0;n<i.length;n++){let s=n/_e;i[n]*=Math.min(1,s/t)*Math.exp(-s/e)*Math.min(1,(i.length-n)/200)}return i},sine(i,t,e,n,s=1){let r=0;for(let a=0;a<i.length;a++){let o=a/_e;r+=Ue*(e+(t-e)*Math.exp(-o/n))/_e,i[a]+=Math.sin(r)*s}return i},drive(i,t){for(let e=0;e<i.length;e++)i[e]=Math.tanh(i[e]*t);return i},norm(i,t=.9){let e=1e-6;for(let n of i)e=Math.max(e,Math.abs(n));for(let n=0;n<i.length;n++)i[n]*=t/e;return i},mix(i,t,e=1,n=0){n=Math.round(n*_e);for(let s=0;s<t.length&&s+n<i.length;s++)i[s+n]+=t[s]*e;return i},loop(i,t=.05){let e=Math.round(t*_e),n=i.length-e,s=i.slice(0,n);for(let r=0;r<e;r++){let a=r/e;s[r]=i[r]*Math.sqrt(a)+i[n+r]*Math.sqrt(1-a)}return s},pluck(i,t,e,n,s){let r=I.buf(t),a=_e/i-(1-n)/n,o=Math.floor(a),l=a-o,c=new Float32Array(o+1),h=0;for(let p=0;p<c.length;p++)h+=(s()*2-1-h)*e,c[p]=h;let f=0,d=0;for(let p=0;p<r.length;p++){let g=(f+1)%c.length,v=c[f]*l+c[g]*(1-l);d=v*n+d*(1-n),r[p]=v,c[f]=d*.9965,f=g}return r}},cr={hit(i){let e=I.noise(I.buf(.42),i,1);I.lp(e,7800,700),I.env(e,6e-4,.022);let n=I.noise(I.buf(.42),i,.8);I.lp(n,1500,300),I.env(n,.002,.06);let s=I.sine(I.buf(.42),230,46,.032);return I.env(s,.001,.12),I.mix(e,n,1.1),I.mix(e,s,1.7),I.norm(I.drive(I.norm(e,1),3.4))},smash(i){let e=I.noise(I.buf(1.9),i,1);I.lp(e,5200,180),I.env(e,.001,.22);let n=I.sine(I.buf(1.9),150,32,.06);I.env(n,.001,.26),I.mix(e,n,2.1);for(let s=0;s<10;s++){let r=180+i()*900,a=I.sine(I.buf(.6),r*1.06,r,.03);for(let o=0;o<a.length;o++)a[o]*=1+.5*Math.sin(o*.09*(1+i()*.01));I.env(a,.001,.05+i()*.12),I.mix(e,a,.34,i()*.16)}I.drive(I.norm(e,1),3);for(let s=0;s<46;s++){let r=2600+i()*5600,a=I.sine(I.buf(.16),r,r,1);I.env(a,5e-4,.012+i()*.03),I.mix(e,a,.1*(.4+i()),.05+Math.pow(i(),1.7)*1.1)}return I.norm(e)},pop(i){let t=I.noise(I.buf(.16),i);I.lp(t,2600,400),I.env(t,8e-4,.02);let e=I.sine(I.buf(.16),210,84,.02);return I.env(e,.001,.035),I.norm(I.drive(I.mix(t,e,1.2),2.4),.8)},skid(i){let t=Math.round(_e*1.6),e=new Float32Array(t),n=0,s=0,r=0;for(let a=0;a<t;a++)r+=(i()*2-1-r)*.004,n+=(1040+r*5200)/_e,s+=(1570+r*6900)/_e,e[a]=Math.sin(Ue*n)*.5+Math.sin(Ue*s)*.28+Math.sin(Ue*n*2)*.2+(i()*2-1)*.5;return I.hp(e,500),I.lp(e,4200),I.norm(I.loop(e,.2),.6)},grind(i){let t=I.noise(I.buf(1.4),i);I.hp(t,900),I.lp(t,6500);let e=1;for(let n=0;n<t.length;n++){n%260===0&&(e=.35+i()*.65);let s=n/_e;t[n]=t[n]*e+.16*Math.sin(Ue*1730*s+3*Math.sin(Ue*31*s))*e+.1*Math.sin(Ue*2870*s)}return I.norm(I.loop(t,.15),.55)},hiss(i){let t=I.noise(I.buf(2),i);return I.hp(t,2600),I.lp(t,9e3),I.norm(I.loop(t,.3),.5)},clang(i){let t=I.buf(.8);for(let[e,n,s]of[[523,1,.22],[1187,.8,.3],[1931,.6,.18],[2874,.5,.12],[4127,.3,.07]]){let r=I.sine(I.buf(.8),e*1.01,e,.02,n);I.env(r,.001,s),I.mix(t,r)}return I.mix(t,cr.hit(i),.9),I.norm(t,.8)},swing(i){let t=I.noise(I.buf(.22),i);I.lp(t,900,3600),I.hp(t,500);for(let e=0;e<t.length;e++)t[e]*=Math.sin(e/t.length*Math.PI)**2;return I.norm(t,.5)},crash(i){let t=I.noise(I.buf(1.5),i);I.lp(t,6500,260),I.env(t,.001,.3);for(let n=0;n<7;n++){let s=300+i()*2600,r=I.sine(I.buf(.5),s,s*.97,.1);I.env(r,.001,.05+i()*.09),I.mix(t,r,.28,n*.09+i()*.07)}let e=I.sine(I.buf(.6),130,38,.07);return I.env(e,.001,.16),I.mix(t,e,1.5),I.norm(I.drive(t,2))},thud(i){let t=I.sine(I.buf(.25),120,48,.03);I.env(t,.001,.07);let e=I.lp(I.noise(I.buf(.25),i),900);return I.env(e,.001,.04),I.norm(I.mix(t,e,1.4),.8)},scrape(i){let t=I.noise(I.buf(.5),i);I.hp(t,1800);for(let n=0;n<t.length;n++)t[n]*=.5+.5*Math.sin(n/_e*Ue*61);let e=I.sine(I.buf(.5),2300,1700,.3,.3);return I.mix(t,e),I.env(t,.004,.16),I.norm(t,.55)},whoosh(i){let t=I.noise(I.buf(.55),i);I.lp(t,2600,350);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=Math.sin(Math.pow(n,.6)*Math.PI)**2}return I.norm(t,.8)},land(i){let t=I.sine(I.buf(.3),90,44,.05);I.env(t,.001,.08);let e=I.lp(I.noise(I.buf(.3),i),2400,500);return I.env(e,.001,.06),I.norm(I.mix(t,e,.8),.8)},cash(){let i=I.buf(.4);for(let[t,e]of[[1318,0],[1760,.06],[2637,.12]]){let n=I.sine(I.buf(.28),t,t,1);I.mix(n,I.sine(I.buf(.28),t*2,t*2,1),.25),I.env(n,.002,.07),I.mix(i,n,.6,e)}return I.norm(i,.5)},beep(){let i=I.sine(I.buf(.22),523,523,1);return I.drive(i,3),I.lp(i,2400),I.env(i,.004,.08),I.norm(i,.5)},go(){let i=I.buf(.7);for(let t of[523,784,1046])I.mix(i,I.sine(I.buf(.7),t,t,1),.5);return I.drive(i,2.4),I.lp(i,3400,1200),I.env(i,.004,.22),I.norm(i,.6)},horn(){let i=I.buf(.62);for(let t of[349,440])for(let e=1;e<7;e++)I.mix(i,I.sine(I.buf(.62),t*e,t*e,1),.5/e);I.drive(i,1.6);for(let t=0;t<i.length;t++){let e=t/i.length;i[t]*=Math.min(1,e*30,(1-e)*12)*(e>.42&&e<.5?.1:1)}return I.norm(i,.6)},thunder(i){let t=I.noise(I.buf(3.4),i);I.lp(t,420,60),I.lp(t,500,90);let e=0;for(let n=0;n<t.length;n++){n%900===0&&(e=.35+i()*.65);let s=n/_e;t[n]*=e*Math.min(1,s*9)*Math.exp(-s/1.1)}return I.lp(t,900),I.norm(t,.9)},siren(){let i=I.buf(1.6),t=0;for(let e=0;e<i.length;e++){let n=e/i.length,s=720+420*Math.sin(n*Ue);t+=Ue*s/_e,i[e]=Math.tanh(Math.sin(t)*2.5)*.6+Math.sin(t*2)*.15}return I.lp(i,2600),I.norm(i,.6)},whine(i){let e=Math.round(_e/160)*60,n=new Float32Array(e);for(let s=0;s<e;s++){let r=s/_e;n[s]=Math.sin(Ue*160*r)*.5+Math.sin(Ue*160*2*r)*.35+Math.sin(Ue*160*3*r+.6)*.3+Math.sin(Ue*160*5*r)*.13}return I.drive(n,2),I.norm(n,.5)},wind(i){let t=I.noise(I.buf(2.4),i);return I.lp(t,900),I.hp(t,160),I.norm(I.loop(t,.3),.7)},rainl(i){let t=I.noise(I.buf(2.2),i);return I.hp(t,1500),I.lp(t,7e3),I.norm(I.loop(t,.3),.5)},kick(i){let t=I.sine(I.buf(.32),165,46,.035);return I.env(t,.001,.12),I.mix(t,I.env(I.noise(I.buf(.02),i),.001,.004),.4),I.norm(I.drive(t,1.8))},snare(i){let t=I.noise(I.buf(.26),i);I.hp(t,900),I.env(t,.001,.065);let e=I.sine(I.buf(.26),240,178,.02);return I.env(e,.001,.05),I.norm(I.mix(t,e,.9),.8)},hat(i){let t=I.noise(I.buf(.09),i);return I.hp(t,6500),I.env(t,.001,.02),I.norm(t,.5)},skinLo(i){let t=I.sine(I.buf(.3),128,92,.02);return I.mix(t,I.sine(I.buf(.3),214,196,.03),.4),I.env(t,.001,.085),I.mix(t,I.env(I.lp(I.noise(I.buf(.05),i),3e3),.001,.01),.7),I.norm(t,.8)},skinHi(i){let t=I.sine(I.buf(.16),520,392,.012);return I.mix(t,I.sine(I.buf(.16),940,860,.02),.5),I.env(t,.001,.032),I.mix(t,I.env(I.hp(I.noise(I.buf(.04),i),1500),.001,.008),.6),I.norm(t,.7)},bass(i){let t=I.pluck(55,.9,.35,.55,i);return I.mix(t,I.sine(I.buf(.9),55,55,1),.35),I.drive(t,2.4),I.lp(t,1500,500),I.env(t,.002,.4),I.norm(t,.8)},chug(i){let t=I.pluck(110,.5,.8,.5,i);return I.mix(t,I.pluck(164.81,.5,.8,.5,i),.8),I.drive(I.norm(t,1),7),I.lp(t,2100),I.lp(t,3800),I.hp(t,90),I.env(t,.002,.07),I.norm(t,.6)},power(i){let t=I.pluck(110,1.9,.9,.62,i);return I.mix(t,I.pluck(164.81,1.9,.9,.62,i),.85),I.mix(t,I.pluck(220,1.9,.9,.62,i),.6),I.drive(I.norm(t,1),9),I.lp(t,2600),I.lp(t,4200),I.hp(t,90),I.env(t,.003,1.1),I.norm(t,.6)},lead(i){let t=I.buf(1.1),e=440,n=0,s=0;for(let r=0;r<t.length;r++){let a=r/_e,o=1+.006*Math.sin(Ue*5.6*a)*Math.min(1,a*5);n+=e*o/_e,s+=e*o*1.004/_e,t[r]=n%1-.5+(s%1-.5)*.8+(n*.5%1<.5?.25:-.25)}return I.lp(t,3400,1500),I.drive(t,1.7),I.env(t,.006,.42),I.norm(t,.5)}},ff={A:{f:[0],g:[1],rng:[1300,6200],res:[74,168,410],q:[70,120,210],k:1.25},B:{f:[0,.375],g:[1,.86],rng:[1300,8600],res:[92,236,560],q:[95,170,260],k:1.05},C:{f:[0,.25,.5,.75],g:[1,.9,.97,.88],rng:[1500,12400],res:[128,330,880],q:[150,240,340],k:.85}},Bl=[2100,5e3,9200];function ex(i,t,e){let n=ff[i],s=_e/(Bl[t]/120),r=Math.max(8,Math.round(1.1*_e/s)),a=Math.round(s*r),o=new Float32Array(a),l=t*.22;for(let c=0;c<r;c++)n.f.forEach((h,f)=>{let d=Math.floor((c+h+(e()-.5)*.006)*s+a)%a,p=n.g[f]*(.86+e()*.28),g=Math.min(a,Math.round(_e*.06)),v=0;for(let m=0;m<g;m++){let u=m/_e;v+=(e()*2-1-v)*.5,o[(d+m)%a]+=p*(Math.sin(Ue*n.res[0]*u)*Math.exp(-u*n.q[0])*(1-l)+(.62+l)*Math.sin(Ue*n.res[1]*u+.5)*Math.exp(-u*n.q[1])+(.22+l*1.3)*Math.sin(Ue*n.res[2]*u+1)*Math.exp(-u*n.q[2])+.34*v*Math.exp(-u*230))}});return I.norm(o,1),I.drive(o,1.7+t*.5),I.norm(o,.75)}for(let i of["A","B","C"])for(let t=0;t<3;t++)cr["eng"+i+t]=e=>ex(i,t,e);var df={flats:{bpm:148,key:2,sc:[0,2,4,5,7,9,10],ch:[0,0,5,3],seed:11},ridge:{bpm:154,key:7,sc:[0,2,4,6,7,9,11],ch:[0,4,1,5],seed:23},bazaar:{bpm:142,key:9,sc:[0,2,3,5,7,8,11],ch:[0,0,3,4],seed:37},causeway:{bpm:160,key:4,sc:[0,2,3,5,7,8,10],ch:[0,5,2,6],seed:41},pass:{bpm:156,key:4,sc:[0,1,4,5,7,8,10],ch:[0,1,0,6],seed:53},menu:{bpm:112,key:9,sc:[0,2,3,5,7,9,10],ch:[0,3,5,4],seed:5,soft:1}};function nx(i){let t=tx(i.seed),e=()=>{let d=4+(t()*4|0),p=[];for(let g=0;g<16;g++)(g%4===0?t()<.8:g%2===0?t()<.62:t()<.16)?(d=Pe(d+[-2,-1,-1,0,1,1,2,3][t()*8|0],1,11),p.push(d)):p.push(null);return p},n=e(),s=e(),r=e(),a=n.slice();for(let d=10;d<16;d++)a[d]=d===12?7:null;let o=[n,s,n,a],l=[r,s,r,a],c=d=>i.sc[(d%7+7)%7]+12*Math.floor(d/7),h=Array.from({length:16},(d,p)=>p%4===0?1:p%2===0?t()<.6?1:0:t()<.3?1:0),f=Array.from({length:16},(d,p)=>t()<(p%2?.35:.55)?t()<.6?"skinHi":"skinLo":null);return(d,p)=>{let g=(d>>3)%4,v=d%8,m=i.ch[d%4],u=i.key+c(m),b=[],x=i.soft,y=v===7&&p>=8,M=(T,C,S)=>b.push([T,C,S]);x?p%8===0&&M("kick",0,.5):((p%8===0||p===10&&g!==2||y&&p%4===2)&&M("kick",0,.95),(p%8===4||y&&p>11)&&M("snare",0,.6),p%2===0&&M("hat",0,p%4===2?.3:.18)),f[p]&&M(f[p],0,x?.38:.5),g===2&&!x&&p%3===0&&M("skinLo",0,.4),h[p]&&M("bass",u-(u>7?12:0),.62),x?p%4===2&&M("chug",u+12,.1):g===1||g===3?(p===0&&M("power",u,.3),p===8&&M("power",i.key+c(m+(d%2?4:0))-(m>3?12:0),.22)):(h[p]||p%2===0)&&M("chug",u,p%4===0?.3:.19);let E=(g===3?l:o)[d%4][p];return E!==null&&(g!==0||v>=4||x)&&M("lead",i.key+c(E+(m%2?1:0))-12-(i.key>6?12:0),x?.16:.24),b}}cr.surf=i=>{let t=I.noise(I.buf(7),i);I.lp(t,1500),I.hp(t,90);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=.25+.75*Math.pow(Math.sin(n*Math.PI),2)}return I.norm(I.loop(t,.5),.6)};Object.assign(df,{sunset:{bpm:150,key:2,sc:[0,2,4,5,7,9,10],ch:[0,5,3,4],seed:71},cliffs:{bpm:156,key:7,sc:[0,2,3,5,7,9,10],ch:[0,6,3,4],seed:88},lamps:{bpm:144,key:9,sc:[0,1,4,5,7,8,10],ch:[0,1,6,0],seed:19}});var vo=class{constructor(){this.data={},this.sfx=1,this.mus=.7,this.L=Object.keys(cr).filter(t=>!/^(rainl|siren|thunder)$/.test(t))}gen(){for(let t of this.L)this.data[t]||=cr[t](Ol(77+t.length*31+t.charCodeAt(0)))}genSoon(){let t=[...this.L],e=()=>{let n=t.shift();n&&(this.data[n]||=cr[n](Ol(77+n.length*31+n.charCodeAt(0))),setTimeout(e,30))};setTimeout(e,300)}start(){if(this.x){this.x.state!=="running"&&this.x.resume?.()?.catch?.(()=>{});return}let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(t)try{let e=this.x=new t({latencyHint:"interactive"});this.gen(),this.b={};for(let l of this.L){let c=e.createBuffer(1,this.data[l].length,_e);c.getChannelData(0).set(this.data[l]),this.b[l]=c,this.data[l]=null}let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(e.destination),this.gS=e.createGain(),this.gM=e.createGain(),this.gS.connect(n),this.gM.connect(n),this.duck=e.createGain(),this.duck.connect(this.gM),this.vol();let s=this.cv=e.createConvolver(),r=Math.round(e.sampleRate*1.3),a=e.createBuffer(2,r,e.sampleRate);for(let l=0;l<2;l++){let c=a.getChannelData(l),h=0;for(let f=0;f<r;f++){let d=f/r;h+=(Math.random()*2-1-h)*(.7-.55*d),c[f]=h*Math.pow(1-d,3)*Math.min(1,f/300)}}s.buffer=a,this.wet=e.createGain(),this.wet.gain.value=.3,s.connect(this.wet),this.wet.connect(this.gS);let o=(l,c=this.gS,h)=>{let f=e.createBufferSource(),d=e.createGain();f.buffer=this.b[l],f.loop=!0,d.gain.value=0,f.connect(d);let p={s:f,g:d};return h&&e.createStereoPanner?(p.p=e.createStereoPanner(),d.connect(p.p),p.p.connect(c)):d.connect(c),f.start(),p};this.muf=e.createBiquadFilter(),this.muf.type="lowpass",this.muf.Q.value=.8,this.eg=e.createGain(),this.muf.connect(this.eg),this.eg.connect(this.gS),this.eg.connect(s),this.eng={};for(let l of["A","B","C"])this.eng[l]=[0,1,2].map(c=>o("eng"+l+c,this.muf));this.hs=o("hiss"),this.wn=o("wind"),this.wh=o("whine"),this.sf=o("surf"),this.sk=o("skid"),this.gd=o("grind"),this.riv=[o("engB1",this.gS,1),o("engC1",this.gS,1),o("engA1",this.gS,1)],this.timer=setInterval(()=>this.tick(),40)}catch{this.x=null}}vol(){this.x&&(this.set(this.gS.gain,this.sfx*.8,.03),this.set(this.gM.gain,this.mus*.5,.03))}hush(t){this.x&&(t?this.x.suspend():this.x.resume())?.catch?.(()=>{})}set(t,e,n=.05){t.setTargetAtTime(e,this.x.currentTime,n)}tune(t){this.tk!==t&&(this.tk=t,this.T=df[t],this.comp=this.T&&nx(this.T),this.bar=this.st=this.nx=0)}tick(){if(!this.x||!this.comp||this.x.state!=="running")return;let t=this.x,e=60/this.T.bpm/4;for(this.nx<t.currentTime&&(this.nx=t.currentTime+.06);this.nx<t.currentTime+.22;){if(this.mus>0)for(let[n,s,r]of this.comp(this.bar,this.st))this.play(n,r,Math.pow(2,s/12)*(n==="hat"?.96+Math.random()*.08:1),n==="lead"?.18:n==="chug"||n==="power"?-.2:n==="skinHi"?.3:0,this.nx,this.duck);this.nx+=e,++this.st===16&&(this.st=0,this.bar++)}}play(t,e=1,n=1,s=0,r=0,a){let o=this.x;if(!o||!this.b[t]||e<.01)return;let l=o.createBufferSource(),c=o.createGain();if(l.buffer=this.b[t],l.playbackRate.value=n,c.gain.value=e,l.connect(c),s&&o.createStereoPanner){let h=o.createStereoPanner();h.pan.value=Pe(s,-1,1),c.connect(h),h.connect(a||this.gS)}else c.connect(a||this.gS);!a&&"hit smash crash thud clang pop horn land".includes(t)&&c.connect(this.cv),l.start(r)}ride(t,e,n,s={}){if(!this.x)return;let r=this.x,a=t.v,o=a/82,l=s.eng||"B",c=ff[l],h=!!t.down,f=n&&!h,d=t.air?.25:Pe(.35+t.aL*.05,.12,1),p=t.cut>0?.25:1,g=Pe(t.rpm+(t.boost?.06:0)+(t.air?.15:0),0,1.15),v=uf(c.rng[0],c.rng[1],g),m=this.ld=jv(this.ld??.4,d,10,e);if(this.rpm=g,f&&this.pl>.5&&d<.25&&g>.55)for(let x=0;x<3;x++)this.play("pop",.2,.8+Math.random()*.5,0,r.currentTime+.05+x*.07+Math.random()*.04);this.pl=d;for(let x in this.eng)this.eng[x].forEach((y,M)=>{let E=0;if(x===l){let T=Math.log2(v/Bl[M]);E=Math.max(0,1-Math.abs(T)/1.25),(M===0&&T<0||M===2&&T>0)&&(E=1),E=Math.sqrt(E),this.set(y.s.playbackRate,Pe(v/Bl[M],.3,3),.03)}this.set(y.g.gain,E,.03)});this.set(this.muf.frequency,(500+2600*g)*(.55+1.5*m)*(t.boost?1.6:1),.04),this.set(this.eg.gain,f?(.2+.26*m+.07*g)*p*c.k*.92:h&&n?.08:0,.025),this.set(this.wh.s.playbackRate,.35+g*1.9+o,.04),this.set(this.wh.g.gain,f?.015+.04*o*(l==="C"?1.5:.8):0),this.set(this.wn.g.gain,n?Math.pow(o,1.8)*.62*(t.air?1.5:1):0,.12),this.set(this.wn.s.playbackRate,.7+o*.8),this.set(this.hs.g.gain,f&&!t.air?.12*Math.min(1,a/40)*(s.wet??.8):0,.08),this.set(this.hs.s.playbackRate,.6+o),this.set(this.sf.g.gain,s.sea??.3,.3);let u=f&&!t.air?Pe(Math.max((Math.abs(t.beta)-.09)*1.4,t.kap*.3-.06,t.lock>.6&&t.brk>.5&&Math.abs(t.beta)>.04?.16:0),0,.28):0;this.set(this.sk.g.gain,u*Math.min(1,a/10),.04),this.set(this.sk.s.playbackRate,.74+o*.5,.05),this.set(this.gd.g.gain,n?h?Pe(a/14,0,1)*.34:t.rub*.22:0,.04),this.set(this.gd.s.playbackRate,.7+o*.6),this.set(this.wet.gain,s.town?.42:.2,.3),this.set(this.duck.gain,n?h?.4:.75:1,.2);let b=(s.others||[]).map(x=>[Math.abs(x.s-t.s)+Math.abs(x.y-t.y),x]).filter(x=>x[0]<38).sort((x,y)=>x[0]-y[0]);this.riv.forEach((x,y)=>{let M=b[y],E=M?.[1];if(this.set(x.g.gain,n&&M?.24*Math.pow(1-M[0]/38,1.5):0,.08),E){let T=1+Pe((E.s>t.s?a-E.v:E.v-a)/340,-.12,.12);this.set(x.s.playbackRate,(.7+E.b.rpm*.8)*T,.08),x.p&&this.set(x.p.pan,Pe((E.y-t.y)*.3,-.85,.85),.08)}})}quiet(){if(this.x)for(let t of[...Object.values(this.eng).flat(),this.hs,this.wn,this.wh,this.sk,this.gd,...this.riv])this.set(t.g.gain,0,.08)}event(t,e){if(!this.x)return;let n=.92+Math.random()*.16,s=t.u||0,r=t.r,a=!r||r.isP,o=h=>!h||!e?1:Pe(1-Math.abs(h.s-e.s)/70,0,1),l=o(r),c=h=>h&&e?Pe((h.y-e.y)*.25,-.8,.8):0;switch(t.type){case"fall":t.why==="slide"?this.play("scrape",.7*l,.8*n,c(r)):t.why==="ko"?this.play("crash",.5*l,n,c(r)):this.play("smash",(a?.95:.7)*l,n,c(r)),this.play("thud",.5*l,.8,c(r),this.x.currentTime+.12);break;case"clank":this.play("scrape",Pe(s/9,.1,.6)*l,.7*n),this.play("thud",Pe(s/9,.1,.5)*l,1.3*n);break;case"thud":this.play("thud",Pe(s/7,.2,.8)*l,.75*n);break;case"knock":this.play("thud",Pe(s/5,.2,.8)*l,1.1*n),this.play("scrape",Pe(s/6,.15,.6)*l,n);break;case"kerb":case"drop":this.play("thud",(t.type==="kerb"?Pe(s/6,.3,.7):.3)*l,.7*n);break;case"scrape":this.play("scrape",Pe(s/5,.15,.6)*l,n);break;case"scuff":this.play("scrape",Pe(s/7,.08,.4)*l,.6*n);break;case"land":a&&t.w&&this.play("land",Pe(s/6,.2,.8),n);break;case"plant":a&&this.play("thud",Pe(s/4,.15,.5),.9*n);break;case"shift":a&&t.up&&Math.random()<.5&&this.play("pop",.2,.9+Math.random()*.3);break;case"swing":this.play("swing",.45*l,n,c(r));break;case"hit":{let h=o(t.T)*(r.isP||t.T.isP?1:.4);this.play("hit",h,t.kind==="kick"?.78*n:n,c(t.T)),t.cnt&&this.play("clang",.5,1.5),h>.6&&this.duck.gain.setTargetAtTime(.45,this.x.currentTime,.01);break}case"bump":this.play("scrape",Pe(s/8,.1,.4),1.1*n,(t.side||0)*.4),this.play("thud",Pe(s/7,.1,.5),1.2*n);break;case"near":this.play("whoosh",.9,n,t.side*.7);break;case"honk":this.play("horn",.4,t.c.k==="bus"||t.c.k==="truck"?.7:t.c.k==="auto"||t.c.k==="scoot"?1.45:1.05,c({s:0,y:t.c.x}));break;case"cash":t.big&&this.play("cash",.8);break;case"ko":this.play("cash",.8);break;case"count":this.play("beep",.7);break;case"go":this.play("go",.8);break;case"finish":this.play("go",.8,.75);break;case"boost":a&&this.play("whoosh",.5,.7);break;case"ui":this.play(t.k||"hat",t.g||.5,t.p||1);break}}};var An=(i,t,e,n,s,r,a)=>({shirt:i,jeans:t,helmet:e,accent:n,paint:s,paint2:r,skin:a}),pf=[{id:"thatha",name:"Thatha Thunder",trait:"brawler",skill:.985,aggro:.8,line:"Have you eaten? Have some steel.",look:An(["#a81224","#f2b51d",1],"#23262e","#f2b51d","#a81224","#a81224","#f2b51d",.9)},{id:"colonel",name:"Colonel Kudai",trait:"blocker",skill:.995,aggro:.5,line:"This lane is reserved. So is the next one.",look:An(["#3d5226","#e2d6ac",5],"#5a5034","#3d5226","#e2d6ac","#3f5a2a","#e2d6ac",.8)},{id:"idli",name:"Idli",trait:"pair",skill:.99,aggro:.7,line:"I go left.",look:An(["#f3f1ea","#1f7a48",0],"#39424f","#f3f1ea","#1f9a58","#f0ede4","#1f7a48",.7)},{id:"vada",name:"Vada",trait:"pair",skill:.985,aggro:.7,line:"I go right.",look:An(["#e8641a","#fff0d8",2],"#39302a","#e8641a","#fff0d8","#e8641a","#4a2413",.7)},{id:"decibel",name:"DJ Decibel",trait:"wild",skill:1.005,aggro:.45,line:"Can you hear this? You will.",look:An(["#4a1f9e","#2ce0e0",3],"#1c1535","#2ce0e0","#4a1f9e","#2ce0e0","#2b1a5e",.85)},{id:"filter",name:"Captain Filter",trait:"wild",skill:1.01,aggro:.6,line:"Four cups in. I can see sounds.",look:An(["#f4c81a","#17181b",2],"#2a2522","#17181b","#f4c81a","#f4c81a","#17181b",.8)},{id:"goli",name:"Goli Soda",trait:"brawler",skill:1,aggro:.85,line:"Small bottle. Big pop.",look:An(["#0fa08e","#e9fff8",4],"#18323a","#0fa08e","#e9fff8","#12b09a","#115a4a",.75)},{id:"hairpin",name:"Hairpin Hari",trait:"runner",skill:1.03,aggro:.25,line:"Fight whoever you like. I will be at the finish.",look:An(["#121217","#f0266f",3],"#14131a","#f0266f","#121217","#f0266f","#14131a",.85)}],hn=[{id:"kili",name:"Kili",note:"Good at everything, scared of nothing.",fist:1,tough:1,light:1,nerve:1,look:An(["#2f5f5c","#f1e4c4"],"#2b4470","#efe6d2","#a02430","#7d1016","#cdb48a",1)},{id:"surya",name:"Surya Sambar",note:"Hits like a temple bell.",fist:1.35,tough:1.05,light:.9,nerve:.95,look:An(["#d9480f","#ffd27a",1],"#3a2430","#ffd27a","#d9480f","#b8501a","#f4e4c0",.9)},{id:"bala",name:"Bala Bulldozer",note:"Falls rarely. Apologises never.",fist:1.12,tough:1.4,light:.84,nerve:.9,look:An(["#1d2c44","#d8b24a",5],"#26241f","#1d2c44","#d8a020","#2a3a48","#d8a020",.75)},{id:"mani",name:"Mani Minnal",note:"Gone before the mirror shows it.",fist:.85,tough:.9,light:1.18,nerve:1.1,look:An(["#c22a86","#ffffff",0],"#241c3a","#f2f0f4","#e0409a","#7a1a6a","#f2c0e0",.85)},{id:"tea",name:"Tea Kadai Raja",note:"Runs on boost and hot tea.",fist:.95,tough:.95,light:1.02,nerve:1.4,look:An(["#5f8a1e","#f7ecc4",2],"#4a3a26","#5f8a1e","#f7ecc4","#3c5a1e","#efe0b0",.8)}],un=[{id:"kaapi",eng:"A",name:"Kaapi 350",note:"Smells of coffee. Steers like a dream.",top:54,acc:1,han:1.05,tough:1,price:0},{id:"murukku",eng:"B",paint:"#b8450f",paint2:"#17181b",fin:{gold:"#2a2a2c"},name:"Murukku 400",note:"Crunchy, twisty, first off the line.",top:53.3,acc:1.24,han:1.02,tough:1,price:4e3},{id:"puyal",eng:"B",paint:"#0a4d58",paint2:"#e6d6b4",fin:{leather:"#6a3a1c"},name:"Puyal 500",note:"A small cyclone with a seat.",top:55.2,acc:1.04,han:1.1,tough:1.05,price:9e3},{id:"idi",eng:"A",paint:"#0e0f12",paint2:"#b57a12",fin:{chrome:"#26262a",alu:"#2c2d31"},name:"Idi 650",note:"Heavy as thunder. Shrugs off punches.",top:56,acc:1.04,han:.88,tough:.68,price:16e3},{id:"minnal",eng:"C",paint:"#d9d6cb",paint2:"#c8102e",fin:{gold:"#c8102e"},name:"Minnal 750",note:"You will arrive before the sound does.",top:57,acc:1.12,han:.96,tough:1.22,price:28e3}],lr=[{id:"easy",name:"Easy",note:"The pack stays with you but tires at the end. Fall three times and you can still win.",pace:44.6,dash:.87,dashV:46,keep:51.5,wait:.84,spread:1.15,block:.1,slip:.9,hurt:.6,aggro:.6,hunters:1,traffic:.7,wreck:7,purse:.7},{id:"normal",name:"Normal",note:"They ride well, stay close and fight for every place. A fall or two can be won back.",pace:47,dash:.84,dashV:50,keep:52.2,wait:.91,spread:1,block:.3,slip:.4,hurt:.9,aggro:.9,hunters:2,traffic:.9,wreck:10,purse:1},{id:"hard",name:"Hard",note:"They hardly ever get it wrong, block you, hit back and remember.",pace:48.6,dash:.8,dashV:50.9,keep:53,wait:.92,spread:.85,block:.55,slip:.15,hurt:1.35,aggro:1.45,hunters:3,traffic:1.05,wreck:13,purse:1.6}],hr={hatch:{hw:.9,hl:1.88,h:1.6,v:17,w:3},auto:{hw:.72,hl:1.4,h:1.75,v:11.5,w:3},bus:{hw:1.28,hl:4.28,h:3.4,v:14,w:1.1},van:{hw:.86,hl:1.67,h:2,v:15.5,w:1.6},truck:{hw:.9,hl:1.92,h:1.8,v:14.5,w:1.6},scoot:{hw:.34,hl:.92,h:1.3,v:12,w:2}};var zt=1/120,Rn=i=>i<0?-1:1,zl=Object.keys(hr),ix=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},sx={...Qe[0],n:"Pack",help:.95,edge:1,on:.2,up:5,slide:.3},mf=[["#8c1c1a",.1],["#d8d4c8",0],["#22405c",0],["#c89a2a",0],["#2c5c46",0],["#59585c",0],["#e8e4d8",0],["#7a3a1c",0],["#1c1d22",0],["#5b7f94",0]].map(([i])=>[1,3,5].map(t=>{let e=parseInt(i.slice(t,t+2),16)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4})),xo=class{constructor(t,e,n,s,r){Object.assign(this,{R:t,i:e,def:n,spec:s,isP:!!r}),this.b=new zi,this.b.feel=r?this.b.feel:{...sx},this.act=null,this.reset(0,0,0)}reset(t,e,n){this.b.reset(t,e,n),Object.assign(this,{grip:100,atk:null,cd:0,hitT:9,hitDir:0,ghost:0,nerve:.35,fin:0,place:0,ko:0,falls:0,tele:0,lastBy:null,lastT:-9,combo:0,push:0,wpn:null,downT:0,draft:0,wh:0})}get riding(){return!this.b.down}get s(){return this.b.s}get y(){return this.b.y}get v(){return this.b.v}},ur=class{constructor(t){this.o=t,this.w=t.world||null,this.w&&(t.solids||=c=>this.w.solids(c)),this.L=lr[t.level??1];let e=this.L,n=this.rnd=ix((t.seed||1)*7919+13);this.route=ee.r,this.ev=[],this.t=0,this.clock=0,this.phase="grid",this.count=3.6,this.cash=0,this.cond=100,this.kos=0,this.near=0,this.combo=0,this.comboT=0,this.acc=0,this.live=[],this.grudge=t.grudge||{},this.log={rivalFalls:0,by:{}};let s=t.rider||hn[0],r=t.bike||un[0],a=this.P=new xo(this,0,{id:"you",name:"You",trait:"you"},{top:r.top,pull:r.acc,han:r.han*s.light,tough:r.tough/s.tough,fist:s.fist,nerve:s.nerve},!0);t.ride&&(a.b=t.ride),a.reset(0,0,0),a.b.top=a.spec.top,a.b.pull=a.spec.pull,a.b.han=a.spec.han,this.all=[a],pf.forEach((c,h)=>{let f=.985+n()*.03,d=new xo(this,h+1,c,{top:e.pace*(1+(r.top-54)/54*.55)*c.skill*f,pull:1.02,han:1.05,tough:1,fist:1,nerve:1});d.b.pull=1.02,d.b.han=1.05,d.gr=Math.min(1,(this.grudge[c.id]||0)*.34),this.all.push(d)});let o=this.route.start,l=[1,4,2,0,5,3,8,7];[a,...this.all.slice(1)].forEach((c,h)=>{let f=c===a?6:l[h-1],d=[-3.6,-.6,2.4][f%3];c.reset(o-5-(f/3|0)*6.2-f%3*1.5,d,0),c.b.near=t.ride?.near||c.b.near,c.b.live=this.live,t.solids&&(c.b.near=t.solids),c.ai={tgt:d,plan:n()*.1,cd:2+n()*3,side:1,mood:3+n()*7,hunt:null,pref:-4.2+n()*4.4,wob:n()*9,slipT:14+n()*30,slip:0,blind:0},c.ai&&h&&(c.form=(n()-.5)*.016)}),this.all.slice(1).map(h=>[h.def.skill+(h.form||0)*2,h]).sort((h,f)=>f[0]-h[0]).forEach(([,h],f)=>{h.ai.spot=[24,10,40,-3,58,84,-16,30][f]*e.spread,h.ai.sway=[22,18,24,20,26,30,26,24][f]*e.spread}),a.b.ghost=0,this.cars=Array.from({length:34},()=>({on:!1,x:1e6,s:1e6,R:0,c:1,n:0,a:1,b:1,h:1.6,vx:0,vs:0,live:1})),this.nextA=60,this.nextB=40,this.hunters=0;for(let c=0;c<9;c++)this.put(c%3?1:-1,o+150+c*62+n()*30);this.w&&this.bind()}bind(){let t=this.w;for(let n of t.gangL)n.off=!0;let e=0;for(let n of this.all)if(!n.isP){let s=t.gangL[e]||t.addRider(n.b,n.def.look);s.b=n.b,s.off=!1,s.wk=0,s.fx=n,s.col=t.gang.look(n.def.look),n.act=s,e++}t.me.fx=this.P,t.me.wk=0,t.me.lh=t.me.lg=-1,t.fade=0,t.cs.f=t.cs.g=null,this.P.act=t.me,t.play=this,t.act=this.live}parked(t){let e=Math.floor(t/240),n=this.pk||=new Map;if(!n.has(e)){let s=[];if(this.o.solids)for(let r of this.o.solids(e*240+1)){let a=Math.abs(r.a*r.c)+Math.abs(r.b*r.n),o=Math.abs(r.a*r.n)+Math.abs(r.b*r.c);Math.abs(r.x)-a<5.5&&s.push({s:e*240+r.s,x:r.x,a,b:o,vs:0,dir:0,still:1})}n.set(e,s),n.size>60&&n.delete(n.keys().next().value)}return n.get(e)}ahead(t){let e=this.parked(t);return t%240>60&&t>0?this.live.concat(e,this.parked(t+240)):this.live.concat(e)}emit(t,e){this.ev.push({type:t,...e})}order(){return this.all.filter(t=>!t.cop).sort((t,e)=>t.fin&&e.fin?t.fin-e.fin:t.fin?-1:e.fin?1:e.s-t.s)}addCash(t,e,n){this.phase==="race"&&(this.cash+=t,this.emit("cash",{n:t,why:e,big:n}))}addNerve(t,e){t.nerve=J(t.nerve+e*t.spec.nerve,0,1)}update(t,e){for(this.c=t,this.acc+=Math.min(e,.1);this.acc>=zt;)this.acc-=zt,this.step(t);if(this.w)for(let n of this.all)!n.isP&&n.b.down&&(n.act.ds<420||n.act.wk?n.act.tumble(e):n.b.v=0);return this.sync(this.acc),this.acc/zt}sync(t){let e=this.w;if(e)for(let n of this.live)n.z=e.Z-(n.s+n.vs*t)+0,n.y=-.15}step(t){this.t+=zt;let e=this.P;this.pace=he(this.pace??this.L.pace,e.riding?Math.max(e.v,this.L.pace*.93):this.L.pace*.97,.5,zt);for(let n of this.all)n.b.save();if(this.phase==="grid"){let n=Math.ceil(this.count);this.count-=zt;let s=Math.ceil(this.count);s!==n&&s<=3&&s>0&&this.emit("count",{n:s}),this.traffic();for(let r of this.all){let a={steer:0,thr:0,brk:1};r.b.t+=zt,r.b.rpm=he(r.b.rpm,r.isP?t.thr?.75:.12:.35+.3*Math.sin(this.t*5+r.i*2),9,zt)}this.count<=0&&(this.phase="race",this.clock=0,this.emit("go",{}));return}this.clock+=zt,this.spawn(),this.traffic(),this.hunters=0;for(let n of this.all)n.ai&&n.ai.hunt===e&&n.riding&&Math.abs(n.s-e.s)<40&&this.hunters++;for(let n of this.all){if(n.hitT+=zt,n.cd-=zt,n.tele=Math.max(0,n.tele-zt),n.ghost>0&&(n.ghost-=zt),n.b.ghost=n.ghost,n.b.live=n.ghost>0?rx:this.live,n.b.down){this.fallen(n),n.b.step(t);continue}let s=n.isP&&this.phase!=="done"&&!this.auto?t:this.think(n);this.ride(n,s)}this.contacts(),this.comboT>0&&(this.comboT-=zt)<=0&&(this.combo=0);for(let n of this.all)!n.fin&&n.s>=this.route.end&&!n.cop&&(n.fin=this.clock,n.isP&&(n.place=this.order().indexOf(n)+1,this.phase="done",this.emit("finish",{place:n.place})))}ride(t,e){let n=t.b,s=this.q||={},r=e.boost&&t.nerve>.02&&!n.side;t.isP?r&&(t.nerve=Math.max(0,t.nerve-zt*.3)):r=e.boost;let a=t.atk?.tgt;Object.assign(s,{steer:a&&t.atk.p<.5&&t.atk.steer!==void 0&&Math.abs(a.s-n.s)<5&&(!t.isP||Math.abs(e.steer)<.05||e.steer*(a.y-n.y)>0)?t.atk.steer:e.steer,thr:e.thr,brk:e.brk,boost:r}),t.push>0?(t.push-=zt,n.pull=t.spec.pull*1.55):n.pull=t.spec.pull,n.top=t.isP?t.spec.top*(t.draft>.5?1.05:1):t.vT||t.spec.top,r&&!t.bst&&this.emit("boost",{r:t}),t.bst=r,n.step(s);for(let o of n.ev)o.r=t,o.type==="fall"?this.fell(t,o):o.type==="land"&&t.isP&&o.w&&n.airT0>.45?(this.addCash(Math.round(n.airT0*8)*10,"Air"),this.addNerve(t,.14)):o.type==="knock"&&(this.hurt(t,J(o.u*2.2,3,12),null,0),o.k&&hr[o.k]&&this.emit("scrape",{r:t})),this.ev.push(o);n.ev.length=0,n.air&&(n.airT0=n.airT),t.isP&&(n.pitch>.16&&this.phase==="race"?(t.wh+=zt,t.wh>.35&&this.addNerve(t,zt*.06)):(t.wh>1&&this.addCash(Math.round(t.wh*4)*10,"Wheelie"),t.wh=0),n.d>.5&&n.v>28&&this.addNerve(t,zt*.035)),t.hitT>2.4&&(t.grip=Math.min(100,t.grip+zt*(t.isP?9:5))),this.fight(t,e)}fight(t,e){let n=t.atk,s=t.b;if(n){n.t+=zt,n.p=n.t/n.dur;let r=n.tgt;if(r&&r.riding&&n.p<.5){let a=r.y-s.y,o=r.s-s.s,l=1.02;Math.abs(o)<5&&Math.abs(a)<3.4&&(s.vx+=J((a-Rn(a)*l)*2,-1,1)*zt*6,n.steer=J(((a-Rn(a)*l)*5-(s.v*Math.sin(s.psi)-r.b.v*Math.sin(r.b.psi))*2.4)/(s.feel.turn*s.han),-1,1),s.v=Math.max(0,s.v+J(r.v-s.v+o*1.6,-9,9)*zt*4.5))}!n.done&&n.p>=.42&&(n.done=!0,this.strike(t,n)),n.p>=1&&(t.atk=null)}else if(e.atk&&t.cd<=0){let r=this.pick(t),a=e.atk==="kick"?"kick":"punch",o=r?Rn(r.y-s.y):Math.abs(s.inp)>.2?Rn(s.inp):t.side||1,l=a==="punch"?.4:.5;t.isP||(l=Math.max(.6,l*1.5)/(1+(this.L.aggro-1)*.3)),t.side=o,t.atk={type:a,side:o,t:0,p:0,dur:l,tgt:r,done:!1},t.cd=l+(t.isP?.05:.2),t.isP||(t.tele=l*.42),this.emit("swing",{r:t,kind:a})}}pick(t){let e=null,n=1e9;for(let s of this.all)if(s!==t&&s.riding&&!(s.ghost>.4)){let r=Math.abs(s.s-t.s),a=Math.abs(s.y-t.y);r<5&&a<3.4&&r+a*.8<n&&(n=r+a*.8,e=s)}return e}strike(t,e){let n=e.type==="kick"?1.75:1.6,s=null,r=9;for(let l of this.all)if(l!==t&&l.riding&&l.ghost<=0){let c=Math.abs(l.s-t.s),h=(l.y-t.y)*e.side;c<1.7&&h>.1&&h<n&&c+h<r&&(r=c+h,s=l)}if(!s)return;let a=s.atk&&s.atk.p<.42&&!s.atk.done,o=(e.type==="punch"?21:14)*t.spec.fist;t.isP||(o*=s.isP?.62*this.L.hurt:.34),a&&(o*=1.6,s.atk=null,s.cd=.7),o*=s.spec.tough,s.b.shove(e.side*(e.type==="kick"?7.2:2.6)*(s.isP?.8:1),(t.s-s.s)*.3,e.type==="kick"?.55:1.3),t.b.vx-=e.side*(e.type==="kick"?1.3:.5),s.hitDir=e.side,s.b.v*=.985,this.hurt(s,o,t,e.side),this.emit("hit",{r:t,T:s,kind:e.type,cnt:a,side:e.side,dmg:o}),t.isP&&(this.combo++,this.comboT=3.5,this.addNerve(t,a?.16:.08),a&&this.addCash(60,"Counter"),s.ai&&(s.ai.hunt=this.rnd()<.7*this.L.aggro&&s.def.trait!=="runner"?t:s.ai.hunt,s.ai.mood=5))}hurt(t,e,n,s){if(!t.b.down&&(t.grip-=e,t.hitT=0,n&&(t.lastBy=n,t.lastT=this.t),t.grip<=0)){let r=t.b;r.ev.push(),r.fall(n?"ko":"spill",r.v*Math.sin(r.psi)+r.vx,r.v*Math.cos(r.psi),[s||Rn(r.lean),0],4),this.fell(t,{type:"fall",why:n?"ko":"spill"}),this.ev.push({type:"fall",why:"ko",r:t}),r.ev.length=0}}fell(t,e){let n=t.lastBy&&this.t-t.lastT<2.4?t.lastBy:null;t.falls++,t.atk=null,t.grip=0,t.fallV=t.b.v,t.downS=t.s,this.log.by[e.why]=(this.log.by[e.why]||0)+(t.isP?0:1),t.isP||this.log.rivalFalls++;let s=t.b.hitO;s&&s.live&&(s.stop=2.2,s.rollV=(s.rollV||0)+Rn(s.x-t.y)*.5,s.pitV=(s.pitV||0)-.5),t.b.hitO=null,t.isP&&(this.combo=0,this.cond-=this.L.wreck*(.6+.4*J(t.fallV/50,0,1))*J(t.spec.tough,.7,1.1),this.cond<=0&&(this.cond=0,this.phase==="race"&&(this.phase="lost",this.lost="wreck",this.emit("lost",{kind:"wreck"})))),n&&n.isP&&n!==t&&(this.kos++,n.ko++,this.addNerve(n,.35),this.addCash(250+(this.combo>2?100:0),t.def.name+" down",1),this.emit("ko",{T:t})),t.lastBy=null}fallen(t){let e=t.b.down;if(t.downT=e.t,t.isP){!this.w&&e.t>(this.c?.thr?2.3:3.2)&&this.back(t.downS+t.fallV*1.15);return}t.act?.wk||(t.b.s=Math.min(t.b.s,t.downS+t.fallV*1.2*(1-Math.exp(-e.t*1.6))));let n=this.P,s=t.s>n.s-6&&t.s<n.s+130&&this.w,r=t.need||=3.2+this.rnd()*2.4;if(e.t>r&&(!s||e.t>r+5)){let a=t.act?.wk?this.w.Z-t.act.body.p[0].z:t.downS+t.fallV*1.1;t.need=0,this.up(t,a,13)}}get canStand(){let t=this.P.b.down,e=this.w?.me;return this.phase!=="lost"&&t&&t.t>1.3&&(this.c?.thr&&t.t>1.5||e?.lying)}back(t){this.up(this.P,t+2,15),this.emit("up",{r:this.P})}up(t,e,n){let s=J(t.act?.wk?t.act.body.p[0].x:t.b.y,-4.6,4.6),r=1e9;if(this.phase==="grid")return;for(let o of[s,-3.6,-.9,1.2,3.8]){let l=Math.abs(o-s)*.4+(o>0?1.5:0);for(let c of this.ahead(e))c.s>e-14&&c.s<e+60&&Math.abs(c.x-o)<c.a+.8&&(l+=20);l<r&&(r=l,t.upY=o)}t.act&&(t.act.wk=0,t.act.lh=t.act.lg=-1);let a=t.b.feel;t.b.reset(Math.max(e,this.route.start-30),t.upY,n),t.b.feel=a,t.grip=t.isP?100:78,t.ghost=t.isP?2.2:1.6,t.push=t.isP?3.2:2,t.hitT=9,t.atk=null,t.ai&&(t.ai.tgt=t.upY,t.ai.hunt=null,t.ai.blind=0)}lane(t,e,n,s){let r=this.route.zone(t);return-e*(n?r===4||r===0&&e>0?3.82-s:3.75:1.55)}put(t,e){let n=this.cars.find(d=>!d.on),s=this.route.zone(e);if(!n||e>this.route.total-80)return;let r=this.rnd()*zl.reduce((d,p)=>d+hr[p].w,0),a=zl[0];for(let d of zl)if(r-=hr[d].w,r<=0){a=d;break}s===4&&a==="bus"&&(a="auto");let o=hr[a],l=this.rnd()<(a==="bus"||a==="auto"||a==="scoot"?.85:t<0?.72:.58),c=this.lane(e,t,l,o.hw);for(let d of this.live)if(Math.abs(d.s-e)<(d.dir===t?24:16)&&Rn(d.x)===Rn(c))return;let h=mf[this.rnd()*mf.length|0],f=o.v*(.88+this.rnd()*.26)*(s===4?.75:1);Object.assign(n,{on:!0,k:a,dir:t,s:e,x:c,x0:c,out:l,a:o.hw,b:o.hl,hw:o.hw,hl:o.hl,h:o.h,R:Math.hypot(o.hw,o.hl)+.4,vs:f*t,vx:0,v0:f,soft:a==="scoot"?1:0,yaw:t>0?0:Math.PI,spin:0,brk:0,lamp:1,pitch:0,roll:0,heave:0,pitV:0,rollV:0,steer:0,c:a==="auto"?[.8,.52,.02]:h,c2:a==="auto"?[.01,.15,.04]:a==="bus"?[.75,.68,.5]:h,stop:0,honk:0,close:0,ph:this.rnd()*9}),this.live.push(n)}spawn(){let t=this.P,e=this.L.traffic,n=this.route.zone(t.s+480);this.nextA-=Math.max(0,t.v-14)*zt,this.nextB-=(t.v+14)*zt;let s=t.s+500+this.rnd()*60,r=n===3?1.25:1;this.nextA<=0&&(this.put(1,s),this.nextA=Ft(75,200,this.rnd())/e*r),this.nextB<=0&&(this.put(-1,s),this.nextB=Ft(130,340,this.rnd())/e*r)}traffic(){let t=this.P,e=this.live;for(let n=e.length-1;n>=0;n--){let s=e[n];if(s.s<t.s-110||s.s>t.s+720){s.on=!1,e.splice(n,1);continue}let r=s.v0;s.stop>0&&(s.stop-=zt,r=Math.min(r,3));for(let d of e)if(d!==s&&d.dir===s.dir&&Math.abs(d.x-s.x)<1.5){let p=(d.s-s.s)*s.dir-s.b-d.b;p>0&&p<16&&(r=Math.min(r,Math.abs(d.vs)*p/16))}for(let d of this.all){let p=(d.s-s.s)*s.dir-s.b;if(p>-1&&p<32&&Math.abs(d.y-s.x)<s.a+.7){let g=d.b.down?0:d.v*s.dir;g<r&&(r=Math.min(r,Math.max(0,g)+(p<5?0:p*.45)))}}let a=Math.abs(s.vs),o=a+J(r-a,-20*zt,4*zt),l=(o-a)/zt;s.vs=o*s.dir,s.s+=s.vs*zt,s.spin+=o*zt/.29,s.brk=he(s.brk,l<-3?1:0,12,zt),s.pitV+=((J(-l*.0022,-.02,.045)-s.pitch)*90-s.pitV*5)*zt,s.pitch+=s.pitV*zt,s.rollV+=((J(ln(s.s)*o*o*.012*s.dir,-.05,.05)+Math.sin(s.s*.13+s.ph)*.004-s.roll)*70-s.rollV*3.6)*zt,s.roll+=s.rollV*zt;let c=s.s-t.s;s.out&&(s.x0=this.lane(s.s+s.dir*12,s.dir,1,s.a));let h=s.x0+(s.k==="auto"?Math.sin(this.t*.7+s.ph)*.14:0);s.dir<0&&c>0&&c<70&&Math.abs(t.y-s.x)<1.7&&(h=Math.min(4.6,s.x0+.8),s.honk||(s.honk=1,this.emit("honk",{c:s})));let f=J((h-s.x)*1.4,-1.1,1.1);s.vx=he(s.vx,f,4,zt),s.x+=s.vx*zt,s.steer=J(s.vx/Math.max(o,4)*1.5*s.dir,-.4,.4),s.yaw=(s.dir>0?0:Math.PI)-s.vx/Math.max(o,6)*s.dir}}contacts(){let t=this.P,e=t.b;if(t.riding&&this.phase==="race"){let n=0;for(let s of this.live){let r=Math.abs(s.s-e.s),a=Math.abs(s.x-e.y);!s.close&&r<s.b+.8&&a<s.a+1.15&&Math.abs(e.v-s.vs)>17&&t.ghost<=0&&(s.close=1,this.near++,this.combo++,this.comboT=3.5,this.addNerve(t,s.dir<0?.15:.1),this.addCash(s.dir<0?40:25,"Close"),this.emit("near",{c:s,side:Rn(s.x-e.y)})),s.dir>0&&s.s-e.s>2&&s.s-e.s<20&&a<1.3&&(n=1)}for(let s of this.all)s!==t&&s.riding&&s.s-e.s>1.5&&s.s-e.s<13&&Math.abs(s.y-e.y)<1&&(n=1);t.draft=he(t.draft,n,2.5,zt),n&&this.addNerve(t,zt*.03)}for(let n=0;n<this.all.length;n++){let s=this.all[n];if(!(!s.riding||s.ghost>0))for(let r=n+1;r<this.all.length;r++){let a=this.all[r];if(!a.riding||a.ghost>0)continue;let o=a.s-s.s,l=a.y-s.y;if(Math.abs(o)>1.95||Math.abs(l)>.64)continue;let c=s.b,h=a.b;if(Math.abs(s.b.pr.s-a.b.pr.s)>=1.9){let[f,d]=o>0?[s,a]:[a,s],p=f.b.v-d.b.v;if(p>0){if(f.b.v-=p*.7,d.b.v+=p*.25,p>5&&(f.b.shake(.3),d.b.shake(.35),d.b.cfV+=.6),p>14){let g=f.isP||d.isP?1:.3;this.hurt(d,12*g,f,Rn(d.y-f.y)),this.hurt(f,9*g,null,0)}f.b.s=d.b.s-1.96,(f.isP||d.isP)&&this.emit("bump",{u:p})}}else{let f=Rn(l||1),d=(.65-Math.abs(l))/2,p=s.isP?.7:1,g=a.isP?.7:1,v=c.v*Math.sin(c.psi)+c.vx,m=h.v*Math.sin(h.psi)+h.vx,u=(v-m)*f;if(c.y-=d*f*p,h.y+=d*f*g,u>0&&(c.vx-=u*f*.62*p,h.vx+=u*f*.62*g,c.leanV-=u*f*.22,h.leanV+=u*f*.22,u>1.6&&(c.shake(u*.07),h.shake(u*.07),(s.isP||a.isP)&&this.emit("bump",{u,side:s.isP?f:-f}),u>3))){let b=s.isP||a.isP?1:.3;this.hurt(a,u*1.6*(s.isP?1:.6)*b,s,f),this.hurt(s,u*.8*b,null,-f)}}}}}think(t){let e=t.ai,n=this.P,s=t.b,r=this.L,a=e.c||={steer:0,thr:1,brk:0,atk:null,boost:!1};a.atk=null,a.boost=!1;let o=t.def.trait,l=n.s-s.s,c=t.isP;e.cd-=zt,e.mood-=zt;let h=t.spec.top,f=this.route.zone(s.s);if(!c&&this.phase==="race"){let u=(s.s-this.route.start)/this.route.len,b=Bt(r.dash-.04,r.dash+.04,u),x=n.spec.top*1.075,y=r.dashV*(.965+.035*t.def.skill+(t.form||0))*(1+(n.spec.top-54)/54*.6),M=e.spot+e.sway*Math.sin(this.clock*(.1+t.i*.008)+t.i*1.9),E=M+l,T=J(this.pace+J(E*.14,-8,8),r.pace*(r.wait-(e.spot<35?J((-l-70)*9e-4,0,.11):0)),Math.min(x,r.keep*(1+(n.spec.top-54)/54*.6)+J((l-8)*.12,0,7.5)));h=Ft(T,y+J((l-12)*.07,0,4.5)-J((-l-70)*.03,0,3.5),b),this.clock<8&&(h=Math.min(h,t.spec.top*(.9+this.clock*.0125))),h=Math.min(h,x)}if((this.phase==="done"||s.s>this.route.end)&&(h=s.s>this.route.end+90?0:Math.min(h,27)),!c&&this.phase==="race"&&(e.slip>0?e.slip-=zt:(e.slipT-=zt*r.slip*(o==="wild"?1.5:o==="runner"?.7:1))<=0&&(e.slipT=20+this.rnd()*40,e.slip=1.1+this.rnd()*1.3,e.kind=this.rnd()<.55?"blind":"wide",e.dir=Math.abs(ln(s.s+40))>.0012?-Rn(ln(s.s+40)):this.rnd()<.5?-1:1)),!c&&e.mood<=0){e.mood=3.5+this.rnd()*6;let u=t.def.aggro*r.aggro+(t.gr||0)*.5;if(e.hunt=o!=="runner"&&this.hunters<r.hunters+(o==="pair"?1:0)&&Math.abs(l)<60&&n.riding&&n.ghost<=0&&this.clock>9&&this.rnd()<u?n:null,!e.hunt&&this.rnd()<.22*t.def.aggro){let b=this.all.find(x=>x!==t&&!x.isP&&x.riding&&Math.abs(x.s-s.s)<22);b&&(e.hunt=b)}e.side=this.rnd()<.5?1:-1,t.def.id==="idli"&&(e.side=1),t.def.id==="vada"&&(e.side=-1),e.pref=o==="wild"?-4.4+this.rnd()*8.2:-4.6+this.rnd()*5,e.block=this.rnd()<r.block*(o==="blocker"?1.6:1)}let d=e.pref,p=e.hunt;if(!c&&!p&&e.block&&l<-3&&l>-26&&n.riding&&this.clock>9&&(d=n.y),p&&(!p.riding||p.ghost>0||Math.abs(p.s-s.s)>80))e.hunt=null;else if(p){let u=p.s-s.s,b=p.y-s.y;Math.abs(u)<9&&Math.abs(b)>.5&&(e.side=b>0?1:-1),d=p.y-e.side*1.12,(d<(e.near?-3.2:-5.2)||d>(e.nearR?3.2:5.2))&&(e.side*=-1,d=p.y-e.side*1.12),Math.abs(u)<60&&(h=Math.min(n.spec.top*1.06,p.v+J(u*1.1,-12,12))),o==="blocker"&&u<4&&u>-26&&(d=p.y,h=p.v+J((-6+u*-1)*.8-1,-9,6),Math.abs(u)<3&&(d=p.y-e.side*1.15)),Math.abs(u)<1.6&&Math.abs(b)<1.6&&Math.abs(b)>.5&&e.cd<=0&&(a.atk=this.rnd()<.3||Math.abs(p.y)>4&&b*p.y>0&&this.rnd()<.5?"kick":"hit",e.cd=(Ft(2,.95,J(t.def.aggro+(t.gr||0)*.3,0,1))+this.rnd()*.9)/r.aggro*(p.isP?1.5:1.25))}if(c&&this.auto?.fight&&this.pick(t)&&t.cd<=0&&this.rnd()<.04&&(a.atk=this.rnd()<.3?"kick":"hit"),(e.plan-=zt)<=0){e.plan=.1+t.i%4*.012;let u=e.slip>0&&e.kind==="blind",b=f===4?4.7:5,x=this.ahead(s.s),y=s.v*Math.sin(s.psi)+s.vx,M=1e9,E=s.y,T=0;for(let C=0;C<13;C++){let S=-b+C*b/6,_=Math.abs(S-d)*(p?1.5:.5)+Math.abs(S-s.y)*.5+Math.abs(S-e.tgt)*.5+(S>0&&!p?1.2:0),R=0;for(let L of x){if(u&&!L.still)continue;let D=s.v-L.vs,O=L.s-s.s;if(O<-L.b-2||O>260||D<-2)continue;let q=Math.max(0,O-L.b-1)/Math.max(D,3);if(q>5.6)continue;let V=Math.max(0,q-.32),$=s.y+y*Math.min(q,.32),B=S-$,et=Rn(B),ct=et*y*V+1.8*V*V,yt=$+et*Math.min(Math.abs(B),ct,3.6*V),Ut=L.a+.88,Kt=Math.abs(L.x+(L.vx||0)*Math.min(q,1.5)-yt);Kt<Ut?(_+=90/(q+.25),q<1.9&&(R=1)):Kt<Ut+.5&&(_+=7/(q+.3)),(S-L.x)*(s.y-L.x)<0&&q<.85&&(_+=60)}for(let L of this.all)if(L!==t&&L!==p&&L.riding){let D=L.s-s.s;D>-2&&D<16&&Math.abs(L.y-S)<1?_+=s.v>L.v?6:2:D>0&&D<60&&L.b.down&&Math.abs(L.y-S)<1.3&&(_+=25)}_<M&&(M=_,E=S,T=R)}e.near=x.some(C=>C.still&&C.x<0&&C.s>s.s-4&&C.s<s.s+70),e.nearR=x.some(C=>C.still&&C.x>0&&C.s>s.s-4&&C.s<s.s+70),e.tgt=e.slip>0&&e.kind==="wide"?J(e.dir*(Math.abs(ln(s.s))>.002?6.4:5.3),e.near?-3:-9,e.nearR?3:9):E,e.brk=T}let g=s.feel,v=g.turn*s.han,m=(e.tgt-s.y)*1.5-(s.v*Math.sin(s.psi)+s.vx+(9.81*Math.tan(s.lean)-ln(s.s)*s.v*s.v)*.16)*2.1+(1-g.bend)*ln(s.s)*s.v*s.v;return t.vT=Math.max(h,6),a.steer=Math.abs(m)<.15?0:J(m/v,-1,1),a.thr=s.v<h&&!(e.brk&&s.v>7)?1:0,a.brk=e.brk&&s.v>9?.9:s.v>h+5?J((s.v-h)*.06,0,.8):0,h<=0&&(a.thr=0,a.brk=.5),a.brk&&(a.thr=0),a}},rx=[];var Mt=i=>document.querySelector(i),Yi=i=>[...document.querySelectorAll(i)],qi=globalThis.__FILES,Sr=document.body,Ae=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},Jn=Object.keys(tr),bf=/^(d_|(zp|lg|gs|lm|ls)\d|zsun|sky_d)/,ax=i=>new Set(Object.keys(qi).filter(t=>!bf.test(t)||t.startsWith("d_")===(Jn[i]==="day")).map(t=>qi[t])),Kl=1,gf=0,vf=new Set,xf={},Mf=i=>{Mt("#bar i").style.transform=`scaleX(${i})`};globalThis.__load=async i=>{let t=qi[i];xf[t]||=globalThis.__imp(t).then(s=>(gf++,Mf(.8*Math.min(1,gf/Kl)),s.default));let e=await xf[t],n=Iu(e[i]);return!bf.test(i)&&(!/^r_/.test(i)||vf.has(i))&&(e[i]=null),vf.add(i),n};var ia=Mt("#c"),ri=matchMedia("(pointer:coarse)").matches,mr=new URLSearchParams(location.search),Se=new vo,Un=Object.keys(Bi),nt={map:0,hour:0,bike:0,rider:0,level:1,cash:0,races:0,wins:0,best:{},grudge:{},feel:0,view:0,sfx:1,mus:.7,q:-1};try{Object.assign(nt,JSON.parse(localStorage.getItem("mk_save")||"{}"))}catch{}var ai=()=>{try{localStorage.setItem("mk_save",JSON.stringify(nt))}catch{}};for(let[i,t]of[["map",Un.length],["hour",Jn.length],["bike",un.length],["rider",hn.length],["level",3],["feel",Qe.length],["view",or.length]])nt[i]=J(nt[i]|0,0,t-1);var ot,Pt=null,fe="open",la=[],sa=0,si={},gs={},vs=!1,oi=0,vn=!0,dr=0,yf=0,Sf=i=>i+(i===1?"st":i===2?"nd":i===3?"rd":"th");var Wl=i=>`${i/60|0}:${(i%60).toFixed(1).padStart(4,"0")}`,xs=(i,t,e)=>Se.event({type:"ui",k:i,g:t,p:e}),bo=()=>{let i=innerWidth,t=innerHeight;ia.style.width=i+"px",ia.style.height=t+"px",ot.resize(i,t,devicePixelRatio||1)},aa=i=>{clearTimeout(yf);let t=Mt("#fade");t.style.transition="opacity .16s",t.style.opacity=1,yf=setTimeout(()=>{i(),ot.post.first=!0,t.style.transition="opacity .5s",t.style.opacity=0},170)},Ti=(i,t,e,n,s,r,a,o)=>{i.up.set(0,1,0),i.position.set(t,e,n),i.lookAt(s,r,a),i.fov=o*(i.aspect<1?1.45:1)},Kn=()=>performance.now()/1e3;var ql=[(i,t,e)=>Ti(i,t.x+2.4-e*.25,.62,t.z-5.4+e*.55,t.x-.3,.95,t.z+1.5,44),(i,t,e)=>Ti(i,J(t.x-3.4,-6.5,5),1+e*.1,t.z+3.4-e*.7,t.x+.4,.8,t.z-2,52),(i,t,e)=>Ti(i,J(t.x*.4+2,-5,5),3.4+e*.5,t.z+9+e*.4,t.x*.6,.9,t.z-12,46),(i,t,e)=>Ti(i,t.x+1.7,.46,t.z+1.9-e*.32,t.x-.15,.74,t.z-.5,48)],yo=0,oa=0,gr=i=>{ot.mode="x",ot.shot=i,oa=Kn(),ot.post.first=!0},wf=()=>{ot.mode="ride",ot.view=nt.view,ot.post.first=!0,ot.cs.roll=0,ot.cs.f=ot.cs.g=null},Ef=i=>gr((t,e)=>{i(t,e,Kn()-oa),t.aspect>1.2&&t.rotateY(.15)}),ca=()=>{vn=!0,Hr(Un[nt.map]),ot.setRoute(),ot.show("all"),ot.wear(hn[nt.rider],un[nt.bike]);let i=ee.r.len;Pt=new ur({ride:ot.sim,world:ot,level:1,seed:Math.random()*1e6|0,rider:hn[nt.rider],bike:un[nt.bike]}),Pt.auto={fight:1};let t=i*[.03,.16,.3,.62,.72][Math.random()*5|0];Pt.all.forEach((e,n)=>{e.reset(ee.r.start+t-n*3.4+8,-3.2+n%3*2.3,40),e.ai&&(e.ai.mood=1+n*.4)}),Pt.phase="race",Pt.clock=12,Pt.cars.forEach(e=>{e.on=!1}),Pt.live.length=0;for(let e=0;e<5;e++)Pt.put(e%2?1:-1,ot.sim.s+120+e*70);ot.sim.feel=Qe[0],yo=0,Ef(ql[0]),Se.quiet()},Hl=i=>{vn=!1,Pt=null,ot.play=null,ot.act=[];for(let t of ot.gangL)t.off=!0;ot.me.fx=null,Hr(Un[nt.map]),ot.setRoute(),ot.sim.reset(ee.r.start-1.5,-1.3,0),ot.sim.v=0,ot.show(i),ot.wear(hn[nt.rider],un[nt.bike])},ox={race:()=>"",how:()=>"",set:()=>"",resume:()=>"",again:()=>"",quit:()=>""},tn=(i,t)=>{!t&&fe!==i&&la.push(fe),fe=i;for(let n of Yi(".scr"))n.classList.toggle("on",n.id===i);if(Sr.classList.toggle("race",!i),!i){document.activeElement?.blur();return}let e=Mt("#"+i);cx(e)},cx=i=>{let t=i.querySelector("[data-a].sel")||i.querySelector(".list button, .btn");t?.closest(".list")?_r(t):i.querySelector(".btn")?.focus({preventScroll:!0}),i.querySelector(".sheet")&&(i.querySelector(".sheet").scrollTop=0)},_r=i=>{i.closest(".list").querySelectorAll("button").forEach(e=>e.classList.toggle("sel",e===i));let t=i.closest(".scr").querySelector(".say");t&&(t.textContent=ox[i.dataset.a]?.()||"")},ci=[{k:"map",t:"Road",n:Un.length,v:()=>Bi[Un[nt.map]].name,note:()=>{let i=Bi[Un[nt.map]],t=nt.best[Un[nt.map]+nt.level];return`${(i.len/1e3).toFixed(1)} km. ${i.note}`+(t?` Your best is ${Wl(t.t)}.`:"")}},{k:"hour",t:"Time of day",n:Jn.length,v:()=>tr[Jn[nt.hour]].n,note:()=>Jn[nt.hour]==="day"?"Clear sky and a dry road.":"Low sun, wet road, lamps on."},{k:"level",t:"Rivals",n:3,v:()=>lr[nt.level].name,note:()=>lr[nt.level].note},{k:"bike",t:"Bike",n:un.length,v:()=>un[nt.bike].name,note:()=>un[nt.bike].note},{k:"rider",t:"Rider",n:hn.length,v:()=>hn[nt.rider].name,note:()=>hn[nt.rider].note}],xn=0,Xl="",Tf=i=>{let t=nt.hour;if(ot.tod===Jn[t])return i?.();Kl=1e9,Mt("#nt").textContent="Changing the light",ot.light(Jn[t]).then(()=>{nt.hour===t&&(ot.post.first=!0,fe==="ready"&&br(),i?.())}).catch(()=>{nt.hour=Jn.indexOf(ot.tod),ai(),fe==="ready"&&(br(),Mt("#nt").textContent="That light could not be loaded. Try again.")})},Jl=()=>{let i=ci[xn].k,t=i==="map"||i==="hour"||i==="level"?"road":i;Xl!==t+(t==="road"?nt.map:"")&&(Xl=t+(t==="road"?nt.map:""),aa(()=>{t==="road"?(Hl(""),dr=ee.r.start+260,ot.sim.s=dr,gr((e,n)=>{let s=Math.sin(Kn()*.17)*3.2;Ti(e,s,7.4+Math.sin(Kn()*.23)*1.6,n.z,s*.4,2.6,n.z-34,56)})):t==="bike"?(Hl("bike"),gr((e,n)=>{let s=2.25+(Kn()-oa)*.16,r=e.aspect<1?3.4:2.9;Ti(e,n.x+Math.sin(s)*r,.86,n.z+Math.cos(s)*r,n.x,.34,n.z,40)})):(Hl("all"),gr((e,n)=>{let s=2.62+Math.sin((Kn()-oa)*.22)*.42,r=2.5;Ti(e,n.x+Math.sin(s)*r,1.25,n.z+Math.cos(s)*r,n.x,.72,n.z,42)}))}))},br=()=>{Yi(".opt").forEach((i,t)=>{i.classList.toggle("sel",t===xn),i.querySelector("b").textContent=ci[t].v()}),Mt("#nt").textContent=ci[xn].note(),Mt("#plan").classList.toggle("on",xn===0),xn===0&&hx(Bi[Un[nt.map]])},Af=i=>{xn=(i+ci.length)%ci.length,br(),Jl()},Rf=i=>{let t=ci[xn];nt[t.k]=(nt[t.k]+i+t.n)%t.n,ai(),xs("swing",.4,1+i*.1),br(),t.k==="hour"?Tf():(t.k==="bike"||t.k==="rider")&&ot.wear(hn[nt.rider],un[nt.bike]),Jl()},lx=()=>{Xl="",tn("ready",!0),xn=0,br(),Jl()};ci.forEach((i,t)=>{let e=Ae("div","opt"),n=Ae("span");e.append(Ae("small","",i.t),Ae("b"));for(let[s,r,a]of[["\u2039",-1,"Previous "],["\u203A",1,"Next "]]){let o=Ae("button","arr",s);o.setAttribute("aria-label",a+i.t.toLowerCase()),o.onclick=l=>{l.stopPropagation(),xn!==t&&(xn=t),Rf(r)},n.append(o)}e.append(n),e.onclick=()=>Af(t),Mt("#opts").append(e)});{let i=Ae("button","btn","Race");i.id="go",i.append(Ae("kbd","","Enter")),i.onclick=()=>xr(),Mt("#opts").append(i)}var hx=i=>{let t=ee.k===Un[nt.map]?ee.r:Hr(Un[nt.map]),e=[],n=[],s=0,r=0,a=0;for(let m=t.start;m<=t.end;m+=20)a+=t.curv(m)*20*2.2,s+=Math.cos(a)*20,r+=Math.sin(a)*20,e.push([s,r,m]),n.push(t.height(m));let o=(m,u,b)=>{let x=Math.min(...m.map(C=>C[0])),y=Math.max(...m.map(C=>C[0])),M=Math.min(...m.map(C=>C[1])),E=Math.max(...m.map(C=>C[1])),T=Math.min(u/(y-x),b/Math.max(E-M,1));return C=>[(C[0]-x)*T+(u-(y-x)*T)/2,(C[1]-M)*T+(b-(E-M)*T)/2]},l=o(e,410,96),c=e.map(m=>{let[u,b]=l(m);return[u+10,b+22]}),h=m=>m.map((u,b)=>(b?"L":"M")+u[0].toFixed(1)+" "+u[1].toFixed(1)).join(""),f=Math.max(...n,8),d=`<path d="${h(c)}" fill="none" stroke="#11151a" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="${h(c)}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;for(let m of t.S)if(m.a>t.start){let u=J(Math.round((m.a-t.start)/20),0,c.length-1);d+=`<circle cx="${c[u][0].toFixed(1)}" cy="${c[u][1].toFixed(1)}" r="5.5" fill="#11151a" stroke="#fff" stroke-width="3"/>`}let p=c[0],g=c[c.length-1];d+=`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#ffd12b" stroke="#11151a" stroke-width="3"/><circle cx="${g[0]}" cy="${g[1]}" r="9" fill="#ff4530" stroke="#11151a" stroke-width="3"/>`;let v=n.map((m,u)=>[10+u/(n.length-1)*410,180-(m+1)/(f+1)*30]);d+=`<path d="${h(v)}L420 184L10 184Z" fill="#fff" opacity=".38"/>`,Mt("#plan").innerHTML=d},Ql=(i,t,e,n)=>t.map((s,r)=>{let a=Ae("button","",s);return a.onclick=()=>{n(r),ai(),So()},Mt(i).append(a),a}),ux=["Automatic","Low","Medium","High","Best"],fx=Ql("#fb",Qe.map(i=>i.n),0,i=>Cf(i)),dx=Ql("#vb",or.map(i=>i.n),0,i=>jl(i)),px=Ql("#qb",ux,0,i=>{nt.q=i-1,ot.sc_=1,i||(nt.aq=0),ot.setQ(i?i-1:ri?0:2),ai()}),So=()=>{fx.forEach((i,t)=>i.setAttribute("aria-pressed",t===nt.feel)),dx.forEach((i,t)=>i.setAttribute("aria-pressed",t===nt.view)),px.forEach((i,t)=>i.setAttribute("aria-pressed",t===nt.q+1)),Mt("#ft").textContent=Qe[nt.feel].t,Mt("#sx").value=nt.sfx,Mt("#mx").value=nt.mus},Cf=i=>{nt.feel=(i+Qe.length)%Qe.length,Pt&&!vn&&(ot.sim.feel=Qe[nt.feel])},jl=i=>{nt.view=(i+or.length)%or.length,ot.mode==="ride"&&wf()};for(let[i,t]of[["#sx","sfx"],["#mx","mus"]])Mt(i).oninput=e=>{nt[t]=Se[t]=+e.target.value,Se.vol(),ai(),t==="sfx"&&xs("thud",.6)};Se.sfx=nt.sfx;Se.mus=nt.mus;var mx={keys:[[["\u2190","\u2192"],"Steer",["ArrowLeft","ArrowRight"]],[["\u2191"],"Gas",["ArrowUp"]],[["\u2193"],"Brake",["ArrowDown"]],[["Space"],"Boost",["Space"]],[["X"],"Punch",["KeyX"]],[["C"],"Kick",["KeyC"]],[["V"],"Change the camera",["KeyV"]],[["F"],"Change the handling",["KeyF"]],[["P"],"Pause",["KeyP"]],[["W","A","S","D"],"Ride with these instead",["KeyW","KeyA","KeyS","KeyD"]]],pads:[[["Stick"],"Steer",[]],[["RT"],"Gas",[]],[["LT"],"Brake",[]],[["A"],"Boost",[]],[["X"],"Punch",[]],[["B"],"Kick",[]],[["Y"],"Change the camera",[]],[["Menu"],"Pause",[]]]},th=i=>{Yi("#hw button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.h===i)),Mt("#hand").style.display=i==="hand"?"":"none";let t=Mt("#keys");t.hidden=i==="hand",t.replaceChildren();for(let[e,n,s]of mx[i]||[]){let r=Ae("div"),a=Ae("span");e.forEach((o,l)=>{let c=Ae("b","cap",o);c.dataset.c=s[l]||"",a.append(c)}),r.append(a,n),t.append(r)}};Yi("#hw button").forEach(i=>{i.onclick=()=>th(i.dataset.h)});var Xe={pos:Mt("#pos b"),sp:Mt("#sp"),bo:Mt(".bo"),dn:Mt("#dn"),big:Mt("#big"),log:Mt("#log"),tags:Mt("#tags"),way:Mt("#way")},vr=[],Vl=[],ra="",Yl={},ps=(i,t,e)=>{Yl[i]!==t&&(Yl[i]=t,e(t))},pr=(i,t)=>{let e=Xe.big;e.className=t?"name":"",e.textContent=i,e.offsetWidth,e.classList.add("see")},Mo=(i,t)=>{let e=Ae("div","",i+" ");for(t&&e.append(Ae("b","","+"+t)),Xe.log.append(e);Xe.log.children.length>2;)Xe.log.firstChild.remove();setTimeout(()=>e.remove(),2400)},xr=()=>{if(ot.tod!==Jn[nt.hour])return Tf(xr);fe===""&&!oi&&Pt&&!vn&&!vs&&Pt.clock<.1||(ai(),window.dispatchEvent(new window.Event("mk:race")),xs("go",.4,.8),si={},gs={},la=[],tn("",!0),aa(()=>{vn=!1,vs=!1,oi=0,Hr(Un[nt.map]),ot.setRoute(),ot.show("all"),ot.wear(hn[nt.rider],un[nt.bike]),ot.fade=0,ot.sim.feel=Qe[nt.feel],Pt=new ur({ride:ot.sim,world:ot,level:nt.level,seed:nt.races*7+nt.map+1+(Math.random()*1e3|0),rider:hn[nt.rider],bike:un[nt.bike],grudge:nt.grudge}),ot.sim.feel=Qe[nt.feel],Se.tune(ee.r.tune),ra="",Yl={},Xe.log.replaceChildren(),Xe.way.querySelectorAll("em").forEach(e=>e.remove()),vr=Pt.all.map((e,n)=>Ae("em",n?"":"me")),vr.slice(1).forEach(e=>Xe.way.append(e)),Xe.way.append(vr[0]);let i=ot.sim,t=Kn();gr((e,n)=>{let s=J((Kn()-t)/2.5,0,1),r=s*s*(3-2*s),a=Ft(2.55,Math.PI*2,r),o=Ft(6.4,4.9,r),l=Ft(.7,2.5,r);Ti(e,J(n.x*(1-r*.1)+Math.sin(a)*o*.8,-7,7.4),l,n.z+Math.cos(a)*o-Ft(3,0,r),n.x*.7,Ft(.9,.8,r),n.z-Ft(1.5,7,r),Ft(38,50,r))}),!ri&&nt.races<2?Mr("Arrow keys to ride, X to punch, C to kick, Space to boost",9):ri&&nt.races<2&&Mr("Slide your left thumb to steer",6)}))},Mr=(i,t)=>{let e=Mt("#hint");e.textContent=i,e.classList.add("see"),clearTimeout(Mr.t),Mr.t=setTimeout(()=>e.classList.remove("see"),t*1e3)},Xi=i=>{vn||!Pt||oi&&i||(vs=i,si={},i?(la=[],tn("pause",!0),Se.quiet()):(tn("",!0),sa=0))},Pf=()=>{oi=2;let i=Pt.order(),t=Pt.P,e=Pt.phase==="lost",n=e?9:t.place,s=i.map(d=>({r:d,t:d.fin||Pt.clock+Math.max(0,ee.r.end-d.s)/45,est:!d.fin}));if(e){let d=s.findIndex(p=>p.r===t);s.push(...s.splice(d,1))}else s.sort((d,p)=>d.t-p.t);let r=e?0:Math.round([6e3,4e3,2800,1800,1200,800,500,300,150][n-1]*lr[nt.level].purse),a=Pt.cash+r;nt.cash+=a,nt.races++,n===1&&nt.wins++;for(let d of Pt.all)if(d.def.id!=="you"){let p=d.def.id;nt.grudge[p]=J((nt.grudge[p]||0)*.6+(d.byYou||0),0,3)}let o=Un[nt.map]+nt.level,l=nt.best[o],c=!e&&(!l||t.fin<l.t);e||(nt.best[o]={t:Math.min(t.fin,l?.t??1e9),p:Math.min(n,l?.p??9)}),ai(),Mt("#end h2").textContent=e?"Wrecked":n===1?"You won":Sf(n),Mt("#etx").textContent=e?`The bike gave up at ${ee.r.at(t.s).name}, ${Math.round((t.s-ee.r.start)/ee.r.len*100)}% of the way. Fewer falls, or Easy, and it will make it.`:n===1?t.falls?`${t.falls===1?"One fall":t.falls+" falls"} on the way and still first over the line.`:"First over the line, and not one fall.":`${i[0].def.name} took it by ${(t.fin-i[0].fin).toFixed(1)} seconds.${c&&l?" Your best time on this road, though.":""}`;let h=Mt("#sum");h.replaceChildren();for(let[d,p]of[["Time",e?"\u2013":Wl(t.fin)],["Falls",t.falls],["Knocked off",Pt.kos],["Close passes",Pt.near],["Earned","\u20B9"+a.toLocaleString("en-IN")]]){let g=Ae("div");g.append(Ae("dd","",p),d),h.append(g)}let f=Mt("#tab");f.replaceChildren(),s.forEach((d,p)=>{let g=Ae("li",d.r===t?"me":"");g.append(Ae("span","",p+1),Ae("span","",d.r===t?hn[nt.rider].name+" (you)":d.r.def.name),Ae("span","",d.r===t&&e?"Out":p?"+"+(d.t-s[0].t).toFixed(1):Wl(d.t))),f.append(g)}),la=[],tn("end",!0),Se.tune("menu")},If=i=>{let t=Pt.P,e=ot.sim,n=Pt.order(),s=n.indexOf(t);ps("pos",s+1,c=>{Xe.pos.textContent=c}),ps("sp",Math.round(e.v*3.6),c=>{Xe.sp.textContent=c}),Mt(".bo b").style.transform=`scaleX(${t.nerve})`,ps("fb",t.nerve>.97,c=>Xe.bo.classList.toggle("full",c)),ps("gs",t.grip<96,c=>Mt(".gp").classList.toggle("see",c)),ps("bs",Pt.cond<60,c=>Mt(".bk").classList.toggle("see",c)),Mt(".gp b").style.transform=`scaleX(${J(t.grip/100,0,1)})`,Mt(".bk b").style.transform=`scaleX(${Pt.cond/100})`,ps("bc",Pt.cond<30,c=>{Mt(".bk b").style.background=c?"var(--hot)":""});let r=c=>J((c-ee.r.start)/ee.r.len,0,1);Xe.way.querySelector(".ln i").style.transform=`scaleX(${r(t.s)})`,vr.forEach((c,h)=>{c.style.left=r(Pt.all[h].s)*100+"%"});let a=ee.r.at(e.s).name;a!==ra&&Pt.phase==="race"&&(ra||Pt.clock>1.5)&&(ra=a,pr(a,!0));let o=e.down;ps("dn",o&&Pt.phase==="race"&&o.t>.7?ri?"Getting up":"Hold the gas to get back on":"",c=>{c&&(Xe.dn.textContent=c),Xe.dn.classList.toggle("see",!!c)});let l=ot.mode!=="ride"?[]:Pt.all.filter(c=>!c.isP&&c.riding&&c.s>t.s-1&&c.s<t.s+48&&c.act&&!c.act.off).sort((c,h)=>c.s-h.s).slice(0,3);for(;Vl.length<3;){let c=Ae("div","tag");c.append("",Ae("i")),c.lastChild.append(Ae("b")),Xe.tags.append(c),Vl.push(c)}Vl.forEach((c,h)=>{let f=l[h];if(!f){c.style.opacity=0;return}let d=ot.bent(xt(f.act.pos.x,1.95+(f.act.hr||0),f.act.pos.z)).project(ot.cam);if(d.z>1||Math.abs(d.x)>1.05){c.style.opacity=0;return}let p=f.s-t.s;c.n!==f&&(c.n=f,c.firstChild.textContent=f.def.name),c.classList.toggle("hunt",f.ai?.hunt===t),c.style.opacity=f.ai?.hunt===t?J((48-p)/14,0,1):J((20-p)/6,0,1),c.lastChild.style.opacity=p<14||f.grip<99?1:0,c.lastChild.firstChild.style.transform=`scaleX(${J(f.grip/100,0,1)})`,c.style.transform=`translate(${((d.x+1)/2*innerWidth).toFixed(1)}px,${((1-d.y)/2*innerHeight).toFixed(1)}px) scale(${J(1.15-p*.012,.7,1.1).toFixed(2)}) translate(-50%,-100%)`})},gx=i=>{for(let t of Pt.ev)if((i||fe==="end")&&Se.event(t,Pt.P),!!i){if(t.type==="count")pr(t.n);else if(t.type==="go")pr("Go"),wf(),ra=ee.r.at(ot.sim.s).name;else if(t.type==="cash")Mo(t.why,t.n);else if(t.type==="ko")t.T.byYou=(t.T.byYou||0)+1;else if(t.type==="finish"){oi=1,Zl=2.4,pr(t.place===1?"First":Sf(t.place));let e=Kn();gr((n,s)=>{let r=Kn()-e;Ti(n,J(s.x+3+r*.2,-7,7),1+r*.12,s.z-5.5+r*1.6,s.x,.85,s.z,44)})}else t.type==="lost"&&(oi=1,Zl=3.4,pr("Wrecked"));ri&&t.r?.isP&&(t.type==="fall"||t.type==="hit"||t.type==="knock")&&navigator.vibrate?.(t.type==="fall"?60:20),t.type==="fall"&&!t.r.isP&&Math.abs(t.r.s-Pt.P.s)<160&&t.why!=="ko"&&Mo(t.r.def.name+" is down")}Pt.ev.length=0},Zl=0,$l={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",Space:"b",ShiftLeft:"b",ShiftRight:"b",KeyX:"hit",KeyJ:"hit",KeyC:"kick",KeyK:"kick"},Lf=()=>{if(xs("hat",.5,.8),fe==="pause")return Xi(!1);if(fe==="how"||fe==="set"){let i=la.pop()||"menu";tn(i,!0);return}if(fe==="ready"){tn("menu",!0),aa(ca);return}fe==="end"&&(tn("menu",!0),aa(ca))},Df=i=>{xs("skinLo",.7),i==="race"?lx():i==="how"?(th(ri?"hand":"keys"),tn("how")):i==="set"?(So(),tn("set")):i==="back"?Lf():i==="resume"?Xi(!1):i==="again"?xr():i==="quit"&&(Se.tune("menu"),vs=!1,tn("menu",!0),aa(ca))};Yi("[data-a]").forEach(i=>{i.addEventListener("click",()=>Df(i.dataset.a)),i.addEventListener("pointerenter",()=>{i.closest(".list")&&_r(i)}),i.addEventListener("focus",()=>{i.closest(".list")&&_r(i)})});var Nf=()=>{fe!=="open"||Mt("#tap").hidden||(Se.start(),Se.tune("menu"),xs("go",.5,.75),tn("menu",!0),Mt("#menu [data-a=race]")&&_r(Mt("#menu [data-a=race]")))};Mt("#open").addEventListener("pointerup",Nf);var vx=i=>{let t=Mt("#"+fe),e=[...t.querySelectorAll(".list button")];if(!e.length)return;let n=e.findIndex(s=>s.classList.contains("sel"));_r(e[(n+i+e.length)%e.length]),xs("hat",.5)};addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey)return;let t=$l[i.code];if(fe===""){if(t){i.repeat||(t==="hit"||t==="kick")&&(gs.atk=t),si[t]=1,i.preventDefault();return}if(i.repeat)return;i.code==="KeyV"?(jl(nt.view+1),ai()):i.code==="KeyF"?(Cf(nt.feel+1),ai(),Mr(`${Qe[nt.feel].n}. ${Qe[nt.feel].t}`,3.5)):i.code==="KeyP"||i.code==="Escape"?Xi(!0):i.code==="KeyM"?(Se.mus=Se.sfx=Se.sfx?0:1,Se.sfx&&(Se.sfx=nt.sfx||1,Se.mus=nt.mus),Se.vol()):i.code==="KeyR"&&oi===0?xr():i.code==="KeyH"&&Sr.classList.toggle("clean");return}if(fe==="open"){i.repeat||Nf();return}if(fe==="how"&&(Yi(".cap").forEach(e=>{e.dataset.c===i.code&&e.classList.add("hit")}),i.code==="Space")){i.preventDefault();return}if(i.code==="Escape"||i.code==="Backspace"){i.preventDefault(),Lf();return}if(fe==="ready"){if(t==="l"||t==="r"){i.preventDefault(),Af(xn+(t==="l"?-1:1));return}if(t==="u"||t==="d"){i.preventDefault(),Rf(t==="u"?1:-1);return}if(i.repeat)return;if(i.code==="Enter"||i.code==="Space"){i.preventDefault(),xr();return}}if(fe==="menu"||fe==="pause"){if(t==="u"||t==="d"){i.preventDefault(),vx(t==="d"?1:-1);return}if((i.code==="Enter"||i.code==="Space")&&!i.repeat){i.preventDefault();let e=Mt(`#${fe} .sel`);e&&Df(e.dataset.a);return}i.code==="KeyP"&&fe==="pause"&&Xi(!1)}fe==="end"&&i.code==="Enter"&&!i.repeat&&document.activeElement?.tagName!=="BUTTON"&&xr()});addEventListener("keyup",i=>{$l[i.code]&&(si[$l[i.code]]=0),Yi(".cap.hit").forEach(t=>{t.dataset.c===i.code&&t.classList.remove("hit")})});addEventListener("blur",()=>{si={},fe===""&&!vn&&!oi&&Pt?.phase==="race"&&Xi(!0)});var yr={steer:0},ta=new Map;{let i=Mt("#ts"),t=Mt("#nub"),e=()=>{let n=0;for(let s of ta.values()){let r=J((s.x-s.x0)/58,-1,1);n=Math.sign(r)*Math.pow(Math.abs(r),1.25)}yr.steer=n};i.addEventListener("pointerdown",n=>{n.preventDefault();try{i.setPointerCapture(n.pointerId)}catch{}ta.clear(),ta.set(n.pointerId,{x:n.clientX,x0:n.clientX}),t.hidden=!1,t.style.left=n.clientX+"px",t.style.top=n.clientY+"px",e()}),i.addEventListener("pointermove",n=>{let s=ta.get(n.pointerId);s&&(s.x=n.clientX,e(),Mt("#nub i").style.transform=`translateX(${J((s.x-s.x0)/58,-1,1)*34}px)`)});for(let n of["pointerup","pointercancel"])i.addEventListener(n,s=>{ta.delete(s.pointerId),t.hidden=!0,Mt("#nub i").style.transform="",e()});for(let n of Yi(".tb")){let s=n.dataset.t;n.addEventListener("pointerdown",r=>{r.preventDefault();try{n.setPointerCapture(r.pointerId)}catch{}n.classList.add("d"),s==="hit"||s==="kick"?gs.atk=s:yr[s]=1});for(let r of["pointerup","pointercancel"])n.addEventListener(r,()=>{n.classList.remove("d"),s!=="hit"&&s!=="kick"&&(yr[s]=0)})}}Mt("#pz").onclick=()=>Xi(!0);document.addEventListener("visibilitychange",()=>{document.hidden?(fe===""&&Xi(!0),Se.hush(!0)):(Se.hush(!1),sa=0)});ri&&Sr.classList.add("touch");var ea={},xx=()=>{let i={steer:J((si.r?1:0)-(si.l?1:0)+yr.steer,-1,1),brk:si.d||yr.brk?1:0,thr:si.u||ri?1:0,boost:!!(si.b||yr.boost),atk:gs.atk||null},t=navigator.getGamepads?.()?.[0];if(t?.connected){let e=t.axes[0],n=t.buttons,s=r=>n[r]?.pressed;Math.abs(e)>.12&&(i.steer=J(e,-1,1)),i.thr=Math.max(i.thr,n[7]?.value||0),i.brk=Math.max(i.brk,n[6]?.value||0),s(0)&&(i.boost=!0),s(2)&&!ea[2]&&(gs.atk=i.atk="hit"),s(1)&&!ea[1]&&(gs.atk=i.atk="kick"),s(3)&&!ea[3]&&jl(nt.view+1),s(9)&&!ea[9]&&Xi(!0),ea={1:s(1),2:s(2),3:s(3),9:s(9)}}return i.brk>.1?i.thr=0:i.boost&&(i.thr=1),i},ms=16,_f=0,fr=0,Gl=0,Uf={steer:0,thr:0,brk:1};function Ff(i){if(kf||(requestAnimationFrame(Ff),document.hidden))return;let t=sa?i-sa:16;sa=i;let e=Math.min(t/1e3,.05),n=1,s=!vn&&Pt&&!vs&&!(oi===2&&!1);if(Pt&&!vs){let r=vn?Uf:xx();n=Pt.update(r,e),(Pt.P.atk||r.atk&&Pt.P.cd>.25)&&(gs.atk=null),gx(!vn&&fe===""),vn&&Kn()-oa>5.5&&(yo=(yo+1)%ql.length,Ef(ql[yo])),vn&&(Pt.P.fin||ot.sim.s>ee.r.end-200)&&ca(),oi===1&&(Zl-=e)<=0&&Pf()}else!Pt&&fe==="ready"&&ci[xn].k!=="bike"&&ci[xn].k!=="rider"&&(ot.sim.save(),dr+=e*46,dr>ee.r.end&&(dr=ee.r.start+100),ot.sim.s=dr,ot.sim.y=ot.sim.d=0,ot.sim.save());if(ot.draw(vs?1e-4:Math.max(e,.001),n),s&&fe===""&&If(e),ot.fade!==Gl&&!vn&&(Gl=ot.fade,Mt("#fade").style.transition="none",Mt("#fade").style.opacity=Gl),Se.x&&Se.ride(ot.sim,e,s&&(fe===""||fe==="end"),{eng:un[nt.bike].eng,others:s?Pt.all.filter(r=>!r.isP&&r.riding):[],town:[0,4].includes(ee.r.zone(ot.sim.s)),sea:.3*(1-J(ot.sim.v/45,0,.85))}),na=t<200?0:na+1,(!na||na>2)&&(ms+=(Math.min(t,250)-ms)*(na?.3:.05)),(fr+=t)>1600&&nt.q<0&&!mr.has("q")){let r=ot.sc_||1;ms>21?ot.q>0&&(ms>34||r<=.72)?(ot.sc_=1,ot.setQ(ot.q-1),nt.aq=[ot.q,Date.now()],ai(),fr=0,ms=16):r>.6?(ot.sc_=r*.86,bo(),fr=0,ms=16):fr=900:ms<17.4&&r<1&&(_f+=1)>8?(ot.sc_=Math.min(1,r*1.08),bo(),_f=0,fr=0):fr=900}}var yx=i=>{let t=new zi;ot={sim:t,mode:"x",me:{},cs:{},post:{},fade:0,wear(){},show(){},setRoute(){},setQ(){},draw(){},async light(e){ot.tod=e}},Sr.classList.add("ready"),vn=!1,Pt=new ur({ride:t,level:nt.level,seed:4,rider:hn[nt.rider],bike:un[nt.bike]}),Pt.auto={};for(let e=0;e<(i==="end"?60*400:2400)&&Pt.phase!=="done";e++)Pt.update(Uf,1/60);Pt.ev.length=0,vr=Pt.all.map((e,n)=>Ae("em",n?"":"me")),Xe.way.append(...vr),i==="end"?Pf():i==="race"?(tn("",!0),If(1),Mo("Close",25),Mo("Goli Soda down",250),Mr("Arrow keys to ride, X to punch, C to kick, Space to boost",99),Xe.big.style.animationDuration="99s",pr("Palm Mile",!0)):((i==="how"||i==="hand")&&th(i==="how"?"keys":"hand"),i==="set"&&So(),["map","hour","level","bike","rider"].includes(i)?(ot.tod=Jn[nt.hour],tn("ready",!0),xn=ci.findIndex(e=>e.k===i),br()):tn(i==="hand"?"how":i,!0),i==="menu"&&_r(Mt("#menu [data-a=race]")))},na=0,kf=!1,_x=i=>{if(ri)return 0;if(nt.aq&&Date.now()-nt.aq[1]<3*864e5)return J(nt.aq[0]|0,0,2);let t="";try{let e=i.getExtension("WEBGL_debug_renderer_info");t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER))}catch{}return/swiftshader|llvmpipe|software|basic render/i.test(t)?0:/intel.*(hd|uhd)|mali|adreno|powervr/i.test(t)?1:2},bx=()=>{kf=!0,Sr.classList.remove("ready"),tn("open",!0),_o("The graphics stopped. Reload the page to carry on, your picks are saved."),Mt("#msg").hidden=!1},Mx=async()=>{let i=[...new Set(Object.values(qi))],t=[],e=0;for(let n of i)try{let s=(await globalThis.__imp(n)).default;for(let r in s)e+=s[r].length*.75,qi[r]!==n&&t.push(r);for(let r in qi)qi[r]===n&&!s[r]&&t.push(r)}catch{t.push(n)}Mt("#msg").textContent=`${Object.keys(qi).length} files in ${i.length} parts, ${(e/1e6).toFixed(1)} MB, missing: ${t.join(", ")||"none"}`},_o=i=>{if(mr.get("screen")==="files")return Mx();if(mr.has("screen"))return yx(mr.get("screen"));Mt("#tap").hidden=!0,Mt("#bar").hidden=!0,Mt("#msg").textContent=i};(async()=>{try{let i=ia.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",alpha:!1});if(!i)return _o("This browser has 3D graphics turned off, so the game cannot run.");if(!i.getExtension("EXT_color_buffer_float")&&!i.getExtension("EXT_color_buffer_half_float"))return _o("This device cannot draw this game yet.");i.getExtension("OES_texture_float_linear"),ot=new go(ia,i),ot.q=mr.has("q")?J(+mr.get("q"),0,3):nt.q>=0?nt.q:_x(i),ia.addEventListener("webglcontextlost",t=>{t.preventDefault(),bx()}),ot.half=ot.q<1,Kl=ax(nt.hour).size,await ot.build(t=>Mf(.8+t*.2),Jn[nt.hour]),bo(),addEventListener("resize",bo),ca(),ot.draw(.016,1),Mt("#bar").hidden=!0,Mt("#msg").hidden=!0,Mt("#tap").textContent=ri?"Tap to start":"Press any key",Mt("#tap").hidden=!1,Sr.classList.add("ready"),globalThis.__w=ot,globalThis.__g={S:nt,get R(){return Pt},get scr(){return fe}},Se.genSoon(),So(),requestAnimationFrame(Ff)}catch(i){console.error(i),_o("The game could not be loaded. Reload the page to try again.")}})();
