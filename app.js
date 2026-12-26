var Lf=0,oh=1,Df=2;var ou=1,Nf=2,pi=3,bn=0,We=1,oe=2,Di=0,Us=1,ch=2,lh=3,hh=4,bi=5,ts=100,Uf=101,Ff=102,kf=103,Of=104,Ir=200,Gn=201,Bf=202,zf=203,Tr=204,Bn=205,Hf=206,Vf=207,Gf=208,Wf=209,qf=210,Xf=211,Yf=212,Zf=213,$f=214,jo=0,tc=1,ec=2,Bs=3,nc=4,ic=5,sc=6,rc=7,cu=0,Kf=1,Jf=2,jn=0,Qf=1,jf=2,td=3,ed=4,nd=5,id=6,sd=7;var lu=300,zs=301,Hs=302,ac=303,oc=304,$a=306,ti=1e3,rn=1001,cc=1002,ke=1003,rd=1004;var ca=1005;var Re=1006,So=1007;var an=1008;var Ue=1009,hu=1010,uu=1011,Ar=1012,ll=1013,Rn=1014,_n=1015,Pn=1016,hl=1017,ul=1018,Vs=1020,fu=35902,du=1021,pu=1022,Ae=1023,mu=1024,gu=1025,Fs=1026,Gs=1027,Ks=1028,fl=1029,vu=1030,dl=1031;var pl=1033,Pa=33776,Ia=33777,La=33778,Da=33779,lc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,vc=37809,xc=37810,yc=37811,_c=37812,bc=37813,Mc=37814,Sc=37815,wc=37816,Ec=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,Na=36492,Pc=36494,Ic=36495,xu=36283,Lc=36284,Dc=36285,Nc=36286;var Ua=2300,Uc=2301,wo=2302,uh=2400,fh=2401,dh=2402;var ad=3200,od=3201;var cd=0,ld=1,On="",en="srgb",Fi="srgb-linear",Ka="linear",pe="srgb";var _s=7680;var ph=519,hd=512,ud=513,fd=514,yu=515,dd=516,pd=517,md=518,gd=519,mh=35044,ei=35048;var gh="300 es",vi=2e3,Fa=2001,Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eo=Math.PI/180,Fc=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function vd(i,t){return(i%t+t)%t}function To(i,t,e){return(1-e)*i+e*t}function xr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],b=s[1],y=s[4],_=s[7],w=s[2],T=s[5],R=s[8];return r[0]=a*v+o*b+c*w,r[3]=a*m+o*y+c*T,r[6]=a*f+o*_+c*R,r[1]=l*v+h*b+d*w,r[4]=l*m+h*y+d*T,r[7]=l*f+h*_+d*R,r[2]=u*v+p*b+g*w,r[5]=u*m+p*y+g*T,r[8]=u*f+p*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new qt;function _u(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){let i=ka("canvas");return i.style.display="block",i}var vh={};function Sr(i){i in vh||(vh[i]=!0,console.warn(i))}function yd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _d(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?Ka:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xh=[.64,.33,.3,.6,.15,.06],yh=[.2126,.7152,.0722],_h=[.3127,.329],bh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Fi]:{primaries:xh,whitePoint:_h,transfer:Ka,toXYZ:bh,fromXYZ:Mh,luminanceCoefficients:yh,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:xh,whitePoint:_h,transfer:pe,toXYZ:bh,fromXYZ:Mh,luminanceCoefficients:yh,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var bs,kc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=ka("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Md=0,Oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sd=0,Mn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rn,s=rn,r=Re,a=an,o=Ae,c=Ue,l=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Lr(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case rn:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case rn:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=lu;Mn.DEFAULT_ANISOTROPY=1;var Jt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(p+1)/2,w=(f+1)/2,T=(h+u)/4,R=(d+v)/4,I=(g+m)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=R/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=I/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends Ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Oc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yi=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rr=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var le=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==u||l!==p||h!==g){let m=1-o,f=c*u+l*p+h*g+d*v,b=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let w=Math.sqrt(y),T=Math.atan2(w,f*b);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}let _=o*b;if(c=c*m+u*_,l=l*m+p*_,h=h*m+g*_,d=d*m+v*_,m===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*p-l*u,t[e+1]=c*g+h*u+l*d-o*p,t[e+2]=l*g+h*p+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Co.copy(this).projectOnVector(t),this.sub(Co)}reflect(t){return this.sub(Co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Co=new H,Sh=new le,is=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),ha.subVectors(this.max,yr),Ms.subVectors(t.a,yr),Ss.subVectors(t.b,yr),ws.subVectors(t.c,yr),Ai.subVectors(Ss,Ms),Ri.subVectors(ws,Ss),Yi.subVectors(Ms,ws);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Yi.z,Yi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Yi.z,0,-Yi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Yi.y,Yi.x,0];return!Po(e,Ms,Ss,ws,ha)||(e=[1,0,0,0,1,0,0,0,1],!Po(e,Ms,Ss,ws,ha))?!1:(ua.crossVectors(Ai,Ri),e=[ua.x,ua.y,ua.z],Po(e,Ms,Ss,ws,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},li=[new H,new H,new H,new H,new H,new H,new H,new H],Un=new H,la=new is,Ms=new H,Ss=new H,ws=new H,Ai=new H,Ri=new H,Yi=new H,yr=new H,ha=new H,ua=new H,Zi=new H;function Po(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=t.dot(Zi),l=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var wd=new is,_r=new H,Io=new H,Cr=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(Io)),this.expandByPoint(_r.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new H,Lo=new H,fa=new H,Ci=new H,Do=new H,da=new H,No=new H,Bc=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lo.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(Lo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fa),o=Ci.dot(this.direction),c=-Ci.dot(fa),l=Ci.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lo).addScaledVector(fa,u),p}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){Do.subVectors(e,t),da.subVectors(n,t),No.crossVectors(Do,da);let a=this.direction.dot(No),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,t);let c=o*this.direction.dot(da.crossVectors(Ci,da));if(c<0)return null;let l=o*this.direction.dot(Do.cross(Ci));if(l<0||c+l>a)return null;let h=-o*Ci.dot(No);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,u,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,p,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,d,u,p,g,v,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,g=l*h,v=l*d;e[0]=u+v*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,g=l*h,v=l*d;e[0]=u-v*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+g,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*c,p=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,Td)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Pi.crossVectors(n,xn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Pi.crossVectors(n,xn)),Pi.normalize(),pa.crossVectors(xn,Pi),s[0]=Pi.x,s[4]=pa.x,s[8]=xn.x,s[1]=Pi.y,s[5]=pa.y,s[9]=xn.y,s[2]=Pi.z,s[6]=pa.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],b=n[3],y=n[7],_=n[11],w=n[15],T=s[0],R=s[4],I=s[8],S=s[12],x=s[1],E=s[5],L=s[9],D=s[13],U=s[2],q=s[6],z=s[10],K=s[14],B=s[3],tt=s[7],ot=s[11],ut=s[15];return r[0]=a*T+o*x+c*U+l*B,r[4]=a*R+o*E+c*q+l*tt,r[8]=a*I+o*L+c*z+l*ot,r[12]=a*S+o*D+c*K+l*ut,r[1]=h*T+d*x+u*U+p*B,r[5]=h*R+d*E+u*q+p*tt,r[9]=h*I+d*L+u*z+p*ot,r[13]=h*S+d*D+u*K+p*ut,r[2]=g*T+v*x+m*U+f*B,r[6]=g*R+v*E+m*q+f*tt,r[10]=g*I+v*L+m*z+f*ot,r[14]=g*S+v*D+m*K+f*ut,r[3]=b*T+y*x+_*U+w*B,r[7]=b*R+y*E+_*q+w*tt,r[11]=b*I+y*L+_*z+w*ot,r[15]=b*S+y*D+_*K+w*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*o*u+n*l*u+s*o*p-n*c*p)+v*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+e*l*d-e*o*p-r*a*d+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*d+e*o*u+s*a*d-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],b=d*m*l-v*u*l+v*c*p-o*m*p-d*c*f+o*u*f,y=g*u*l-h*m*l-g*c*p+a*m*p+h*c*f-a*u*f,_=h*v*l-g*d*l+g*o*p-a*v*p-h*o*f+a*d*f,w=g*d*c-h*v*c-g*o*u+a*v*u+h*o*m-a*d*m,T=e*b+n*y+s*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=b*R,t[1]=(v*u*r-d*m*r-v*s*p+n*m*p+d*s*f-n*u*f)*R,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*f+n*c*f)*R,t[3]=(d*c*r-o*u*r-d*s*l+n*u*l+o*s*p-n*c*p)*R,t[4]=y*R,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*R,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*R,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*R,t[8]=_*R,t[9]=(g*d*r-h*v*r-g*n*p+e*v*p+h*n*f-e*d*f)*R,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*f+e*o*f)*R,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*p-e*o*p)*R,t[12]=w*R,t[13]=(h*v*s-g*d*s+g*n*u-e*v*u-h*n*m+e*d*m)*R,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*m-e*o*m)*R,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*u+e*o*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,g=r*d,v=a*h,m=a*d,f=o*d,b=c*l,y=c*h,_=c*d,w=n.x,T=n.y,R=n.z;return s[0]=(1-(v+f))*w,s[1]=(p+_)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(u+f))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+y)*R,s[9]=(m-b)*R,s[10]=(1-(u+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),o=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fn.copy(this);let l=1/r,h=1/a,d=1/o;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,e.setFromRotationMatrix(Fn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=vi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(o===vi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Fa)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=vi){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*l,p=(n+s)*h,g,v;if(o===vi)g=(a+r)*d,v=-2*d;else if(o===Fa)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new H,Fn=new Lt,Ed=new H(0,0,0),Td=new H(1,1,1),Pi=new H,pa=new H,xn=new H,wh=new Lt,Eh=new le,$e=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$e.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ad=0,Th=new H,Ts=new le,ui=new Lt,ma=new H,br=new H,Rd=new H,Cd=new le,Ah=new H(1,0,0),Rh=new H(0,1,0),Ch=new H(0,0,1),Ph={type:"added"},Pd={type:"removed"},As={type:"childadded",child:null},Uo={type:"childremoved",child:null},zn=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new $e,n=new le,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new qt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(br,ma,this.up):ui.lookAt(ma,br,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(ui),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pd),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,Rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};zn.DEFAULT_UP=new H(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new H,fi=new H,Fo=new H,di=new H,Rs=new H,Cs=new H,Ih=new H,ko=new H,Oo=new H,Bo=new H,zo=new Jt,Ho=new Jt,Vo=new Jt,es=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),fi.subVectors(n,e),Fo.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(fi),c=kn.dot(Fo),l=fi.dot(fi),h=fi.dot(Fo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(a,di.y),c.addScaledVector(o,di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return zo.setScalar(0),Ho.setScalar(0),Vo.setScalar(0),zo.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zo,r.x),a.addScaledVector(Ho,r.y),a.addScaledVector(Vo,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),fi.subVectors(t,e),kn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),kn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),ko.subVectors(t,n);let c=Rs.dot(ko),l=Cs.dot(ko);if(c<=0&&l<=0)return e.copy(n);Oo.subVectors(t,s);let h=Rs.dot(Oo),d=Cs.dot(Oo);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Rs,a);Bo.subVectors(t,r);let p=Rs.dot(Bo),g=Cs.dot(Bo);if(g>=0&&p<=g)return e.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Cs,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Ih.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Ih,o);let f=1/(m+v+u);return a=v*f,o=u*f,e.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=vd(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Go(a,r,t+1/3),this.g=Go(a,r,t),this.b=Go(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ie.fromWorkingColorSpace(Ze.copy(this),t),Math.round(nn(Ze.r*255,0,255))*65536+Math.round(nn(Ze.g*255,0,255))*256+Math.round(nn(Ze.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=en){ie.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(ga);let n=To(Ii.h,ga.h,e),s=To(Ii.s,ga.s,e),r=To(Ii.l,ga.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new ne;ne.NAMES=bu;var Id=0,Ws=class extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Lr(),this.name="",this.blending=Us,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tr,this.blendDst=Bn,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tr&&(n.blendSrc=this.blendSrc),this.blendDst!==Bn&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},za=class extends Ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gi=Ld();function Ld(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Dd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=nn(i,-65504,65504),gi.floatView[0]=i;let t=gi.uint32View[0],e=t>>23&511;return gi.baseTable[e]+((t&8388607)>>gi.shiftTable[e])}function Nd(i){let t=i>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[t]+(i&1023)]+gi.exponentTable[t],gi.floatView[0]}var Mu={toHalfFloat:Dd,fromHalfFloat:Nd},Ne=new H,va=new $t,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mh&&(t.usage=this.usage),t}};var Ha=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Oe=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ud=0,An=new Lt,Wo=new zn,Ps=new H,yn=new is,Mr=new is,Ge=new H,Ke=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_u(t)?Va:Ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Wo.lookAt(t),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(yn.min,Mr.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,Mr.max),yn.expandByPoint(Ge)):(yn.expandByPoint(Mr.min),yn.expandByPoint(Mr.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ge.fromBufferAttribute(o,l),c&&(Ps.fromBufferAttribute(t,l),Ge.add(Ps)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new H,c[I]=new H;let l=new H,h=new H,d=new H,u=new $t,p=new $t,g=new $t,v=new H,m=new H;function f(I,S,x){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,x),u.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(l),d.sub(l),p.sub(u),g.sub(u);let E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(E),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(E),o[I].add(v),o[S].add(v),o[x].add(v),c[I].add(m),c[S].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,S=b.length;I<S;++I){let x=b[I],E=x.start,L=x.count;for(let D=E,U=E+L;D<U;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new H,_=new H,w=new H,T=new H;function R(I){w.fromBufferAttribute(s,I),T.copy(w);let S=o[I];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(T,S);let E=_.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,E)}for(let I=0,S=b.length;I<S;++I){let x=b[I],E=x.start,L=x.count;for(let D=E,U=E+L;D<U;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,d=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new se(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lh=new Lt,$i=new Bc,xa=new Cr,Dh=new H,ya=new H,_a=new H,ba=new H,qo=new H,Ma=new H,Nh=new H,Sa=new H,ce=class extends zn{constructor(t=new Ke,e=new za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(qo.fromBufferAttribute(d,t),a?Ma.addScaledVector(qo,h):Ma.addScaledVector(qo.sub(e),h))}e.add(Ma)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(xa.containsPoint($i.origin)===!1&&($i.intersectSphere(xa,Dh)===null||$i.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Lh.copy(r).invert(),$i.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,w=y;_<w;_+=3){let T=o.getX(_),R=o.getX(_+1),I=o.getX(_+2);s=wa(this,f,t,n,l,h,d,T,R,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let b=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=wa(this,a,t,n,l,h,d,b,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,w=y;_<w;_+=3){let T=_,R=_+1,I=_+2;s=wa(this,f,t,n,l,h,d,T,R,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let b=m,y=m+1,_=m+2;s=wa(this,a,t,n,l,h,d,b,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Fd(i,t,e,n,s,r,a,o){let c;if(t.side===We?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===bn,o),c===null)return null;Sa.copy(o),Sa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Sa);return l<e.near||l>e.far?null:{distance:l,point:Sa.clone(),object:i}}function wa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ya),i.getVertexPosition(c,_a),i.getVertexPosition(l,ba);let h=Fd(i,t,e,n,ya,_a,ba,Nh);if(h){let d=new H;es.getBarycoord(Nh,ya,_a,ba,d),s&&(h.uv=es.getInterpolatedAttribute(s,o,c,l,d,new $t)),r&&(h.uv1=es.getInterpolatedAttribute(r,o,c,l,d,new $t)),a&&(h.normal=es.getInterpolatedAttribute(a,o,c,l,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new H,materialIndex:0};es.getNormal(ya,_a,ba,u.normal),h.face=u,h.barycoord=d}return h}var Pr=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(d,2));function g(v,m,f,b,y,_,w,T,R,I,S){let x=_/R,E=w/I,L=_/2,D=w/2,U=T/2,q=R+1,z=I+1,K=0,B=0,tt=new H;for(let ot=0;ot<z;ot++){let ut=ot*E-D;for(let yt=0;yt<q;yt++){let kt=yt*x-L;tt[v]=kt*b,tt[m]=ut*y,tt[f]=U,l.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[f]=T>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(yt/R),d.push(1-ot/I),K+=1}}for(let ot=0;ot<I;ot++)for(let ut=0;ut<R;ut++){let yt=u+ut+q*ot,kt=u+ut+q*(ot+1),Z=u+(ut+1)+q*(ot+1),rt=u+(ut+1)+q*ot;c.push(yt,kt,rt),c.push(kt,Z,rt),B+=6}o.addGroup(p,B,S),p+=B,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=qs(i[e]);for(let s in n)t[s]=n[s]}return t}function kd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Su(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Od={clone:qs,merge:tn},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xs=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new H,Uh=new $t,Fh=new $t,sn=class extends Xs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fc*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Uh,Fh),e.subVectors(Fh,Uh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ls=1,zc=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Is,Ls,t,e);s.layers=this.layers,this.add(s);let r=new sn(Is,Ls,t,e);r.layers=this.layers,this.add(r);let a=new sn(Is,Ls,t,e);a.layers=this.layers,this.add(a);let o=new sn(Is,Ls,t,e);o.layers=this.layers,this.add(o);let c=new sn(Is,Ls,t,e);c.layers=this.layers,this.add(c);let l=new sn(Is,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ga=class extends Mn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hc=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ga(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Re}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pr(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Di});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===an&&(e.minFilter=Re),new zc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Xo=new H,Hd=new H,Vd=new qt,mi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xo.subVectors(n,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vd.getNormalMatrix(t),s=this.coplanarPoint(Xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Cr,Ea=new H,Wa=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],b=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,u-l,m-p,_-f).normalize(),n[1].setComponents(c+r,u+l,m+p,_+f).normalize(),n[2].setComponents(c+a,u+h,m+g,_+b).normalize(),n[3].setComponents(c-a,u-h,m-g,_-b).normalize(),n[4].setComponents(c-o,u-d,m-v,_-y).normalize(),e===vi)n[5].setComponents(c+o,u+d,m+v,_+y).normalize();else if(e===Fa)n[5].setComponents(o,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gd(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ys=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let b=f*u-a;for(let y=0;y<l;y++){let _=y*d-r;g.push(_,-b,0),v.push(0,0,1),m.push(y/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<o;b++){let y=b+l*f,_=b+l*(f+1),w=b+1+l*(f+1),T=b+1+l*f;p.push(y,_,T),p.push(_,w,T)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Vp=`struct PhysicalMaterial {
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
}`,Gp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Wd,alphahash_pars_fragment:qd,alphamap_fragment:Xd,alphamap_pars_fragment:Yd,alphatest_fragment:Zd,alphatest_pars_fragment:$d,aomap_fragment:Kd,aomap_pars_fragment:Jd,batching_pars_vertex:Qd,batching_vertex:jd,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:cp,color_fragment:lp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:fp,common:dp,cube_uv_reflection_fragment:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:vp,emissivemap_fragment:xp,emissivemap_pars_fragment:yp,colorspace_fragment:_p,colorspace_pars_fragment:bp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:wp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Fp,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Rp,fog_fragment:Cp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Np,lights_pars_begin:Up,lights_toon_fragment:kp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Gp,lights_fragment_maps:Wp,lights_fragment_end:qp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:$p,map_fragment:Kp,map_pars_fragment:Jp,map_particle_fragment:Qp,map_particle_pars_fragment:jp,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:cm,normal_pars_fragment:lm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:vm,packing:xm,premultiplied_alpha_fragment:ym,project_vertex:_m,dithering_fragment:bm,dithering_pars_fragment:Mm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Tm,shadowmap_vertex:Am,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Fm,transmission_fragment:km,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:zm,uv_vertex:Hm,worldpos_vertex:Vm,background_vert:Gm,background_frag:Wm,backgroundCube_vert:qm,backgroundCube_frag:Xm,cube_vert:Ym,cube_frag:Zm,depth_vert:$m,depth_frag:Km,distanceRGBA_vert:Jm,distanceRGBA_frag:Qm,equirect_vert:jm,equirect_frag:t0,linedashed_vert:e0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:a0,meshmatcap_vert:o0,meshmatcap_frag:c0,meshnormal_vert:l0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:f0,meshphysical_vert:d0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:v0,points_frag:x0,shadow_vert:y0,shadow_frag:_0,sprite_vert:b0,sprite_frag:M0},lt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Qn={basic:{uniforms:tn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:tn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:tn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:tn([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:tn([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:tn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:tn([lt.points,lt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:tn([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:tn([lt.common,lt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:tn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:tn([lt.sprite,lt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:tn([lt.common,lt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:tn([lt.lights,lt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Qn.physical={uniforms:tn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Ta={r:0,b:0,g:0},Ji=new $e,S0=new Lt;function w0(i,t,e,n,s,r,a){let o=new ne(0),c=r===!0?0:1,l,h,d=null,u=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function v(b){let y=!1,_=g(b);_===null?f(o,c):_&&_.isColor&&(f(_,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===$a)?(h===void 0&&(h=new ce(new Pr(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:qs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ji.copy(y.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(Ji)),h.material.toneMapped=ie.getTransfer(_.colorSpace)!==pe,(d!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ce(new Ys(2,2),new De({name:"BackgroundMaterial",uniforms:qs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ie.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,y){b.getRGB(Ta,Su(i)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),c=y,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(o,c)},render:v,addToRenderList:m}}function E0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(x,E,L,D,U){let q=!1,z=d(D,L,E);r!==z&&(r=z,l(r.object)),q=p(x,D,L,U),q&&g(x,D,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(x,E,L,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,E,L){let D=L.wireframe===!0,U=n[x.id];U===void 0&&(U={},n[x.id]=U);let q=U[E.id];q===void 0&&(q={},U[E.id]=q);let z=q[D];return z===void 0&&(z=u(c()),q[D]=z),z}function u(x){let E=[],L=[],D=[];for(let U=0;U<e;U++)E[U]=0,L[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:D,object:x,attributes:{},index:null}}function p(x,E,L,D){let U=r.attributes,q=E.attributes,z=0,K=L.getAttributes();for(let B in K)if(K[B].location>=0){let ot=U[B],ut=q[B];if(ut===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(ut=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(ut=x.instanceColor)),ot===void 0||ot.attribute!==ut||ut&&ot.data!==ut.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function g(x,E,L,D){let U={},q=E.attributes,z=0,K=L.getAttributes();for(let B in K)if(K[B].location>=0){let ot=q[B];ot===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor));let ut={};ut.attribute=ot,ot&&ot.data&&(ut.data=ot.data),U[B]=ut,z++}r.attributes=U,r.attributesNum=z,r.index=D}function v(){let x=r.newAttributes;for(let E=0,L=x.length;E<L;E++)x[E]=0}function m(x){f(x,0)}function f(x,E){let L=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;L[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),U[x]!==E&&(i.vertexAttribDivisor(x,E),U[x]=E)}function b(){let x=r.newAttributes,E=r.enabledAttributes;for(let L=0,D=E.length;L<D;L++)E[L]!==x[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function y(x,E,L,D,U,q,z){z===!0?i.vertexAttribIPointer(x,E,L,U,q):i.vertexAttribPointer(x,E,L,D,U,q)}function _(x,E,L,D){v();let U=D.attributes,q=L.getAttributes(),z=E.defaultAttributeValues;for(let K in q){let B=q[K];if(B.location>=0){let tt=U[K];if(tt===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(tt=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(tt=x.instanceColor)),tt!==void 0){let ot=tt.normalized,ut=tt.itemSize,yt=t.get(tt);if(yt===void 0)continue;let kt=yt.buffer,Z=yt.type,rt=yt.bytesPerElement,bt=Z===i.INT||Z===i.UNSIGNED_INT||tt.gpuType===ll;if(tt.isInterleavedBufferAttribute){let ht=tt.data,It=ht.stride,Nt=tt.offset;if(ht.isInstancedInterleavedBuffer){for(let Xt=0;Xt<B.locationSize;Xt++)f(B.location+Xt,ht.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Xt=0;Xt<B.locationSize;Xt++)m(B.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let Xt=0;Xt<B.locationSize;Xt++)y(B.location+Xt,ut/B.locationSize,Z,ot,It*rt,(Nt+ut/B.locationSize*Xt)*rt,bt)}else{if(tt.isInstancedBufferAttribute){for(let ht=0;ht<B.locationSize;ht++)f(B.location+ht,tt.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ht=0;ht<B.locationSize;ht++)m(B.location+ht);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let ht=0;ht<B.locationSize;ht++)y(B.location+ht,ut/B.locationSize,Z,ot,ut*rt,ut/B.locationSize*ht*rt,bt)}}else if(z!==void 0){let ot=z[K];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(B.location,ot);break;case 3:i.vertexAttrib3fv(B.location,ot);break;case 4:i.vertexAttrib4fv(B.location,ot);break;default:i.vertexAttrib1fv(B.location,ot)}}}}b()}function w(){I();for(let x in n){let E=n[x];for(let L in E){let D=E[L];for(let U in D)h(D[U].object),delete D[U];delete E[L]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;let E=n[x.id];for(let L in E){let D=E[L];for(let U in D)h(D[U].object),delete D[U];delete E[L]}delete n[x.id]}function R(x){for(let E in n){let L=n[E];if(L[x.id]===void 0)continue;let D=L[x.id];for(let U in D)h(D[U].object),delete D[U];delete L[x.id]}}function I(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function T0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function c(l,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function A0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Ae&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ue&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==_n&&!I)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function R0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,y=b*4,_=f.clippingState||null;c.value=_,_=h(g,u,y,p);for(let w=0;w!==y;++w)_[w]=e[w];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let f=p+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,_=p;y!==v;++y,_+=4)a.copy(d[y]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function C0(i){let t=new WeakMap;function e(a,o){return o===ac?a.mapping=zs:o===oc&&(a.mapping=Hs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ac||o===oc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Hc(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zs=class extends Xs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ns=4,kh=[.125,.215,.35,.446,.526,.582],ns=20,Yo=new Zs,Oh=new ne,Zo=null,$o=0,Ko=0,Jo=!1,ji=(1+Math.sqrt(5))/2,Ds=1/ji,Bh=[new H(-ji,Ds,0),new H(ji,Ds,0),new H(-Ds,0,ji),new H(Ds,0,ji),new H(0,ji,-Ds),new H(0,ji,Ds),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],qa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Zo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zo,$o,Ko),this._renderer.xr.enabled=Jo,t.scissorTest=!1,Aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Re,minFilter:Re,generateMipmaps:!1,type:Pn,format:Ae,colorSpace:Fi,depthBuffer:!1},s=zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(r)),this._blurMaterial=I0(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Yo)}_sceneToCubeUV(t,e,n,s){let o=new sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Oh),h.toneMapping=jn,h.autoClear=!1;let p=new za({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new ce(new Pr,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Oh),v=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):b===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let y=this._cubeSize;Aa(s,b*y,f>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Aa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Yo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bh[(s-r-1)%Bh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ce(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ns-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ns;m>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);let f=[],b=0;for(let R=0;R<ns;++R){let I=R/v,S=Math.exp(-I*I/2);f.push(S),R===0?b+=S:R<m&&(b+=2*S)}for(let R=0;R<f.length;R++)f[R]=f[R]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let _=this._sizeLods[s],w=3*_*(s>y-Ns?s-y+Ns:0),T=4*(this._cubeSize-_);Aa(e,w,T,3*_,2*_),c.setRenderTarget(e),c.render(d,Yo)}};function P0(i){let t=[],e=[],n=[],s=i,r=i-Ns+1+kh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ns?c=kh[a-i+Ns-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,f=1,b=new Float32Array(v*g*p),y=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,I=T>2?0:-1,S=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];b.set(S,v*g*T),y.set(u,m*g*T);let x=[T,T,T,T,T,T];_.set(x,f*g*T)}let w=new Ke;w.setAttribute("position",new se(b,v)),w.setAttribute("uv",new se(y,m)),w.setAttribute("faceIndex",new se(_,f)),t.push(w),s>Ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zh(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function I0(i,t,e){let n=new Float32Array(ns),s=new H(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Hh(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Vh(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function L0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ac||c===oc,h=c===zs||c===Hs;if(l||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new qa(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new qa(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function D0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function N0(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let v=u.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(d){let u=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let y=0,_=b.length;y<_;y+=3){let w=b[y+0],T=b[y+1],R=b[y+2];u.push(w,T,T,R,R,w)}}else if(g!==void 0){let b=g.array;v=g.version;for(let y=0,_=b.length/3-1;y<_;y+=3){let w=y+0,T=y+1,R=y+2;u.push(w,T,T,R,R,w)}}else return;let m=new(_u(u)?Va:Ha)(u,1);m.version=v;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function U0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,v,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*v[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function F0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function k0(i,t,e){let n=new WeakMap,s=new Jt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*w*4*d),R=new yi(T,_,w,d);R.type=_n,R.needsUpdate=!0;let I=y*4;for(let x=0;x<d;x++){let E=m[x],L=f[x],D=b[x],U=_*w*4*x;for(let q=0;q<E.count;q++){let z=q*I;p===!0&&(s.fromBufferAttribute(E,q),T[U+z+0]=s.x,T[U+z+1]=s.y,T[U+z+2]=s.z,T[U+z+3]=0),g===!0&&(s.fromBufferAttribute(L,q),T[U+z+4]=s.x,T[U+z+5]=s.y,T[U+z+6]=s.z,T[U+z+7]=0),v===!0&&(s.fromBufferAttribute(D,q),T[U+z+8]=s.x,T[U+z+9]=s.y,T[U+z+10]=s.z,T[U+z+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new $t(_,w)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function O0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var _i=class extends Mn{constructor(t,e,n,s,r,a,o,c,l,h=Fs){if(h!==Fs&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fs&&(n=Rn),n===void 0&&h===Gs&&(n=Vs),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ke,this.minFilter=c!==void 0?c:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Eu=new Mn,Gh=new _i(1,1),Tu=new yi,Au=new Rr,Ru=new Ga,Wh=[],qh=[],Xh=new Float32Array(16),Yh=new Float32Array(9),Zh=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ja(i,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function G0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Zh.set(n),i.uniformMatrix2fv(this.addr,!1,Zh),ze(e,n)}}function W0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Yh.set(n),i.uniformMatrix3fv(this.addr,!1,Yh),ze(e,n)}}function q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),ze(e,n)}}function X0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function K0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gh.compareFunction=yu,r=Gh):r=Eu,e.setTexture2D(t||r,s)}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Au,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ru,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function sg(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return H0;case 35666:return V0;case 35674:return G0;case 35675:return W0;case 35676:return q0;case 5124:case 35670:return X0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return $0;case 5125:return K0;case 36294:return J0;case 36295:return Q0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}function rg(i,t){i.uniform1fv(this.addr,t)}function ag(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function og(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function cg(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function lg(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hg(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ug(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fg(i,t){i.uniform1iv(this.addr,t)}function dg(i,t){i.uniform2iv(this.addr,t)}function pg(i,t){i.uniform3iv(this.addr,t)}function mg(i,t){i.uniform4iv(this.addr,t)}function gg(i,t){i.uniform1uiv(this.addr,t)}function vg(i,t){i.uniform2uiv(this.addr,t)}function xg(i,t){i.uniform3uiv(this.addr,t)}function yg(i,t){i.uniform4uiv(this.addr,t)}function _g(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Eu,r[a])}function bg(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Au,r[a])}function Mg(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ru,r[a])}function Sg(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tu,r[a])}function wg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return cg;case 35674:return lg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return vg;case 36295:return xg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Sg}}var Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sg(e.type)}},Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wg(e.type)}},Wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Qo=/(\w+)(\])?(\[|\.)?/g;function $h(i,t){i.seq.push(t),i.map[t.id]=t}function Eg(i,t,e){let n=i.name,s=n.length;for(Qo.lastIndex=0;;){let r=Qo.exec(n),a=Qo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){$h(e,l===void 0?new Vc(o,i,t):new Gc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Wc(o),$h(e,d)),e=d}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Eg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tg=37297,Ag=0;function Rg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jh=new qt;function Cg(i){ie._getMatrix(Jh,ie.workingColorSpace,i);let t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Ka:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Rg(i.getShaderSource(t),a)}else return s}function Pg(i,t){let e=Cg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ig(i,t){let e;switch(t){case Qf:e="Linear";break;case jf:e="Reinhard";break;case td:e="Cineon";break;case ed:e="ACESFilmic";break;case id:e="AgX";break;case sd:e="Neutral";break;case nd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ra=new H;function Lg(){ie.getLuminanceCoefficients(Ra);let i=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function Ng(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ug(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function wr(i){return i!==""}function jh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(Fg,Og)}var kg=new Map;function Og(i,t){let e=Zt[t];if(e===void 0){let n=kg.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}var Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(Bg,zg)}function zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ou?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Vg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Hs:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hs&&(t="ENVMAP_MODE_REFRACTION"),t}function Wg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cu:t="ENVMAP_BLENDING_MULTIPLY";break;case Kf:t="ENVMAP_BLENDING_MIX";break;case Jf:t="ENVMAP_BLENDING_ADD";break}return t}function qg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Hg(e),l=Vg(e),h=Gg(e),d=Wg(e),u=qg(e),p=Dg(e),g=Ng(r),v=s.createProgram(),m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wr).join(`
`),f.length>0&&(f+=`
`)):(m=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),f=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==jn?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Pg("linearToOutputTexel",e.outputColorSpace),Lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wr).join(`
`)),a=qc(a),a=jh(a,e),a=tu(a,e),o=qc(o),o=jh(o,e),o=tu(o,e),a=eu(a),o=eu(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=b+m+a,_=b+f+o,w=Kh(s,s.VERTEX_SHADER,y),T=Kh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,w),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(w).trim(),U=s.getShaderInfoLog(T).trim(),q=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,T);else{let K=Qh(s,w,"vertex"),B=Qh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+K+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||U==="")&&(z=!1);z&&(E.diagnostics={runnable:q,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:f}})}s.deleteShader(w),s.deleteShader(T),I=new Os(s,v),S=Ug(s,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Tg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=T,this}var Yg=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yc(t),e.set(t,n)),n}},Yc=class{constructor(t){this.id=Yg++,this.code=t,this.usedTimes=0}};function Zg(i,t,e,n,s,r,a){let o=new Ba,c=new Xc,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,x,E,L,D){let U=L.fog,q=D.geometry,z=S.isMeshStandardMaterial?L.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),B=K&&K.mapping===$a?K.image.height:null,tt=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ut=ot!==void 0?ot.length:0,yt=0;q.morphAttributes.position!==void 0&&(yt=1),q.morphAttributes.normal!==void 0&&(yt=2),q.morphAttributes.color!==void 0&&(yt=3);let kt,Z,rt,bt;if(tt){let de=Qn[tt];kt=de.vertexShader,Z=de.fragmentShader}else kt=S.vertexShader,Z=S.fragmentShader,c.update(S),rt=c.getVertexShaderID(S),bt=c.getFragmentShaderID(S);let ht=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,Xt=D.isBatchedMesh===!0,me=!!S.map,ee=!!S.matcap,ge=!!K,F=!!S.aoMap,je=!!S.lightMap,te=!!S.bumpMap,jt=!!S.normalMap,Ct=!!S.displacementMap,ve=!!S.emissiveMap,Pt=!!S.metalnessMap,C=!!S.roughnessMap,M=S.anisotropy>0,G=S.clearcoat>0,J=S.dispersion>0,W=S.iridescence>0,V=S.sheen>0,it=S.transmission>0,et=M&&!!S.anisotropyMap,ft=G&&!!S.clearcoatMap,Ht=G&&!!S.clearcoatNormalMap,nt=G&&!!S.clearcoatRoughnessMap,gt=W&&!!S.iridescenceMap,At=W&&!!S.iridescenceThicknessMap,Dt=V&&!!S.sheenColorMap,_t=V&&!!S.sheenRoughnessMap,Vt=!!S.specularMap,Yt=!!S.specularColorMap,ye=!!S.specularIntensityMap,N=it&&!!S.transmissionMap,dt=it&&!!S.thicknessMap,$=!!S.gradientMap,Q=!!S.alphaMap,vt=S.alphaTest>0,pt=!!S.alphaHash,Gt=!!S.extensions,Ie=jn;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let Xe={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:kt,fragmentShader:Z,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:bt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Xt,batchingColor:Xt&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Fi,alphaToCoverage:!!S.alphaToCoverage,map:me,matcap:ee,envMap:ge,envMapMode:ge&&K.mapping,envMapCubeUVHeight:B,aoMap:F,lightMap:je,bumpMap:te,normalMap:jt,displacementMap:u&&Ct,emissiveMap:ve,normalMapObjectSpace:jt&&S.normalMapType===ld,normalMapTangentSpace:jt&&S.normalMapType===cd,metalnessMap:Pt,roughnessMap:C,anisotropy:M,anisotropyMap:et,clearcoat:G,clearcoatMap:ft,clearcoatNormalMap:Ht,clearcoatRoughnessMap:nt,dispersion:J,iridescence:W,iridescenceMap:gt,iridescenceThicknessMap:At,sheen:V,sheenColorMap:Dt,sheenRoughnessMap:_t,specularMap:Vt,specularColorMap:Yt,specularIntensityMap:ye,transmission:it,transmissionMap:N,thicknessMap:dt,gradientMap:$,opaque:S.transparent===!1&&S.blending===Us&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:vt,alphaHash:pt,combine:S.combine,mapUv:me&&v(S.map.channel),aoMapUv:F&&v(S.aoMap.channel),lightMapUv:je&&v(S.lightMap.channel),bumpMapUv:te&&v(S.bumpMap.channel),normalMapUv:jt&&v(S.normalMap.channel),displacementMapUv:Ct&&v(S.displacementMap.channel),emissiveMapUv:ve&&v(S.emissiveMap.channel),metalnessMapUv:Pt&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:et&&v(S.anisotropyMap.channel),clearcoatMapUv:ft&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:At&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(S.sheenRoughnessMap.channel),specularMapUv:Vt&&v(S.specularMap.channel),specularColorMapUv:Yt&&v(S.specularColorMap.channel),specularIntensityMapUv:ye&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:dt&&v(S.thicknessMap.channel),alphaMapUv:Q&&v(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(jt||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(me||Q),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:D.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:yt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:me&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===oe,flipSided:S.side===We,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Gt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&S.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function f(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)x.push(E),x.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(b(x,S),y(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function b(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let x=g[S.type],E;if(x){let L=Qn[x];E=Od.clone(L.uniforms)}else E=S.uniforms;return E}function w(S,x){let E;for(let L=0,D=h.length;L<D;L++){let U=h[L];if(U.cacheKey===x){E=U,++E.usedTimes;break}}return E===void 0&&(E=new Xg(i,x,S,r),h.push(E)),E}function T(S){if(--S.usedTimes===0){let x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:I}}function $g(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,p,g,v,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),t++,f}function o(d,u,p,g,v,m){let f=a(d,u,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,u,p,g,v,m){let f=a(d,u,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||Kg),n.length>1&&n.sort(u||iu),s.length>1&&s.sort(u||iu)}function h(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Jg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new su,i.set(n,[a])):s>=r.length?(a=new su,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new ne};break;case"SpotLight":e={position:new H,direction:new H,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){let t=new Qg,e=jg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new Lt,a=new Lt;function o(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,b=0,y=0,_=0,w=0,T=0,R=0;l.sort(ev);for(let S=0,x=l.length;S<x;S++){let E=l[S],L=E.color,D=E.intensity,U=E.distance,q=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=L.r*D,d+=L.g*D,u+=L.b*D;else if(E.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(E.sh.coefficients[z],D);R++}else if(E.isDirectionalLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let K=E.shadow,B=e.get(E);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=E.shadow.matrix,b++}n.directional[p]=z,p++}else if(E.isSpotLight){let z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(L).multiplyScalar(D),z.distance=U,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[v]=z;let K=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,K.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[v]=K.matrix,E.castShadow){let B=e.get(E);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=q,_++}v++}else if(E.isRectAreaLight){let z=t.get(E);z.color.copy(L).multiplyScalar(D),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=z,m++}else if(E.isPointLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let K=E.shadow,B=e.get(E);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,B.shadowCameraNear=K.camera.near,B.shadowCameraFar=K.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=E.shadow.matrix,y++}n.point[g]=z,g++}else if(E.isHemisphereLight){let z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(D),z.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[f]=z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==b||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=b,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=R,n.version=tv++)}function c(l,h){let d=0,u=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){let y=l[f];if(y.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function ru(i){let t=new nv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function iv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ru(i),t.set(s,[o])):r>=a.length?(o=new ru(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zc=class extends Ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$c=class extends Ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`;function av(i,t,e){let n=new Wa,s=new $t,r=new $t,a=new Jt,o=new Zc({depthPacking:od}),c=new $c,l={},h=e.maxTextureSize,d={[bn]:We,[We]:bn,[oe]:oe},u=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ce(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let f=this.type;this.render=function(T,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),x=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Di),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=f!==pi&&this.type===pi,U=f===pi&&this.type!==pi;for(let q=0,z=T.length;q<z;q++){let K=T[q],B=K.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let tt=B.getFrameExtents();if(s.multiply(tt),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,B.mapSize.y=r.y)),B.map===null||D===!0||U===!0){let ut=this.type!==pi?{minFilter:ke,magFilter:ke}:{};B.map!==null&&B.map.dispose(),B.map=new pn(s.x,s.y,ut),B.map.texture.name=K.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ot=B.getViewportCount();for(let ut=0;ut<ot;ut++){let yt=B.getViewport(ut);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),L.viewport(a),B.updateMatrices(K,ut),n=B.getFrustum(),_(R,I,B.camera,K,this.type)}B.isPointLightShadow!==!0&&this.type===pi&&b(B,I),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,E)};function b(T,R){let I=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new pn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,I,u,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,I,p,v,null)}function y(T,R,I,S){let x=null,E=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)x=E;else if(x=I.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let L=x.uuid,D=R.uuid,U=l[L];U===void 0&&(U={},l[L]=U);let q=U[D];q===void 0&&(q=x.clone(),U[D]=q,R.addEventListener("dispose",w)),x=q}if(x.visible=R.visible,x.wireframe=R.wireframe,S===pi?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:d[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let L=i.properties.get(x);L.light=I}return x}function _(T,R,I,S,x){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===pi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let D=t.update(T),U=T.material;if(Array.isArray(U)){let q=D.groups;for(let z=0,K=q.length;z<K;z++){let B=q[z],tt=U[B.materialIndex];if(tt&&tt.visible){let ot=y(T,tt,S,x);T.onBeforeShadow(i,T,R,I,D,ot,B),i.renderBufferDirect(I,null,D,ot,T,B),T.onAfterShadow(i,T,R,I,D,ot,B)}}}else if(U.visible){let q=y(T,U,S,x);T.onBeforeShadow(i,T,R,I,D,q,null),i.renderBufferDirect(I,null,D,q,T,null),T.onAfterShadow(i,T,R,I,D,q,null)}}let L=T.children;for(let D=0,U=L.length;D<U;D++)_(L[D],R,I,S,x)}function w(T){T.target.removeEventListener("dispose",w);for(let I in l){let S=l[I],x=T.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}var ov={[jo]:tc,[ec]:sc,[nc]:rc,[Bs]:ic,[tc]:jo,[sc]:ec,[rc]:nc,[ic]:Bs};function cv(i,t){function e(){let N=!1,dt=new Jt,$=null,Q=new Jt(0,0,0,0);return{setMask:function(vt){$!==vt&&!N&&(i.colorMask(vt,vt,vt,vt),$=vt)},setLocked:function(vt){N=vt},setClear:function(vt,pt,Gt,Ie,Xe){Xe===!0&&(vt*=Ie,pt*=Ie,Gt*=Ie),dt.set(vt,pt,Gt,Ie),Q.equals(dt)===!1&&(i.clearColor(vt,pt,Gt,Ie),Q.copy(dt))},reset:function(){N=!1,$=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,$=null,Q=null,vt=null;return{setReversed:function(pt){if(dt!==pt){let Gt=t.get("EXT_clip_control");dt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let Ie=vt;vt=null,this.setClear(Ie)}dt=pt},getReversed:function(){return dt},setTest:function(pt){pt?ht(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(pt){$!==pt&&!N&&(i.depthMask(pt),$=pt)},setFunc:function(pt){if(dt&&(pt=ov[pt]),Q!==pt){switch(pt){case jo:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=pt}},setLocked:function(pt){N=pt},setClear:function(pt){vt!==pt&&(dt&&(pt=1-pt),i.clearDepth(pt),vt=pt)},reset:function(){N=!1,$=null,Q=null,vt=null,dt=!1}}}function s(){let N=!1,dt=null,$=null,Q=null,vt=null,pt=null,Gt=null,Ie=null,Xe=null;return{setTest:function(de){N||(de?ht(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(de){dt!==de&&!N&&(i.stencilMask(de),dt=de)},setFunc:function(de,Dn,oi){($!==de||Q!==Dn||vt!==oi)&&(i.stencilFunc(de,Dn,oi),$=de,Q=Dn,vt=oi)},setOp:function(de,Dn,oi){(pt!==de||Gt!==Dn||Ie!==oi)&&(i.stencilOp(de,Dn,oi),pt=de,Gt=Dn,Ie=oi)},setLocked:function(de){N=de},setClear:function(de){Xe!==de&&(i.clearStencil(de),Xe=de)},reset:function(){N=!1,dt=null,$=null,Q=null,vt=null,pt=null,Gt=null,Ie=null,Xe=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,b=null,y=null,_=null,w=null,T=null,R=new ne(0,0,0),I=0,S=!1,x=null,E=null,L=null,D=null,U=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=K>=2);let tt=null,ot={},ut=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),kt=new Jt().fromArray(ut),Z=new Jt().fromArray(yt);function rt(N,dt,$,Q){let vt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(N,pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<$;Gt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(dt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return pt}let bt={};bt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(Bs),te(!1),jt(oh),ht(i.CULL_FACE),F(Di);function ht(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function It(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Nt(N,dt){return d[N]!==dt?(i.bindFramebuffer(N,dt),d[N]=dt,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=dt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Xt(N,dt){let $=p,Q=!1;if(N){$=u.get(dt),$===void 0&&($=[],u.set(dt,$));let vt=N.textures;if($.length!==vt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Gt=vt.length;pt<Gt;pt++)$[pt]=i.COLOR_ATTACHMENT0+pt;$.length=vt.length,Q=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Q=!0);Q&&i.drawBuffers($)}function me(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let ee={[ts]:i.FUNC_ADD,[Uf]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};ee[kf]=i.MIN,ee[Of]=i.MAX;let ge={[Ir]:i.ZERO,[Gn]:i.ONE,[Bf]:i.SRC_COLOR,[Tr]:i.SRC_ALPHA,[qf]:i.SRC_ALPHA_SATURATE,[Gf]:i.DST_COLOR,[Hf]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[Bn]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Xf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Zf]:i.CONSTANT_ALPHA,[$f]:i.ONE_MINUS_CONSTANT_ALPHA};function F(N,dt,$,Q,vt,pt,Gt,Ie,Xe,de){if(N===Di){v===!0&&(It(i.BLEND),v=!1);return}if(v===!1&&(ht(i.BLEND),v=!0),N!==bi){if(N!==m||de!==S){if((f!==ts||_!==ts)&&(i.blendEquation(i.FUNC_ADD),f=ts,_=ts),de)switch(N){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,y=null,w=null,T=null,R.set(0,0,0),I=0,m=N,S=de}return}vt=vt||dt,pt=pt||$,Gt=Gt||Q,(dt!==f||vt!==_)&&(i.blendEquationSeparate(ee[dt],ee[vt]),f=dt,_=vt),($!==b||Q!==y||pt!==w||Gt!==T)&&(i.blendFuncSeparate(ge[$],ge[Q],ge[pt],ge[Gt]),b=$,y=Q,w=pt,T=Gt),(Ie.equals(R)===!1||Xe!==I)&&(i.blendColor(Ie.r,Ie.g,Ie.b,Xe),R.copy(Ie),I=Xe),m=N,S=!1}function je(N,dt){N.side===oe?It(i.CULL_FACE):ht(i.CULL_FACE);let $=N.side===We;dt&&($=!$),te($),N.blending===Us&&N.transparent===!1?F(Di):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Q=N.stencilWrite;o.setTest(Q),Q&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(N){x!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),x=N)}function jt(N){N!==Lf?(ht(i.CULL_FACE),N!==E&&(N===oh?i.cullFace(i.BACK):N===Df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),E=N}function Ct(N){N!==L&&(z&&i.lineWidth(N),L=N)}function ve(N,dt,$){N?(ht(i.POLYGON_OFFSET_FILL),(D!==dt||U!==$)&&(i.polygonOffset(dt,$),D=dt,U=$)):It(i.POLYGON_OFFSET_FILL)}function Pt(N){N?ht(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+q-1),tt!==N&&(i.activeTexture(N),tt=N)}function M(N,dt,$){$===void 0&&(tt===null?$=i.TEXTURE0+q-1:$=tt);let Q=ot[$];Q===void 0&&(Q={type:void 0,texture:void 0},ot[$]=Q),(Q.type!==N||Q.texture!==dt)&&(tt!==$&&(i.activeTexture($),tt=$),i.bindTexture(N,dt||bt[N]),Q.type=N,Q.texture=dt)}function G(){let N=ot[tt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(N){kt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),kt.copy(N))}function _t(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function Vt(N,dt){let $=l.get(dt);$===void 0&&($=new WeakMap,l.set(dt,$));let Q=$.get(N);Q===void 0&&(Q=i.getUniformBlockIndex(dt,N.name),$.set(N,Q))}function Yt(N,dt){let Q=l.get(dt).get(N);c.get(dt)!==Q&&(i.uniformBlockBinding(dt,Q,N.__bindingPointIndex),c.set(dt,Q))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,ot={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,b=null,y=null,_=null,w=null,T=null,R=new ne(0,0,0),I=0,S=!1,x=null,E=null,L=null,D=null,U=null,kt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:It,bindFramebuffer:Nt,drawBuffers:Xt,useProgram:me,setBlending:F,setMaterial:je,setFlipSided:te,setCullFace:jt,setLineWidth:Ct,setPolygonOffset:ve,setScissorTest:Pt,activeTexture:C,bindTexture:M,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:W,texImage2D:gt,texImage3D:At,updateUBOMapping:Vt,uniformBlockBinding:Yt,texStorage2D:Ht,texStorage3D:nt,texSubImage2D:V,texSubImage3D:it,compressedTexSubImage2D:et,compressedTexSubImage3D:ft,scissor:Dt,viewport:_t,reset:ye}}function au(i,t,e,n){let s=lv(n);switch(e){case du:return i*t;case mu:return i*t;case gu:return i*t*2;case Ks:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case vu:return i*t*2/s.components*s.byteLength;case dl:return i*t*2/s.components*s.byteLength;case pu:return i*t*3/s.components*s.byteLength;case Ae:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case uc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xu:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lv(i){switch(i){case Ue:case hu:return{byteLength:1,components:1};case Ar:case uu:case Pn:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Rn:case ll:case _n:return{byteLength:4,components:1};case fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $t,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return p?new OffscreenCanvas(C,M):ka("canvas")}function v(C,M,G){let J=1,W=Pt(C);if((W.width>G||W.height>G)&&(J=G/Math.max(W.width,W.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let V=Math.floor(J*W.width),it=Math.floor(J*W.height);d===void 0&&(d=g(V,it));let et=M?g(V,it):d;return et.width=V,et.height=it,et.getContext("2d").drawImage(C,0,0,V,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+V+"x"+it+")."),et}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,M,G,J,W=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let V=M;if(M===i.RED&&(G===i.FLOAT&&(V=i.R32F),G===i.HALF_FLOAT&&(V=i.R16F),G===i.UNSIGNED_BYTE&&(V=i.R8)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(V=i.R8UI),G===i.UNSIGNED_SHORT&&(V=i.R16UI),G===i.UNSIGNED_INT&&(V=i.R32UI),G===i.BYTE&&(V=i.R8I),G===i.SHORT&&(V=i.R16I),G===i.INT&&(V=i.R32I)),M===i.RG&&(G===i.FLOAT&&(V=i.RG32F),G===i.HALF_FLOAT&&(V=i.RG16F),G===i.UNSIGNED_BYTE&&(V=i.RG8)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(V=i.RG8UI),G===i.UNSIGNED_SHORT&&(V=i.RG16UI),G===i.UNSIGNED_INT&&(V=i.RG32UI),G===i.BYTE&&(V=i.RG8I),G===i.SHORT&&(V=i.RG16I),G===i.INT&&(V=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(V=i.RGB8UI),G===i.UNSIGNED_SHORT&&(V=i.RGB16UI),G===i.UNSIGNED_INT&&(V=i.RGB32UI),G===i.BYTE&&(V=i.RGB8I),G===i.SHORT&&(V=i.RGB16I),G===i.INT&&(V=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),G===i.UNSIGNED_INT&&(V=i.RGBA32UI),G===i.BYTE&&(V=i.RGBA8I),G===i.SHORT&&(V=i.RGBA16I),G===i.INT&&(V=i.RGBA32I)),M===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),M===i.RGBA){let it=W?Ka:ie.getTransfer(J);G===i.FLOAT&&(V=i.RGBA32F),G===i.HALF_FLOAT&&(V=i.RGBA16F),G===i.UNSIGNED_BYTE&&(V=it===pe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function _(C,M){let G;return C?M===null||M===Rn||M===Vs?G=i.DEPTH24_STENCIL8:M===_n?G=i.DEPTH32F_STENCIL8:M===Ar&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Rn||M===Vs?G=i.DEPTH_COMPONENT24:M===_n?G=i.DEPTH_COMPONENT32F:M===Ar&&(G=i.DEPTH_COMPONENT16),G}function w(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ke&&C.minFilter!==Re?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function T(C){let M=C.target;M.removeEventListener("dispose",T),I(M),M.isVideoTexture&&h.delete(M)}function R(C){let M=C.target;M.removeEventListener("dispose",R),x(M)}function I(C){let M=n.get(C);if(M.__webglInit===void 0)return;let G=C.source,J=u.get(G);if(J){let W=J[M.__cacheKey];W.usedTimes--,W.usedTimes===0&&S(C),Object.keys(J).length===0&&u.delete(G)}n.remove(C)}function S(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let G=C.source,J=u.get(G);delete J[M.__cacheKey],a.memory.textures--}function x(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let W=0;W<M.__webglFramebuffer[J].length;W++)i.deleteFramebuffer(M.__webglFramebuffer[J][W]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=C.textures;for(let J=0,W=G.length;J<W;J++){let V=n.get(G[J]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(G[J])}n.remove(C)}let E=0;function L(){E=0}function D(){let C=E;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),E+=1,C}function U(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function q(C,M){let G=n.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,C,M);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function z(C,M){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Z(G,C,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function K(C,M){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Z(G,C,M);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function B(C,M){let G=n.get(C);if(C.version>0&&G.__version!==C.version){rt(G,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}let tt={[ti]:i.REPEAT,[rn]:i.CLAMP_TO_EDGE,[cc]:i.MIRRORED_REPEAT},ot={[ke]:i.NEAREST,[rd]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[an]:i.LINEAR_MIPMAP_LINEAR},ut={[hd]:i.NEVER,[gd]:i.ALWAYS,[ud]:i.LESS,[yu]:i.LEQUAL,[fd]:i.EQUAL,[md]:i.GEQUAL,[dd]:i.GREATER,[pd]:i.NOTEQUAL};function yt(C,M){if(M.type===_n&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Re||M.magFilter===So||M.magFilter===ca||M.magFilter===an||M.minFilter===Re||M.minFilter===So||M.minFilter===ca||M.minFilter===an)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,tt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,tt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,tt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ot[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ot[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ke||M.minFilter!==ca&&M.minFilter!==an||M.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function kt(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",T));let J=M.source,W=u.get(J);W===void 0&&(W={},u.set(J,W));let V=U(M);if(V!==C.__cacheKey){W[V]===void 0&&(W[V]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),W[V].usedTimes++;let it=W[C.__cacheKey];it!==void 0&&(W[C.__cacheKey].usedTimes--,it.usedTimes===0&&S(M)),C.__cacheKey=V,C.__webglTexture=W[V].texture}return G}function Z(C,M,G){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let W=kt(C,M),V=M.source;e.bindTexture(J,C.__webglTexture,i.TEXTURE0+G);let it=n.get(V);if(V.version!==it.__version||W===!0){e.activeTexture(i.TEXTURE0+G);let et=ie.getPrimaries(ie.workingColorSpace),ft=M.colorSpace===On?null:ie.getPrimaries(M.colorSpace),Ht=M.colorSpace===On||et===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let nt=v(M.image,!1,s.maxTextureSize);nt=ve(M,nt);let gt=r.convert(M.format,M.colorSpace),At=r.convert(M.type),Dt=y(M.internalFormat,gt,At,M.colorSpace,M.isVideoTexture);yt(J,M);let _t,Vt=M.mipmaps,Yt=M.isVideoTexture!==!0,ye=it.__version===void 0||W===!0,N=V.dataReady,dt=w(M,nt);if(M.isDepthTexture)Dt=_(M.format===Gs,M.type),ye&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Dt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,gt,At,null));else if(M.isDataTexture)if(Vt.length>0){Yt&&ye&&e.texStorage2D(i.TEXTURE_2D,dt,Dt,Vt[0].width,Vt[0].height);for(let $=0,Q=Vt.length;$<Q;$++)_t=Vt[$],Yt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,_t.width,_t.height,gt,At,_t.data):e.texImage2D(i.TEXTURE_2D,$,Dt,_t.width,_t.height,0,gt,At,_t.data);M.generateMipmaps=!1}else Yt?(ye&&e.texStorage2D(i.TEXTURE_2D,dt,Dt,nt.width,nt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,gt,At,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,gt,At,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Yt&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Dt,Vt[0].width,Vt[0].height,nt.depth);for(let $=0,Q=Vt.length;$<Q;$++)if(_t=Vt[$],M.format!==Ae)if(gt!==null)if(Yt){if(N)if(M.layerUpdates.size>0){let vt=au(_t.width,_t.height,M.format,M.type);for(let pt of M.layerUpdates){let Gt=_t.data.subarray(pt*vt/_t.data.BYTES_PER_ELEMENT,(pt+1)*vt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,pt,_t.width,_t.height,1,gt,Gt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,_t.width,_t.height,nt.depth,gt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Dt,_t.width,_t.height,nt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,_t.width,_t.height,nt.depth,gt,At,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Dt,_t.width,_t.height,nt.depth,0,gt,At,_t.data)}else{Yt&&ye&&e.texStorage2D(i.TEXTURE_2D,dt,Dt,Vt[0].width,Vt[0].height);for(let $=0,Q=Vt.length;$<Q;$++)_t=Vt[$],M.format!==Ae?gt!==null?Yt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,_t.width,_t.height,gt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Dt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,_t.width,_t.height,gt,At,_t.data):e.texImage2D(i.TEXTURE_2D,$,Dt,_t.width,_t.height,0,gt,At,_t.data)}else if(M.isDataArrayTexture)if(Yt){if(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Dt,nt.width,nt.height,nt.depth),N)if(M.layerUpdates.size>0){let $=au(nt.width,nt.height,M.format,M.type);for(let Q of M.layerUpdates){let vt=nt.data.subarray(Q*$/nt.data.BYTES_PER_ELEMENT,(Q+1)*$/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,gt,At,vt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,At,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,nt.width,nt.height,nt.depth,0,gt,At,nt.data);else if(M.isData3DTexture)Yt?(ye&&e.texStorage3D(i.TEXTURE_3D,dt,Dt,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,At,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,nt.width,nt.height,nt.depth,0,gt,At,nt.data);else if(M.isFramebufferTexture){if(ye)if(Yt)e.texStorage2D(i.TEXTURE_2D,dt,Dt,nt.width,nt.height);else{let $=nt.width,Q=nt.height;for(let vt=0;vt<dt;vt++)e.texImage2D(i.TEXTURE_2D,vt,Dt,$,Q,0,gt,At,null),$>>=1,Q>>=1}}else if(Vt.length>0){if(Yt&&ye){let $=Pt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Dt,$.width,$.height)}for(let $=0,Q=Vt.length;$<Q;$++)_t=Vt[$],Yt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,gt,At,_t):e.texImage2D(i.TEXTURE_2D,$,Dt,gt,At,_t);M.generateMipmaps=!1}else if(Yt){if(ye){let $=Pt(nt);e.texStorage2D(i.TEXTURE_2D,dt,Dt,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,At,nt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,gt,At,nt);m(M)&&f(J),it.__version=V.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function rt(C,M,G){if(M.image.length!==6)return;let J=kt(C,M),W=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let V=n.get(W);if(W.version!==V.__version||J===!0){e.activeTexture(i.TEXTURE0+G);let it=ie.getPrimaries(ie.workingColorSpace),et=M.colorSpace===On?null:ie.getPrimaries(M.colorSpace),ft=M.colorSpace===On||it===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Ht=M.isCompressedTexture||M.image[0].isCompressedTexture,nt=M.image[0]&&M.image[0].isDataTexture,gt=[];for(let Q=0;Q<6;Q++)!Ht&&!nt?gt[Q]=v(M.image[Q],!0,s.maxCubemapSize):gt[Q]=nt?M.image[Q].image:M.image[Q],gt[Q]=ve(M,gt[Q]);let At=gt[0],Dt=r.convert(M.format,M.colorSpace),_t=r.convert(M.type),Vt=y(M.internalFormat,Dt,_t,M.colorSpace),Yt=M.isVideoTexture!==!0,ye=V.__version===void 0||J===!0,N=W.dataReady,dt=w(M,At);yt(i.TEXTURE_CUBE_MAP,M);let $;if(Ht){Yt&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Vt,At.width,At.height);for(let Q=0;Q<6;Q++){$=gt[Q].mipmaps;for(let vt=0;vt<$.length;vt++){let pt=$[vt];M.format!==Ae?Dt!==null?Yt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,pt.width,pt.height,Dt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,Vt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,pt.width,pt.height,Dt,_t,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,Vt,pt.width,pt.height,0,Dt,_t,pt.data)}}}else{if($=M.mipmaps,Yt&&ye){$.length>0&&dt++;let Q=Pt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Vt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,gt[Q].width,gt[Q].height,Dt,_t,gt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Vt,gt[Q].width,gt[Q].height,0,Dt,_t,gt[Q].data);for(let vt=0;vt<$.length;vt++){let Gt=$[vt].image[Q].image;Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,Gt.width,Gt.height,Dt,_t,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,Vt,Gt.width,Gt.height,0,Dt,_t,Gt.data)}}else{Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Dt,_t,gt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Vt,Dt,_t,gt[Q]);for(let vt=0;vt<$.length;vt++){let pt=$[vt];Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,Dt,_t,pt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,Vt,Dt,_t,pt.image[Q])}}}m(M)&&f(i.TEXTURE_CUBE_MAP),V.__version=W.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function bt(C,M,G,J,W,V){let it=r.convert(G.format,G.colorSpace),et=r.convert(G.type),ft=y(G.internalFormat,it,et,G.colorSpace),Ht=n.get(M),nt=n.get(G);if(nt.__renderTarget=M,!Ht.__hasExternalTextures){let gt=Math.max(1,M.width>>V),At=Math.max(1,M.height>>V);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?e.texImage3D(W,V,ft,gt,At,M.depth,0,it,et,null):e.texImage2D(W,V,ft,gt,At,0,it,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),jt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,W,nt.__webglTexture,0,te(M)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,W,nt.__webglTexture,V),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(C,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let J=M.depthTexture,W=J&&J.isDepthTexture?J.type:null,V=_(M.stencilBuffer,W),it=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=te(M);jt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,V,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,V,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,V,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,C)}else{let J=M.textures;for(let W=0;W<J.length;W++){let V=J[W],it=r.convert(V.format,V.colorSpace),et=r.convert(V.type),ft=y(V.internalFormat,it,et,V.colorSpace),Ht=te(M);G&&jt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,ft,M.width,M.height):jt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,ft,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ft,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let W=J.__webglTexture,V=te(M);if(M.depthTexture.format===Fs)jt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,W,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,W,0);else if(M.depthTexture.format===Gs)jt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,W,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Nt(C){let M=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let W=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",W)};J.addEventListener("dispose",W),M.__depthDisposeCallback=W}M.__boundDepthTexture=J}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");It(M.__webglFramebuffer,C)}else if(G){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),ht(M.__webglDepthbuffer[J],C,!1);else{let W=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,V)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ht(M.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(C,M,G){let J=n.get(C);M!==void 0&&bt(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Nt(C)}function me(C){let M=C.texture,G=n.get(C),J=n.get(M);C.addEventListener("dispose",R);let W=C.textures,V=C.isWebGLCubeRenderTarget===!0,it=W.length>1;if(it||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,a.memory.textures++),V){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let ft=0;ft<M.mipmaps.length;ft++)G.__webglFramebuffer[et][ft]=i.createFramebuffer()}else G.__webglFramebuffer[et]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<M.mipmaps.length;et++)G.__webglFramebuffer[et]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(it)for(let et=0,ft=W.length;et<ft;et++){let Ht=n.get(W[et]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&jt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<W.length;et++){let ft=W[et];G.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let Ht=r.convert(ft.format,ft.colorSpace),nt=r.convert(ft.type),gt=y(ft.internalFormat,Ht,nt,ft.colorSpace,C.isXRRenderTarget===!0),At=te(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,gt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,G.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),yt(i.TEXTURE_CUBE_MAP,M);for(let et=0;et<6;et++)if(M.mipmaps&&M.mipmaps.length>0)for(let ft=0;ft<M.mipmaps.length;ft++)bt(G.__webglFramebuffer[et][ft],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ft);else bt(G.__webglFramebuffer[et],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);m(M)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let et=0,ft=W.length;et<ft;et++){let Ht=W[et],nt=n.get(Ht);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),yt(i.TEXTURE_2D,Ht),bt(G.__webglFramebuffer,C,Ht,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,0),m(Ht)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,J.__webglTexture),yt(et,M),M.mipmaps&&M.mipmaps.length>0)for(let ft=0;ft<M.mipmaps.length;ft++)bt(G.__webglFramebuffer[ft],C,M,i.COLOR_ATTACHMENT0,et,ft);else bt(G.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,et,0);m(M)&&f(et),e.unbindTexture()}C.depthBuffer&&Nt(C)}function ee(C){let M=C.textures;for(let G=0,J=M.length;G<J;G++){let W=M[G];if(m(W)){let V=b(C),it=n.get(W).__webglTexture;e.bindTexture(V,it),f(V),e.unbindTexture()}}}let ge=[],F=[];function je(C){if(C.samples>0){if(jt(C)===!1){let M=C.textures,G=C.width,J=C.height,W=i.COLOR_BUFFER_BIT,V=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(C),et=M.length>1;if(et)for(let ft=0;ft<M.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let ft=0;ft<M.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let Ht=n.get(M[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,W,i.NEAREST),c===!0&&(ge.length=0,F.length=0,ge.push(i.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ge.push(V),F.push(V),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let ft=0;ft<M.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let Ht=n.get(M[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function te(C){return Math.min(s.maxSamples,C.samples)}function jt(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ct(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function ve(C,M){let G=C.colorSpace,J=C.format,W=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Fi&&G!==On&&(ie.getTransfer(G)===pe?(J!==Ae||W!==Ue)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=B,this.rebindTextures=Xt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=jt}function uv(i,t){function e(n,s=On){let r,a=ie.getTransfer(s);if(n===Ue)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.BYTE;if(n===uu)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===pu)return i.RGB;if(n===Ae)return i.RGBA;if(n===mu)return i.LUMINANCE;if(n===gu)return i.LUMINANCE_ALPHA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===Ks)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===vu)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===Pa||n===Ia||n===La||n===Da)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===pc)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===vc||n===xc||n===yc||n===_c||n===bc||n===Mc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Pc||n===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xu||n===Lc||n===Dc||n===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Kc=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ce=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fv={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:dv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null,v=new Jc,m=e.getContextAttributes(),f=null,b=null,y=[],_=[],w=new $t,T=null,R=new sn;R.viewport=new Jt;let I=new sn;I.viewport=new Jt;let S=[R,I],x=new Kc,E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=y[Z];return rt===void 0&&(rt=new Er,y[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=y[Z];return rt===void 0&&(rt=new Er,y[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=y[Z];return rt===void 0&&(rt=new Er,y[Z]=rt),rt.getHandSpace()};function D(Z){let rt=_.indexOf(Z.inputSource);if(rt===-1)return;let bt=y[rt];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,l||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<y.length;Z++){let rt=_[Z];rt!==null&&(_[Z]=null,y[Z].disconnect(rt))}E=null,L=null,v.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,b=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new pn(p.framebufferWidth,p.framebufferHeight,{format:Ae,type:Ue,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,bt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?Gs:Fs,bt=m.stencil?Vs:Rn);let It={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new pn(u.textureWidth,u.textureHeight,{format:Ae,type:Ue,depthTexture:new _i(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(Z){for(let rt=0;rt<Z.removed.length;rt++){let bt=Z.removed[rt],ht=_.indexOf(bt);ht>=0&&(_[ht]=null,y[ht].disconnect(bt))}for(let rt=0;rt<Z.added.length;rt++){let bt=Z.added[rt],ht=_.indexOf(bt);if(ht===-1){for(let Nt=0;Nt<y.length;Nt++)if(Nt>=_.length){_.push(bt),ht=Nt;break}else if(_[Nt]===null){_[Nt]=bt,ht=Nt;break}if(ht===-1)break}let It=y[ht];It&&It.connect(bt)}}let z=new H,K=new H;function B(Z,rt,bt){z.setFromMatrixPosition(rt.matrixWorld),K.setFromMatrixPosition(bt.matrixWorld);let ht=z.distanceTo(K),It=rt.projectionMatrix.elements,Nt=bt.projectionMatrix.elements,Xt=It[14]/(It[10]-1),me=It[14]/(It[10]+1),ee=(It[9]+1)/It[5],ge=(It[9]-1)/It[5],F=(It[8]-1)/It[0],je=(Nt[8]+1)/Nt[0],te=Xt*F,jt=Xt*je,Ct=ht/(-F+je),ve=Ct*-F;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ve),Z.translateZ(Ct),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),It[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Pt=Xt+Ct,C=me+Ct,M=te-ve,G=jt+(ht-ve),J=ee*me/C*Pt,W=ge*me/C*Pt;Z.projectionMatrix.makePerspective(M,G,J,W,Pt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function tt(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,bt=Z.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),x.near=I.near=R.near=rt,x.far=I.far=R.far=bt,(E!==x.near||L!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,L=x.far),R.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,x.layers.mask=R.layers.mask|I.layers.mask;let ht=Z.parent,It=x.cameras;tt(x,ht);for(let Nt=0;Nt<It.length;Nt++)tt(It[Nt],ht);It.length===2?B(x,R,I):x.projectionMatrix.copy(R.projectionMatrix),ot(Z,x,ht)};function ot(Z,rt,bt){bt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let ut=null;function yt(Z,rt){if(h=rt.getViewerPose(l||a),g=rt,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let ht=!1;bt.length!==x.cameras.length&&(x.cameras.length=0,ht=!0);for(let Nt=0;Nt<bt.length;Nt++){let Xt=bt[Nt],me=null;if(p!==null)me=p.getViewport(Xt);else{let ge=d.getViewSubImage(u,Xt);me=ge.viewport,Nt===0&&(t.setRenderTargetTextures(b,ge.colorTexture,u.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(b))}let ee=S[Nt];ee===void 0&&(ee=new sn,ee.layers.enable(Nt),ee.viewport=new Jt,S[Nt]=ee),ee.matrix.fromArray(Xt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Xt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(me.x,me.y,me.width,me.height),Nt===0&&(x.matrix.copy(ee.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ht===!0&&x.cameras.push(ee)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let Nt=d.getDepthInformation(bt[0]);Nt&&Nt.isValid&&Nt.texture&&v.init(t,Nt,s.renderState)}}for(let bt=0;bt<y.length;bt++){let ht=_[bt],It=y[bt];ht!==null&&It!==void 0&&It.update(ht,rt,l||a)}ut&&ut(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let kt=new wu;kt.setAnimationLoop(yt),this.setAnimationLoop=function(Z){ut=Z},this.dispose=function(){}}},Qi=new $e,mv=new Lt;function gv(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Su(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,b,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===We&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===We&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),y=b.envMap,_=b.envMapRotation;y&&(m.envMap.value=y,Qi.copy(_),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(Qi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===We&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let _=y.program;n.uniformBlockBinding(b,_)}function l(b,y){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(b,w);let T=t.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){let y=d();b.__bindingPointIndex=y;let _=i.createBuffer(),w=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let y=s[b.id],_=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,R=_.length;T<R;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,x=I.length;S<x;S++){let E=I[S];if(p(E,T,S,w)===!0){let L=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],U=0;for(let q=0;q<D.length;q++){let z=D[q],K=v(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,L+U,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,y,_,w){let T=b.value,R=y+"_"+_;if(w[R]===void 0)return typeof T=="number"||typeof T=="boolean"?w[R]=T:w[R]=T.clone(),!0;{let I=w[R];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return w[R]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(b){let y=b.uniforms,_=0,w=16;for(let R=0,I=y.length;R<I;R++){let S=Array.isArray(y[R])?y[R]:[y[R]];for(let x=0,E=S.length;x<E;x++){let L=S[x],D=Array.isArray(L.value)?L.value:[L.value];for(let U=0,q=D.length;U<q;U++){let z=D[U],K=v(z),B=_%w,tt=B%K.boundary,ot=B+tt;_+=tt,ot!==0&&w-ot<K.storage&&(_+=w-ot),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=K.storage}}}let T=_%w;return T>0&&(_+=w-T),b.__size=_,b.__cache={},this}function v(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){let y=b.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Xa=class{constructor(t={}){let{canvas:e=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=jn,this.toneMappingExposure=1;let _=this,w=!1,T=0,R=0,I=null,S=-1,x=null,E=new Jt,L=new Jt,D=null,U=new ne(0),q=0,z=e.width,K=e.height,B=1,tt=null,ot=null,ut=new Jt(0,0,z,K),yt=new Jt(0,0,z,K),kt=!1,Z=new Wa,rt=!1,bt=!1,ht=new Lt,It=new Lt,Nt=new H,Xt=new Jt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ge(){return I===null?B:1}let F=n;function je(A,k){return e.getContext(A,k)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){let k="webgl2";if(F=je(k,A),F===null)throw je(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let te,jt,Ct,ve,Pt,C,M,G,J,W,V,it,et,ft,Ht,nt,gt,At,Dt,_t,Vt,Yt,ye,N;function dt(){te=new D0(F),te.init(),Yt=new uv(F,te),jt=new A0(F,te,t,Yt),Ct=new cv(F,te),jt.reverseDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),ve=new F0(F),Pt=new $g,C=new hv(F,te,Ct,Pt,jt,Yt,ve),M=new C0(_),G=new L0(_),J=new Gd(F),ye=new E0(F,J),W=new N0(F,J,ve,ye),V=new O0(F,W,J,ve),Dt=new k0(F,jt,C),nt=new R0(Pt),it=new Zg(_,M,G,te,jt,ye,nt),et=new gv(_,Pt),ft=new Jg,Ht=new iv(te),At=new w0(_,M,G,Ct,V,p,c),gt=new av(_,V,jt),N=new vv(F,ve,jt,Ct),_t=new T0(F,te,ve),Vt=new U0(F,te,ve),ve.programs=it.programs,_.capabilities=jt,_.extensions=te,_.properties=Pt,_.renderLists=ft,_.shadowMap=gt,_.state=Ct,_.info=ve}dt();let $=new Qc(_,F);this.xr=$,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(z,K,!1))},this.getSize=function(A){return A.set(z,K)},this.setSize=function(A,k,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,K=k,e.width=Math.floor(A*B),e.height=Math.floor(k*B),X===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(z*B,K*B).floor()},this.setDrawingBufferSize=function(A,k,X){z=A,K=k,B=X,e.width=Math.floor(A*X),e.height=Math.floor(k*X),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(ut)},this.setViewport=function(A,k,X,Y){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,k,X,Y),Ct.viewport(E.copy(ut).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(yt)},this.setScissor=function(A,k,X,Y){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,k,X,Y),Ct.scissor(L.copy(yt).multiplyScalar(B).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(A){Ct.setScissorTest(kt=A)},this.setOpaqueSort=function(A){tt=A},this.setTransparentSort=function(A){ot=A},this.getClearColor=function(A){return A.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(A=!0,k=!0,X=!0){let Y=0;if(A){let O=!1;if(I!==null){let at=I.texture.format;O=at===pl||at===dl||at===fl}if(O){let at=I.texture.type,mt=at===Ue||at===Rn||at===Ar||at===Vs||at===hl||at===ul,St=At.getClearColor(),wt=At.getClearAlpha(),Ot=St.r,Wt=St.g,Et=St.b;mt?(g[0]=Ot,g[1]=Wt,g[2]=Et,g[3]=wt,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=Ot,v[1]=Wt,v[2]=Et,v[3]=wt,F.clearBufferiv(F.COLOR,0,v))}else Y|=F.COLOR_BUFFER_BIT}k&&(Y|=F.DEPTH_BUFFER_BIT),X&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),ft.dispose(),Ht.dispose(),Pt.dispose(),M.dispose(),G.dispose(),V.dispose(),ye.dispose(),N.dispose(),it.dispose(),$.dispose(),$.removeEventListener("sessionstart",jl),$.removeEventListener("sessionend",th),Xi.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=ve.autoReset,k=gt.enabled,X=gt.autoUpdate,Y=gt.needsUpdate,O=gt.type;dt(),ve.autoReset=A,gt.enabled=k,gt.autoUpdate=X,gt.needsUpdate=Y,gt.type=O}function pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gt(A){let k=A.target;k.removeEventListener("dispose",Gt),Ie(k)}function Ie(A){Xe(A),Pt.remove(A)}function Xe(A){let k=Pt.get(A).programs;k!==void 0&&(k.forEach(function(X){it.releaseProgram(X)}),A.isShaderMaterial&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,X,Y,O,at){k===null&&(k=me);let mt=O.isMesh&&O.matrixWorld.determinant()<0,St=Cf(A,k,X,Y,O);Ct.setMaterial(Y,mt);let wt=X.index,Ot=1;if(Y.wireframe===!0){if(wt=W.getWireframeAttribute(X),wt===void 0)return;Ot=2}let Wt=X.drawRange,Et=X.attributes.position,ae=Wt.start*Ot,_e=(Wt.start+Wt.count)*Ot;at!==null&&(ae=Math.max(ae,at.start*Ot),_e=Math.min(_e,(at.start+at.count)*Ot)),wt!==null?(ae=Math.max(ae,0),_e=Math.min(_e,wt.count)):Et!=null&&(ae=Math.max(ae,0),_e=Math.min(_e,Et.count));let Se=_e-ae;if(Se<0||Se===1/0)return;ye.setup(O,Y,St,X,wt);let fn,ue=_t;if(wt!==null&&(fn=J.get(wt),ue=Vt,ue.setIndex(fn)),O.isMesh)Y.wireframe===!0?(Ct.setLineWidth(Y.wireframeLinewidth*ge()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(O.isLine){let Tt=Y.linewidth;Tt===void 0&&(Tt=1),Ct.setLineWidth(Tt*ge()),O.isLineSegments?ue.setMode(F.LINES):O.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else O.isPoints?ue.setMode(F.POINTS):O.isSprite&&ue.setMode(F.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ue.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ue.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Tt=O._multiDrawStarts,ci=O._multiDrawCounts,fe=O._multiDrawCount,Nn=wt?J.get(wt).bytesPerElement:1,ys=Pt.get(Y).currentProgram.getUniforms();for(let vn=0;vn<fe;vn++)ys.setValue(F,"_gl_DrawID",vn),ue.render(Tt[vn]/Nn,ci[vn])}else if(O.isInstancedMesh)ue.renderInstances(ae,Se,O.count);else if(X.isInstancedBufferGeometry){let Tt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ci=Math.min(X.instanceCount,Tt);ue.renderInstances(ae,Se,ci)}else ue.render(ae,Se)};function de(A,k,X){A.transparent===!0&&A.side===oe&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,oa(A,k,X),A.side=bn,A.needsUpdate=!0,oa(A,k,X),A.side=oe):oa(A,k,X)}this.compile=function(A,k,X=null){X===null&&(X=A),f=Ht.get(X),f.init(k),y.push(f),X.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),A!==X&&A.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let Y=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let at=O.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){let St=at[mt];de(St,X,O),Y.add(St)}else de(at,X,O),Y.add(at)}),y.pop(),f=null,Y},this.compileAsync=function(A,k,X=null){let Y=this.compile(A,k,X);return new Promise(O=>{function at(){if(Y.forEach(function(mt){Pt.get(mt).currentProgram.isReady()&&Y.delete(mt)}),Y.size===0){O(A);return}setTimeout(at,10)}te.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Dn=null;function oi(A){Dn&&Dn(A)}function jl(){Xi.stop()}function th(){Xi.start()}let Xi=new wu;Xi.setAnimationLoop(oi),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(A){Dn=A,$.setAnimationLoop(A),A===null?Xi.stop():Xi.start()},$.addEventListener("sessionstart",jl),$.addEventListener("sessionend",th),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,k,I),f=Ht.get(A,y.length),f.init(k),y.push(f),It.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(It),bt=this.localClippingEnabled,rt=nt.init(this.clippingPlanes,bt),m=ft.get(A,b.length),m.init(),b.push(m),$.enabled===!0&&$.isPresenting===!0){let at=_.xr.getDepthSensingMesh();at!==null&&Mo(at,k,-1/0,_.sortObjects)}Mo(A,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(tt,ot),ee=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ee&&At.addToRenderList(m,A),this.info.render.frame++,rt===!0&&nt.beginShadows();let X=f.state.shadowsArray;gt.render(X,A,k),rt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,O=m.transmissive;if(f.setupLights(),k.isArrayCamera){let at=k.cameras;if(O.length>0)for(let mt=0,St=at.length;mt<St;mt++){let wt=at[mt];nh(Y,O,A,wt)}ee&&At.render(A);for(let mt=0,St=at.length;mt<St;mt++){let wt=at[mt];eh(m,A,wt,wt.viewport)}}else O.length>0&&nh(Y,O,A,k),ee&&At.render(A),eh(m,A,k);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(_,A,k),ye.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(f=y[y.length-1],rt===!0&&nt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Mo(A,k,X,Y){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){Y&&Xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(It);let mt=V.update(A),St=A.material;St.visible&&m.push(A,mt,St,X,Xt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){let mt=V.update(A),St=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Xt.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Xt.copy(mt.boundingSphere.center)),Xt.applyMatrix4(A.matrixWorld).applyMatrix4(It)),Array.isArray(St)){let wt=mt.groups;for(let Ot=0,Wt=wt.length;Ot<Wt;Ot++){let Et=wt[Ot],ae=St[Et.materialIndex];ae&&ae.visible&&m.push(A,mt,ae,X,Xt.z,Et)}}else St.visible&&m.push(A,mt,St,X,Xt.z,null)}}let at=A.children;for(let mt=0,St=at.length;mt<St;mt++)Mo(at[mt],k,X,Y)}function eh(A,k,X,Y){let O=A.opaque,at=A.transmissive,mt=A.transparent;f.setupLightsView(X),rt===!0&&nt.setGlobalState(_.clippingPlanes,X),Y&&Ct.viewport(E.copy(Y)),O.length>0&&aa(O,k,X),at.length>0&&aa(at,k,X),mt.length>0&&aa(mt,k,X),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function nh(A,k,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new pn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Pn:Ue,minFilter:an,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let at=f.state.transmissionRenderTarget[Y.id],mt=Y.viewport||E;at.setSize(mt.z,mt.w);let St=_.getRenderTarget();_.setRenderTarget(at),_.getClearColor(U),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),ee&&At.render(X);let wt=_.toneMapping;_.toneMapping=jn;let Ot=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),rt===!0&&nt.setGlobalState(_.clippingPlanes,Y),aa(A,X,Y),C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at),te.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Et=0,ae=k.length;Et<ae;Et++){let _e=k[Et],Se=_e.object,fn=_e.geometry,ue=_e.material,Tt=_e.group;if(ue.side===oe&&Se.layers.test(Y.layers)){let ci=ue.side;ue.side=We,ue.needsUpdate=!0,ih(Se,X,Y,fn,ue,Tt),ue.side=ci,ue.needsUpdate=!0,Wt=!0}}Wt===!0&&(C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at))}_.setRenderTarget(St),_.setClearColor(U,q),Ot!==void 0&&(Y.viewport=Ot),_.toneMapping=wt}function aa(A,k,X){let Y=k.isScene===!0?k.overrideMaterial:null;for(let O=0,at=A.length;O<at;O++){let mt=A[O],St=mt.object,wt=mt.geometry,Ot=Y===null?mt.material:Y,Wt=mt.group;St.layers.test(X.layers)&&ih(St,k,X,wt,Ot,Wt)}}function ih(A,k,X,Y,O,at){A.onBeforeRender(_,k,X,Y,O,at),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(_,k,X,Y,A,at),O.transparent===!0&&O.side===oe&&O.forceSinglePass===!1?(O.side=We,O.needsUpdate=!0,_.renderBufferDirect(X,k,Y,O,A,at),O.side=bn,O.needsUpdate=!0,_.renderBufferDirect(X,k,Y,O,A,at),O.side=oe):_.renderBufferDirect(X,k,Y,O,A,at),A.onAfterRender(_,k,X,Y,O,at)}function oa(A,k,X){k.isScene!==!0&&(k=me);let Y=Pt.get(A),O=f.state.lights,at=f.state.shadowsArray,mt=O.state.version,St=it.getParameters(A,O.state,at,k,X),wt=it.getProgramCacheKey(St),Ot=Y.programs;Y.environment=A.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(A.isMeshStandardMaterial?G:M).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",Gt),Ot=new Map,Y.programs=Ot);let Wt=Ot.get(wt);if(Wt!==void 0){if(Y.currentProgram===Wt&&Y.lightsStateVersion===mt)return rh(A,St),Wt}else St.uniforms=it.getUniforms(A),A.onBeforeCompile(St,_),Wt=it.acquireProgram(St,wt),Ot.set(wt,Wt),Y.uniforms=St.uniforms;let Et=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Et.clippingPlanes=nt.uniform),rh(A,St),Y.needsLights=If(A),Y.lightsStateVersion=mt,Y.needsLights&&(Et.ambientLightColor.value=O.state.ambient,Et.lightProbe.value=O.state.probe,Et.directionalLights.value=O.state.directional,Et.directionalLightShadows.value=O.state.directionalShadow,Et.spotLights.value=O.state.spot,Et.spotLightShadows.value=O.state.spotShadow,Et.rectAreaLights.value=O.state.rectArea,Et.ltc_1.value=O.state.rectAreaLTC1,Et.ltc_2.value=O.state.rectAreaLTC2,Et.pointLights.value=O.state.point,Et.pointLightShadows.value=O.state.pointShadow,Et.hemisphereLights.value=O.state.hemi,Et.directionalShadowMap.value=O.state.directionalShadowMap,Et.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Et.spotShadowMap.value=O.state.spotShadowMap,Et.spotLightMatrix.value=O.state.spotLightMatrix,Et.spotLightMap.value=O.state.spotLightMap,Et.pointShadowMap.value=O.state.pointShadowMap,Et.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Wt,Y.uniformsList=null,Wt}function sh(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Os.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function rh(A,k){let X=Pt.get(A);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Cf(A,k,X,Y,O){k.isScene!==!0&&(k=me),C.resetTextureUnits();let at=k.fog,mt=Y.isMeshStandardMaterial?k.environment:null,St=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Fi,wt=(Y.isMeshStandardMaterial?G:M).get(Y.envMap||mt),Ot=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Wt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Et=!!X.morphAttributes.position,ae=!!X.morphAttributes.normal,_e=!!X.morphAttributes.color,Se=jn;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Se=_.toneMapping);let fn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ue=fn!==void 0?fn.length:0,Tt=Pt.get(Y),ci=f.state.lights;if(rt===!0&&(bt===!0||A!==x)){let Tn=A===x&&Y.id===S;nt.setState(Y,A,Tn)}let fe=!1;Y.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ci.state.version||Tt.outputColorSpace!==St||O.isBatchedMesh&&Tt.batching===!1||!O.isBatchedMesh&&Tt.batching===!0||O.isBatchedMesh&&Tt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Tt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Tt.instancing===!1||!O.isInstancedMesh&&Tt.instancing===!0||O.isSkinnedMesh&&Tt.skinning===!1||!O.isSkinnedMesh&&Tt.skinning===!0||O.isInstancedMesh&&Tt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Tt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Tt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Tt.instancingMorph===!1&&O.morphTexture!==null||Tt.envMap!==wt||Y.fog===!0&&Tt.fog!==at||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==Ot||Tt.vertexTangents!==Wt||Tt.morphTargets!==Et||Tt.morphNormals!==ae||Tt.morphColors!==_e||Tt.toneMapping!==Se||Tt.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Tt.__version=Y.version);let Nn=Tt.currentProgram;fe===!0&&(Nn=oa(Y,k,O));let ys=!1,vn=!1,gr=!1,we=Nn.getUniforms(),Jn=Tt.uniforms;if(Ct.useProgram(Nn.program)&&(ys=!0,vn=!0,gr=!0),Y.id!==S&&(S=Y.id,vn=!0),ys||x!==A){Ct.buffers.depth.getReversed()?(ht.copy(A.projectionMatrix),_d(ht),bd(ht),we.setValue(F,"projectionMatrix",ht)):we.setValue(F,"projectionMatrix",A.projectionMatrix),we.setValue(F,"viewMatrix",A.matrixWorldInverse);let Ei=we.map.cameraPosition;Ei!==void 0&&Ei.setValue(F,Nt.setFromMatrixPosition(A.matrixWorld)),jt.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&we.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,vn=!0,gr=!0)}if(O.isSkinnedMesh){we.setOptional(F,O,"bindMatrix"),we.setOptional(F,O,"bindMatrixInverse");let Tn=O.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),we.setValue(F,"boneTexture",Tn.boneTexture,C))}O.isBatchedMesh&&(we.setOptional(F,O,"batchingTexture"),we.setValue(F,"batchingTexture",O._matricesTexture,C),we.setOptional(F,O,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",O._indirectTexture,C),we.setOptional(F,O,"batchingColorTexture"),O._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",O._colorsTexture,C));let vr=X.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&Dt.update(O,X,Nn),(vn||Tt.receiveShadow!==O.receiveShadow)&&(Tt.receiveShadow=O.receiveShadow,we.setValue(F,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Jn.envMap.value=wt,Jn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(Jn.envMapIntensity.value=k.environmentIntensity),vn&&(we.setValue(F,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&Pf(Jn,gr),at&&Y.fog===!0&&et.refreshFogUniforms(Jn,at),et.refreshMaterialUniforms(Jn,Y,B,K,f.state.transmissionRenderTarget[A.id]),Os.upload(F,sh(Tt),Jn,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Os.upload(F,sh(Tt),Jn,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&we.setValue(F,"center",O.center),we.setValue(F,"modelViewMatrix",O.modelViewMatrix),we.setValue(F,"normalMatrix",O.normalMatrix),we.setValue(F,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Tn=Y.uniformsGroups;for(let Ei=0,Ti=Tn.length;Ei<Ti;Ei++){let ah=Tn[Ei];N.update(ah,Nn),N.bind(ah,Nn)}}return Nn}function Pf(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function If(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,k,X){Pt.get(A.texture).__webglTexture=k,Pt.get(A.depthTexture).__webglTexture=X;let Y=Pt.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){let X=Pt.get(A);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,X=0){I=A,T=k,R=X;let Y=!0,O=null,at=!1,mt=!1;if(A){let wt=Pt.get(A);if(wt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(wt.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(wt.__hasExternalTextures)C.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Et=A.depthTexture;if(wt.__boundDepthTexture!==Et){if(Et!==null&&Pt.has(Et)&&(A.width!==Et.image.width||A.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}let Ot=A.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);let Wt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?O=Wt[k][X]:O=Wt[k],at=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?O=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?O=Wt[X]:O=Wt,E.copy(A.viewport),L.copy(A.scissor),D=A.scissorTest}else E.copy(ut).multiplyScalar(B).floor(),L.copy(yt).multiplyScalar(B).floor(),D=kt;if(Ct.bindFramebuffer(F.FRAMEBUFFER,O)&&Y&&Ct.drawBuffers(A,O),Ct.viewport(E),Ct.scissor(L),Ct.setScissorTest(D),at){let wt=Pt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,X)}else if(mt){let wt=Pt.get(A.texture),Ot=k||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.__webglTexture,X||0,Ot)}S=-1},this.readRenderTargetPixels=function(A,k,X,Y,O,at,mt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){Ct.bindFramebuffer(F.FRAMEBUFFER,St);try{let wt=A.texture,Ot=wt.format,Wt=wt.type;if(!jt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Y&&X>=0&&X<=A.height-O&&F.readPixels(k,X,Y,O,Yt.convert(Ot),Yt.convert(Wt),at)}finally{let wt=I!==null?Pt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(A,k,X,Y,O,at,mt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){let wt=A.texture,Ot=wt.format,Wt=wt.type;if(!jt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-Y&&X>=0&&X<=A.height-O){Ct.bindFramebuffer(F.FRAMEBUFFER,St);let Et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.bufferData(F.PIXEL_PACK_BUFFER,at.byteLength,F.STREAM_READ),F.readPixels(k,X,Y,O,Yt.convert(Ot),Yt.convert(Wt),0);let ae=I!==null?Pt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,ae);let _e=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yd(F,_e,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,at),F.deleteBuffer(Et),F.deleteSync(_e),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,X=0){A.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);let Y=Math.pow(2,-X),O=Math.floor(A.image.width*Y),at=Math.floor(A.image.height*Y),mt=k!==null?k.x:0,St=k!==null?k.y:0;C.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,mt,St,O,at),Ct.unbindTexture()},this.copyTextureToTexture=function(A,k,X=null,Y=null,O=0){A.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],k=arguments[2],O=arguments[3]||0,X=null);let at,mt,St,wt,Ot,Wt,Et,ae,_e,Se=A.isCompressedTexture?A.mipmaps[O]:A.image;X!==null?(at=X.max.x-X.min.x,mt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,wt=X.min.x,Ot=X.min.y,Wt=X.isBox3?X.min.z:0):(at=Se.width,mt=Se.height,St=Se.depth||1,wt=0,Ot=0,Wt=0),Y!==null?(Et=Y.x,ae=Y.y,_e=Y.z):(Et=0,ae=0,_e=0);let fn=Yt.convert(k.format),ue=Yt.convert(k.type),Tt;k.isData3DTexture?(C.setTexture3D(k,0),Tt=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),Tt=F.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),Tt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let ci=F.getParameter(F.UNPACK_ROW_LENGTH),fe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Nn=F.getParameter(F.UNPACK_SKIP_PIXELS),ys=F.getParameter(F.UNPACK_SKIP_ROWS),vn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Se.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Se.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,wt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Wt);let gr=A.isDataArrayTexture||A.isData3DTexture,we=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Jn=Pt.get(A),vr=Pt.get(k),Tn=Pt.get(Jn.__renderTarget),Ei=Pt.get(vr.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ti=0;Ti<St;Ti++)gr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,O,Wt+Ti),A.isDepthTexture?(we&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(k).__webglTexture,O,_e+Ti),F.blitFramebuffer(wt,Ot,at,mt,Et,ae,at,mt,F.DEPTH_BUFFER_BIT,F.NEAREST)):we?F.copyTexSubImage3D(Tt,O,Et,ae,_e+Ti,wt,Ot,at,mt):F.copyTexSubImage2D(Tt,O,Et,ae,_e+Ti,wt,Ot,at,mt);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else we?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Tt,O,Et,ae,_e,at,mt,St,fn,ue,Se.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,O,Et,ae,_e,at,mt,St,fn,Se.data):F.texSubImage3D(Tt,O,Et,ae,_e,at,mt,St,fn,ue,Se):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,O,Et,ae,at,mt,fn,ue,Se.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,O,Et,ae,Se.width,Se.height,fn,Se.data):F.texSubImage2D(F.TEXTURE_2D,O,Et,ae,at,mt,fn,ue,Se);F.pixelStorei(F.UNPACK_ROW_LENGTH,ci),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Nn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ys),F.pixelStorei(F.UNPACK_SKIP_IMAGES,vn),O===0&&k.generateMipmaps&&F.generateMipmap(Tt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(A,k,X=null,Y=null,O=0){return A.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],k=arguments[3],O=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,X,Y,O)},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Ct.unbindTexture()},this.resetState=function(){T=0,R=0,I=null,Ct.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ui=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Cn=class extends Mn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=ke,h=ke,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class extends se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ya=class i extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new H,u=new H,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let b=[],y=f/n,_=0;f===0&&a===0?_=.5/e:f===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let T=w/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(T+_,1-y),b.push(l++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){let y=h[f][b+1],_=h[f][b],w=h[f+1][b],T=h[f+1][b+1];(f!==0||a>0)&&p.push(y,_,T),(f!==n-1||c<Math.PI)&&p.push(_,w,T)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ca(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jc=class extends $s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=t,o=2*e-n;break;case dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:a=t,c=2*n-e;break;case dh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,f=-u*m+2*u*v-u*g,b=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,y=(-1-p)*m+(1.5+p)*v+.5*g,_=p*m-p*v;for(let w=0;w!==o;++w)r[w]=f*a[h+w]+b*a[l+w]+y*a[c+w]+_*a[d+w];return r}},tl=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},el=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ua:e=this.InterpolantFactoryMethodDiscrete;break;case Uc:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return Uc;case this.InterpolantFactoryMethodSmooth:return wo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&xv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[u+g]||v!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Uc;var ss=class extends Hn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ua;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Hn{};nl.prototype.ValueTypeName="color";var il=class extends Hn{};il.prototype.ValueTypeName="number";var sl=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)le.slerpFlat(r,0,a,l-o,a,l,c);return r}},Za=class extends Hn{InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Hn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ua;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Hn{};rl.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},yv=new al,ol=class{constructor(t){this.manager=t!==void 0?t:yv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vn=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gl="\\[\\]\\.:\\/",_v=new RegExp("["+gl+"]","g"),vl="[^"+gl+"]",bv="[^"+gl.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",vl),Sv=/(WCOD+)?/.source.replace("WCOD",bv),wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),Tv=new RegExp("^"+Mv+Sv+wv+Ev+"$"),Av=["material","materials","bones","map"],cl=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_v,"")}static parseTrackName(t){let e=Tv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=cl;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var px=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Rv={Int8Array,Uint8Array,Int16Array,Uint16Array,Uint32Array,Float32Array};async function xl(i){let t=new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")));return new Uint8Array(await t.arrayBuffer())}var Cu=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Dr=class{constructor(t){this.dv=t;let e=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0);this.h=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),this.o=4+e}raw(t){return this.dv.subarray(this.o+t[0],this.o+t[0]+t[1])}get(t){let[e,n,s,r]=t,a=Rv[r],o=new a(n),c=a.BYTES_PER_ELEMENT,l=n/s,h=this.dv,d=this.o+e;for(let u=0;u<s;u++){let p=0;if(c===1)for(let g=0;g<l;g++)p=p+h[d++]&255,o[g*s+u]=p;else{let g=d+l,v=d+2*l,m=d+3*l;for(let f=0;f<l;f++){let b=h[d+f]|h[g+f]<<8;c===4&&(b|=h[v+f]<<16|h[m+f]<<24),p=p+(b>>>1^-(b&1))|0,o[f*s+u]=p}d+=l*c}}return o}};async function Nr(i,t,e,n=1){let s=await globalThis.__decode(i),r=t||Math.max(1,s.width*n|0),a=e||Math.max(1,s.height*n|0),o=globalThis.__canvas(r,a),c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0,r,a),s.close?.();let l=c.getImageData(0,0,r,a);return{data:new Uint8Array(l.data.buffer,l.data.byteOffset,r*a*4),width:r,height:a}}globalThis.__decode||=async i=>{let t=i instanceof Uint8Array?new Blob([i]):await(await fetch(i)).blob();try{return await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{return new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=n,s.src=URL.createObjectURL(t)})}};globalThis.__canvas||=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};function qn(i,t={}){let e=new Cn(i.data,i.width,i.height,t.format||Ae,t.type||Ue);return e.internalFormat=null,e.colorSpace=t.srgb?en:On,e.wrapS=e.wrapT=t.clamp?rn:ti,e.magFilter=Re,e.minFilter=t.nomip?Re:an,e.generateMipmaps=!t.nomip,e.anisotropy=t.an??8,e.needsUpdate=!0,e}function Mi(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*4*i.length);i.forEach((a,o)=>s.set(a.data,o*e*n*4));let r=new yi(s,e,n,i.length);return r.format=Ae,r.type=Ue,r.colorSpace=t.srgb?en:On,r.wrapS=r.wrapT=t.clamp?rn:ti,r.magFilter=Re,r.minFilter=t.nomip?Re:an,r.generateMipmaps=!t.nomip,r.anisotropy=t.an??8,r.needsUpdate=!0,r}function Pu(i){let t=new Uint16Array(i.length);for(let e=0;e<i.length;e++)t[e]=Mu.toHalfFloat(Math.min(65e3,i[e]));return t}function Iu(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*i.length);i.forEach((a,o)=>{for(let c=0,l=o*e*n,h=e*n;c<h;c++)s[l+c]=a.data[c*4]});let r=new yi(s,e,n,i.length);return r.format=Ks,r.type=Ue,r.unpackAlignment=1,r.wrapS=ti,r.wrapT=rn,r.magFilter=Re,r.minFilter=an,r.generateMipmaps=!0,r.anisotropy=t.an??8,r.needsUpdate=!0,r}var Lu=38*Math.PI/180,yl=5.5*Math.PI/180,xt=(i=0,t=0,e=0)=>new H(i,t,e),Kt={uSunD:{value:xt(Math.sin(Lu)*Math.cos(yl),Math.sin(yl),-Math.cos(Lu)*Math.cos(yl))},uSunE:{value:xt(7.2,3.15,1.35).multiplyScalar(.86/Math.PI)},tSky:{value:null},tSkyD:{value:null},tProbe:{value:null},tShR:{value:null},tShG:{value:null},tShB:{value:null},tSunV:{value:null},uBd:{value:Array.from({length:52},()=>new Jt)},uZn:{value:new Jt(1e6,0,0,0)},tRt:{value:null},uS0:{value:0},uElev:{value:0},uCamZ:{value:0},uMir:{value:0},uTime:{value:0},uHead:{value:0},uFog:{value:1},uBike:{value:new Jt},uBikeR:{value:new Jt},tShadow:{value:null},uShM:{value:new Lt},uRes:{value:new $t(1,1)},uTail:{value:new Jt},uLamp:{value:new Jt(0,0,0,0)},uLampD:{value:new $t(0,1)},tDyn:{value:null},uDynM:{value:new Lt},uDynK:{value:0},uOc:{value:Array.from({length:20},()=>new Jt(0,9e3,0,0))}};var on=`uniform vec4 uBd[52]; uniform float uCamZ,uMir; 
 vec3 bend(vec3 p){ float f=clamp((uCamZ-p.z+40.)/14.,0.,50.); int i=int(f); f-=float(i); vec4 a=uBd[i],b=uBd[i+1]; float h=f*f*(3.-2.*f); vec2 o=mix(a.xz,b.xz,h)+14.*(a.yw*(f*f*f-2.*f*f+f)+b.yw*(f*f*f-f*f)); return vec3(p.x+o.x,p.y+o.y,p.z); }`,_l="uniform highp sampler2D tRt; uniform float uS0; vec4 zw(float z,out float h){ float f=clamp((uS0-z)/8.,0.,2046.); int i=int(f); f-=float(i); h=mix(texelFetch(tRt,ivec2(i,1),0).r,texelFetch(tRt,ivec2(i+1,1),0).r,f); return mix(texelFetch(tRt,ivec2(i,0),0),texelFetch(tRt,ivec2(i+1,0),0),f); }",cn="vec4 place(vec3 w){ if(uMir>.5) w.y=-.30-w.y; return projectionMatrix*viewMatrix*vec4(bend(w),1.); }",wn=`
 uniform vec3 uSunD,uSunE; uniform sampler2D tSky; uniform highp sampler2DArray tProbe; uniform highp sampler3D tShR,tShG,tShB,tSunV; uniform float uTime,uHead,uFog,uMir; uniform vec4 uBike,uBikeR,uTail; uniform highp sampler2D tShadow; uniform mat4 uShM; uniform vec4 uLamp; uniform vec2 uLampD; uniform highp sampler2D tDyn; uniform mat4 uDynM; uniform float uDynK;
 float sq(float x){ return x*x; }
 uniform vec4 uZn; float zl(float z){ return z>uZn.x?uZn.y:uZn.z; }
 vec2 octE(vec3 d){ d/=abs(d.x)+abs(d.y)+abs(d.z); vec2 p=d.xz; if(d.y<0.) p=(1.-abs(d.zx))*vec2(d.x>=0.?1.:-1.,d.z>=0.?1.:-1.); return p*.5+.5; }
 vec3 dec(vec3 c){ return c*c*8.; }
 vec3 skyLow(vec3 d){ d.y=max(d.y,0.); float az=atan(d.x,-d.z)-uHead; return texture2D(tSky,vec2(az/6.2831853+.5,sqrt(asin(clamp(d.y,0.,1.))/1.5707963)*.96+.02)).rgb; }
 // path-traced surroundings, one map every 12 m, blended along the road and shifted for where the surface really is
 vec3 probe(vec3 P,vec3 R,float r){ float f=-P.z/12.-.5; float a=floor(f); float k=f-a; vec3 c=vec3(0.); float l=clamp(r*1.35-.05,0.,1.)*5.; 
  for(int i=0;i<2;i++){ float ia=a+float(i); vec3 C=vec3(0.,.95,-(ia*12.+6.)); vec3 q=P-C; vec3 inv=1./(R+vec3(1e-5)); vec3 lo=vec3(-10.,-.2,-60.)+vec3(0.,0.,C.z),hi=vec3(400.,90.,60.)+vec3(0.,0.,C.z); vec3 t=max((lo-P)*inv,(hi-P)*inv); float d=min(min(t.x,t.y),t.z); vec3 v=normalize(q+R*max(d,.5)); vec2 u=octE(v); float n=128./exp2(l); u=mix(vec2(.5/n),vec2(1.-.5/n),u); c+=dec(textureLod(tProbe,vec3(u,mod(ia+20.,20.)+20.*zl(C.z)),l).rgb)*(i==0?1.-k:k); } return c; }
 float gZ=0.; vec4 vol(highp sampler3D t,vec3 P){ float y=P.x; float v=y<-3.?(y+7.8)/4.8:y<3.?1.+(y+3.)/6.:2.+(y-3.)/4.2; return texture(t,vec3(-P.z/240.,(clamp(v,0.,3.)+.5)/4.,(clamp((P.y-1.)/3.,0.,1.)+.5+2.*gZ)/10.)); }
 vec3 irz(vec3 P,vec3 N,float z){ gZ=z; vec4 b=vec4(1.,N); return max(vec3(dot(vol(tShR,P),b),dot(vol(tShG,P),b),dot(vol(tShB,P),b)),vec3(.004)); }
 vec3 irr(vec3 P,vec3 N){ float d=P.z-uZn.x; if(abs(d)<16.) return mix(irz(P,N,uZn.z),irz(P,N,uZn.y),smoothstep(-16.,16.,d)); return irz(P,N,zl(P.z)); }
 // long shadows of everything that moves
 float dyn(vec3 P){ if(uDynK<.5) return 1.; vec3 q=(uDynM*vec4(P,1.)).xyz*.5+.5; if(q.x<.002||q.x>.998||q.y<.004||q.y>.996||q.z>1.) return 1.; float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831,s=0.; for(int i=0;i<5;i++){ float r=sqrt((float(i)+.5)/5.),t=a+float(i)*2.39996; s+=step(q.z-.0007,texture2D(tDyn,q.xy+vec2(cos(t)*.0011,sin(t)*.0050)*r).r); } return s*.2; }
 float sunAt(vec3 P){ return dyn(P)* texture(tSunV,vec3(-P.z/240.,(P.x+9.)/18.,(clamp(P.y,.0,3.15)/3.2*3.+.5+4.*zl(P.z))/20.)).r; }
 float shBias=.0016; float shBike(vec3 P,float sf){ vec4 c=uShM*vec4(P,1.); vec3 q=c.xyz*.5+.5; if(q.x<.01||q.x>.99||q.y<.01||q.y>.99||q.z>1.) return 1.; float s=0.; float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; for(int i=0;i<10;i++){ float r=sqrt((float(i)+.5)/10.); float t=a+float(i)*2.39996; float d=texture2D(tShadow,q.xy+vec2(cos(t),sin(t))*r*sf).r; s+=step(q.z-shBias-sf*.25*step(.0001,shBias),d); } return s*.1; }
 float dGGX(float nh,float a){ float d=nh*nh*(a*a-1.)+1.; return a*a/max(d*d,1e-7); }
 vec3 F_(vec3 f0,float c){ return f0+(1.-f0)*pow(1.-c,5.); }
 vec2 envB(float r,float nv){ vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04); vec4 q=r*c0+c1; float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y; return vec2(-1.04,1.04)*a+q.zw; }
 vec3 sunSpec(vec3 N,vec3 V,vec3 f0,float r,float nl){ if(nl<=0.) return vec3(0.); vec3 H=normalize(V+uSunD); float a=max(r*r,.0036); float nh=max(dot(N,H),0.),vh=max(dot(V,H),0.),nv=max(dot(N,V),.02); float k=a*.5; float g=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)); return F_(f0,vh)*min(dGGX(nh,a)*g*.25,220.)*nl; }
 // wet air: thin veil, thicker toward the sun and near the ground
 vec3 fogged(vec3 c,vec3 rel,float h){ float d=length(rel); vec3 v=rel/max(d,.001); float s=max(dot(v,uSunD),0.); float od=d*.00125*(.45+.9*exp(-max(h,0.)*.035))*uFog; float f=1.-exp(-od-sq(d*.00085)*uFog); vec3 fc=skyLow(normalize(vec3(v.x,max(v.y,0.)*.6+.035,v.z)))*.72+vec3(1.,.42,.20)*(.10*pow(s,5.)+.55*pow(s,40.)); return mix(c,fc,f); }
 // the bike's own headlamp: a low beam that opens up the road and catches whatever stands in it
 vec3 lampL(vec3 P,vec3 N){ if(uLamp.w<.01) return vec3(0.); vec3 d=P-uLamp.xyz; float f=d.x*uLampD.x-d.z*uLampD.y; if(f<.5) return vec3(0.); float s=(d.x*uLampD.y+d.z*uLampD.x)/f,h=d.y/f; float a=smoothstep(.62,.05,abs(s))*(.35+.65*exp(-s*s*22.))*smoothstep(.075,-.004,h)*smoothstep(-.62,-.13,h); float nl=max(dot(N,-normalize(d)),0.); return vec3(1.,.86,.66)*uLamp.w*a*(nl*.75+.25*smoothstep(0.,.06,nl))/(1.+f*f/240.); }
 vec3 tailL(vec3 P,vec3 N){ vec3 d=uTail.xyz-P; float l=length(d); return vec3(1.,.03,.015)*uTail.w*max(dot(N,d/l)*.6+.4,0.)/(1.+l*l*3.5)*smoothstep(9.,0.,l)+lampL(P,N); }
`,qe="precision highp float; precision highp sampler2DArray; precision highp sampler3D;";function He(i){return new De({glslVersion:null,...i,uniforms:{...Kt,...i.uniforms}})}var Du=`attribute vec4 pos; attribute vec4 nrm; attribute vec2 uv0,luv; attribute vec4 col; attribute vec4 iA; attribute vec2 iB; uniform float uSc; uniform vec3 uOff; ${on} ${cn} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB;
 void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.y; vM=pos.w; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s, 0.,1.,0., s,0.,c); vec3 w=R*p+iA.xyz; w=vec3(w.x,w.y,w.z); vP=w; vN=R*nrm.xyz; vU=uv0; vL=luv; vC=col; vB=iB; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,Cv=`${qe} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; uniform sampler2DArray tC,tN,tLm; uniform sampler2D tGr,tSg; ${wn}
 const float TL[8]=float[8](2.,2.,1.,1.,1.,1.,1.,.4); const vec3 NE[5]=vec3[5](vec3(1.,.055,.30),vec3(.03,.72,1.),vec3(1.,.33,.03),vec3(.10,1.,.22),vec3(1.,.80,.58));
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int m=int(vM+.5); vec3 N=normalize(vN); vec3 V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(!gl_FrontFacing&&m==13) N=-N; vec3 Ng=N; vec3 tint=vC.rgb*2.; float A=vC.a; if(vB.x>=0.&&m<2){ int h=int(fract(vB.x)*4.+.1); tint*=h==0?vec3(1.):h==1?vec3(.80,.98,1.10):h==2?vec3(1.10,.88,.80):vec3(.92,1.06,.84); } vec3 base=tint; float r=.6,me=0.; float ao=1.; vec3 em=vec3(0.);
  if(m>=16&&m<=20){ float f=pow(1.-abs(dot(N,V)),1.5); vec3 c=NE[m-16]; float dv=length(vRel); em=mix(mix(c,vec3(1.),.62),c,smoothstep(.0,.55,f))*mix(9.,3.,smoothstep(40.,160.,dv))*(uMir>.5?.66:1.); gl_FragColor=vec4(fogged(em,vRel,vP.y),1.); return; }
  if(m==15){ gl_FragColor=vec4(fogged(vC.rgb*8.*mix(.62,.30,smoothstep(40.,160.,length(vRel))),vRel,vP.y),1.); return; }
  vec2 uv=vU*(m==8?1./16384.:1./512.);
  if(m<8){ vec2 u=uv/TL[m]; float l=float(m); vec3 c=texture(tC,vec3(u,l)).rgb; vec4 n=texture(tN,vec3(u,l)); vec4 g=texture2D(tGr,vec2(uv.x,uv.y-1.)*.25); base=c*tint; float kr=(m==7||m==3)?.45:1.; float kg=m==7?0.:m==3?.4:m==4?.5:m==5?.6:1.; float f=min(A*(.22+1.5*g.r)*kr+A*A*g.g*.55*kg,.93); base=mix(base,base*vec3(.17,.145,.115),f); r=clamp(n.b+.12*f,.05,1.);
   vec3 q0=dFdx(vRel),q1=dFdy(vRel); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 nv=N; if(uMir>.5) nv.y=-nv.y; vec3 a=cross(q1,nv),b=cross(nv,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); vec2 t=(n.rg*2.-1.)*vec2(1.,-1.); vec3 nn=normalize(T*iv*t.x+B*iv*t.y+nv*sqrt(max(1.-dot(t,t),.05))); if(uMir>.5) nn.y=-nn.y; N=nn; }
  else if(m==8){ vec3 c=texture2D(tSg,uv).rgb; vec4 g=texture2D(tGr,uv*2.); base=c*tint; base*=1.-.6*min(A*(.2+g.r),.8); r=.42; }
  else { base=mix(base,base*vec3(.5,.45,.38),A*.6); if(m==9){ r=.16; me=1.; } else if(m==10){ r=.42; me=.9; } else if(m==11) r=.42; else if(m==12) r=.7; else if(m==13) r=.5; else if(m==14) r=.05; }
  vec3 E; float S; if(vB.x>=0.){ vec4 L=texture(tLm,vec3(vL.x,vL.y,floor(vB.x))); E=max(L.rgb*L.rgb*3.,irr(vP,N)*.26); S=L.a*dyn(vP); float gl=max(dot(Ng,uSunD),.12); S=min(S/gl,1.1)*max(dot(N,uSunD),0.); } else { E=irr(vP,N)*(.55+.45*smoothstep(0.,.5,vP.y)); S=sunAt(vP)*max(dot(N,uSunD),0.); if(m==13) S=max(S,sunAt(vP)*.35*max(dot(-N,uSunD),0.)); }
  float nv=max(dot(N,V),.02); vec3 f0=mix(vec3(.04),base,me); vec3 dc=base*(1.-me); float r2=r; 
  vec3 c=dc*(E+uSunE*S+tailL(vP,N)); float fd=smoothstep(45.,150.,length(vRel)); r2=mix(r2,max(r2,.62),fd); if(vB.x<0.&&vP.y<.08) r2=max(r2,.72); vec3 R=reflect(-V,N); vec2 eb=envB(r2,nv); float occ=clamp(dot(E,vec3(.5))*2.6,0.,1.); if(r2<.72||me>.1) c+=probe(vP,R,r2)*(f0*eb.x+eb.y)*mix(occ,1.,.35); c+=uSunE*3.14159*sunSpec(N,V,f0,r2,S);
  gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`,Pv=`${qe} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; ${wn} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN),V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(dot(N,V)<0.) N=-N; N=normalize(N+.012*vec3(sin(vP.y*5.+vP.z*2.),sin(vP.z*4.1),0.)); float f=.04+.96*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.03)*f*1.1+uSunE*3.14*sunSpec(N,V,vec3(.04),.09,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(fogged(c,vRel,vP.y)*1.,min(f+.10,1.)); }`;function Nu(i,t){let e={tC:{value:t.c},tN:{value:t.n},tLm:{value:t.lm},tGr:{value:t.gr},tSg:{value:t.sg}},n={},s=new Ce;s.matrixAutoUpdate=!1;for(let r in i.h.mesh){let a=i.h.mesh[r],o=(g,v,m,f=se)=>new f(i.get(g),v,m),c={pos:o(a.pos,4,!1),nrm:o(a.nrm,4,!0),uv0:o(a.uv,2,!1),luv:o(a.luv,2,!0),col:o(a.col,4,!0)},l=g=>{let v=new Vn;for(let y in c)v.setAttribute(y,c[y]);v.setAttribute("position",c.pos);let m=i.get(g);if(!m.length)return null;v.setIndex(new se(m,1));let f=new Sn(new Float32Array(256*4),4),b=new Sn(new Float32Array(256*2),2);return f.setUsage(ei),b.setUsage(ei),v.setAttribute("iA",f),v.setAttribute("iB",b),v.instanceCount=0,v},h={...e,uSc:{value:a.sc},uOff:{value:new H(...a.off)}},d=He({vertexShader:Du,fragmentShader:Cv,uniforms:h,side:r[0]==="b"&&r.length===2?bn:oe}),u=He({vertexShader:Du,fragmentShader:Pv,uniforms:h,transparent:!0,depthWrite:!1,side:oe,blending:bi,blendSrc:Gn,blendDst:Bn}),p=n[r]={h:a,set:[]};for(let[g,v,m]of[["near",a.idx,d],["far",a.far,d],["glass",a.glass,u]]){let f=l(v);if(!f)continue;let b=new ce(f,m);b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.renderOrder=g==="glass"?6:1,s.add(b),p[g]=b}}return{group:s,kinds:n}}function Uu(i){let t=[],e=[],n=[],s=(l,h,d,u,p,g=1)=>{for(let v=0;v<76;v++)for(let m=0;m<g;m++){let f=304-v*16,b=f-16,y=l+(h-l)*m/g,_=l+(h-l)*(m+1)/g,w=d+(u-d)*m/g,T=d+(u-d)*(m+1)/g,R=t.length/3;t.push(y,w,f,_,T,f,_,T,b,y,w,b),e.push(p,p,p,p),n.push(R,R+1,R+2,R,R+2,R+3)}},r=(l,h)=>{for(let d=1;d<l.length;d++)s(l[d-1],l[d],0,0,h(l[d-1],l[d]))};s(-5.8,5.8,-.15,-.15,0),r([-420,-230,-130,-75,-48,-33,-26],()=>5),r([-26,-22,-19,-16.5,-14,-12,-10.4,-9,-7.4,-6.7,-5.98],()=>1),r([5.98,6.7,7.8,9,10.2,12],()=>2),r([12,14,16,18.5,21,24,27,30,34,40,52],()=>3);for(let l of[-13.5,13.5])for(let h=0;h<76;h++){let d=304-h*16,u=d-16,p=t.length/3;t.push(l,0,d,l,0,u,l,8.2,u,l,8.2,d),e.push(4,4,4,4),n.push(p,p+1,p+2,p,p+2,p+3)}let a=new Ke;a.setAttribute("position",new Oe(t,3)),a.setAttribute("k",new Oe(e,1)),a.setIndex(n);let o=He({side:oe,uniforms:{tAc:{value:i.ac},tAn:{value:i.an},tAh:{value:i.ah},tRm:{value:i.rm},tC:{value:i.c},tN:{value:i.n},tGr:{value:i.gr},tGl:{value:i.gl},tGs:{value:i.gs},tRef:{value:null},uZ0:{value:0},uNoRef:{value:0},uSmear:{value:0}},vertexShader:`attribute float k; uniform float uZ0; ${on} ${cn} ${_l} varying vec3 vP,vRel; varying vec4 vZ; flat varying float vK; 
     void main(){ vec3 w=position; w.z+=uZ0; float H; vec4 q=zw(w.z,H); float town=1.-q.x-q.y-q.z-q.w; vZ=q; vK=k; float x=w.x;
      if(k>.5&&k<3.5){ float sea=-3.4-H; if(x>0.){ float beach=x<9.?0.:mix(-1.0,-2.0,smoothstep(9.,30.,x))-.9*smoothstep(28.,40.,x)-.8*smoothstep(40.,52.,x); beach=x<9.?0.:mix(beach,beach-H,smoothstep(9.,26.,x)); float grove=-1.1*smoothstep(8.4,14.,x)-.9*smoothstep(14.,30.,x)-.9*smoothstep(28.,40.,x)-.8*smoothstep(40.,52.,x); grove-=H*smoothstep(8.6,26.,x); float drop=mix(-.05*step(7.,x),sea,pow(smoothstep(8.8,24.,x),.8)); float water=x<6.8?0.:-14.; w.y=town*beach+q.x*grove+q.y*drop+q.z*water+q.w*0.; }
       else { float cut=x>-9.8?0.:mix(0.,10.1,smoothstep(-10.,-17.,x))+1.1*smoothstep(-19.,-26.,x); float water=x>-6.8?0.:-14.; w.y=q.y*cut+q.z*water; } }
      if(k>4.5){ w.y=q.x*(-.05+.25*sin(x*.11+w.z*.02)*smoothstep(-26.,-60.,x))+q.y*(11.2+3.*sin(w.z*.013+x*.02)*smoothstep(-26.,-90.,x))-14.*q.z-3.*(town+q.w); }
      if(k>3.5&&k<4.5){ float on=x<0.?town+q.w:q.w; w.y=mix(-22.,w.y,smoothstep(.85,.99,on)); }
      vP=w; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${qe} varying vec3 vP,vRel; varying vec4 vZ; flat varying float vK; uniform sampler2D tAc,tAn,tAh,tRm,tGr,tRef; uniform highp sampler2DArray tC,tN,tGl,tGs; uniform vec2 uRes; uniform float uNoRef,uSmear; uniform vec4 uOc[20]; ${wn}
     float hs(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
     // bare earth and dry grass, in patches
     void earth(vec2 q,out vec3 b,out float r,out vec3 n){ float a=vn(q*.23)*.5+vn(q*.9)*.3+vn(q*4.1)*.2,g=smoothstep(.26,.74,a+.22*(vn(q*17.)-.5)+.12*(vn(q*43.)-.5)); float bl=vn(vec2(q.x*9.+q.y*2.,q.y*31.))*.55+vn(vec2(q.x*27.,q.y*7.))*.45; vec3 so=mix(vec3(.155,.105,.062),vec3(.20,.098,.052),vZ.y)*(.65+.6*vn(q*6.)),gr=mix(vec3(.078,.098,.034),vec3(.128,.124,.052),vn(q*.41+3.))*(.35+1.1*bl); b=mix(so,gr,g); r=.92; vec2 t=vec2(vn(q*11.)-.5,vn(q*11.+7.)-.5)*mix(.5,1.5,g); n=normalize(vec3(t.y,1.4,-t.x)); }
     void main(){ if(uMir>.5) discard; float d=length(vRel); if(vK>3.5&&vK<4.5){ vec2 u=vec2(-vP.z,vP.y)*.5; u.y=-u.y; vec3 c=texture(tC,vec3(u,0.)).rgb; vec4 g=texture2D(tGr,vec2(-vP.z,-vP.y)*.13); c*=vec3(.62,.50,.42)*(1.-.75*min(g.r+g.g*.6,1.)); float t=clamp(vP.y/8.,0.,1.); c*=vec3(.12,.075,.10)+vec3(.42,.26,.30)*t*t; gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); return; } vec3 V=-vRel/d; vec2 q=vec2(-vP.z,vP.x); vec3 N=vec3(0.,1.,0.); vec3 base; float r=.7; vec3 f0=vec3(.04); float pud=0.; float wet=0.;
      vec2 gu=vec2(-vP.z/240.,1.-(9.-vP.x)/19.); float ly=zl(vP.z),zd=vP.z-uZn.x; vec4 A=texture(tGl,vec3(gu,ly)); vec3 E=A.rgb*A.rgb*3.; float S=texture(tGs,vec3(gu,ly)).r; if(abs(zd)<9.){ float o=uZn.y+uZn.z-ly,t=.5+.5*smoothstep(0.,9.,abs(zd)); vec4 A2=texture(tGl,vec3(gu,o)); E=mix(A2.rgb*A2.rgb*3.,E,t); S=mix(texture(tGs,vec3(gu,o)).r,S,t); }
      if(vK>2.5||vP.x<-9.9||vP.x>8.95){ vec3 Eo=mix(vec3(.30,.18,.30),vec3(.24,.15,.24),vZ.y); float sx=dot(vP.xz,vec2(.788,.616)),sy=dot(vP.xz,vec2(.616,-.788)); float so=mix(1.,smoothstep(.34,.62,vn(vec2(sx*.55,sy*.035))),clamp(vZ.x*step(vP.x,30.)+vZ.y,0.,1.)); so*=.096*(vP.x>0.?smoothstep(9.,16.,vP.x):1.); float t=vP.x>0.?smoothstep(8.6,9.4,vP.x):smoothstep(-9.6,-10.4,vP.x); if(vK>2.5) t=1.; E=mix(E,Eo,t); S=mix(S,so,t); }
      // the machine above keeps light off the ground
      vec2 bp=vec2(vP.x-uBike.x,vP.z-uBike.z); float cy=uBikeR.x,sy=uBikeR.y; vec2 l=vec2(bp.x*cy-bp.y*sy,bp.x*sy+bp.y*cy); float occ=1.-.86*exp(-sq(l.x/.30))*smoothstep(1.35,.55,abs(l.y))*uBike.w; float tyre=1.-.93*exp(-sq(l.x/.085))*(exp(-sq((l.y+.74)/.15))+exp(-sq((l.y-.70)/.17)))*uBike.w; occ*=tyre;
      if(vK<2.5&&d<90.) for(int i=0;i<20;i++){ vec4 b=uOc[i]; if(b.w<=0.) break; vec2 q=abs(vP.xz-b.xy)-vec2(b.z,b.w); float sd=length(max(q,0.))+min(max(q.x,q.y),0.); float w=min(b.z,.6); occ*=1.-.84*smoothstep(w*.75+.10,-w*.55,sd); } shBias=0.; float lb=length(bp); float sh=lb<12.?mix(shBike(vP,.0012+.0011*lb),1.,smoothstep(7.,11.5,lb)):1.;
      float keep=smoothstep(.25,.95,vK<2.5?min(sh,occ):1.);
      if(vK<.5){ vec2 u=q/1.2; vec2 u2=vec2(u.x*.31+u.y*.12,u.y*.31-u.x*.12); vec3 c=texture2D(tAc,u).rgb; vec3 n=texture2D(tAn,u).rgb; float h=texture2D(tAh,u).r; if(keep<.98){ float ll=log2(1024.*max(length(dFdx(u)),length(dFdy(u)))); vec3 cs=vec3(0.),ns=vec3(0.); float hh=0.,jj=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=0;i<10;i++){ vec2 w=u+vec2((float(i)+jj-5.)*uSmear/12.,0.); cs+=textureLod(tAc,w,ll).rgb; ns+=textureLod(tAn,w,ll).rgb; hh+=textureLod(tAh,w,ll).r; } float kk=1.-keep; c=mix(c,cs*.1,kk); n=mix(n,ns*.1,kk); h=mix(h,hh*.1,kk); } c=mix(c,texture2D(tAc,u2).rgb,.35+.35*smoothstep(12.,40.,d)); vec3 M=texture2D(tRm,vec2(q.x/60.,(q.y+5.8)/11.6)).rgb; float mac=vn(q*vec2(.05,.35))*.6+vn(q*vec2(.35,.9)+7.)*.4;
       base=c/1.6*(.80+.5*mac); base=mix(base,vec3(.012),M.b*.72); vec3 pc=vec3(.50,.47,.40)*(.7+.3*h); float pt=M.g*smoothstep(.10,.45,h+M.g*.45); base=mix(base,pc,pt*.86); r=mix(n.b,.62,pt); r=mix(r,.55,M.b*.8); vec2 t=(n.rg*2.-1.)*mix(1.,.35,max(pt,M.b*.7));
       float lev=(M.r-.5)/.16; float water=smoothstep(.10,-.55,lev+(h-.5)*.55); wet=smoothstep(1.7,-.2,lev+mac*.6-.3); pud=water; base*=mix(1.,.42,wet); r=mix(r,.24,wet*.85); r=mix(r,.045,pud); 
       vec2 rp=(vec2(vn(q*7.+uTime*.6),vn(q*7.+9.-uTime*.5))-.5)*.012; t=mix(t,rp,pud); float fl=smoothstep(60.,8.,d); N=normalize(vec3(t.y,1./mix(.35,1.,fl),-t.x)); if(pud>.5) N=normalize(vec3(rp.x,1.,rp.y)); f0=vec3(mix(.04,.022,max(wet,pud))); }
      else if(vK<2.5){ vec2 u=q*.5; u.y=-u.y; vec3 c=texture(tC,vec3(u,3.)).rgb; vec3 n=texture(tN,vec3(u,3.)).rgb; vec4 g=texture2D(tGr,q*.13); vec3 tint=vK<1.5||vZ.w>.5?vec3(.62,.60,.56):vec3(.72,.62,.55); base=c*tint; float f=min(.55*(.2+g.r)*.5+.3*g.g*.6,.9); base=mix(base,base*vec3(.17,.145,.115),f); vec2 t=n.rg*2.-1.; wet=smoothstep(.45,.85,g.g*.7+vn(q*.4)*.5); r=mix(n.b,.22,wet*.8); base*=mix(1.,.55,wet); N=normalize(vec3(-t.y,1.4,-t.x)); f0=vec3(.035); float wild=vZ.x+vZ.y; if(wild>.01){ vec3 b2; float r2; vec3 n2; earth(q,b2,r2,n2); float e=smoothstep(.25,.75,wild+(vn(q*1.3)-.5)*.5); base=mix(base,b2,e); r=mix(r,r2,e); N=normalize(mix(N,n2,e)); } if(vZ.z>.5){ base=c*vec3(.55,.52,.46)*.8; } }
      else if(vK>4.5){ float r2; vec3 n2; earth(q,base,r2,n2); r=r2; N=n2; }
      else { float a=vn(q*1.1)*.5+vn(q*4.3)*.3+vn(q*13.)*.2; float w=smoothstep(25.,33.,vP.x+vn(q*.12)*5.); base=mix(vec3(.46,.33,.22),vec3(.17,.12,.085),w)*(.72+.45*a); r=mix(.9,.16,w); N=normalize(vec3((vn(q*3.)-.5)*.5*(1.-w),1.,(vn(q*3.+5.)-.5)*.5*(1.-w))); if(vZ.y>.01){ vec3 b2; float r2; vec3 n2; earth(q,b2,r2,n2); vec3 fc=normalize(cross(dFdx(vP),dFdy(vP))); if(fc.y<0.) fc=-fc; float st=smoothstep(.95,.7,fc.y); b2=mix(b2,vec3(.17,.085,.05)*(.6+.8*vn(vec2(q.x*.5,vP.y*1.7))),st); base=mix(base,b2,vZ.y); r=mix(r,.9,vZ.y); N=normalize(mix(N,normalize(fc+n2*.4),vZ.y)); } }
      S*=dyn(vP)*sh*mix(1.,tyre,.9*step(vK,2.5)); E*=occ; E+=tailL(vP,vec3(0.,1.,0.));
      float gl=max(uSunD.y,.02); float nl=max(dot(N,uSunD),0.); float nv=max(dot(N,V),.02); vec3 c=base*(E+uSunE*S*mix(1.,min(nl/gl,3.),.8)); vec2 eb=envB(r,nv); vec3 fr=f0*eb.x+eb.y;
      vec3 R=reflect(-V,N); R.y=abs(R.y)+.003; vec3 e;
      if(vK<.5&&uNoRef<.5){ // mirrored picture of the street, smeared as rough tar smears it
        vec2 uv=gl_FragCoord.xy/uRes; vec2 o=N.xz*vec2(.9,1.)*(.05+.10*pud); o.y=abs(o.y)*1.; float rr=clamp(r*1.25-.03,0.,1.); vec3 a=vec3(0.),w=vec3(0.); float bl=rr*(.05+.55/(1.+d*.09)); for(int i=-3;i<=3;i++){ float fi=float(i)+.35*(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5); float k=exp(-fi*fi*.18); vec2 s=uv+vec2(N.x*.10*(1.-pud)+o.x*.4,-N.z*.08*(1.-pud)+fi*bl*.33); s.y=min(s.y,.995); a+=min(textureLod(tRef,s,clamp(rr*6.5,0.,5.)).rgb,vec3(24.))*k; w+=k; } e=a/w; vec3 pe=probe(vP+vec3(0.,.15,0.),R,r); e=mix(e,pe,smoothstep(.34,.6,r)); }
      else if(vK>2.5||vP.x<-9.9) e=skyLow(R)*(vK>4.5?.6:1.); else e=probe(vP,R,r);
      float so=clamp(dot(E,vec3(.4))*2.6,0.,1.)*mix(1.,occ,.6); c+=e*fr*mix(so,1.,max(pud,vK<.5?.5:0.)*occ); vec3 sp=uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),nl)*min(S*(vK>2.5?1.:10.),1.); c+=min(sp,vec3(16.))*.62;
      gl_FragColor=vec4(fogged(c,vRel,vP.y),keep); }`}),c=new ce(a,o);return c.frustumCulled=!1,c.renderOrder=2,c}function Fu(){let i=new Ys(1,1,60,90),t=i.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s)+.5,a=t.getY(s)+.5;t.setXYZ(s,r<.3?-5200*((.3-r)/.3)**2.6+6:6+5200*((r-.3)/.7)**3.4,-2.45,220-5200*a**2.4)}i.computeVertexNormals();let e=He({side:oe,uniforms:{uSun0:{value:1}},vertexShader:`${on} ${cn} ${_l} uniform float uElev; varying float vOp; varying vec3 vP,vRel; void main(){ vec3 w=position; w.z+=uCamZ; vP=w; float H; vec4 q=zw(w.z,H); vOp=q.z+q.y; vec3 b=bend(vec3(w.x,w.y,max(w.z,uCamZ-650.))); b.z=w.z; b.y=w.y-uElev; vRel=b-cameraPosition; if(uMir>.5){ gl_Position=vec4(2.,2.,2.,1.); return; } gl_Position=projectionMatrix*viewMatrix*vec4(b,1.); }`,fragmentShader:`${qe} varying vec3 vP,vRel; varying float vOp; ${wn} float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } vec3 nd(vec2 p){ vec2 i=floor(p),f=fract(p); vec2 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=hs(i),b=hs(i+vec2(1,0)),c=hs(i+vec2(0,1)),d=hs(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx)); }
     void main(){ float d=length(vRel); vec3 V=-vRel/d; vec2 p=vec2(vP.x,vP.z); vec2 s=vec2(0.); float h=0.; float a=.55,f=.055; vec2 w=vec2(-.9,.25); for(int i=0;i<7;i++){ float fw=smoothstep(.9,.25,f*d*.0032); if(fw<=0.) break; vec3 n=nd(p*f*vec2(1.6,.7)+w*uTime*(.5+.12*float(i))+float(i)*17.); h+=(n.x-.5)*a; s+=n.yz*vec2(1.6,.7)*a*f*fw; a*=.52; f*=1.93; p=mat2(.86,.5,-.5,.86)*p; w=w.yx*vec2(1.,-1.); }
      float vr=.035+.10*smoothstep(20.,700.,d); vec3 N=normalize(vec3(-s.x*1.5,1.,-s.y*1.5)); float nv=max(dot(N,V),.0); float F=.02+.98*pow(1.-nv,5.); F=mix(F,.42,smoothstep(60.,900.,d)*.75); vec3 R=reflect(-V,N); R.y=abs(R.y)+vr*.8; vec3 c=skyLow(normalize(R))*F; float sh=max(smoothstep(33.,64.,vP.x+h*5.),clamp(vOp,0.,1.)); c+=mix(vec3(.13,.115,.085),vec3(.012,.040,.045),sh)*(.8+.5*h)*(1.-F); vec3 Ns=N; vec3 H=normalize(V+uSunD); float al=vr*vr*1.4+.004; float sp=dGGX(max(dot(Ns,H),0.),sqrt(al)*1.05); c+=uSunE*3.14*min(sp*.05,14.)*(.35+.65*pow(1.-max(dot(V,H),0.),2.));
      // surf: three lines of broken white running in
      float fo=0.; for(int i=0;i<3;i++){ float t=fract(uTime*.045+float(i)*.333); float x=mix(72.,34.,t)+nd(vec2(vP.z*.03,float(i)*9.+floor(uTime*.045+float(i)*.333))).x*9.+nd(vec2(vP.z*.16,float(i)*5.)).x*2.; float k=vP.x-x; float n=nd(vP.xz*vec2(1.3,.8)+uTime*.2).x*.6+nd(vP.xz*4.).x*.4; fo=max(fo,(smoothstep(-.4,.2,k)*smoothstep(5.+6.*t,0.,k)*smoothstep(.30,.75,n+smoothstep(3.,0.,k)*.5))*smoothstep(0.,.25,t)*smoothstep(1.,.85,t)); } c=mix(c,vec3(.86,.70,.72)*.75+uSunE*.10,fo*.9*smoothstep(500.,60.,d)*(1.-clamp(vOp*1.5,0.,1.))); gl_FragColor=vec4(fogged(c,vRel,0.),1.); }`}),n=new ce(i,e);return n.frustumCulled=!1,n.renderOrder=3,n}function ku(){let i=He({side:oe,depthWrite:!1,vertexShader:"uniform float uMir; varying vec3 v; void main(){ v=position; vec3 p=position; if(uMir>.5) p.y=-p.y; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*p,1.); gl_Position=q.xyww; }",fragmentShader:`${qe} varying vec3 v; uniform sampler2D tSkyD; ${wn}
   void main(){ vec3 d=normalize(v); float az=atan(d.x,-d.z)-uHead; float t=sqrt(asin(clamp(d.y,0.,1.))/1.5707963); vec3 c=skyLow(d); if(uMir<.5){ float dt=texture2D(tSkyD,vec2(az/6.2831853+.5,t)).r; c*=dt*dt*4.; } float s=dot(d,uSunD); float cl=1.; c+=vec3(1.,.62,.32)*smoothstep(.99988,.99994,s)*60.; c+=vec3(1.,.50,.24)*(1.6*pow(max(s,0.),2600.)+.9*pow(max(s,0.),420.)+.30*pow(max(s,0.),70.)); 
    // far headland, a lighthouse and the first lights over there
    float a=az+uHead; float hh=0.; { float x=a*24.; float n=sin(x*.9+1.)*.5+sin(x*2.3)*.3+sin(x*5.7+2.)*.12+sin(x*13.)*.05; hh=(.0135+.0075*n)*smoothstep(.30,.02,a)*smoothstep(-.9,-.55,a); hh+=.0022*smoothstep(.7,.3,a)*smoothstep(-.3,.2,a)*(1.+.6*sin(x*9.)); } float e=d.y; float w=fwidth(e)*1.2+1e-5; float mk=smoothstep(w,-w,e-hh); float lx=abs(a-.155); float lt=smoothstep(.0011,.0008,lx)*smoothstep(.031,.0305,e); mk=max(mk,lt*step(0.,e)); vec3 hc=mix(vec3(.16,.10,.17),c,.62); c=mix(c,hc,mk); if(e<hh&&e>0.){ vec2 g=vec2(a*420.,e*900.); vec2 i=floor(g); float r=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5); if(r>.955) c+=vec3(1.,.62,.28)*smoothstep(.5,.1,length(fract(g)-.5))*1.6*(uMir>.5?0.:1.); } float bl=pow(max(sin(uTime*1.1),0.),24.); c+=vec3(1.,.85,.6)*bl*3.*smoothstep(.004,0.,length(vec2(a-.155,e-.0315)));
    gl_FragColor=vec4(c,1.); }`}),t=new ce(new Ya(1,48,32),i);return t.frustumCulled=!1,t.renderOrder=4,t}function Ou(i,t){let e=new Ce,n=[],s=He({side:oe,vertexShader:`attribute vec4 pos,nrm,col; attribute vec4 iA; attribute vec2 iB; uniform float uSc,uTime; uniform vec3 uOff; ${on} ${cn} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.x; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=R*p; float h=w.y; vW=col.a; vH=length(p.xz); float g=sin(uTime*.9+iA.x+iA.z*.13)*.5+sin(uTime*2.1+iA.z*.31)*.25; w.x-=(.10+.10*g)*pow(h/10.,2.); float k=vW; w+=vec3(-.32,.05,.10)*k*k*(.8+.6*g)+vec3(.05,.07,.05)*k*k*sin(uTime*vec3(5.1,4.3,6.2)+dot(p,vec3(1.7,.9,2.3))+iA.z); w+=iA.xyz; vP=w; vN=R*nrm.xyz; vM=nrm.w*127.; vC=col.rgb*col.rgb; vU=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${qe} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; ${wn} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN); vec3 V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); vec3 b=vC; float nl=dot(N,uSunD); if(!gl_FrontFacing&&vM>.5){ N=-N; nl=-nl; } vec3 E; float S; float low=smoothstep(3.2,.4,vP.y)*step(abs(vP.x),9.); E=mix(vec3(.25,.155,.26)*(.85+.25*N.y)+vec3(.20,.075,.03)*max(N.x*.8-N.z*.6,0.),irr(vP,N),low); S=mix(1.,sunAt(vP),low); if(vP.x>9.) S*=smoothstep(-1.5,2.5,vP.y); vec3 c;
      if(vM<.5){ float g=fract(sin(dot(floor(vP.yy*vec2(30.,7.)),vec2(12.9,78.2)))*43758.5); b*=.8+.35*g; c=b*(E+uSunE*S*max(nl,0.)); }
      else { float deep=smoothstep(.1,2.6,vH); E*=mix(.22,.80,deep); S*=mix(.18,.80,deep); c=b*.68*(E+uSunE*S*max(nl,0.))+b*vec3(1.7,1.9,.7)*.34*(uSunE*S*max(-nl,0.)+E); float nv=max(dot(N,V),.03); vec3 R=reflect(-V,N); c+=skyLow(R)*(.03+.22*pow(1.-nv,5.))*.7*deep; c+=min(uSunE*3.14*sunSpec(N,V,vec3(.04),.46,max(nl,0.))*S,vec3(1.6))*.6; }
      c*=mix(1.,.8,step(.5,vM)); gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`}),r=3;for(let a=0;a<r;a++)for(let o=0;o<3;o++){let c=i.h.palm[a][o],l=new Vn;l.setAttribute("pos",new se(i.get(c.pos),4)),l.setAttribute("position",l.attributes.pos),l.setAttribute("nrm",new se(i.get(c.nrm),4,!0)),l.setAttribute("col",new se(i.get(c.col),4,!0)),l.setIndex(new se(i.get(c.idx),1));let h=new Sn(new Float32Array(800),4),d=new Sn(new Float32Array(400),2);h.setUsage(ei),d.setUsage(ei),l.setAttribute("iA",h),l.setAttribute("iB",d),l.instanceCount=0;let u=s.clone();u.uniforms={...s.uniforms,uSc:{value:c.sc},uOff:{value:new H(...c.off)}};let p=new ce(l,u);p.frustumCulled=!1,p.renderOrder=1,e.add(p),(n[a]||=[])[o]=p}return{group:e,L:n}}function Bu(i){let t=[],e=[],n=[];for(let o of i){let c=o.length;for(let l=0;l<c;l++){let h=o[Math.max(0,l-1)],d=o[Math.min(c-1,l+1)];for(let u of[-1,1])t.push(...o[l]),e.push(d[0]-h[0],d[1]-h[1],d[2]-h[2],u);if(l){let u=t.length/3;n.push(u-4,u-3,u-2,u-3,u-1,u-2)}}}let s=new Vn;s.setAttribute("position",new Oe(t,3)),s.setAttribute("d",new Oe(e,4)),s.setIndex(n),s.setAttribute("iz",new Sn(new Float32Array(4),1)),s.instanceCount=0;let r=He({transparent:!0,depthWrite:!1,side:oe,vertexShader:`attribute vec4 d; attribute float iz; uniform vec2 uRes; ${on} ${cn} varying float a; varying vec3 vRel; void main(){ vec3 w=position; w.z+=iz; vec4 A=place(w),B=place(w+normalize(d.xyz)*.3); vec2 t=normalize((B.xy/B.w-A.xy/A.w)*uRes+1e-5); vRel=bend(w)-cameraPosition; float r=.011; float px=r*uRes.y*projectionMatrix[1][1]/A.w*.5; float w0=max(px,.7); a=min(px/w0,1.)*.95; A.xy+=vec2(-t.y,t.x)*d.w*w0/uRes*2.*A.w; gl_Position=A; }`,fragmentShader:`${qe} varying float a; varying vec3 vRel; ${wn} void main(){ vec3 c=vec3(.012,.010,.012); gl_FragColor=vec4(fogged(c,vRel,8.),a); }`}),a=new ce(s,r);return a.frustumCulled=!1,a.renderOrder=5,a}var zu=(i,t,e)=>i<t?t:i>e?e:i,bl=(i,t,e)=>i+(t-i)*e,mn=(i,t,e)=>(e=zu((e-i)/(t-i),0,1),e*e*(3-2*e));var Iv=[[-9.35,7.96],[-9.6,8.7],[-6.95,7.02],[-6.32,6.32],[-9.35,9.35]],as={sunset:{name:"Sunset Coast",seg:[[0,6,"Seafront"],[1,9,"Palm Mile"],[2,10,"Red Cliffs"],[3,4,"Estuary Bridge"],[4,5,"Lamp Bazaar"],[1,8,"Long Beach"],[0,9,"Lighthouse Point"]],start:52,len:11400,seed:5,tune:"sunset",note:"Seafront to lighthouse. A bit of everything the coast has.",hard:2},cliffs:{name:"Red Cliff Run",seg:[[1,4,"Fishing Beach"],[2,13,"Red Cliffs"],[3,3,"Gorge Bridge"],[2,12,"Old Quarry Pass"],[1,6,"Shell Beach"]],start:52,len:8760,seed:23,tune:"cliffs",note:"Two long climbs, blind crests and bends that never quite end.",hard:3},lamps:{name:"Lamplight Dash",seg:[[0,7,"Harbour Street"],[4,9,"Lamp Bazaar"],[3,3,"Ferry Bridge"],[0,6,"Customs Road"],[4,8,"Night Market"],[1,6,"Lighthouse Beach"]],start:52,len:9e3,seed:41,tune:"lamps",note:"Narrow, busy and lit by a thousand lamps. Watch the autos.",hard:2}},Qa=class{constructor(t){Object.assign(this,t),this.S=[];let e=0;for(let[p,g,v]of t.seg)this.S.push({z:p,a:e*240,b:(e+g)*240,name:v}),e+=g;this.cells=e,this.total=e*240,this.end=this.start+this.len;let n=this.n=this.total/2+2,s=this.K=new Float32Array(n),r=this.H=new Float32Array(n),a=t.seed*7919,o=()=>(a=a*16807%2147483647)/2147483647,c=(p,g,v)=>{for(let m=Math.floor(p/2);m*2<p+g&&m<n;m++)if(m>=0){let f=(m*2-p)/g;s[m]+=v*mn(0,.3,f)*(1-mn(.7,1,f))}},l=1,h=0,d=(p,g,v)=>{let m=Math.abs(h)>.16?-Math.sign(h):l;c(p,g,m*v),h+=m*v*g*.7,l=-m};for(let p of this.S){let g=p.a+(p.a?60:330),v=p.b-40;for(;g<v;){let[m,f,b,y,_,w]={0:[110,230,130,210,.0012,.0022],1:[260,470,200,320,.0013,.0024],2:[22,90,115,185,.003,.005],3:[900,900,1,1,0,0],4:[90,170,80,130,.0018,.0034]}[p.z],T=bl(b,y,o());if(g+T>v)break;d(g,T,bl(_,w,o())),g+=T+bl(m,f,o())}}for(let p=0;p<n;p++){let g=p*2;r[p]=0;for(let v of this.S){let m=g-v.a,f=v.b-v.a;v.z===1&&(r[p]+=1.1*(Math.sin(g*.021)*.5+Math.sin(g*.0092+1))*mn(0,160,m)*(1-mn(f-160,f,m))),v.z===2&&(r[p]+=25*mn(-40,f*.42,m)*(1-mn(f*.55,f+40,m))+1.3*Math.sin(m*.034)*mn(60,260,m)*(1-mn(f-260,f-60,m))),v.z===3&&(r[p]+=4.2*mn(-90,f*.5,m)*(1-mn(f*.5,f+90,m))+3.5*mn(-200,20,m)*(1-mn(f-20,f+190,m)))}}let u=(p,g,v)=>{for(let m=Math.floor(p/2);m*2<p+g;m++)m>=0&&m<n&&(r[m]+=v*.5*(1-Math.cos(Math.PI*2*(m*2-p)/g)))};this.humps=[];for(let p of this.S){let g=p.z===1?[.34,.72]:p.z===2?[.5]:[];for(let v of g){let m=p.a+(p.b-p.a)*v;u(m,52,1.45),this.humps.push(m+26)}}for(let p=0;p<3;p++){let g=r[0];for(let v=1;v<n-1;v++){let m=r[v];r[v]=g*.25+m*.5+r[v+1]*.25,g=m}}}g(t,e){let n=zu(e/2,0,this.n-1.001),s=n|0;return t[s]+(t[s+1]-t[s])*(n-s)}curv(t){return this.g(this.K,t)}height(t){return this.g(this.H,t)}slope(t){return(this.g(this.H,t+2)-this.g(this.H,t-2))/4}conv(t){return(this.g(this.H,t+3)+this.g(this.H,t-3)-2*this.g(this.H,t))/9}at(t){for(let e of this.S)if(t<e.b)return e;return this.S[this.S.length-1]}zone(t){return this.at(Math.max(0,t)).z}lim(t){return Iv[this.zone(t)]}weights(t){let e=[0,0,0,0,0];for(let n of this.S){let r=(n.a?mn(n.a-22,n.a+22,t):1)*(n.b<this.total?1-mn(n.b-22,n.b+22,t):1);e[n.z]+=r}return e}},Ur=i=>{let t=as[i]||as.sunset;return zt.k!==i&&(zt.k=i,zt.r=new Qa(t)),zt.r},zt={k:"sunset",r:new Qa(as.sunset)},In=i=>zt.r.curv(i),Fr=i=>zt.r.slope(i),Ml=i=>zt.r.conv(i),ja=i=>zt.r.lim(i),Sl=i=>zt.r.height(i);var Ut=1/120,j=(i,t,e)=>i<t?t:i>e?e:i,Ft=(i,t,e)=>i+(t-i)*e,Qt=(i,t,e)=>(e=j((e-i)/(t-i),0,1),e*e*(3-2*e)),he=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),Xn=i=>i<0?-1:1,to=i=>{let t=Math.floor(i),e=i-t,n=s=>{let r=Math.sin(s*127.1)*43758.5453;return r-Math.floor(r)};return Ft(n(t),n(t+1),e*e*(3-2*e))},Je=[{n:"Street",t:"Balanced: leans, turns and straightens up when you let go",G:25,max:.6,w:17,rate:5.6,on:.66,up:3.4,vl:[5,7.8],k:3.7,kr:4.2,bend:.72,edge:.75,acc:13,brk:18,mu:.94,slide:.55,help:.75,lift:.34,cam:.82},{n:"Quick",t:"Light: darts across with little lean, easiest to ride",G:34,max:.46,w:20,rate:6.6,on:.72,up:4,vl:[6.4,9.2],k:4.7,kr:5.6,bend:.88,edge:1,acc:17,brk:25,mu:1.1,slide:.3,help:.92,lift:.2,cam:.7},{n:"Raw",t:"Heavy: big lean, holds its line until you steer it back, slides out if you brake hard in a bend. For experts",G:12.5,max:.86,w:9.6,rate:3.2,lean:1,on:.55,up:2.8,k:1.5,kr:2.6,bend:.5,edge:.4,acc:10.5,brk:12.5,mu:1.32,slide:.9,help:.58,lift:.62,cam:.92}],Lv=["s","d","y","psi","lean","yaw","pitch","cf","cr","bar","hang","tuck","v","spin","hf","hr","rpm"],wl=.5,kr=5.7,Qs=i=>Math.abs(i)>5.84?.15:0,Or=.48,Br=.52,Dv=.43,zr=14,Hu=.62,eo=.62,Hr=[0,.2,.37,.54,.71,.86,1.2],Nv=[1.42,1.2,1.05,.96,.89,.84],ki=class{constructor(){this.obs=null,this.near=null,this.live=[],this.nb=[],this.nbS=1e9,this.ev=[],this.feel=Je[0],this.top=54,this.pull=1,this.han=1,this.wetAt=null,this.reset(20,.9,0),this.t=0,this.acc=0}reset(t,e,n){for(Object.assign(this,{s:t,y:e,d:e,psi:0,v:n,vx:0,lean:0,leanV:0,r:0,beta:0,betaV:0,yaw:0,pitch:0,pitchV:0,tr:0,cf:.04,cr:.04,cfV:0,crV:0,bar:0,hang:0,tuck:.1,spin:this.spin||0,kap:0,lock:0,gear:0,rpm:.1,cut:0,wob:0,wobA:0,pud:0,brk:0,aL:0,h:0,hf:Qs(e),hr:Qs(e),gf:Qs(e),gb:Qs(e),lagT:0,air:!1,airT:0,hfV:0,hrV:0,side:Math.abs(e)>5.8?Xn(e):0,boost:!1,down:null,over:0,use:0,rub:0,jolt:0,inp:0});this.gear<5&&n/this.top>Hr[this.gear+1]*.95;)this.gear++;this.nbS=1e9,this.pr||={},this.save()}save(){for(let t of Lv)this.pr[t]=this[t]}at(t,e){return Ft(this.pr[t],this[t],e)}update(t,e){for(this.acc+=Math.min(e,.1);this.acc>=Ut;)this.acc-=Ut,this.save(),this.step(t);return this.acc/Ut}fall(t,e,n,s,r){this.down||(this.down={why:t,vx:e,vs:n,n:s||[0,0],u:r||0,t:0},this.ev.push({type:"fall",why:t}))}shake(t){this.wobA=Math.min(1,Math.max(this.wobA,t))}shove(t,e=0,n=1){this.vx+=t,this.leanV+=t*.42*n,this.betaV+=t*e*.5,this.shake(Math.min(.8,Math.abs(t)*.14)),this.jolt=Math.max(this.jolt,Math.min(1,Math.abs(t)*.12))}step(t){this.t+=Ut;let e=this;if(e.down){e.down.t+=Ut;return}let n=e.feel,s=n.G,r=In(e.s),a=Fr(e.s),[o,c]=ja(e.s),l=e.hf-e.gf<.03?1:0,h=e.hr-e.gb<.03?1:0,d=e.air=!l&&!h,u=e.top*(t.boost?1.17:1),p=Qt(.6,5,e.v),g=Math.sin(e.psi),v=Math.cos(e.psi),m=Math.abs(e.lean),f=d?0:e.side?.1:e.wetAt?e.wetAt(e.s+.74,e.d+.74*g):0,b=d?0:e.side?.1:e.wetAt?e.wetAt(e.s-.7,e.d-.7*g):0;e.pud=Math.max(f,b);let y=n.mu*(1-.3*f),_=n.mu*(1-.3*b),w=l*Math.max(0,Or-e.tr)*j(1+e.cfV*.22,.6,1.25),T=Math.max(.02,h*(Br+e.tr))*j(1+e.crV*.22,.6,1.25),R=s*Math.abs(Math.tan(e.lean)),I=j(R*Or/(y*s*Math.max(w,.05)),0,.97),S=j(R*Br/(_*s*Math.max(T,.05)),0,.97),x=y*s*w*Math.sqrt(1-I*I),E=_*s*T*Math.sqrt(1-S*S);{let W=e.v/e.top;e.cut=Math.max(0,e.cut-Ut),W>Hr[e.gear+1]*.985&&e.gear<5?(e.gear++,e.cut=.085,e.ev.push({type:"shift",up:1})):e.gear&&W<Hr[e.gear]*.8&&(e.gear--,e.ev.push({type:"shift",up:0}));let V=e.gear?Hr[e.gear]*.62:0;e.rpm=he(e.rpm,j((W-V)/(Hr[e.gear+1]-V)+e.kap*.35,0,1.12),26,Ut)}let L=.84+.22*Math.sin(Math.PI*j(e.rpm,.12,1)*.86),D=t.thr*n.acc*e.pull*Nv[e.gear]*L*(t.boost?1.6:1)*(e.cut>0?.3:1),U=0;{let W=1-Math.pow(j(e.v/u,0,1.4),2.2);W<0?(U=Math.min(9,-D*W),D=0):D*=W}D*=1-n.help*Qt(n.lift*.55,n.lift,e.pitch+e.pitchV*.1),D>E?(e.kap=he(e.kap,j((D-E)/Math.max(E,2)*(1.3-n.help*.6),0,1.3),12,Ut),D=E*(1-.18*Math.min(1,e.kap))):e.kap=he(e.kap,0,14,Ut),e.brk=he(e.brk,t.brk,13,Ut);let q=0;if(e.brk>.01&&e.v>.1){let W=n.brk*e.brk*(1-.38*n.help*Qt(.12,.55,m))*(1-n.help*Qt(.1,.24,-e.pitch-e.pitchV*.1)),V=w/(w+T),it=W*Ft(.62,V,n.help),et=W-it,ft=it>x*1.02,Ht=et>E*1.05;if(q=Math.min(it,x)*(ft?.88:1)+Math.min(et,E)*(Ht?.75:1),e.lock=he(e.lock,Ht||ft?1:0,10,Ut),e.tuckT=ft&&m>.3&&n.help<.5?(e.tuckT||0)+Ut:0,e.tuckT>.28&&e.v>8){e.fall("slide",e.v*g,e.v*v);return}}else e.lock=he(e.lock,0,12,Ut);let z=D-U-q;d?z=-.4:t.thr||(z-=1.5+e.v*.042+1.6*e.rpm*(6-e.gear)/6),e.rub>0&&(z-=5*e.rub),z-=Math.abs(e.beta)*e.v*.16+(d?0:a*8),e.v=Math.max(0,e.v+z*Ut),e.v<.15&&!t.thr&&(e.v=0),e.aL=he(e.aL,e.v>.3?z:0,22,Ut),e.boost=!!t.boost,e.tr=he(e.tr,j(Dv*e.aL/zr,-.52,.8),15,Ut);{let W=j(t.steer,-1,1),V=Xn(W);if(Math.abs(W)<.02)e.inp=0;else{e.inp*V<0&&(e.inp=0);let it=Math.abs(W),et=Math.abs(e.inp);e.inp=V*(et<it?Math.min(it,Math.max(et,Math.min(it,n.on))+n.up*Ut):it)}}let K=e.inp,B=Math.max(e.v,3),tt=s*Math.tan(n.max),ot=1.7/n.w,ut=e.psi+e.r*ot+j(e.vx/B,-.2,.2)*.5,yt;if(n.lean&&Math.abs(K)>.04)yt=K*Math.min(tt*Ft(.75,1,Qt(10,35,e.v)),B*1.5)*(1-Qt(.55,1.15,Xn(K)*ut*B/11));else{let W=n.lean?9:Ft(n.vl[0],n.vl[1],Qt(8,45,e.v))*e.han,V=K*Math.min(W/B,.55),it=Xn(V)||1,et=Math.max(0,(e.side?it>0?e.side>0?c:30:e.side<0?-o:30:kr-.12)-it*e.y-.1);if(n.edge>.5&&K){let ft=Math.max(0,it*ut)*B,Ht=Math.sqrt(2*.42*tt*Math.max(0,et-ft*.16))/B+(1-n.edge)*.02;V=it*Math.min(Math.abs(V),Ht)}yt=B*(K?n.k:n.kr)*(V-ut)}if(n.edge>.5||n.edge&&!K){let W=Xn(ut),V=B*Math.abs(ut),it=Math.max(.12,(e.side?W===e.side?W>0?c:-o:30:kr-.12)-W*e.y-.15),et=V*V/(2*it);V>.15&&et>tt*.3&&W*yt>-et&&(yt=Ft(yt,-W*Math.min(et*1.15,tt),Math.min(1,n.edge+.2)))}yt+=r*e.v*e.v*n.bend;let kt=Math.atan(yt/s);kt=n.max*Math.tanh(kt/n.max)*p*(1-.22*e.brk);let Z=n.w*Ft(.7,1,Qt(2,12,e.v))*(1-.14*Qt(34,60,e.v)),rt=n.rate*Ft(1.1,.9,Qt(10,50,e.v));e.leanV+=(Z*Z*(kt-e.lean)-1.8*Z*e.leanV)*Ut+Math.sin(e.t*2.7)*.5*Qt(4.5,1.5,e.v)*Qt(.3,1.5,e.v)*Ut,e.leanV=j(e.leanV,-rt,rt),e.lean+=e.leanV*Ut;let bt=s*Math.tan(e.lean),ht=Math.min(.95,q*w/(w+T)/Math.max(y*s*w,.5)),It=Math.min(.95,Math.max(D,q*T/(w+T))/Math.max(_*s*T,.5)),Nt=l*y*s*Math.max(w,n.help*.52)*Math.sqrt(1-ht*ht)/Or*(1-(.75-.5*n.help)*Qt(.02,.25,e.pitch)),Xt=_*s*Math.max(T,h*n.help*.34)*Math.sqrt(1-It*It)/Br,me=j(bt,-Nt,Nt);e.use=Math.min(1,Math.abs(me)/Math.max(1,Math.min(Nt,Xt))),e.over=Math.max(0,Math.abs(bt)-Nt)/s;let ee=Math.max(0,Math.abs(me)-Xt)/s;e.r=e.v<.3?0:j(me/B,-1.5,1.5)*p+(d?r*e.v:0),e.psi+=(e.r-r*e.v)*Ut;let ge=Math.cos(e.psi),F=Math.sin(e.psi);e.vx*=Math.exp(-6.5*Ut*(1-.3*e.pud)),e.y+=(e.v*F+e.vx)*Ut,e.s+=e.v*ge/(1-r*e.y)*Ut;{let W=Xn(Math.abs(e.beta)>.05?e.beta:e.lean),V=Math.abs(e.beta),it=W*K<0||!t.thr?1:0,et=j(ee*1.7+e.kap*Qt(.1,.45,m)*.42+e.lock*Qt(.1,.42,m)*.34,0,.7);if(V>.36&&!it&&(et+=(V-.36)*.8),et*=n.slide*W*Qt(4,13,e.v),e.betaV+=((et-e.beta)*95*(it&&Math.abs(et)<V?1.25:1)-e.betaV*15)*Ut,e.beta+=e.betaV*Ut,V>.26&&e.betaV*W<-2.2&&e.v>12&&(e.leanV-=W*5*Ut*(1.2-n.help),e.shake(.35+V*.5)),n.slide>.8&&Math.abs(e.beta)>.62&&e.v>8){e.fall("slide",e.v*F,e.v*ge);return}}e.wobA>.004?(e.wobA*=1-3.4*Ut,e.wob=Math.sin(e.t*43)*e.wobA*.3*p):e.wob=0,e.d=e.y-wl*Math.sin(e.lean);let je=e.v*F+e.vx-wl*Math.cos(e.lean)*e.leanV*.35;if(e.rub=Math.max(0,e.rub-Ut*5),e.jolt=he(e.jolt,0,6,Ut),e.side){e.side*e.d<5.52&&(e.side=0,e.ev.push({type:"drop"}));let W=e.y+.16*Math.sin(e.lean);if(W>c||W<o){let V=Xn(W),it=V>0?c:o,et=V*je;if(e.y+=it-W,et>5.5){e.fall("wall",e.v*F,e.v*ge,[-V,0],et);return}et>.05&&(e.bounce(V,et,.3,.5,-1),e.ev.push({type:"scrape",u:et})),e.rub=1}}else{let W=Xn(e.d);if(W*e.d>kr){let V=W*je,it=V/Math.max(e.v,1);V>(n.edge>.5?5:e.v<7?.7:2.6)&&it>.07?(e.side=W,e.ev.push({type:"kerb",u:V}),e.v-=Math.min(e.v*.06,2),e.leanV-=W*V*.16,e.jolt=1,e.shake(.3)):(e.y-=W*(W*e.d-kr),e.d=W*kr,V>0&&(e.bounce(W,V,.18,.3,1),V>.5&&e.ev.push({type:"scuff",u:V})))}}if(e.hit(),e.down)return;{let W=e.side?.15:0;e.gf=W,W!==e.gb&&(e.lagT+=e.v*Ut)>1.44?(e.gb=W,e.lagT=0):W===e.gb&&(e.lagT=0);let V=j(e.v*.45,1,5),it=e.v*e.v,et=(nt,gt,At,Dt,_t)=>{if(nt<At-1e-4)return[Math.min(At,nt+V*Ut),0];if(nt>At+1e-4||Dt<0){if(gt-=Dt*Ut,nt+=gt*Ut,nt<=At){if(gt<-1.4){let Vt=-gt;e.ev.push({type:"land",u:Vt,w:_t}),_t?e.crV+=Math.min(2.6,Vt*.55):e.cfV+=Math.min(2.6,Vt*.5),e.jolt=Math.max(e.jolt,Math.min(1,Vt*.16)),Math.abs(e.lean)>.2&&Vt>2.5&&e.shake(.2+Vt*.06)}return[At,0]}return[nt,gt]}return[At,0]},ft=e.hf,Ht=e.hr;[e.hf,e.hfV]=et(e.hf,e.hfV,W,16+it*Ml(e.s+.74),0),[e.hr,e.hrV]=et(e.hr,e.hrV,e.gb,16+it*Ml(e.s-.7),1),e.hf>ft&&e.hf<=W&&(e.cfV+=(e.hf-ft)*9),e.hr>Ht&&e.hr<=e.gb&&(e.crV+=(e.hr-Ht)*9),e.airT=e.air?e.airT+Ut:0}e.yaw=e.psi+e.beta-j(wl*Math.cos(e.lean)*e.leanV/Math.max(e.v,9),-.16,.16)*.8;let te=Z*Z*(kt-e.lean)-1.8*Z*e.leanV;e.bar=he(e.bar,j(-te*.0034*p+Math.atan(1.44*e.r/B)*1.5-e.beta*.9+K*.3*(1-Qt(1,5,e.v))+e.wob*.8,-.5,.5),22,Ut),e.hang=he(e.hang,j(K*.13+e.lean*.15,-.23,.23)*p,15,Ut),e.tuck=he(e.tuck,t.brk>.3?.02:Qt(12,52,e.v)*.8+(t.boost?.2:0),3.5,Ut);{let W=z>0?(Hu*(D-U)-zr*Or*1.32*Math.cos(e.pitch))/eo:0,V=q>0?(Hu*q-zr*Br*1.36)/eo:0;if(e.pitch>0||W>0&&e.pitch>=0){if(e.pitchV+=((z>0?W:-zr*Or*1.44/eo)-e.pitchV*1.1)*Ut,e.pitch+=e.pitchV*Ut,e.pitch<=0){let it=-e.pitchV;e.pitch=e.pitchV=0,it>.5&&(e.cfV+=Math.min(2.4,it*1.1),e.ev.push({type:"plant",u:it}),m>.12&&e.shake(.25+it*.08))}if(e.pitch>1.15){e.fall("loop",e.v*F,e.v*ge);return}}else if(e.pitch<0||V>0){if(e.pitchV-=((q>0?V:-zr*Br*1.44/eo)+e.pitchV*1.1)*Ut,e.pitch+=e.pitchV*Ut,e.pitch>=0){let it=e.pitchV;e.pitch=e.pitchV=0,it>.4&&(e.crV+=Math.min(2,it))}if(e.pitch<-.95){e.fall("loop",e.v*F,e.v*ge);return}}}let jt=Qt(3,40,e.v),Ct=e.side?2.2:1,ve=((to(e.s*1.7)-.5)*.2*jt+(to(e.s*.31+9)-.5)*.22)*Ct,Pt=((to((e.s-1.44)*1.7)-.5)*.2*jt+(to((e.s-1.44)*.31+9)-.5)*.22)*Ct,C=(1/Math.cos(e.lean)-1)*.06,M=24,G=e.pitch>.02?0:j(.038-e.tr*.092+C,0,.112),J=e.pitch<-.02?0:j(.038+e.tr*.066+C,0,.1);e.cfV+=((G-e.cf)*M*M-e.cfV*M*.62+ve*26)*Ut,e.cf=j(e.cf+e.cfV*Ut,-.005,.12),e.crV+=((J-e.cr)*M*M-e.crV*M*.62+Pt*26)*Ut,e.cr=j(e.cr+e.crV*Ut,-.005,.11),e.spin+=e.v*(1+e.kap*.6)*Ut/.3175}bounce(t,e,n,s,r){let a=this,o=-t*n*e;a.v=Math.max(1,a.v-s*e),a.psi=Math.asin(j(o/Math.max(a.v,2),-.5,.5)),a.vx*=-.3,a.leanV+=t*r*e*.28,a.jolt=Math.max(a.jolt,j(e/4,0,1)),a.cfV+=e*.12}hit(){let t=this,e=Math.sin(t.psi),n=Math.cos(t.psi),s=(t.s%240+240)%240;if(Math.abs(t.s-t.nbS)>6){t.nbS=t.s;let r=t.near?t.near(t.s):t.obs||[];t.nb=r.filter(a=>{let o=Math.abs(a.s-s);return o>120&&(o=240-o),o<a.R+9})}for(let r of[t.nb,t.live])for(let a of r){let o=a.s-(a.live?t.s:s);if(a.live||(o>120?o-=240:o<-120&&(o+=240)),Math.abs(o)>a.R+1.6)continue;let c=a.x-t.y,l=a.live?1:a.c,h=a.live?0:a.n;if(!(Math.abs(c)>a.R+1.6))for(let[d,u]of[[.86,.2],[.1,.33],[-.8,.22]]){let p=d*e-c,g=d*n-o,v=p*l-g*h,m=p*h+g*l,f=j(v,-a.a,a.a),b=j(m,-a.b,a.b),y=v-f,_=m-b,w=Math.hypot(y,_);if(w>u)continue;let T;if(w<1e-4){let B=a.a-Math.abs(v),tt=a.b-Math.abs(m);B<tt?(y=Xn(v),_=0,T=B+u):(y=0,_=Xn(m),T=tt+u)}else y/=w,_/=w,T=u-w;let R=y*l+_*h,I=-y*h+_*l;if(Math.abs(I)>.5){let B=Math.abs(a.a*l)+Math.abs(a.b*h)+u-Math.abs(p);B<(t.feel.edge>.5?.42:.26)&&(R=Xn(p),I=0,T=B,t.v*=d>0?.8:.97,t.leanV+=R*1.1)}let S=t.v*e+t.vx-(a.vx||0),x=t.v*n-(a.vs||0),E=-(S*R+x*I);if(t.y+=R*T,t.s+=I*T,E<=0)continue;if(E>(a.soft?7:4.2)){t.hitO=a,t.fall(a.k||"hit",t.v*e,t.v*n,[R,I],E);return}let L=S+R*E*1.2,D=x+I*E*1.2,U=Math.hypot(L,D),q=Math.max(0,1-.3*E/Math.max(U,.5)),z=L*q+(a.vx||0),K=D*q+(a.vs||0);t.v=Math.max(.2,Math.hypot(z,Math.max(K,0))),t.psi=j(Math.atan2(z,Math.max(K,.3)),-.6,.6),t.vx*=.3,t.shake(.3),t.leanV-=R*E*.3,t.jolt=Math.max(t.jolt,j(E/3,.2,1)),t.ev.push({type:"knock",u:E,k:a.k});return}}}};var Uv=["body","steer","forkLow","wheelF","wheelR","swing","chain"],El=`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; uniform mat4 uM; ${on} ${cn} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM; void main(){ vO=pos.xyz*uSc; vec3 w=(uM*vec4(vO,1.)).xyz; vP=w; vN=mat3(uM)*nrm.xyz; vU=uv0/4096.; vC=col; vM=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,Vr=`varying vec3 vP,vN,vRel; ${wn}
 float hs3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hs3(i),hs3(i+vec3(1,0,0)),f.x),mix(hs3(i+vec3(0,1,0)),hs3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs3(i+vec3(0,0,1)),hs3(i+vec3(1,0,1)),f.x),mix(hs3(i+vec3(0,1,1)),hs3(i+vec3(1,1,1)),f.x),f.y),f.z); }
 vec3 tbn(vec3 N,vec2 uv,vec2 t){ t.y=-t.y; vec3 q0=dFdx(vRel),q1=dFdy(vRel); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 nv=N; if(uMir>.5) nv.y=-nv.y; vec3 a=cross(q1,nv),b=cross(nv,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-16)); vec3 n=normalize(T*iv*t.x+B*iv*t.y+nv*sqrt(max(1.-dot(t,t),.05))); if(uMir>.5) n.y=-n.y; return n; }
 vec3 eye(){ return -normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); }`,Tl=i=>{let t=i.length,e=n=>i.findIndex(s=>s.n===n);return`${qe} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; uniform vec4 uC[${t}],uQ[${t}]; uniform vec3 uE[${t}]; uniform sampler2D tHeat,tLea,tScr,tPla,tTyr; uniform float uPart;
   #ifndef GANG
   uniform float uBrk;
   #else
   flat varying vec3 vPa,vPb; flat varying float vBr;
   #define uBrk vBr
   #endif
 ${Vr}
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
   if(uFan.y>.5){ gl_FragColor=vec4(c,.30); return; } gl_FragColor=vec4(c,uMir>.5?1.:0.); }`};function Wu(i,t){let e=i.h.mat,n=new Ce,s={},r=new Ce,a={uC:{value:e.map(f=>new Jt(...f.c,f.r))},uQ:{value:e.map(f=>new Jt(f.m,f.cc,0,0))},uE:{value:e.map(f=>new H(...f.e))},tHeat:{value:t.heat},tLea:{value:t.leather},tScr:{value:t.screen},tPla:{value:t.plate},tTyr:{value:t.tyre},uBrk:{value:0},uSpin:{value:0}},o=Tl(e),c=`${qe} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; ${Vr} void main(){ vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; float F=.05+.95*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.02)*F+uSunE*3.14*sunSpec(N,V,vec3(.05),.06,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(c,F+.06); }`,l=new De({side:oe,uniforms:{},vertexShader:"attribute vec4 pos; uniform float uSc; uniform mat4 uM; void main(){ gl_Position=projectionMatrix*viewMatrix*uM*vec4(pos.xyz*uSc,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),h=[],d=0,u=f=>{let b=new Ke;for(let[y,_,w,T]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["col","col",4,!0],["uv0","uv",2,!1]])b.setAttribute(y,new se(i.get(f[_]),w,T));return b.setAttribute("position",b.attributes.pos),b.setIndex(new se(i.get(f.idx),1)),b};for(let f of Uv){let b=i.h.part[f],y=u(b),_=i.h.far?.[f],w=_&&u(_),T=new Lt,R={...a,uSc:{value:b.sc},uM:{value:T},uFan:{value:new $t}},I=new ce(y,He({uniforms:R,vertexShader:El,fragmentShader:o,side:oe}));I.frustumCulled=!1,n.add(I),s[f]={m:T,at:xt(...b.at),mesh:I,near:y,far:w||y,sc:b.sc,fsc:_?_.sc:b.sc,u:R};let S=i.get(b.glass);if(S.length){let E=y.clone();E.setIndex(new se(S,1));let L=new ce(E,He({uniforms:R,vertexShader:El,fragmentShader:c,transparent:!0,depthWrite:!1,side:oe,blending:bi,blendSrc:Gn,blendDst:Bn,blendSrcAlpha:Ir,blendDstAlpha:Gn}));L.frustumCulled=!1,L.renderOrder=7,n.add(L)}if(f==="wheelF"||f==="wheelR")for(let E=0;E<9;E++){let L=new Lt,D=new ce(y,He({uniforms:{...R,uM:{value:L},uFan:{value:new $t(1,1)}},vertexShader:El,fragmentShader:o,side:oe,transparent:!0,depthWrite:!1,blending:bi,blendSrc:Tr,blendDst:Bn,blendSrcAlpha:Ir,blendDstAlpha:Gn}));D.frustumCulled=!1,D.renderOrder=5,D.visible=!1,n.add(D),h.push({z:D,m:L,i:E,p:f,u:R})}let x=new ce(w||y,l.clone());x.material.uniforms={uSc:{value:_?_.sc:b.sc},uM:R.uM},x.frustumCulled=!1,r.add(x)}let p=e.findIndex(f=>f.n==="paint"),g=e.findIndex(f=>f.n==="paint2"),v=a.uC.value.map(f=>f.clone());return{g:n,sh:r,parts:s,uni:a,wear:(f,b,y={})=>{a.uC.value.forEach((T,R)=>T.copy(v[R]));let _=(T,R)=>{T>=0&&(w.set(...R),a.uC.value[T].x=w.x,a.uC.value[T].y=w.y,a.uC.value[T].z=w.z)},w=xt();f&&_(p,f),b&&_(g,b);for(let T in y)_(e.findIndex(R=>R.n===T),y[T])},spin(f,b){d=f>.01?1:0;for(let y of h)y.u.uFan.value.x=d,y.m.copy(s[y.p].m).multiply(new Lt().makeRotationX((y.i-4)*.105*f)),y.z.visible=!!d},fan(f){for(let b of h)b.z.visible=f&&!!d,b.u.uFan.value.x=f?d:0},lod(f){for(let b in s){let y=s[b];y.mesh.geometry=f?y.far:y.near,y.u.uSc.value=f?y.fsc:y.sc}}}}async function qu(i,t){let e=i.h,n=e.bones,s=n.length,r=Object.fromEntries(n.map((E,L)=>[E.n,L])),a=Array.from({length:s},()=>new Lt),o=new Ce,c=new Ce,l=e.anim,h=512,d=Math.ceil(l.verts/h),u=d*l.frames,p=new Float32Array(h*u*4),g=new Uint8Array(h*u*4),v=i.get(l.p),m=i.get(l.n),f=new Int16Array(l.verts*3),b=new Int8Array(l.verts*3);for(let E=0;E<l.frames;E++)for(let L=0;L<l.verts;L++){let D=(E*d*h+L)*4;for(let U=0;U<3;U++){let q=L*3+U,z=(E*l.verts+L)*3+U;f[q]+=v[z],b[q]+=m[z],p[D+U]=l.offset[U]+l.scale[U]*f[q],g[D+U]=b[q]+128}}let y=new Cn(Pu(p.map((E,L)=>L%4===3?0:E)),h,u,Ae,Pn);y.needsUpdate=!0;let _=new Cn(g,h,u,Ae,Ue);_.needsUpdate=!0;for(let E of[y,_])E.minFilter=E.magFilter=ke;let w={uBn:{value:a},tAp:{value:y},tAnm:{value:_},uFr:{value:0},uWnd:{value:new $t},uTn:{value:0},uTA:{value:new Jt(0,0,0,1)},uTB:{value:xt()},uTJ:{value:xt()},uTH:{value:xt()},uTX:{value:xt()}},T=E=>{w.uTn.value=E?1:0,E&&(w.uTA.value.set(...E.sd,E.k),w.uTB.value.set(...E.sl),w.uTJ.value.set(...E.j),w.uTH.value.set(...E.h),w.uTX.value.set(...E.x))},R=(E,L,D)=>`attribute vec4 pos,nrm,ji,wt; attribute vec2 uv0; uniform float uSc,uFr; uniform vec2 uWnd; uniform mat4 uBn[${s}]; ${L?"uniform highp sampler2D tAp,tAnm;":""} ${E?"":on+cn+"varying vec3 vP,vN,vRel,vO; varying vec2 vU;"}
   void main(){ vec3 p=pos.xyz*uSc,n=nrm.xyz; ${L?`int id=gl_VertexID; int f0=int(uFr)%${l.frames},f1=(f0+1)%${l.frames}; float fk=fract(uFr); ivec2 a=ivec2(id%${h},id/${h}); p=mix(texelFetch(tAp,a+ivec2(0,f0*${d}),0).xyz,texelFetch(tAp,a+ivec2(0,f1*${d}),0).xyz,fk); n=normalize(mix(texelFetch(tAnm,a+ivec2(0,f0*${d}),0).xyz,texelFetch(tAnm,a+ivec2(0,f1*${d}),0).xyz,fk)*2.-1.004); { float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z); float a1=p.y*24.+p.x*7.-uWnd.x,a2=p.x*21.-p.y*13.+uWnd.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*uWnd.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*uWnd.y); }`:""} ${D?"p-=n*.013*smoothstep(.93,1.0,p.y);":""} mat4 M=uBn[int(ji.x)]*wt.x+uBn[int(ji.y)]*wt.y+uBn[int(ji.z)]*wt.z+uBn[int(ji.w)]*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${E?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=p; vP=w; vN=mat3(M)*n; vU=uv0; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,I={skin:1,shirt:2,tank:2,jeans:2,hair:3,visor:4},S=`${qe} varying vec3 vO; varying vec2 vU; uniform sampler2D tB,tNm,tO; uniform float uTn; uniform vec4 uTA; uniform vec3 uTB,uTJ,uTH,uTX; ${Vr} 
   void main(){ if(uMir>.5&&vP.y<-.17) discard; vec2 uv=vU; vec4 b4=texture2D(tB,uv); 
    #if KIND==3
     if(b4.a<.42) discard;
    #endif
    vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; vec3 Ng=N; N=tbn(N,uv,texture2D(tNm,uv).rg*2.-1.); vec3 o=texture2D(tO,uv).rgb; vec3 base=b4.rgb; float r=clamp(o.g,.06,1.),me=o.b,ao=o.r; 
    // other riders wear the same clothes cut from other cloth
    if(uTn>.5){ float lm=dot(base,vec3(.35,.5,.15));
    #if LAY==6
     float k=smoothstep(.05,.42,lm); base=mix(uTA.rgb,uTB,k)*mix(1.,.72+1.3*lm,.55);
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
    gl_FragColor=vec4(c,uMir>.5?1.:0.); }`;for(let E in e.mesh){let L=e.mesh[E],D=new Ke;for(let[tt,ot,ut,yt]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["uv0","uv",2,!0],["ji","ji",4,!1],["wt","wt",4,!0]])D.setAttribute(tt,new se(i.get(L[ot]),ut,yt));D.setAttribute("position",D.attributes.pos),D.setIndex(new se(i.get(L.idx),1));let U=E==="shirt",q=t[E],z={...w,uSc:{value:L.sc},tB:{value:q.b},tNm:{value:q.n},tO:{value:q.o}},K=I[E]||0,B=new ce(D,He({uniforms:z,defines:{KIND:K,CLOTH:U?1:0,LAY:["boots","extras","gloves","hair","helmet","jeans","shirt","skin","tank","visor"].indexOf(E)},vertexShader:R(!1,U,E==="tank"),fragmentShader:S,side:oe,...E==="visor"?{transparent:!0,depthWrite:!1,blending:bi,blendSrc:Gn,blendDst:Bn,blendSrcAlpha:Ir,blendDstAlpha:Gn}:{}}));if(B.frustumCulled=!1,B.renderOrder=E==="visor"?8:0,B.userData.small="hair extras tank visor gloves".includes(E),o.add(B),E!=="visor"){let tt=new ce(D,new De({side:oe,uniforms:{...w,uSc:z.uSc},vertexShader:R(!0,U),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}));tt.frustumCulled=!1,c.add(tt)}}let x=n.map(E=>xt(...E.p));return{g:o,sh:c,pal:a,uni:w,idx:r,P0:x,anim:l,wear:T}}var Dx=new le,Nx=new le,Vu=xt(),Fv=xt(),os=xt(),Ux=new Lt,Fx=xt(1,1,1),js=(i,t,e,n)=>{let s=i.idx[t],r=i.P0[s];i.pal[s].makeRotationFromQuaternion(e),Vu.copy(r).negate().applyQuaternion(e).add(n),i.pal[s].setPosition(Vu)};function Gu(i,t,e,n,s,r,a,o,c=0){let l=i.P0[i.idx[t]],h=i.P0[i.idx[e]],d=i.P0[i.idx[n]],u=l.distanceTo(h),p=h.distanceTo(d);os.subVectors(r,s);let g=Math.min(os.length(),(u+p)*.999);os.normalize();let v=(u*u-p*p+g*g)/(2*g),m=Math.sqrt(Math.max(0,u*u-v*v)),f=Fv.copy(a).addScaledVector(os,-a.dot(os)).normalize(),b=xt().copy(s).addScaledVector(os,v).addScaledVector(f,m),y=xt().copy(s).addScaledVector(os,g),_=new le().setFromUnitVectors(xt().subVectors(h,l).normalize(),xt().subVectors(b,s).normalize()),w=new le().setFromUnitVectors(xt().subVectors(d,h).normalize(),xt().subVectors(y,b).normalize());js(i,t,_,s),js(i,e,w,b),js(i,n,c>0?o.clone().slerp(w,c):o,y)}function Xu(i,t){let e=x=>i.P0[i.idx[x]],n=new le,s=e("hips").clone().add(xt(t.hang*.55,t.bob*.6+Math.sin(t.t*1.7)*.0015,t.tuck*.02)),r=t.atk,a=r?r.side:0,o=t.ap||0,c=r&&r.type==="kick",l=r?Qt(0,.26,o):0,h=r?Qt(.27,.42,o):0,d=r?1-Qt(.56,.96,o):0,u=l*(1-h),p=h*d,g=(t.hit||0)*(t.dir||0),v=new le().setFromEuler(new $e(-t.tuck*.16+t.bob*1.2+(c?.1*p:.12*l*d)+(t.hit||0)*.12,-t.hang*.35+a*(c?.1:1)*(.42*u-.46*p)+g*.35,-t.hang*1-a*(c?-.3:.34)*p+a*.1*u-g*.55));js(i,"hips",new le().slerp(v,.35),s);let m=s.clone(),f="hips",b=["spine","chest","neck"],y=new le().slerp(v,.35),_=[.62,1,.8];b.forEach((x,E)=>{m=m.clone().add(xt().subVectors(e(x),e(f)).applyQuaternion(y)),y=new le().slerp(v,1).multiply(n.clone()),E===0&&(y=new le().slerp(v,.7)),E===2&&(y=new le().slerp(v,.6)),js(i,x,y,m),f=x});let w=m.clone().add(xt().subVectors(e("head"),e("neck")).applyQuaternion(y)),T=new le().setFromEuler(new $e(.02+t.tuck*.05+Math.sin(t.t*23)*t.shk+(t.hit||0)*.2,t.look-a*.85*l*d+g*.5,-t.lean*-.62-g*.7,"YXZ"));js(i,"head",T,w);let R=new le().slerp(v,1),I=i.idx.chest,S=i.pal[I];for(let x of["L","R"]){let E=x==="L"?-1:1,L=e("upperarm_"+x).clone().applyMatrix4(S),D=xt(0,.96,-.47),U=xt(0,.91,.4147).normalize(),q=e("hand_"+x).clone().sub(D).applyAxisAngle(U,-t.bar).add(D),z=new le().setFromAxisAngle(U,-t.bar),K=xt().subVectors(e("forearm_"+x),e("upperarm_"+x).clone().add(e("hand_"+x)).multiplyScalar(.5)),B=0;if(r&&!c&&E===a){let kt=r.type==="swing",Z=L.clone().add(kt?xt(E*.16,.26,.3):xt(E*.12,-.1,.24)),rt=L.clone().add(kt?xt(E*.52,-.06,-.2):xt(E*.55,.03,-.12));q.lerp(Z,l*d).lerp(rt,h*d),kt&&(q.y+=.22*Math.sin(Math.PI*h)*d),K.lerp(xt(E*.6,kt?.1:-.7,.5),l*d),B=l*d}else g&&q.add(xt(0,0,0));Gu(i,"upperarm_"+x,"forearm_"+x,"hand_"+x,L,q,K,z,B);let tt=e("thigh_"+x).clone().applyMatrix4(i.pal[i.idx.hips]),ot=xt().subVectors(e("shin_"+x),e("thigh_"+x).clone().add(e("foot_"+x)).multiplyScalar(.5));ot.x+=E*Math.max(0,t.hang*E)*2.2;let ut=e("foot_"+x).clone(),yt=n;t.stop>.01&&E<0&&(ut.lerp(t.gp,t.stop),ot.lerp(xt(-.25,.1,-.6),t.stop)),c&&E===a&&(ut.lerp(tt.clone().add(xt(E*.26,-.16,-.34)),l*d).lerp(tt.clone().add(xt(E*.66,-.1,-.16)),h*d),ot.lerp(xt(E*.5,.8,-.6),l*d),yt=new le().setFromEuler(new $e(.35*l*d,-E*.5*h*d,E*1.1*h*d))),Gu(i,"thigh_"+x,"shin_"+x,"foot_"+x,tt,ut,ot,yt)}for(let x of i.pal)x.premultiply(t.M)}var kv="varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Ov="precision highp float; varying vec2 v; ",no=class{constructor(t){this.r=t,this.cam=new Xs,this.sc=new Ui;let e=new Ke;e.setAttribute("position",new Oe([-1,-1,0,3,-1,0,-1,3,0],3)),this.q=new ce(e),this.q.frustumCulled=!1,this.sc.add(this.q);let n=()=>({value:null}),s=()=>({value:new $t}),r=(a,o)=>new De({vertexShader:kv,fragmentShader:Ov+a,uniforms:o,depthTest:!1,depthWrite:!1});this.mb=r(`uniform sampler2D tC; uniform highp sampler2D tD; uniform mat4 uIV,uPV; uniform vec2 uPx; uniform float uK,uCap,uLane; uniform vec3 uCp; float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
     void main(){ vec4 c=texture2D(tC,v); float z=texture2D(tD,v).r; vec4 w=uIV*vec4(v*2.-1.,z*2.-1.,1.); w/=w.w; vec4 p=uPV*vec4(w.xyz,1.); float ln=smoothstep(9.2,7.4,abs(w.x))*smoothstep(7.,2.,w.y)*uLane; vec2 vel=(v-(p.xy/p.w*.5+.5))*uK*c.a*mix(1.,w.y<-.09?.30:.06,ln); float l=length(vel/uPx); if(l<.8){ gl_FragColor=vec4(c.rgb,c.a); return; } vel*=min(1.,uCap/l); l=min(l,uCap); int nn=int(clamp(l*.55,6.,22.)); float j=hs(gl_FragCoord.xy)-.5; vec3 s=c.rgb; float n=1.; for(int i=1;i<=nn;i++){ float t=(float(i)-.5+j)/float(nn)-.5; vec4 q=texture2D(tC,v+vel*t); float k=mix(.0,1.,smoothstep(.2,.8,q.a)); s+=min(q.rgb,vec3(30.))*k; n+=k; } gl_FragColor=vec4(s/n,c.a); }`,{tC:n(),tD:n(),uIV:{value:new Lt},uPV:{value:new Lt},uPx:s(),uK:{value:1},uCap:{value:30},uLane:{value:1},uCp:{value:new H}}),this.dn=r("uniform sampler2D tC; uniform vec2 uPx; uniform float uF; vec3 s(vec2 o){ vec3 c=texture2D(tC,v+o*uPx).rgb; if(uF>.5){ c=min(c,vec3(40.)); float l=max(c.r,max(c.g,c.b)); c*=1./(1.+l*.06); } return c; } void main(){ vec3 a=s(vec2(-2.,-2.)),b=s(vec2(0.,-2.)),c=s(vec2(2.,-2.)),d=s(vec2(-2.,0.)),e=s(vec2(0.)),f=s(vec2(2.,0.)),g=s(vec2(-2.,2.)),h=s(vec2(0.,2.)),i=s(vec2(2.,2.)),j=s(vec2(-1.,-1.)),k=s(vec2(1.,-1.)),l=s(vec2(-1.,1.)),m=s(vec2(1.,1.)); gl_FragColor=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }",{tC:n(),uPx:s(),uF:{value:0}}),this.up=r("uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uW; void main(){ vec3 s=vec3(0.); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) s+=texture2D(tC,v+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y))); gl_FragColor=vec4(mix(texture2D(tB,v).rgb,s/16.,uW),1.); }",{tC:n(),tB:n(),uPx:s(),uW:{value:.6}}),this.ray=r("uniform sampler2D tC; uniform highp sampler2D tD; uniform vec2 uS,uA; uniform float uOn; float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 d=(uS-v); float j=hs(gl_FragCoord.xy); vec3 s=vec3(0.); float w=1.; for(int i=0;i<28;i++){ vec2 p=v+d*(float(i)+j)/28.*.92; if(p.x>1.||p.y>1.||p.x<0.||p.y<0.) { vec2 e=clamp(p,vec2(.002),vec2(.998)); p=e; } float z=step(.99995,texture2D(tD,p).r); float f=smoothstep(.62,0.,length((p-uS)*uA)); s+=min(texture2D(tC,p).rgb,vec3(5.))*z*f*w; w*=.972; } gl_FragColor=vec4(s/18.*uOn,1.); }",{tC:n(),tD:n(),uS:s(),uA:s(),uOn:{value:1}}),this.co=r(`uniform sampler2D tC,tB,tR,tDirt; uniform highp sampler2D tD; uniform vec2 uPx; uniform float uT,uExp,uRz,uA,uLane; float hs(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
     vec3 agx(vec3 x){ const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); x=A*max(x,0.); x=clamp((log2(max(x,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=x*x,x4=x2*x2; x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; float l=dot(x,vec3(.2126,.7152,.0722)); x=pow(max(x,0.),vec3(1.27)); x=l+(x-l)*1.0+(x-l)*.18; const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return clamp(I*x,0.,1.); }
     void main(){ vec2 d=v-.5; float am=texture2D(tC,v).a*step(texture2D(tD,v).r,.99999); vec2 dr=d*uRz*smoothstep(.0,1.,am); vec3 c=vec3(0.); float ww=0.; if(uRz*am>.002){ for(int i=0;i<9;i++){ float t=(float(i)+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))/9.; vec4 q=texture2D(tC,v-dr*t*smoothstep(uLane>.5?.34:.12,uLane>.5?.8:.7,length((d-vec2(0.,.14*uLane))*vec2(1.,.8)))); float k=.02+q.a; c+=q.rgb*k; ww+=k; } c/=ww; } else c=texture2D(tC,v).rgb;
       vec3 b=texture2D(tB,v).rgb; c=mix(c,b,.05)+b*.006; c+=texture2D(tR,v).rgb*vec3(1.,.62,.40)*.034; c*=uExp; c*=1.-dot(d,d)*mix(.62,.34,uLane); c=agx(c);
      c=mix(c,c*c*(3.-2.*c),.22); vec3 sh=vec3(.90,.99,1.12),hl=vec3(1.015,1.,.985); float l=dot(c,vec3(.3,.6,.1)); c*=mix(sh,hl,smoothstep(.15,.75,l)); c+=(hs(vec3(gl_FragCoord.xy,fract(uT)*61.))-.5)*.011*(1.-l*.6); gl_FragColor=vec4(c,dot(c,vec3(.299,.587,.114))); }`,{tC:n(),tB:n(),tR:n(),tD:n(),uPx:s(),uT:{value:0},uExp:{value:1},uRz:{value:0},uLane:{value:1},uA:{value:1}}),this.fx=r("uniform sampler2D tC; uniform vec2 uPx; void main(){ vec4 m=texture2D(tC,v); float n=texture2D(tC,v+vec2(0.,uPx.y)).a,s=texture2D(tC,v-vec2(0.,uPx.y)).a,e=texture2D(tC,v+vec2(uPx.x,0.)).a,w=texture2D(tC,v-vec2(uPx.x,0.)).a; float mx=max(max(n,s),max(e,w)),mn=min(min(n,s),min(e,w)); mx=max(mx,m.a); mn=min(mn,m.a); vec3 c=m.rgb; if(mx-mn>max(.045,mx*.13)){ vec2 d=vec2(-(n-s),(e-w)); float k=max((n+s+e+w)*.03,.008); float r=1./(min(abs(d.x),abs(d.y))+k); d=clamp(d*r,vec2(-6.),vec2(6.))*uPx; vec3 a=.5*(texture2D(tC,v+d*(1./3.-.5)).rgb+texture2D(tC,v+d*(2./3.-.5)).rgb); vec4 q=.5*vec4(a,0.)+.25*(texture2D(tC,v-d*.5)+texture2D(tC,v+d*.5)); float l=dot(q.rgb,vec3(.299,.587,.114)); c=l<mn||l>mx?a:q.rgb; } else { vec3 a=texture2D(tC,v+vec2(uPx.x,0.)).rgb+texture2D(tC,v-vec2(uPx.x,0.)).rgb+texture2D(tC,v+vec2(0.,uPx.y)).rgb+texture2D(tC,v-vec2(0.,uPx.y)).rgb; c=max(c+(c*4.-a)*.09,0.); } gl_FragColor=vec4(c,1.); }",{tC:n(),uPx:s()}),this.pv=new Lt,this.cur=new Lt,this.first=!0,this.lv=6}size(t,e,n){this.W=t,this.H=e;for(let c of this.all||[])c.dispose();this.all=[];let s={type:Pn,minFilter:Re,magFilter:Re,depthBuffer:!1},r=(c,l,h={})=>{let d=new pn(Math.max(1,c|0),Math.max(1,l|0),{...s,...h});return this.all.push(d),d};this.main=r(t,e,{samples:n,depthBuffer:!0}),this.main.depthTexture=new _i(t,e,Rn),this.ref=r(t*.5,e*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:an,samples:0}),this.a=r(t,e),this.b=[],this.c=[];let a=t/2,o=e/2;for(let c=0;c<this.lv;c++,a/=2,o/=2)this.b.push(r(a,o)),this.c.push(r(a,o));this.s=r(t/4,e/4),this.l=r(t,e,{type:Ue}),this.first=!0}run(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}finish(t,e,n=null){let s=this.mb.uniforms,r=(d,u)=>d.value.set(1/u.width,1/u.height);this.cur.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.uIV.value.copy(this.cur).invert(),this.first&&(this.pv.copy(this.cur),this.first=!1),s.uPV.value.copy(this.pv),e.prev&&s.uPV.value.multiply(e.prev),s.tC.value=this.main.texture,s.tD.value=this.main.depthTexture,r(s.uPx,this.main),s.uK.value=e.blur,s.uLane.value=this.co.uniforms.uLane.value=e.lane?1:0,s.uCap.value=this.W*.021,this.run(this.mb,this.a),this.pv.copy(this.cur);let a=this.dn.uniforms,o=this.a;for(let d=0;d<this.lv;d++)a.tC.value=o.texture,r(a.uPx,o),a.uF.value=d?0:1,this.run(this.dn,this.b[d]),o=this.b[d];let c=this.up.uniforms;for(let d=this.lv-2;d>=0;d--)c.tC.value=o.texture,c.tB.value=this.b[d].texture,r(c.uPx,o),c.uW.value=.64,this.run(this.up,this.c[d]),o=this.c[d];let l=this.ray.uniforms;l.tC.value=this.b[0].texture,l.tD.value=this.main.depthTexture,l.uS.value.copy(e.sun),l.uA.value.set(this.W/this.H,1),l.uOn.value=e.sunOn,this.run(this.ray,this.s);let h=this.co.uniforms;h.tC.value=this.a.texture,h.tB.value=o.texture,h.tR.value=this.s.texture,h.tD.value=this.main.depthTexture,h.uT.value=e.t%97,h.uExp.value=e.exp,h.uRz.value=e.rad,this.run(this.co,this.l),this.fx.uniforms.tC.value=this.l.texture,r(this.fx.uniforms.uPx,this.l),this.run(this.fx,n)}};var be=(i=0,t=0,e=0)=>new H(i,t,e),Ve=1/120,Rl=i=>Qs(i)-.15,Yn={l:-9.75,r:8.26},Yu={PEL:0,NECK:1,HEAD:2,SL:3,SR:4,EL:5,ER:6,HL:7,HR:8,HPL:9,HPR:10,KL:11,KR:12,FL:13,FR:14},hs=15,Zu=["hips","neck","head","upperarm_L","upperarm_R","forearm_L","forearm_R","hand_L","hand_R","thigh_L","thigh_R","shin_L","shin_R","foot_L","foot_R"],io=()=>Array.from({length:hs},()=>be()),Al=be(0,.13,-.01),Gr=[.13,.11,.165,.08,.08,.055,.055,.05,.05,.11,.11,.075,.075,.07,.07],qr=[.34,.34,.8,.6,.6,1.5,1.5,2.2,2.2,.6,.6,1.1,1.1,1.7,1.7],tr=qr.map(i=>1/i),Wr=tr.reduce((i,t)=>i+t,0),zi=be(),Cl=be(),Qe=be(),cs=be(),ls=be(),Si=be(),$u=be(),Bi=new le,Bv=new Lt,Oi=be();function Ku(i,t,e,n,s,r){Qe.subVectors(t,i);let a=Qe.length()||.001,o=(e+n)*.99;a>o&&(t.copy(i).addScaledVector(Qe,o/a),a=o,Qe.subVectors(t,i)),Qe.divideScalar(a);let c=j((e*e-n*n+a*a)/(2*a),-e,e),l=Math.sqrt(Math.max(0,e*e-c*c));return $u.copy(s).addScaledVector(Qe,-s.dot(Qe)).normalize(),r.copy(i).addScaledVector(Qe,c).addScaledVector($u,l)}var so=class{constructor(t){this.R=t;let e=o=>t.P0[t.idx[o]],n=this.rest=Zu.map((o,c)=>c===2?e(o).clone().add(Al):e(o).clone()),s=(o,c)=>n[o].distanceTo(n[c]);this.L={torso:s(0,1),head:s(1,2),shW:n[Yu.SR].x,hipW:n[Yu.HPR].x,ua:s(3,5),fa:s(5,7),th:s(9,11),sh:s(11,13)};let r=[[0,1],[1,2],[1,3],[1,4],[3,4],[0,9],[0,10],[9,10],[3,9],[4,10],[3,10],[4,9],[3,5],[5,7],[4,6],[6,8],[9,11],[11,13],[10,12],[12,14]];this.sticks=r.map(([o,c])=>[o,c,s(o,c)]),this.apart=[[0,2,.66],[3,7,.22],[4,8,.22],[9,13,.36],[10,14,.36],[11,12,.17],[13,14,.15],[1,11,.36],[1,12,.36],[7,0,.2],[8,0,.2],[5,0,.3],[6,0,.3]],this.p=io(),this.q=io(),this.w=io();let a=(o,c,l,h)=>{let d=io(),u=this.L;d[1].set(0,u.torso,0),d[2].set(0,u.torso+u.head*.96,-.06);for(let p of[-1,1]){let g=p<0?0:1,v=d[3+g].set(p*u.shW,u.torso-.06,0),m=d[9+g].set(p*u.hipW,-.02,-.02);Ku(v,d[7+g].set(...o[g]),u.ua,u.fa,Cl.set(p*.7,h,.7),d[5+g]),Ku(m,d[13+g].set(...c[g]),u.th,u.sh,Cl.set(p*.25,.2,l),d[11+g])}return d};this.TUCK=a([[-.12,.62,-.3],[.14,.58,-.28]],[[-.15,-.4,-.14],[.16,-.52,-.06]],-1,-.4),this.SPRD=a([[-.46,.72,-.1],[.5,.22,-.08]],[[-.24,-.8,-.05],[.2,-.68,-.16]],-1,.1),this.LIMP=a([[-.42,.3,-.05],[.36,.12,-.1]],[[-.2,-.85,.02],[.17,-.76,-.08]],-1,-.2),this.f0=this.frames(this.rest).map(o=>o.clone().invert())}start(t,e,n){let s=this.R,r=be();Zu.forEach((a,o)=>{let c=s.idx[a];this.p[o].copy(s.P0[c]),o===2&&this.p[o].add(Al),this.p[o].applyMatrix4(s.pal[c]),r.addScaledVector(this.p[o],tr[o]/Wr)});for(let a=0;a<hs;a++)Qe.subVectors(this.p[a],r),zi.crossVectors(e,Qe).add(t),this.q[a].copy(this.p[a]).addScaledVector(zi,-Ve);this.gT=0,this.air=0,this.flip=n,this.speed=t.length(),this.v0=0,this.still=0}step(){let t=this.p,e=this.q,n=15*Ve*Ve,s=0,r=0,a=0,o=0,c=0;for(let g=0;g<hs;g++){let v=tr[g]/Wr;a+=(t[g].x-e[g].x)*v,o+=(t[g].y-e[g].y)*v,c+=(t[g].z-e[g].z)*v}let l=this.gT>0&&this.air<.06,h=1-(l?3.4:.5)*Ve,d=Math.hypot(a,c),u=d/Ve;l&&!this.v0&&(this.v0=u);let p=l?Math.min(d,Math.max(9,this.v0/2.7)*Ve*Ve)/(d||1):0;for(let g=0;g<hs;g++){let v=t[g],m=e[g],f=a+(v.x-m.x-a)*h-a*p,b=o+(v.y-m.y-o)*h,y=c+(v.z-m.z-c)*h-c*p;m.copy(v),v.x+=f,v.y+=b-n,v.z+=y}{ls.subVectors(t[1],t[0]).normalize(),cs.subVectors(t[10],t[9]).add(zi.subVectors(t[4],t[3])),cs.addScaledVector(ls,-cs.dot(ls)).normalize(),Si.crossVectors(cs,ls);let g=Qt(0,.22,this.gT),v=l?Qt(5,1.2,u):0,m=Ft(Ft(.075,.05,g),.012,v),f=this.flip,b=0,y=0,_=0;for(let w=2;w<hs;w++){let T=f>0||w<3?w:w%2?w+1:w-1,R=this.TUCK[T],I=this.SPRD[T],S=this.LIMP[T],x=w<3?1:f,E=Ft(Ft(R.x,I.x,g),S.x,v)*x,L=Ft(Ft(R.y,I.y,g),S.y,v),D=Ft(Ft(R.z,I.z,g),S.z,v);Oi.copy(t[0]).addScaledVector(cs,E).addScaledVector(ls,L).addScaledVector(Si,D).sub(t[w]).multiplyScalar(m);let U=Oi.length();U>.03&&Oi.multiplyScalar(.03/U),t[w].add(Oi),e[w].addScaledVector(Oi,.72),b+=Oi.x*.28*tr[w],y+=Oi.y*.28*tr[w],_+=Oi.z*.28*tr[w]}b/=Wr,y/=Wr,_/=Wr;for(let w=0;w<hs;w++)e[w].x+=b,e[w].y+=y,e[w].z+=_}for(let g=0;g<6;g++){let v=(m,f,b,y)=>{let _=t[m],w=t[f],T=w.x-_.x,R=w.y-_.y,I=w.z-_.z,S=Math.sqrt(T*T+R*R+I*I)||.001;if(y&&S>=b)return;let x=(S-b)/S/(qr[m]+qr[f]),E=x*qr[m],L=x*qr[f];_.x+=T*E,_.y+=R*E,_.z+=I*E,w.x-=T*L,w.y-=R*L,w.z-=I*L};for(let[m,f,b]of this.sticks)v(m,f,b);for(let[m,f,b]of this.apart)v(m,f,b,!0);if(g===2||g===5)for(let m=0;m<hs;m++){let f=t[m],b=e[m];f.x>Yn.r-Gr[m]?(f.x=Yn.r-Gr[m],b.x<f.x&&(b.x=f.x+(f.x-b.x)*.2)):f.x<Yn.l+Gr[m]&&(f.x=Yn.l+Gr[m],b.x>f.x&&(b.x=f.x+(f.x-b.x)*.2));let y=f.y-Rl(f.x)-Gr[m];if(y>=0||(y<-.1&&f.y-Rl(f.x)>-.12,f.y-=y,g<5))continue;r++;let _=f.x-b.x,w=f.z-b.z,T=Math.min(0,f.y-b.y+y);T<-.03&&m<3&&(s=Math.max(s,-T/Ve));let R=Math.hypot(_,w),I=R>0?Math.max(0,1-(3*Ve*Ve+Math.max(0,-T)*.25)/R):0,S=m<2?-T*.1:0;b.x=f.x-_*I,b.y=f.y-S,b.z=f.z-w*I}}ls.subVectors(t[1],t[0]),cs.subVectors(t[10],t[9]),Si.crossVectors(ls,cs).normalize();for(let[g,v,m,f]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let b=t[g],y=t[v],_=t[m];Qe.addVectors(b,_).multiplyScalar(.5);let w=((y.x-Qe.x)*Si.x+(y.y-Qe.y)*Si.y+(y.z-Qe.z)*Si.z)*f;if(w<.02){let T=(.02-w)*.5*f;y.addScaledVector(Si,T),b.addScaledVector(Si,-T*.5),_.addScaledVector(Si,-T*.5)}}return r>1?(this.gT+=Ve,this.air=0):this.air+=Ve,this.speed=u,this.still=u<1&&l?this.still+Ve:0,s}shove(t,e,n,s){this.p[s].x+=t*n,this.p[s].z+=e*n}frames(t){let e=[],n=(c,l)=>{let h=c.clone().normalize(),d=l.clone().addScaledVector(h,-l.dot(h)).normalize(),u=be().crossVectors(d,h);return new le().setFromRotationMatrix(Bv.makeBasis(d,h,u))},s=(c,l)=>be().subVectors(t[l],t[c]),r=s(0,1),a=s(9,10).normalize(),o=s(3,4).normalize();e[0]=n(r,a),e[1]=n(r,o),e[2]=n(s(1,2),o);for(let[c,l,h,d,u]of[[3,5,7,o,3],[4,6,8,o,5],[9,11,13,a,7],[10,12,14,a,9]]){let p=s(c,l),g=s(l,h),v=be().crossVectors(p,g).multiplyScalar((u>5,1)),m=p.length()*g.length();v.divideScalar(m||1),this.sg||(this.tmp=1);let f=(this.sgn||={})[u]||=v.dot(d)<0?-1:1,b=v.multiplyScalar(f).addScaledVector(d,.18);e[u]=n(p,b),e[u+1]=n(g,b)}return e}place(){let t=this.R,e=this.p,n=this.frames(e),s=u=>Bi.copy(n[u]).multiply(this.f0[u]).clone(),r=(u,p,g)=>{let v=t.idx[u];t.pal[v].makeRotationFromQuaternion(p),zi.copy(t.P0[v]).negate().applyQuaternion(p).add(g),t.pal[v].setPosition(zi)},a=u=>t.P0[t.idx[u]],o=s(0),c=s(1),l=o.clone().slerp(c,.5);r("hips",o,e[0]);let h=e[0].clone().add(be().subVectors(a("spine"),a("hips")).applyQuaternion(o));r("spine",l,h),h.add(be().subVectors(a("chest"),a("spine")).applyQuaternion(l)),r("chest",c,h),r("neck",c.clone().slerp(s(2),.5),e[1]);let d=s(2);r("head",d,e[2].clone().sub(Al.clone().applyQuaternion(d))),[["L",3,5,7,3],["R",4,6,8,5]].forEach(([u,p,g,v,m])=>{r("upperarm_"+u,s(m),e[p]);let f=s(m+1);r("forearm_"+u,f,e[g]),r("hand_"+u,f,e[v])}),[["L",9,11,13,7],["R",10,12,14,9]].forEach(([u,p,g,v,m])=>{r("thigh_"+u,s(m),e[p]);let f=s(m+1);r("shin_"+u,f,e[g]),r("foot_"+u,f,e[v])})}},ao=[];for(let i of[-.74,.7])for(let t=0;t<8;t++){let e=t/8*Math.PI*2;ao.push([0,.318+Math.sin(e)*.316,i+Math.cos(e)*.316,.75])}for(let i of[-1,1])ao.push([i*.43,1.02,-.4,.5],[i*.3,.36,.12,.45],[i*.2,.86,-.2,.5],[i*.16,.8,.55,.5],[i*.27,.42,.75,.45],[i*.19,.55,-.6,.5]);ao.push([0,.9,.86,.5],[0,.92,-.74,.5],[0,1.18,-.4,.5]);var ro=class{constructor(){this.p=be(),this.q=new le,this.v=be(),this.w=be(),this.C=be(0,.52,0),this.I=be(1/.3,1/.34,1/.13)}start(t,e,n){t.decompose(this.p,this.q,zi),this.p.add(zi.copy(this.C).applyQuaternion(this.q)),this.v.copy(e),this.w.copy(n),this.spin=1}inv(t,e){return Bi.copy(this.q).invert(),e.copy(t).applyQuaternion(Bi).multiply(this.I).applyQuaternion(this.q)}step(){let t=be(),e=be(0,1,0),n=be(),s=be(),r=be();this.v.y-=15*Ve;let a=0,o=0;for(let h=0;h<3;h++)for(let[d,u,p,g]of ao){t.set(d,u,p).sub(this.C).applyQuaternion(this.q);let v=this.p.x+t.x,m=this.p.y+t.y,f=(y,_)=>{r.crossVectors(this.w,t).add(this.v);let w=r.dot(y);if(w>0&&_<.02)return;let T=(L,D)=>(n.crossVectors(t,L),this.inv(n,s),1+Cl.crossVectors(s,t).dot(L)),R=(L,D)=>{this.v.addScaledVector(L,D),n.crossVectors(t,L),this.inv(n,s),this.w.addScaledVector(s,D)},I=w<-1.2?.16:0,S=Math.max(0,(-(1+I)*w+Math.min(_,.05)*14)/T(y));h===0&&(a=Math.max(a,-w)),R(y,S),r.crossVectors(this.w,t).add(this.v);let x=r.addScaledVector(y,-r.dot(y)).clone(),E=x.length();if(E>.02){x.divideScalar(-E);let L=Math.min(g*S,E/T(x));R(x,L),o=Math.max(o,E)}},b=Rl(v);m<b&&f(e,b-m),v>Yn.r?f(Qe.set(-1,0,0).clone(),v-Yn.r):v<Yn.l&&f(Qe.set(1,0,0).clone(),Yn.l-v)}this.p.addScaledVector(this.v,Ve),this.w.multiplyScalar(1-.5*Ve);let c=this.w.length();c>14&&this.w.multiplyScalar(14/c);let l=this.w;return Bi.set(l.x*Ve/2,l.y*Ve/2,l.z*Ve/2,0).multiply(this.q),this.q.set(this.q.x+Bi.x,this.q.y+Bi.y,this.q.z+Bi.z,this.q.w+Bi.w).normalize(),this.rub=zv(this.rub||0,o,.12),a}mat(t){return t.makeRotationFromQuaternion(this.q).setPosition(zi.copy(this.C).negate().applyQuaternion(this.q).add(this.p))}},zv=(i,t,e)=>i+(t-i)*e;var Ju=24.5*Math.PI/180,Pl=xt(0,Math.cos(Ju),Math.sin(Ju)),Il=xt(0,.32,.7),Qu=i=>i<0?-1:1,Ll=1/120,Xr=class{constructor(t,e,n,s,r){this.w=t,this.b=e,this.R=n,this.P=s,this.at=r,this.M=new Lt,this.B=new Lt,this.Bi=new Lt,this.gp=xt(),this.pos=xt(),this.com=xt(),this.who=xt(),this.wk=0,this.fa=0,this.fade=0,this.fx=null,this.look=0,this.lh=this.lg=-1,this.up=0}machine(t){let e=this.b,n=this.w,s=this.wk,r=x=>e.at(x,s?1:t),a=-(r("s")-n.Z),o=r("d"),c=s?0:1-Qt(.5,3,e.v),l=r("lean")-.075*c,h=this.M,d=this.P,u=this.at;if(s){this.wreck.mat(h);let x=this.wreck.v;h.elements[12]+=x.x*this.fa,h.elements[13]+=x.y*this.fa,h.elements[14]+=x.z*this.fa,this.pos.set(h.elements[12],-.15,h.elements[14])}else{let x=Math.atan((r("hf")-r("hr"))/1.44),E=r("pitch")+x;h.makeRotationFromQuaternion(new le().setFromEuler(new $e(0,-r("yaw"),0)).multiply(new le().setFromEuler(new $e(E,0,-l,"ZXY"))));let L=r("pitch")<0,D=xt(0,0,L?-.74:.7).applyMatrix4(h);h.setPosition(o,-.158-D.y+r(L?"hf":"hr")+Math.abs(Math.sin(l))*.03,a),this.pos.set(o,-.15+r("hr"),a),this.com.set(r("y"),0,a)}let p=r("cf"),g=r("cr"),v=(g-p)/1.44,m=(x,E)=>x.multiply(new Lt().makeTranslation(E.x,E.y,E.z)),f=this.B.multiplyMatrices(h,new Lt().makeRotationX(v).setPosition(0,-(g+(p-g)*.486),0)),b=r("bar"),y=-r("spin");d[0].copy(f);let _=m(f.clone(),u[1]).multiply(new Lt().makeRotationAxis(Pl,-b));d[1].copy(_);let w=m(_.clone(),Pl.clone().multiplyScalar(p/Pl.y));d[2].copy(w),d[3].copy(m(w.clone(),u[3].clone().sub(u[1]))).multiply(new Lt().makeRotationX(y));let T=Il.clone();T.y+=g;let R=Math.atan2(T.y-u[5].y,T.z-u[5].z)-Math.atan2(Il.y-u[5].y,Il.z-u[5].z);d[5].copy(m(f.clone(),u[5])).multiply(new Lt().makeRotationX(-R)),d[6].copy(d[5]).multiply(new Lt().makeTranslation(-u[5].x,-u[5].y,-u[5].z)),d[4].copy(m(f.clone(),T)).multiply(new Lt().makeRotationX(y*.99));let I=this.fx,S=I&&I.atk;if(Xu(this.R,{M:f,hang:r("hang"),lean:l,bob:(e.cfV+e.crV)*-.018,tuck:S?r("tuck")*.5:r("tuck"),bar:b,look:j(-l*.22-e.inp*.2,-.42,.42)+this.look,t:n.t+(I?I.i*3.1:0),shk:Qt(20,60,e.v)*.004+e.jolt*.05,atk:S,ap:S?j(S.p+(t-1)*Ll/S.dur,0,1):0,hit:I?Math.exp(-I.hitT*5)*Qt(-.02,.05,I.hitT):0,dir:I?I.hitDir:0,wpn:I&&I.wpn,stop:c,gp:c>.01?this.gp.set(o-.37,-.15+r("hr")+.1,a+.1).applyMatrix4(this.Bi.copy(f).invert()):null}),s){this.body.place();let x=this.body.p,E=this.body.q,L=this.fa*120,D=(x[0].x-E[0].x)*L,U=(x[0].y-E[0].y)*L,q=(x[0].z-E[0].z)*L;for(let z of this.R.pal)z.elements[12]+=D,z.elements[13]+=U,z.elements[14]+=q;this.who.set(x[0].x+D,x[0].y+U,x[0].z+q)}this.x=o,this.z=a,this.lean=l,this.spin=y,this.hr=r("hr"),this.yaw=r("yaw"),this.psi=r("psi")}loose(){let t=this.b,e=t.down,n=this.M;this.wreck||=new ro,this.body||=new so(this.R),this.wk=1,this.fa=0;let s=-e.vs,r=e.u,a=e.n[0],o=-e.n[1],c=Math.sign(t.lean)||Math.sign(a)||1,l=xt(e.vx,0,s);if(e.why==="slide"||e.why==="loop")this.wreck.start(n,l.clone(),xt(e.why==="loop"?Qu(t.pitch)*3:0,-t.r-t.beta*4,-c*3.2)),this.body.start(xt(e.vx*.98-c*.4,.2,s*.97),xt(-.4,-t.r,-c*2.4),c);else if(e.why==="ko"){let h=Qu(a);this.wreck.start(n,xt(e.vx+h*.5,.1,s*.99),xt(0,-h*.5,-h*1.7)),this.body.start(xt(e.vx+h*(1.4+r*.25),1.2,s*.955),xt(-.8,0,-h*2.6),h)}else{let h=Math.abs(o),d=xt(e.vx+a*r*1.13,j(r*.05,.3,2.2)*h,s+o*r*1.13);this.wreck.start(n,d,xt(-j(r*.2,.5,5)*h,-Math.sign(a||.5)*(1-h)*2.5-(this.w.t*7%1-.5)*2*h,-Math.sign(a||c)*-(1-h)*3-c*h)),this.body.start(xt(e.vx+a*r*.45*(1-h),.8+j(r*.09,0,2.8)*(.35+.65*h),s+o*r*.22),xt(-j(r*.22,.8,4.6)*h-.3,0,-Math.sign(a||c)*(1-h)*2.2),c)}}tumble(t){let e=this.b,n=e.down;this.wk||this.loose();{let s=ja(this.w.Z-this.wreck.p.z);Yn.l=s[0]-.4,Yn.r=s[1]+.3}for(this.fa+=Math.min(t,.1);this.fa>=Ll;){this.fa-=Ll;let s=this.wreck,r=s.step();this.block(s);let a=this.body.step();this.bump(this.body),r>2.2&&n.t-this.lh>.12&&(this.lh=n.t,e.ev.push({type:"clank",u:r})),a>2&&n.t-this.lg>.15&&(this.lg=n.t,e.ev.push({type:"thud",u:a}))}e.v=this.wreck.v.length(),e.rub=this.wreck.rub||0}get lying(){let t=this.b.down;return t&&t.t>1.6&&(this.b.v<.6&&this.body?.still>.7||t.t>5.6)}stand(t,e,n){let s=this.b,r=s.feel;this.wk=0,this.lh=this.lg=-1,s.reset(t,e,n),s.feel=r,s.ev.push({type:"up"})}rebase(t){if(this.wk)for(let e of[this.wreck.p,...this.body.p,...this.body.q])e.z+=t}near(t,e,n,s,r){let a=this.w.Z-e,o=(a%240+240)%240,c=(l,h)=>{let d=l.live?1:l.c,u=l.live?0:l.n,p=t-l.x;if(Math.abs(h)>l.R+s||Math.abs(p)>l.R+s||n>l.h)return;let g=p*d-h*u,v=p*u+h*d,m=g-j(g,-l.a,l.a),f=v-j(v,-l.b,l.b),b=Math.hypot(m,f),y;if(!(b>s)){if(b<1e-4){let _=l.a-Math.abs(g),w=l.b-Math.abs(v);_<w?(m=g<0?-1:1,f=0,y=_+s):(m=0,f=v<0?-1:1,y=w+s)}else m/=b,f/=b,y=s-b;r(m*d+f*u,-(-m*u+f*d),y,l)}};if(Math.abs(t)>5)for(let l of this.w.solids(a)){let h=o-l.s;h>120?h-=240:h<-120&&(h+=240),c(l,h)}for(let l of this.b.live)c(l,a-l.s)}block(t){let e=xt(0,0,1).applyQuaternion(t.q);for(let n of[-.65,0,.65]){let s=t.p.x+e.x*n,r=t.p.z+e.z*n;this.near(s,r,t.p.y+e.y*n-.2,.36,(a,o,c,l)=>{t.p.x+=a*c,t.p.z+=o*c;let h=t.v.x*a+(t.v.z+(l.vs||0))*o;h<0&&(t.v.x-=a*h*1.2,t.v.z-=o*h*1.2,t.v.multiplyScalar(.96),t.w.y+=(a*e.z-o*e.x)*n*-h*.8)})}}bump(t){for(let e=0;e<15;e++){let n=t.p[e],s=t.q[e];this.near(n.x,n.z,n.y,.09,(r,a,o)=>{n.x+=r*o,n.z+=a*o;let c=(n.x-s.x)*r+(n.z-s.z)*a-o;c<0&&(s.x+=r*(c+o)*1,s.z+=a*(c+o)*1)})}}};var Dl=80,oo=16,Hv=["boots","extras","gloves","hair","helmet","jeans","shirt","skin","tank","visor"],us=i=>{let t=new ne(i);return[t.r,t.g,t.b]},ef="uniform highp sampler2D tT; attribute float iR; vec4 tb(int c){ return texelFetch(tT,ivec2(c,int(iR+.5)),0); } mat4 m4(int k){ vec4 a=tb(k*3),b=tb(k*3+1),c=tb(k*3+2); return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.); }",nf="vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);",ju=i=>`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; ${ef} ${i?"":on+cn+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM,vBr; flat varying vec3 vPa,vPb;"} void main(){ int id=int(pos.w+.5); mat4 M=m4(id/32); vec3 o=pos.xyz*uSc; vec3 w=(M*vec4(o,1.)).xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":`vO=o; vP=w; vN=mat3(M)*nrm.xyz; vU=uv0/4096.; vC=col; vM=float(id%32); vPa=tb(77).rgb; vPb=tb(78).rgb; vBr=tb(73).a; ${nf}`} }`,tf=i=>`attribute vec4 pos,nrm,ji,wt; attribute vec2 uv0; uniform float uSc; ${ef} ${i?"":on+cn+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; flat varying int vL; flat varying vec4 vA,vB; flat varying vec3 vJ,vH,vX,vS;"}
 void main(){ int l=int(pos.w+.5); vec3 p=pos.xyz*uSc,n=nrm.xyz; if(l==6){ vec4 q=tb(79); float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z),a1=p.y*24.+p.x*7.-q.x,a2=p.x*21.-p.y*13.+q.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*q.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*q.y); } if(l==8) p-=n*.013*smoothstep(.93,1.0,p.y);
  mat4 M=m4(7+int(ji.x))*wt.x+m4(7+int(ji.y))*wt.y; if(wt.z>0.) M+=m4(7+int(ji.z))*wt.z; if(wt.w>0.) M+=m4(7+int(ji.w))*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${i?"gl_Position=l==9?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);":`vO=p; vP=w; vN=mat3(M)*n; vU=uv0/4096.; vL=l; vA=tb(72); vB=tb(73); vJ=tb(74).rgb; vH=tb(75).rgb; vX=tb(76).rgb; ${nf}`} }`,Vv=`${qe} varying vec3 vO; varying vec2 vU; flat varying int vL; flat varying vec4 vA,vB; flat varying vec3 vJ,vH,vX; uniform highp sampler2DArray tB,tNm,tO; ${Vr}
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int l=vL; vec3 q=vec3(vU,float(l)); vec4 b4=texture(tB,q); if(l==3&&b4.a<.42) discard; vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; vec3 Ng=N; N=tbn(N,vU,(texture(tNm,q).rg*2.-1.)*vec2(1.,1.)); vec3 o=texture(tO,q).rgb,base=b4.rgb; float r=clamp(o.g,.06,1.),me=o.b,ao=o.r,lm=dot(base,vec3(.35,.5,.15));
  if(l==6){ ao=.45+.55*ao; float k=smoothstep(.05,.42,lm); float fl=.72+1.3*lm; base=mix(vA.rgb,vB.rgb,k)*mix(1.,fl,.55); }
  else if(l==5) base=vJ*clamp(lm*17.,.25,2.4);
  else if(l==4){ float sat=(base.r-base.b)/max(base.r,.02); float red=smoothstep(.62,.85,sat)*step(.03,base.r); float cr=smoothstep(.12,.30,lm)*(1.-red); base=mix(base,vH*(lm/.52),cr); base=mix(base,vX*(base.r/.22),red); }
  else if(l==7) base*=vA.a; else if(l==0) base*=mix(vec3(1.),vX*2.,.25);
  float nv=max(dot(N,V),.03); vec3 E=irr(vP,N)*ao; float vis=sunAt(vP),nl=dot(N,uSunD),S=vis*shBike(vP+Ng*.008,.0035); vec3 R=reflect(-V,N);
  if(l==9){ float F=.05+.95*pow(1.-nv,5.); vec3 c=vec3(.010,.009,.012)*(E*2.+.3)+probe(vP,R,.05)*F*1.15+uSunE*3.14159*sunSpec(N,V,vec3(.04),.10,max(nl,0.))*S; gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); return; }
  vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me),D; if(l==7){ vec3 wr=vec3(.42,.17,.09),sc=clamp((vec3(nl)+wr)/((1.+wr)*(1.+wr)),0.,1.); D=uSunE*vis*sc*mix(vec3(S/max(vis,.01)),vec3(1.),vec3(.18,.05,.02)); f0=vec3(.028); r=max(r*1.15,.44); } else if(l==5||l==6||l==8) D=uSunE*(S*max(nl,0.)+vis*max(-nl,0.)*.35*vec3(.9,.8,.6)*float(l==6)); else D=uSunE*S*max(nl,0.);
  vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.); vec3 c=dc*(E+D+tailL(vP,N)*.5)+probe(vP,R,r)*(f0*eb.x+eb.y)*so+uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),max(nl,0.))*S; if(l==5||l==6||l==8) c+=base*(E*.9+uSunE*vis*.5*max(dot(-V,uSunD),0.))*pow(1.-nv,3.5)*.9;
  gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); }`;async function sf(i,t,e,n,s=512){let r=new Float32Array(Dl*oo*4),a=new Cn(r,Dl,oo,Ae,_n);a.minFilter=a.magFilter=ke,a.needsUpdate=!0;let o=async y=>{let _=[];for(let w of Hv)_.push(await Nr(await n(`r_${w}_${y}.webp`),s,s));return _},c=Mi(await o("b"),{srgb:!0,an:4}),l=Mi(await o("n"),{an:4}),h=Mi(await o("o"),{an:2}),d=new Ce,u=new Ce,p=[],g={tT:{value:a},uC:{value:t.map(y=>new Jt(...y.c,y.r))},uQ:{value:t.map(y=>new Jt(y.m,y.cc,0,0))},uE:{value:t.map(y=>new H(...y.e))},tHeat:{value:e.heat},tLea:{value:e.leather},tScr:{value:e.screen},tPla:{value:e.plate},tTyr:{value:e.tyre}},v={tT:{value:a},tB:{value:c},tNm:{value:l},tO:{value:h}};d.matrixAutoUpdate=u.matrixAutoUpdate=!1;for(let y=0;y<3;y++){let _=new Sn(new Float32Array(oo),1);_.setUsage(ei);let w=[];for(let T of["bike","rider"]){let R=i.h[T].l[y],I=new Vn,S=[["pos",4,!1],["nrm",4,!0],["col",4,!0],["uv",2,!1]];R.ji&&S.push(["ji",4,!1],["wt",4,!0]);for(let[L,D,U]of S)I.setAttribute(L==="uv"?"uv0":L,new se(i.get(R[L]),D,U));I.setAttribute("position",I.attributes.pos),I.setAttribute("iR",_),I.setIndex(new se(i.get(R.idx),1)),I.instanceCount=0;let x={...T==="bike"?g:v,uSc:{value:R.sc}},E=(L,D)=>{let U=new ce(I,L);U.frustumCulled=!1,U.matrixAutoUpdate=!1,D.add(U),w.push(U)};E(He({uniforms:x,defines:{GANG:1},vertexShader:(T==="bike"?ju:tf)(0),fragmentShader:T==="bike"?Tl(t):Vv,side:oe}),d),y&&E(new De({side:oe,uniforms:{...Kt,...x},vertexShader:(T==="bike"?ju:tf)(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),u)}p.push({iR:_,ms:w,n:0})}return{group:d,sh:u,look:y=>({sd:us(y.shirt[0]),sl:us(y.shirt[1]),j:us(y.jeans),h:us(y.helmet),x:us(y.accent),p:us(y.paint),p2:us(y.paint2),k:y.skin||1}),write:(y,_)=>{y.slice(0,oo).forEach((w,T)=>{w.row=T;let R=T*Dl*4,I=L=>{let D=L.elements;for(let U=0;U<3;U++)r[R++]=D[U],r[R++]=D[4+U],r[R++]=D[8+U],r[R++]=D[12+U]};for(let L of w.P)I(L);for(let L of w.R.pal)I(L);let S=w.col,x=Gv(w.b.v/45),E=(L,D)=>{r[R++]=L[0],r[R++]=L[1],r[R++]=L[2],r[R++]=D};E(S.sd,S.k),E(S.sl,w.b.brk),E(S.j,0),E(S.h,0),E(S.x,0),E(S.p,0),E(S.p2,0),r[R++]=(_+T*2.7)*(9+13*x),r[R++]=x}),a.needsUpdate=!0},fill:(y,_)=>{for(let w of p)w.n=0;for(let w of y){if(w.off||w.ds>420||w.row===void 0)continue;let T=_(w);if(T<0)continue;let R=p[T];R.iR.array[R.n++]=w.row}for(let w of p){w.iR.needsUpdate=!0;for(let T of w.ms)T.geometry.instanceCount=w.n,T.visible=w.n>0}}}}var Gv=i=>i<0?0:i>1?1:i;var co=["paint","paint2","black","rubber","chrome","steel","glass","head","tail","ind","cloth","sign","canvas","dark","inside","cargo","lamp","rim"],rf=24,Nl={paint:[1,1,1,.42,0,1],paint2:[1,1,1,.42,0,1],black:[.018,.018,.019,.55,0,0],rubber:[.013,.013,.013,.82,0,0],chrome:[.72,.71,.69,.16,1,0],steel:[.36,.35,.34,.42,1,0],glass:[.01,.012,.012,.04,0,0],head:[.9,.9,.88,.12,.6,1],tail:[.38,.012,.01,.16,0,1],ind:[.62,.2,.015,.18,0,1],cloth:[1,1,1,.88,0,0],sign:[1,1,1,.5,0,.5],canvas:[.03,.031,.034,.62,0,0],dark:[.008,.008,.008,.9,0,0],inside:[1,1,1,.7,0,0],cargo:[1,1,1,.8,0,0],lamp:[1,.85,.6,.4,0,0],rim:[.46,.46,.47,.34,1,0]},Ul=i=>`attribute vec4 pos,nrm,col,iA,iB,iC,iD; attribute vec2 uv0; uniform float uSc; uniform vec3 uW[8]; ${i?"":on+cn+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2;"}
 void main(){ int id=int(pos.w+.5),m=id%32,g=id/32; vec3 p=pos.xyz*uSc,n=nrm.xyz; if(g>0&&g<9){ vec3 w=uW[g-1]; float a=-iB.y*.29/w.z,c=cos(a),s=sin(a); mat3 R=mat3(1.,0.,0.,0.,c,s,0.,-s,c); if(w.y>0.){ float q=-iB.x,cc=cos(q),ss=sin(q); R=mat3(cc,0.,-ss,0.,1.,0.,ss,0.,cc)*R; } p=R*p+vec3(w.x,w.z,-w.y); n=R*n; } else { vec3 o=vec3(0.,.42,0.); vec3 q=p-o; float cp=cos(iB.w),sp=sin(iB.w),cr=cos(iC.w),sr=sin(iC.w); mat3 R=mat3(1.,0.,0.,0.,cp,sp,0.,-sp,cp)*mat3(cr,sr,0.,-sr,cr,0.,0.,0.,1.); p=R*q+o; p.y+=iD.w; n=R*n; }
  float c=cos(iA.w),s=sin(iA.w); mat3 Y=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=Y*p+iA.xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=pos.xyz*uSc; vP=w; vN=Y*n; vU=uv0; vC=col; vI=iB; vT=iC; vT2=iD.xyz; vM=m; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,af=`${qe} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2; uniform vec4 uC[${co.length}]; uniform vec2 uQ[${co.length}]; uniform sampler2D tAt; ${wn}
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
  if(m==7){ vec2 q=fract(vO.xy*vec2(46.,58.)); float rb=.75+.5*abs(q.x-.5)+.25*abs(q.y-.5); base*=rb*.8; float on=step(1.5,vI.z); em=vec3(1.,.80,.52)*(on>.5?14.:.0)*rb*max(dot(N,V),.25)*mix(1.,.45,smoothstep(40.,200.,d)); }
  if(m==8) em=vec3(1.,.035,.018)*(.55+fract(vI.z*.5)*2.*3.2)*(.85+.3*smoothstep(.2,.8,abs(fract(vO.y*40.)-.5)*2.)*smoothstep(26.,8.,d))*(1.+d*.016);
  if(m==9) em=vec3(1.,.36,.03)*vT2.x*0.;
  if(m==16) em=vec3(1.,.80,.5)*1.5;
  float nv=max(dot(N,V),.02); vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me); vec3 E=irr(vP,N)*ao*1.05; float nl=max(dot(N,uSunD),0.),S=sunAt(vP+N*.03)*smoothstep(.0,.35,ao+.1); vec3 R=reflect(-V,N); vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.),gd=smoothstep(-.02,-.35,R.y)*.35;
  vec3 c=dc*(E+uSunE*S*nl+tailL(vP,N)); c+=probe(vP,R,r)*(f0*eb.x+eb.y)*so*(1.-gd); c+=uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),nl)*S;
  if(cc>.02){ float F=.04+.96*pow(1.-nv,5.); vec3 nn=normalize(N+(vec3(n3(vO*2.3),n3(vO*2.3+4.),n3(vO*2.3+8.))-.5)*.022); vec3 Rc=reflect(-V,nn); c*=1.-F*cc; c+=probe(vP,Rc,.05)*F*cc*so*(1.-gd); c+=uSunE*3.14159*sunSpec(N,V,vec3(.04),.10,nl)*S*cc; }
  gl_FragColor=vec4(fogged(c+em,vRel,vP.y),1.); }`;function of(i,t){let e={uC:{value:co.map(o=>new Jt(...Nl[o].slice(0,4)))},uQ:{value:co.map(o=>new $t(Nl[o][4],Nl[o][5]))},tAt:{value:t}},n={},s=new Ce,r=new Ce;s.matrixAutoUpdate=r.matrixAutoUpdate=!1;for(let o in i.h.v){let c=i.h.v[o],l=Array.from({length:8},(d,u)=>new H(...c.w[u]||[0,0,1])),h=n[o]={l:[],w:c.w};c.l.forEach((d,u)=>{let p={};for(let w of["iA","iB","iC","iD"])p[w]=new Sn(new Float32Array(rf*4),4),p[w].setUsage(ei);let g={pos:[d.pos,4,!1],nrm:[d.nrm,4,!0],uv0:[d.uv,2,!0],col:[d.col,4,!0]},v={};for(let w in g)v[w]=new se(i.get(g[w][0]),g[w][1],g[w][2]);let m=w=>{let T=i.get(w);if(!T.length)return null;let R=new Vn;for(let I in v)R.setAttribute(I,v[I]);R.setAttribute("position",v.pos);for(let I in p)R.setAttribute(I,p[I]);return R.setIndex(new se(T,1)),R.instanceCount=0,R},f={...e,uSc:{value:d.sc},uW:{value:l}},b={ia:p,n:0,ms:[]},y=(w,T,R,I)=>{if(!w)return;let S=new ce(w,T);S.frustumCulled=!1,S.matrixAutoUpdate=!1,S.renderOrder=R,I.add(S),b.ms.push(S)},_=m(d.idx);y(_,He({uniforms:f,vertexShader:Ul(0),fragmentShader:af,side:oe}),0,s),y(m(d.glass),He({uniforms:f,defines:{GLASS:1},vertexShader:Ul(0),fragmentShader:af,side:oe,transparent:!0,depthWrite:!1,blending:bi,blendSrc:Gn,blendDst:Bn}),6,s),u>0&&y(_,new De({uniforms:{...Kt,...f},vertexShader:Ul(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",side:oe}),0,r),h.l.push(b)})}return{group:s,sh:r,kinds:n,fill:(o,c)=>{for(let l in n)for(let h of n[l].l)h.n=0;for(let l of o){let h=n[l.k];if(!h)continue;let d=c(l);if(d<0)continue;let u=h.l[Math.min(d,h.l.length-1)],p=u.n;if(p>=rf)continue;u.n++;let g=u.ia;g.iA.setXYZW(p,l.x,l.y,l.z,l.yaw),g.iB.setXYZW(p,l.steer||0,l.spin||0,(l.lamp?2:0)+(l.brk?.999:0),l.pitch||0),g.iC.setXYZW(p,...l.c,l.roll||0),g.iD.setXYZW(p,...l.c2||l.c,l.heave||0)}for(let l in n)for(let h of n[l].l){for(let d of h.ms)d.geometry.instanceCount=h.n,d.visible=h.n>0;if(h.n)for(let d in h.ia)h.ia[d].needsUpdate=!0}}}}var ho=i=>(globalThis.__load||(async t=>new Uint8Array(await(await fetch(t)).arrayBuffer())))(i),fs=[{px:.85,ms:0,pal:[0,26],near:20,far:260,cars:[7,24,220],sh:1024,bike:1,gang:[0,16],mir:.4},{px:1,ms:2,pal:[13,48],near:40,far:380,cars:[14,42,330],gang:[6,30],sh:1536,mir:.5},{px:1.25,ms:4,pal:[22,72],near:62,far:520,cars:[22,62,460],gang:[10,46],sh:2048,mir:.5},{px:1.75,ms:4,pal:[36,110],near:110,far:640,cars:[32,90,560],gang:[16,64],sh:2048,mir:.5}],er=[{n:"Road view",roll:.07,lag:.012},{n:"Low view",roll:.24,lag:.02},{n:"Rider's eye",roll:.55,lag:0}],uo=class{constructor(t,e){let n=this.r=new Xa({canvas:t,context:e,antialias:!1,powerPreference:"high-performance",stencil:!1});n.outputColorSpace=Fi,n.toneMapping=jn,n.autoClear=!1,n.sortObjects=!0,n.debug.checkShaderErrors=!!globalThis.__SHADERLOG,n.info.autoReset=!1,this.scene=new Ui,this.scene.matrixWorldAutoUpdate=!1,this.cam=new sn(60,1.7,.08,6e3),this.post=new no(n),this.q=3,this.sim=new ki,this.t=0,this.gangL=[],this.play=null,this.cs={d:.9,roll:0,fov:58,lag:0,y:0,ps:0,j:0},this.fade=0,this.Z=0,this.mode="ride",this.view=0}get pos(){return this.me.pos}get com(){return this.me.com}get who(){return this.me.who}get wk(){return this.me.wk}set look(t){this.me.look=t}async build(t=()=>{}){let e=async x=>new Dr(await xl(await ho(x+".gz"))),n=async x=>Nr(await ho(x),0,0,this.half&&!/road_m|asphalt|^l[mgs]|gs|sky|^z/.test(x)?.5:1);t(.02);let[s,r,a,o,c]=await Promise.all(["town","env","bike","rider","cast"].map(e));t(.35);let l=["plaster","concrete","brick","tiles","wood","metalpaint","rust","fabric"],[h,d,u,p,g]=await Promise.all([Promise.all(l.map(x=>n(`t_${x}_c.webp`))),Promise.all(l.map(x=>n(`t_${x}_n.webp`))),Promise.all([...Array(16)].map((x,E)=>n(`lm${E}.webp`))),Promise.all([...Array(16)].map((x,E)=>n(`ls${E}.webp`))),Promise.all(["t_grime.webp","t_signs.webp","t_asphalt_c.webp","t_asphalt_n.webp","t_asphalt_h.webp","t_road_m.webp","sky_d.webp","zsun.webp"].map(x=>n(x)))]),v=[0,1,2,3,4],[m,f,b]=await Promise.all([Promise.all(v.map(x=>n(`lg${x}.webp`))),Promise.all(v.map(x=>n(`gs${x}.webp`))),Promise.all([0,1,2,3,4,5].map(x=>n(`zp${x}.webp`)))]);t(.6),u.forEach((x,E)=>{for(let L=0;L<x.data.length;L+=4)x.data[L+3]=p[E].data[L]});let y=r.h,_=(x,E,L,D,U,q)=>{let z=new Rr(x,E,L,D);return z.format=U,z.type=q,z.minFilter=z.magFilter=Re,z.wrapS=ti,z.wrapT=z.wrapR=rn,z.unpackAlignment=1,z.needsUpdate=!0,z};{let x=new Cn(r.get(y.sky.d),y.sky.w,y.sky.h,Ae,Pn);x.wrapS=ti,x.minFilter=x.magFilter=Re,x.needsUpdate=!0,Kt.tSky.value=x,this.skyD=g[6]}{let E=100,L=b.map((U,q)=>{let z=128>>q,K=new Uint8Array(z*z*E*4),B=U.width*4;for(let tt=0;tt<E;tt++){let ot=tt%20*z*4,ut=(tt/20|0)*z;for(let yt=0;yt<z;yt++)K.set(U.data.subarray((ut+yt)*B+ot,(ut+yt)*B+ot+z*4),(tt*z+yt)*z*4)}return K}),D=new yi(L[0],128,128,E);D.format=Ae,D.type=Ue,D.minFilter=an,D.magFilter=Re,D.generateMipmaps=!0,D.needsUpdate=!0,D.onUpdate=()=>{let U=this.r.getContext();for(let q=1;q<6;q++)U.texSubImage3D(U.TEXTURE_2D_ARRAY,q,0,0,0,128>>q,128>>q,E,U.RGBA,U.UNSIGNED_BYTE,L[q]);U.texParameteri(U.TEXTURE_2D_ARRAY,U.TEXTURE_MAX_LEVEL,5)},Kt.tProbe.value=D}["tShR","tShG","tShB"].forEach((x,E)=>{Kt[x].value=_(r.get(y.sh[E]),40,4,10,Ae,Pn)});{let x=g[7],E=new Uint8Array(960*72*4*5);for(let L=0;L<E.length;L++)E[L]=x.data[L*4];Kt.tSunV.value=_(E,960,72,20,Ks,Ue)}let w={c:Mi(h,{srgb:!0}),n:Mi(d),lm:Mi(u,{clamp:!0,an:4}),gr:qn(g[0]),sg:qn(g[1],{srgb:!0}),ac:qn(g[2],{srgb:!0,an:16}),an:qn(g[3],{an:16}),ah:qn(g[4],{an:16}),rm:qn(g[5],{an:16}),gl:Mi(m,{an:4}),gs:Iu(f,{an:16})};w.gl.wrapT=rn,t(.7),this.tw=Nu(s,w),this.gr=Uu(w),this.sea=Fu(),this.sky=ku(),this.sky.material.uniforms.tSkyD.value=qn(this.skyD,{an:1}),this.sky.material.uniforms.tSkyD.value.wrapT=rn,this.pl=Ou(r);for(let x of[this.tw.group,this.gr,this.sea,this.sky,this.pl.group])this.scene.add(x);t(.8),this.cars=of(c,qn(await n("v_atlas.webp"),{srgb:!0})),this.scene.add(this.cars.group),this.dy=new Ui,this.dy.matrixWorldAutoUpdate=!1,this.dy.add(this.cars.sh),this.dc=new Zs(-36,36,6.5,-6.5,1,200),this.act=[],this.wr=y.layout.map((x,E)=>{let L=x.inst.filter(B=>B.n==="pole").map(B=>B.p).sort((B,tt)=>B[0]-tt[0]);if(!L.length)return null;let D=[],U=(B,tt,ot,ut)=>{let yt=[];for(let kt=0;kt<=ut;kt++){let Z=kt/ut;yt.push([Ft(B[0],tt[0],Z),Ft(B[1],tt[1],Z)-ot*4*Z*(1-Z),Ft(B[2],tt[2],Z)])}D.push(yt)},q=5,z=()=>(q=q*16807%2147483647)/2147483647;L.forEach((B,tt)=>{let ot=L[(tt+1)%L.length],ut=ot[0]+(tt===L.length-1?240:0);for(let[yt,kt]of[[-.95,9.05],[-.35,9.05],[.45,9.05],[.95,9.05],[-.95,8.25],[.95,8.25]])U([-(B[1]+yt*.3)-10,kt,-B[0]],[-(ot[1]+yt*.3)-10,kt,-ut],1.1+z()*.4,18);if(E===0||E===4)for(let yt=0;yt<5;yt++)U([-B[1]-10,7.2+.05*yt,-B[0]],[-9.9,4.3+z()*3,-(B[0]+z()*18-9)],.35,10)});let K=Bu(D);return this.scene.add(K),K});let T=async(x,E)=>qn(await Nr(a.raw(x)),E),R=a.h.tex;this.bk=Wu(a,{heat:await T(R.mk_heat_col,{srgb:!0}),leather:await T(R.mk_leather_nor),screen:await T(R.mk_screen_col,{srgb:!0}),plate:await T(R.mk_plate_col,{srgb:!0}),tyre:await T(R.mk_tyre_nor)}),t(.88);let I={};await Promise.all(Object.keys(o.h.mesh).map(async x=>{let[E,L,D]=await Promise.all(["b","n","o"].map(q=>n(`r_${x}_${q}.webp`))),U=(q,z)=>{let K=qn(q,z);return K.flipY=!1,K};I[x]={b:U(E,{srgb:!0}),n:U(L),o:U(D)}})),this.rd=await qu(o,I),this.actor=new Ce,this.actor.add(this.bk.g,this.rd.g),this.scene.add(this.actor),this.shs=new Ui,this.shs.add(this.bk.sh,this.rd.sh),this.shs.matrixWorldAutoUpdate=!1,this.sc=new Zs(-1.35,1.35,1.1,-1.1,.1,14),this.Z5=y.layout.map((x,E)=>({items:x.inst.map(L=>({n:L.n,x:-L.p[1]-10,y:L.p[2],z:-L.p[0],r:Math.PI/2+L.r,s:L.s,b:L.n[0]==="b"&&L.n.length===2,zone:E})),pals:x.palms.map(([L,D,U,q,z,K])=>({v:L%3,x:-U-10,y:q,z:-D,r:z,s:K}))})),this.solid(s),this.setRoute();let S=["body","steer","forkLow","wheelF","wheelR","swing","chain"];this.at=S.map(x=>this.bk.parts[x].at),this.me=new Xr(this,this.sim,this.rd,S.map(x=>this.bk.parts[x].m),this.at),this.gang=await sf(new Dr(await xl(await ho("gang.gz"))),a.h.mat,{heat:this.bk.uni.tHeat.value,leather:this.bk.uni.tLea.value,screen:this.bk.uni.tScr.value,plate:this.bk.uni.tPla.value,tyre:this.bk.uni.tTyr.value},x=>ho(x),this.half?256:512),this.scene.add(this.gang.group),this.dy.add(this.gang.sh),this.setQ(this.q),t(1)}solid(t){let e={cart:1,menu:1,chairs:1,bin:1,stall0:1,stall1:1,stall2:1},n={lamp:.13,pole:.16,roadsign:.07,bollard:.13},s=/^(kerb|wall|boat|manhole|drain|rk\d|guard|truss|can\d|grass|shrub)$/,r={};for(let a of this.Z5){let o=a.obs=[];for(let c of a.items){if(c.b||s.test(c.n)||Math.abs(c.x)>9.6)continue;let l=r[c.n]||=(()=>{let u=t.h.mesh[c.n],p=t.get(u.pos),g=9e9,v=-9e9,m=9e9,f=-9e9;for(let y=0;y<p.length;y+=4){let _=p[y]*u.sc+u.off[0],w=p[y+2]*u.sc+u.off[2];p[y+1]*u.sc+u.off[1]>1.6||(g=Math.min(g,_),v=Math.max(v,_),m=Math.min(m,w),f=Math.max(f,w))}let b=n[c.n];return b?[0,0,b,b]:[(g+v)/2,(m+f)/2,(v-g)/2*.94,(f-m)/2*.94]})(),h=Math.cos(c.r),d=Math.sin(c.r);o.push({k:c.n,x:c.x+h*l[0]+d*l[1],s:-(c.z-d*l[0]+h*l[1]),c:h,n:-d,a:l[2],b:l[3],R:Math.hypot(l[2],l[3])+.4,soft:e[c.n],h:n[c.n]?6:1.5})}for(let c of a.pals)Math.abs(c.x)<9.6&&c.y>-.5&&o.push({k:"palm",x:c.x,s:-c.z,c:1,n:0,a:.19*c.s,b:.19*c.s,R:.7,h:9});for(let c of o)c.s=(c.s%240+240)%240}}solids(t){return this.Z5[zt.r.zone(t)].obs}setRoute(){let t=zt.r,e=new Float32Array(2048*2*4);for(let c=0;c<2048;c++){let l=t.weights(c*8),h=c*4;e[h]=l[1],e[h+1]=l[2],e[h+2]=l[3],e[h+3]=l[4],e[8192+h]=t.height(c*8)}Kt.tRt.value?.dispose();let n=Kt.tRt.value=new Cn(e,2048,2,Ae,_n);n.minFilter=n.magFilter=ke,n.needsUpdate=!0,this.one=[{n:"start",s:t.start,x:0,y:0,r:Math.PI/2},{n:"finish",s:t.end,x:0,y:0,r:Math.PI/2},{n:"tower",s:t.end+62,x:27,y:-1.2,r:Math.PI/2}];for(let c of t.S)c.z===3&&this.one.push({n:"bhead",s:c.a+1,x:0,y:0,r:Math.PI/2},{n:"bhead",s:c.b-1,x:0,y:0,r:Math.PI/2});this.sim.near=c=>this.solids(c);let s=[16,12,19,14,11,20,13,15];this.rows=[];let r=77,a=()=>(r=r*16807%2147483647)/2147483647,o=-1;for(let c=0;c<t.cells;c++){let l=[];if(t.zone(c*240+1)===0)for(let h=0;h<2;h++){let d=[0,1,2,3,4,5,6,7];for(let p=7;p>0;p--){let g=a()*(p+1)|0;[d[p],d[g]]=[d[g],d[p]]}d[0]===o&&d.push(d.shift()),o=d[7];let u=h*120;for(let p of d)l.push({n:"b"+p,x:-10,y:0,z:-u,r:Math.PI/2,s:1,b:1,zone:0,tint:a()*4|0}),u+=s[p]}this.rows.push(l)}for(let c of this.Z5[4].items)c.b&&(c.tint=a()*4|0)}setQ(t){this.q=t,this.sh&&(this.sh.dispose(),this.sh.depthTexture.dispose());let e=fs[t].sh;this.sh=new pn(e,e),this.sh.depthTexture=new _i(e,e,Rn),Kt.tShadow.value=this.sh.depthTexture,this.ds&&(this.ds.dispose(),this.ds.depthTexture.dispose());let n=t<1?1024:2048;this.ds=new pn(n,n/4),this.ds.depthTexture=new _i(n,n/4,Rn),Kt.tDyn.value=this.ds.depthTexture,this.w&&this.resize(this.w,this.h,this.dpr)}resize(t,e,n=1){this.w=t,this.h=e,this.dpr=n;let s=Math.min(n,fs[this.q].px)*(this.sc_||1),r=Math.round(t*s),a=Math.round(e*s);this.r.setPixelRatio(1),this.r.setSize(r,a,!1),this.post.size(r,a,fs[this.q].ms),this.cam.aspect=t/e,Kt.uRes.value.set(r,a)}addRider(t,e){let n={P0:this.rd.P0,idx:this.rd.idx,pal:this.rd.pal.map(()=>new Lt)},s=new Xr(this,t,n,this.at.map(()=>new Lt),this.at);return s.col=this.gang.look(e),this.gangL.push(s),s}machine(t){let e=this.sim,n=this.me;n.machine(t);let s=n.wk,r=n.B,a=n.x,o=n.z,c=n.lean;this.bk.uni.uBrk.value=e.brk,this.rd.uni.uFr.value=this.t*20*Ft(.35,1.15,j(e.v/45,0,1))%this.rd.anim.frames;let l=s?n.pos.clone().lerp(n.who,.5).setY(.3):xt(a+Math.sin(c)*.5,.42+n.hr,o),h=s?j(.8+n.pos.distanceTo(n.who)*.62,1.35,4):1.35;h!==this.sz&&(this.sz=h,this.sc.left=-h,this.sc.right=h,this.sc.top=h*.815,this.sc.bottom=-h*.815,this.sc.updateProjectionMatrix()),Kt.uBike.value.set(a,0,o,s||this.gone?0:1-j(n.hr*3,0,.3)),Kt.uBikeR.value.set(Math.cos(n.yaw),Math.sin(n.yaw),0,0);let d=xt(0,.8,.86).applyMatrix4(r);this.rd.uni.uWnd.value.set(this.t*Ft(9,24,j(e.v/50,0,1)),j(e.v/45,0,1)),this.bk.spin(this.mode!=="ride"?j((e.v-5)/8,0,1):0,n.spin),Kt.uTail.value.set(d.x,d.y,d.z,this.gone?0:.16+e.brk*1.5);{let p=xt(0,.86,-.72).applyMatrix4(r);Kt.uLamp.value.set(p.x,p.y,p.z,s||this.gone?0:this.lamp??1.5),Kt.uLampD.value.set(Math.sin(n.psi),Math.cos(n.psi))}let u=this.sc;u.position.copy(l).addScaledVector(Kt.uSunD.value,6),u.up.set(0,1,0),u.lookAt(l),u.updateMatrixWorld(),Kt.uShM.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)}wear(t,e){this.rd.wear(t&&t.id!=="kili"?this.gang.look(t.look):null);let n=r=>{let a=new ne(r);return[a.r,a.g,a.b]},s={};for(let r in e.fin||{})s[r]=n(e.fin[r]);this.bk.wear(e.paint&&n(e.paint),e.paint2&&n(e.paint2),s)}show(t){this.actor.visible=!!t,this.rd.g.visible=this.rd.sh.visible=t==="all",this.bk.sh.visible=!!t,this.gone=!t}falling(t){let e=this.sim;if(!e.down){this.fade=Math.max(0,this.fade-t*2.6);return}if(this.me.wk||(this.cs.f=null),this.me.tumble(t),(this.fade>0||(this.play?this.play.canStand:this.me.lying))&&(this.fade=Math.min(1,this.fade+t*3),this.fade>=1)){let s=this.Z-this.me.body.p[0].z+9;this.play?this.play.back(s):this.me.stand(s,.9,9),this.cs.f=this.cs.g=null,this.cs.d=e.y,this.cs.ps=0,this.cs.h=this.cs.sl=0,this.post.first=!0}}place(t){let e=fs[this.q],n=t?{near:-9,far:170,pal:[0,16]}:e,s=this.cam.position.z,r=this.Z-s,a=this.tw.kinds,o={},c=zt.r,l=this.mode==="ride"?34:270;for(let f in a)o[f]={near:0,far:0,glass:0};let h={kerb:n.far*.7,wall:n.far*.7,guard:n.far*.7,truss:n.far,lamp:n.far,pole:n.far,rk0:n.far,rk1:n.far,rk2:n.far,can0:n.far*.8,can1:n.far*.8,can2:n.far*.8,grass:t?0:Math.min(130,n.far*.3),shrub:n.far*.4,start:900,finish:900,tower:1500,bhead:900},d={truss:26,rk0:22,rk1:22,rk2:22,can0:12,can1:12,can2:12,tower:30},u=(f,b)=>{let y=a[f.n],_=o[f.n],w=s-b,T=f.b?20:d[f.n]||3,R=f.b?n.far:f.n==="boat"?Math.min(200,n.far):h[f.n]??n.far*.45;if(w>R||w<(this.mode==="ride"?-T-14:-270))return;let I=f.b?n.near:f.n==="boat"?200:f.n==="grass"?n.near*.4:d[f.n]?n.near*.8:n.near*.55,S=Math.abs(w)<I?"near":"far",x=y[S]||y.near,E=_[y[S]?S:"near"]++;if(E<256&&(x.geometry.attributes.iA.setXYZW(E,f.x,f.y,b,f.r),x.geometry.attributes.iB.setXY(E,f.b?+f.n[1]+(f.zone===4?8:0)+(f.tint||0)*.25:-1,f.s??1)),y.glass&&Math.abs(w)<I){let L=_.glass++;L<256&&(y.glass.geometry.attributes.iA.setXYZW(L,f.x,f.y,b,f.r),y.glass.geometry.attributes.iB.setXY(L,-1,f.s??1))}},p=[[0,0,0],[0,0,0],[0,0,0]],g=Math.max(0,Math.floor((r-l)/240)),v=Math.min(c.cells-1,Math.floor((r+n.far)/240)),m=[0,0,0,0,0];for(let f=g;f<=v;f++){let b=c.zone(f*240+1),y=this.Z5[b],_=this.Z-f*240;for(let w of this.rows[f])u(w,_+w.z);for(let w of y.items)w.b&&b===0||u(w,_+w.z);for(let w of y.pals){let T=_+w.z,R=s-T;if(R>n.far||R<(this.mode==="ride"?-16:-270))continue;let I=Math.hypot(R,w.x-this.cam.position.x),S=I<n.pal[0]?0:I<n.pal[1]?1:2,x=this.pl.L[w.v][S],E=p[w.v][S]++;E<200&&(x.geometry.attributes.iA.setXYZW(E,w.x,w.y,T,w.r),x.geometry.attributes.iB.setXY(E,w.s,0))}!t&&this.wr[b]&&m[b]<4&&this.wr[b].geometry.attributes.iz.setX(m[b]++,_)}for(let f of this.one)u({...f,s:1},this.Z-f.s);for(let f in a)for(let b of["near","far","glass"]){let y=a[f][b];y&&(y.geometry.instanceCount=Math.min(256,o[f][b]),y.visible=o[f][b]>0,y.visible&&(y.geometry.attributes.iA.needsUpdate=y.geometry.attributes.iB.needsUpdate=!0))}for(let f=0;f<3;f++)for(let b=0;b<3;b++){let y=this.pl.L[f][b];y.geometry.instanceCount=Math.min(200,p[f][b]),y.visible=p[f][b]>0,y.geometry.attributes.iA.needsUpdate=y.geometry.attributes.iB.needsUpdate=!0}t||(this.wr.forEach((f,b)=>{f&&(f.geometry.instanceCount=m[b],f.visible=m[b]>0,f.geometry.attributes.iz.needsUpdate=!0)}),this.gr.material.uniforms.uZ0.value=Math.round(s/16)*16)}camera(t,e){let n=this.sim,s=this.cs,r=d=>n.at(d,t),a=this.pos.z,o=this.pos.x,c=r("v"),l=r("lean"),h=this.cam;if(this.wk){let d=this.who,u=xt().lerpVectors(d,this.pos,j(1.6/(1+d.distanceTo(this.pos)),0,.4));s.f||=h.position.clone(),s.g||=u.clone(),s.g.lerp(u,1-Math.exp(-9*e));let p=j(this.pos.z-d.z,-4,6.5),g=xt(j(u.x*.72+.5,-5.5,5.5),1.55+Math.max(0,p)*.12,Math.max(u.z+4.2,d.z+Math.max(0,p)+3.2));s.f.lerp(g,1-Math.exp(-(3.2+s.f.distanceTo(g)*.25)*e)),h.position.copy(s.f),h.up.set(0,1,0),h.lookAt(s.g.x,Math.max(s.g.y,.1)+.1,s.g.z),s.roll=he(s.roll,0,4,e),h.rotateZ(s.roll),s.fov=he(s.fov,52+j((1.1-h.aspect)/.6,0,1)*16,4,e),h.fov=s.fov}else if(this.mode==="ride"){let d=n.feel,u=er[this.view],p=this.view===0,g=this.view===2;s.f=s.g=null,s.d=he(s.d,this.com.x,18,e),Math.abs(s.d-this.com.x)>1.5&&(s.d=this.com.x),s.ps=he(s.ps,r("psi")*d.cam+j(n.r*(p?.16:.1),-.12,.12),11,e),s.lag=he(s.lag,j(n.aL*u.lag,-.45,.5),3.5,e),s.y=he(s.y,(n.cf+n.cr)*.5,9,e),s.h=he(s.h||0,r("hr"),7,e),s.j=Math.max(n.jolt,he(s.j,0,7,e));let v=j((1.1-h.aspect)/.6,0,1),m=Math.sin(s.ps),f=Math.cos(s.ps),b=this.t,y=Qt(8,54,c),_=(p?0:Qt(25,60,c)*.004)+s.j*(p?.01:.022),w=-l*u.roll*Qt(4,20,c),T=Math.sin(b*61)*_,R=Math.sin(b*73+1)*_;if(p){let I=Ft(4.6,5.55,y)+s.lag+v*1.2,S=Ft(2.62,3.12,y)+v*.35,x=.34,E=j(s.d+x*f-m*I,-7.6,7.4);s.fov=he(s.fov,Ft(49,52,y)+(n.boost?4:0)+v*9,4,e),h.position.set(E+T,-.15+s.h*.7+S+R,a+I*f+x*m);let L=Math.tan(s.fov*Math.PI/360),D=Math.atan(L*Ft(.36,.3,v)),U=30+c*.5,q=In(n.s+U*.5),z=s.ps*.92+j(q*U*.55,-.05,.05);h.up.set(0,1,0);let K=this.Z-h.position.z,B=(Sl(K+34)-Sl(K))/34;s.sl=he(s.sl||0,B,7,e),h.lookAt(h.position.x+Math.sin(z),h.position.y-Math.tan(D)+s.sl*.9,h.position.z-Math.cos(z))}else if(g){let I=xt(0,1.62,-.06).applyMatrix4(this.rd.pal[4]);s.fov=he(s.fov,70+y*6+v*10,4,e),h.position.set(I.x+T*.5,I.y+R*.5,I.z),h.up.set(0,1,0),h.lookAt(I.x+m*10,I.y-2.6+Fr(n.s+8)*10,I.z-f*10)}else{let I=2.95+c*.006+s.lag+v*.9,S=1.36-Qt(15,60,c)*.16,x=.26,E=j(s.d+x*f-m*I,-9.1,8),L=10+c*.05;h.position.set(E+T,-.15+s.h+S-(s.y-.04)*.35+R,a+I*f+x*m),s.fov=he(s.fov,52+Qt(10,60,c)*14+(n.boost?5:0)+v*12,4,e),h.up.set(0,1,0),h.lookAt(s.d+x*.3+m*L,-.15+s.h*.6+.98+v*.1+Fr(n.s+6)*L,a-f*L)}s.roll=he(s.roll,w,13,e),h.rotateZ(s.roll),h.fov=s.fov}else this.shot&&this.shot(h,this.pos,this);h.near=this.mode==="ride"&&this.view===2&&!this.wk?.31:.08,h.updateProjectionMatrix(),h.updateMatrixWorld()}bends(){let t=this.cam.position.z,e=this.Z-t,n=Kt.uBd.value,s=zt.r,r=2,a=s.height(e),o=[],c=[],l=0,h=0;for(let v=0,m=e;v<372;v++,m+=r)v%7===0&&o.push([h,l,s.height(m)-a,s.slope(m)]),l+=In(m)*r,h+=l*r;let d=0,u=0;for(let v=0,m=e;v<=24;v++,m-=r)c.push([u,d,s.height(m)-a,s.slope(m)]),d-=In(m)*r,u-=d*r;for(let v=0;v<52;v++){let m=v*14-40;if(m<0)n[v].fromArray(c[Math.min(24,Math.round(-m/r))]);else{let f=m/14,b=Math.floor(f),y=f-b,_=o[b],w=o[b+1]||_;n[v].set(Ft(_[0],w[0],y),Ft(_[1],w[1],y),Ft(_[2],w[2],y),Ft(_[3],w[3],y))}}Kt.uCamZ.value=t,Kt.uHead.value=-(this.head||0),Kt.uS0.value=this.Z,Kt.uElev.value=a;let p=null;for(let v of s.S)v.a&&(!p||Math.abs(v.a-e-170)<Math.abs(p.a-e-170))&&(p=v);let g=s.S[s.S.indexOf(p)-1];Kt.uZn.value.set(this.Z-p.a,g.z,p.z,0)}bent(t){let e=Kt.uBd.value,n=j((Kt.uCamZ.value-t.z+40)/14,0,50),s=n|0;n-=s;let r=e[s],a=e[s+1],o=n*n*(3-2*n),c=n*n*n-2*n*n+n,l=n*n*n-n*n;return t.x+=Ft(r.x,a.x,o)+14*(r.y*c+a.y*l),t.y+=Ft(r.z,a.z,o)+14*(r.w*c+a.w*l),t}advance(t,e){if(this.falling(t),this.t+=t,Kt.uTime.value=this.t%3600,Math.abs(this.sim.s-this.Z)>2400){let n=Math.floor((this.sim.s-this.Z)/240)*240;this.Z+=n,this.post.shift=-n;for(let s of this.act)s.z+=n;for(let s of[this.me,...this.gangL])s.rebase(n)}this.machine(e);for(let n of this.gangL)n.off||(n.ds=Math.abs(n.b.s-this.sim.s),n.ds<420&&n.machine(e));this.camera(e,t),this.head=(this.head||0)+In(this.sim.s)*this.sim.v*t,this.head=j(this.head,-.35,.35)}draw(t,e){let n=this.r;n.info.reset(),this.advance(t,e),this.bends(),this.scene.updateMatrixWorld(),this.shs.updateMatrixWorld(),this.movers(),n.setRenderTarget(this.sh),n.clear(),n.render(this.shs,this.sc);let s=this.post;Kt.uMir.value=1,this.gr.visible=this.sea.visible=!1;for(let h of this.wr)h&&(h.visible=!1);this.bk.fan(!1),this.place(!0),this.cars.fill(this.act,this.pickM),this.gang.fill(this.gangL,this.gpickM),this.bk.lod(!0);for(let h of this.rd.g.children)h.userData.small&&(h.visible=!1);this.q<1&&(this.pl.group.visible=!1),n.setRenderTarget(s.ref),n.setClearColor(0,1),n.clear(),this.swap(!0),n.render(this.scene,this.cam),this.swap(!1),Kt.uMir.value=0,this.gr.visible=this.sea.visible=this.pl.group.visible=!0;for(let h of this.rd.g.children)h.visible=!0;this.bk.lod(!!fs[this.q].bike),this.bk.fan(!0),this.place(),this.cars.fill(this.act,this.pick),this.gang.fill(this.gangL,this.gpick),this.gr.material.uniforms.tRef.value=s.ref.texture,this.gr.material.uniforms.uSmear.value=Math.max(.002,this.mode==="ride"?this.sim.v*.0085:this.sim.v*.0085),n.setRenderTarget(s.main),n.setClearColor(0,1),n.clear(),n.render(this.scene,this.cam);let r=Kt.uSunD.value.clone(),a=Math.sin(Kt.uHead.value),o=this.cam.position.clone().addScaledVector(r,1e3).project(this.cam),c=r.clone().applyQuaternion(this.cam.quaternion.clone().conjugate()).z<0,l=new Lt;s.shift&&(s.first=!0,s.shift=0),s.finish(this.cam,{lane:this.mode==="ride"&&this.view!==1,t:this.t,exp:this.exp||.94,blur:j(.0062/Math.max(t,.004),.12,.6),rad:Qt(34,62,this.sim.v)*.035+(this.sim.boost?.06:0),sun:new $t(o.x*.5+.5,o.y*.5+.5),sunOn:c?Qt(2.2,1,Math.max(Math.abs(o.x),Math.abs(o.y))):0,prev:l},this.out||null)}movers(){let t=this.act,e=this.cam.position,n=this.r,s=g=>Math.hypot(g.x-e.x,g.z-e.z),r=new H(0,0,-1).applyQuaternion(this.cam.quaternion),a=this.dc,o=e.x+r.x*30,c=Math.round((e.z+r.z*34)*4)/4,l=fs[this.q].cars;Kt.uDynK.value=0;for(let g of t)g.ds=s(g);let h=this.gangL.filter(g=>!g.off&&g.ds<420);for(let g of h)g.dc=Math.hypot(g.pos.x-e.x,g.pos.z-e.z);this.gang.write(h,this.t),(t.length||h.length)&&(a.position.set(o*.3,0,c).addScaledVector(Kt.uSunD.value,100),a.up.set(0,1,0),a.lookAt(o*.3,0,c),a.updateMatrixWorld(),Kt.uDynM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this.cars.fill(t,g=>g.ds>130?-1:g.ds<30?1:2),this.gang.fill(this.gangL,g=>g.dc>130?-1:g.dc<24?1:2),n.setRenderTarget(this.ds),n.clear(),n.render(this.dy,a),Kt.uDynK.value=1);let d=Kt.uOc.value,u=t.concat(h.map(g=>({x:g.pos.x,z:g.pos.z,hw:g.wk?.5:.16,hl:.82,ds:g.dc}))).filter(g=>g.ds<95&&r.x*(g.x-e.x)+r.z*(g.z-e.z)>-6).sort((g,v)=>g.ds-v.ds);for(let g=0;g<20;g++){let v=u[g];v?d[g].set(v.x,v.z,v.hw,v.hl):d[g].w=0}this.pick=g=>r.x*(g.x-e.x)+r.z*(g.z-e.z)<-8||g.ds>l[2]?-1:g.ds<l[0]?0:g.ds<l[1]?1:2,this.pickM=g=>g.ds>110?-1:g.ds<26?1:2;let p=fs[this.q].gang;this.gpick=g=>r.x*(g.pos.x-e.x)+r.z*(g.pos.z-e.z)<-4?-1:g.dc<p[0]?0:g.dc<p[1]?1:2,this.gpickM=g=>g.dc>90?-1:g.dc<14?1:2}swap(t){let e=this.tw.kinds;for(let n in e)for(let s of["near"]){let r=e[n][s];r&&r.material.side===(t?bn:We)&&(r.material.side=t?We:bn)}}};var Fe=Math.PI*2,Pe=(i,t,e)=>i<t?t:i>e?e:i,cf=(i,t,e)=>i+(t-i)*e,Wv=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),kl=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},qv=kl,Me=32e3,P={buf:i=>new Float32Array(Math.round(i*Me)),noise(i,t,e=1){for(let n=0;n<i.length;n++)i[n]+=(t()*2-1)*e;return i},lp(i,t,e=t){let n=0;for(let s=0;s<i.length;s++){let r=1-Math.exp(-Fe*cf(t,e,s/i.length)/Me);n+=(i[s]-n)*r,i[s]=n}return i},hp(i,t){let e=0,n=1-Math.exp(-Fe*t/Me);for(let s=0;s<i.length;s++)e+=(i[s]-e)*n,i[s]-=e;return i},env(i,t,e){for(let n=0;n<i.length;n++){let s=n/Me;i[n]*=Math.min(1,s/t)*Math.exp(-s/e)*Math.min(1,(i.length-n)/200)}return i},sine(i,t,e,n,s=1){let r=0;for(let a=0;a<i.length;a++){let o=a/Me;r+=Fe*(e+(t-e)*Math.exp(-o/n))/Me,i[a]+=Math.sin(r)*s}return i},drive(i,t){for(let e=0;e<i.length;e++)i[e]=Math.tanh(i[e]*t);return i},norm(i,t=.9){let e=1e-6;for(let n of i)e=Math.max(e,Math.abs(n));for(let n=0;n<i.length;n++)i[n]*=t/e;return i},mix(i,t,e=1,n=0){n=Math.round(n*Me);for(let s=0;s<t.length&&s+n<i.length;s++)i[s+n]+=t[s]*e;return i},loop(i,t=.05){let e=Math.round(t*Me),n=i.length-e,s=i.slice(0,n);for(let r=0;r<e;r++){let a=r/e;s[r]=i[r]*Math.sqrt(a)+i[n+r]*Math.sqrt(1-a)}return s},pluck(i,t,e,n,s){let r=P.buf(t),a=Me/i-(1-n)/n,o=Math.floor(a),c=a-o,l=new Float32Array(o+1),h=0;for(let p=0;p<l.length;p++)h+=(s()*2-1-h)*e,l[p]=h;let d=0,u=0;for(let p=0;p<r.length;p++){let g=(d+1)%l.length,v=l[d]*c+l[g]*(1-c);u=v*n+u*(1-n),r[p]=v,l[d]=u*.9965,d=g}return r}},nr={hit(i){let e=P.noise(P.buf(.42),i,1);P.lp(e,7800,700),P.env(e,6e-4,.022);let n=P.noise(P.buf(.42),i,.8);P.lp(n,1500,300),P.env(n,.002,.06);let s=P.sine(P.buf(.42),230,46,.032);return P.env(s,.001,.12),P.mix(e,n,1.1),P.mix(e,s,1.7),P.norm(P.drive(P.norm(e,1),3.4))},smash(i){let e=P.noise(P.buf(1.9),i,1);P.lp(e,5200,180),P.env(e,.001,.22);let n=P.sine(P.buf(1.9),150,32,.06);P.env(n,.001,.26),P.mix(e,n,2.1);for(let s=0;s<10;s++){let r=180+i()*900,a=P.sine(P.buf(.6),r*1.06,r,.03);for(let o=0;o<a.length;o++)a[o]*=1+.5*Math.sin(o*.09*(1+i()*.01));P.env(a,.001,.05+i()*.12),P.mix(e,a,.34,i()*.16)}P.drive(P.norm(e,1),3);for(let s=0;s<46;s++){let r=2600+i()*5600,a=P.sine(P.buf(.16),r,r,1);P.env(a,5e-4,.012+i()*.03),P.mix(e,a,.1*(.4+i()),.05+Math.pow(i(),1.7)*1.1)}return P.norm(e)},pop(i){let t=P.noise(P.buf(.16),i);P.lp(t,2600,400),P.env(t,8e-4,.02);let e=P.sine(P.buf(.16),210,84,.02);return P.env(e,.001,.035),P.norm(P.drive(P.mix(t,e,1.2),2.4),.8)},skid(i){let t=Math.round(Me*1.6),e=new Float32Array(t),n=0,s=0,r=0;for(let a=0;a<t;a++)r+=(i()*2-1-r)*.004,n+=(1040+r*5200)/Me,s+=(1570+r*6900)/Me,e[a]=Math.sin(Fe*n)*.5+Math.sin(Fe*s)*.28+Math.sin(Fe*n*2)*.2+(i()*2-1)*.5;return P.hp(e,500),P.lp(e,4200),P.norm(P.loop(e,.2),.6)},grind(i){let t=P.noise(P.buf(1.4),i);P.hp(t,900),P.lp(t,6500);let e=1;for(let n=0;n<t.length;n++){n%260===0&&(e=.35+i()*.65);let s=n/Me;t[n]=t[n]*e+.16*Math.sin(Fe*1730*s+3*Math.sin(Fe*31*s))*e+.1*Math.sin(Fe*2870*s)}return P.norm(P.loop(t,.15),.55)},hiss(i){let t=P.noise(P.buf(2),i);return P.hp(t,2600),P.lp(t,9e3),P.norm(P.loop(t,.3),.5)},clang(i){let t=P.buf(.8);for(let[e,n,s]of[[523,1,.22],[1187,.8,.3],[1931,.6,.18],[2874,.5,.12],[4127,.3,.07]]){let r=P.sine(P.buf(.8),e*1.01,e,.02,n);P.env(r,.001,s),P.mix(t,r)}return P.mix(t,nr.hit(i),.9),P.norm(t,.8)},swing(i){let t=P.noise(P.buf(.22),i);P.lp(t,900,3600),P.hp(t,500);for(let e=0;e<t.length;e++)t[e]*=Math.sin(e/t.length*Math.PI)**2;return P.norm(t,.5)},crash(i){let t=P.noise(P.buf(1.5),i);P.lp(t,6500,260),P.env(t,.001,.3);for(let n=0;n<7;n++){let s=300+i()*2600,r=P.sine(P.buf(.5),s,s*.97,.1);P.env(r,.001,.05+i()*.09),P.mix(t,r,.28,n*.09+i()*.07)}let e=P.sine(P.buf(.6),130,38,.07);return P.env(e,.001,.16),P.mix(t,e,1.5),P.norm(P.drive(t,2))},thud(i){let t=P.sine(P.buf(.25),120,48,.03);P.env(t,.001,.07);let e=P.lp(P.noise(P.buf(.25),i),900);return P.env(e,.001,.04),P.norm(P.mix(t,e,1.4),.8)},scrape(i){let t=P.noise(P.buf(.5),i);P.hp(t,1800);for(let n=0;n<t.length;n++)t[n]*=.5+.5*Math.sin(n/Me*Fe*61);let e=P.sine(P.buf(.5),2300,1700,.3,.3);return P.mix(t,e),P.env(t,.004,.16),P.norm(t,.55)},whoosh(i){let t=P.noise(P.buf(.55),i);P.lp(t,2600,350);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=Math.sin(Math.pow(n,.6)*Math.PI)**2}return P.norm(t,.8)},land(i){let t=P.sine(P.buf(.3),90,44,.05);P.env(t,.001,.08);let e=P.lp(P.noise(P.buf(.3),i),2400,500);return P.env(e,.001,.06),P.norm(P.mix(t,e,.8),.8)},cash(){let i=P.buf(.4);for(let[t,e]of[[1318,0],[1760,.06],[2637,.12]]){let n=P.sine(P.buf(.28),t,t,1);P.mix(n,P.sine(P.buf(.28),t*2,t*2,1),.25),P.env(n,.002,.07),P.mix(i,n,.6,e)}return P.norm(i,.5)},beep(){let i=P.sine(P.buf(.22),523,523,1);return P.drive(i,3),P.lp(i,2400),P.env(i,.004,.08),P.norm(i,.5)},go(){let i=P.buf(.7);for(let t of[523,784,1046])P.mix(i,P.sine(P.buf(.7),t,t,1),.5);return P.drive(i,2.4),P.lp(i,3400,1200),P.env(i,.004,.22),P.norm(i,.6)},horn(){let i=P.buf(.62);for(let t of[349,440])for(let e=1;e<7;e++)P.mix(i,P.sine(P.buf(.62),t*e,t*e,1),.5/e);P.drive(i,1.6);for(let t=0;t<i.length;t++){let e=t/i.length;i[t]*=Math.min(1,e*30,(1-e)*12)*(e>.42&&e<.5?.1:1)}return P.norm(i,.6)},thunder(i){let t=P.noise(P.buf(3.4),i);P.lp(t,420,60),P.lp(t,500,90);let e=0;for(let n=0;n<t.length;n++){n%900===0&&(e=.35+i()*.65);let s=n/Me;t[n]*=e*Math.min(1,s*9)*Math.exp(-s/1.1)}return P.lp(t,900),P.norm(t,.9)},siren(){let i=P.buf(1.6),t=0;for(let e=0;e<i.length;e++){let n=e/i.length,s=720+420*Math.sin(n*Fe);t+=Fe*s/Me,i[e]=Math.tanh(Math.sin(t)*2.5)*.6+Math.sin(t*2)*.15}return P.lp(i,2600),P.norm(i,.6)},whine(i){let e=Math.round(Me/160)*60,n=new Float32Array(e);for(let s=0;s<e;s++){let r=s/Me;n[s]=Math.sin(Fe*160*r)*.5+Math.sin(Fe*160*2*r)*.35+Math.sin(Fe*160*3*r+.6)*.3+Math.sin(Fe*160*5*r)*.13}return P.drive(n,2),P.norm(n,.5)},wind(i){let t=P.noise(P.buf(2.4),i);return P.lp(t,900),P.hp(t,160),P.norm(P.loop(t,.3),.7)},rainl(i){let t=P.noise(P.buf(2.2),i);return P.hp(t,1500),P.lp(t,7e3),P.norm(P.loop(t,.3),.5)},kick(i){let t=P.sine(P.buf(.32),165,46,.035);return P.env(t,.001,.12),P.mix(t,P.env(P.noise(P.buf(.02),i),.001,.004),.4),P.norm(P.drive(t,1.8))},snare(i){let t=P.noise(P.buf(.26),i);P.hp(t,900),P.env(t,.001,.065);let e=P.sine(P.buf(.26),240,178,.02);return P.env(e,.001,.05),P.norm(P.mix(t,e,.9),.8)},hat(i){let t=P.noise(P.buf(.09),i);return P.hp(t,6500),P.env(t,.001,.02),P.norm(t,.5)},skinLo(i){let t=P.sine(P.buf(.3),128,92,.02);return P.mix(t,P.sine(P.buf(.3),214,196,.03),.4),P.env(t,.001,.085),P.mix(t,P.env(P.lp(P.noise(P.buf(.05),i),3e3),.001,.01),.7),P.norm(t,.8)},skinHi(i){let t=P.sine(P.buf(.16),520,392,.012);return P.mix(t,P.sine(P.buf(.16),940,860,.02),.5),P.env(t,.001,.032),P.mix(t,P.env(P.hp(P.noise(P.buf(.04),i),1500),.001,.008),.6),P.norm(t,.7)},bass(i){let t=P.pluck(55,.9,.35,.55,i);return P.mix(t,P.sine(P.buf(.9),55,55,1),.35),P.drive(t,2.4),P.lp(t,1500,500),P.env(t,.002,.4),P.norm(t,.8)},chug(i){let t=P.pluck(110,.5,.8,.5,i);return P.mix(t,P.pluck(164.81,.5,.8,.5,i),.8),P.drive(P.norm(t,1),7),P.lp(t,2100),P.lp(t,3800),P.hp(t,90),P.env(t,.002,.07),P.norm(t,.6)},power(i){let t=P.pluck(110,1.9,.9,.62,i);return P.mix(t,P.pluck(164.81,1.9,.9,.62,i),.85),P.mix(t,P.pluck(220,1.9,.9,.62,i),.6),P.drive(P.norm(t,1),9),P.lp(t,2600),P.lp(t,4200),P.hp(t,90),P.env(t,.003,1.1),P.norm(t,.6)},lead(i){let t=P.buf(1.1),e=440,n=0,s=0;for(let r=0;r<t.length;r++){let a=r/Me,o=1+.006*Math.sin(Fe*5.6*a)*Math.min(1,a*5);n+=e*o/Me,s+=e*o*1.004/Me,t[r]=n%1-.5+(s%1-.5)*.8+(n*.5%1<.5?.25:-.25)}return P.lp(t,3400,1500),P.drive(t,1.7),P.env(t,.006,.42),P.norm(t,.5)}},lf={A:{f:[0],g:[1],rng:[1300,6200],res:[74,168,410],q:[70,120,210],k:1.25},B:{f:[0,.375],g:[1,.86],rng:[1300,8600],res:[92,236,560],q:[95,170,260],k:1.05},C:{f:[0,.25,.5,.75],g:[1,.9,.97,.88],rng:[1500,12400],res:[128,330,880],q:[150,240,340],k:.85}},Ol=[2100,5e3,9200];function Xv(i,t,e){let n=lf[i],s=Me/(Ol[t]/120),r=Math.max(8,Math.round(1.1*Me/s)),a=Math.round(s*r),o=new Float32Array(a),c=t*.22;for(let l=0;l<r;l++)n.f.forEach((h,d)=>{let u=Math.floor((l+h+(e()-.5)*.006)*s+a)%a,p=n.g[d]*(.86+e()*.28),g=Math.min(a,Math.round(Me*.06)),v=0;for(let m=0;m<g;m++){let f=m/Me;v+=(e()*2-1-v)*.5,o[(u+m)%a]+=p*(Math.sin(Fe*n.res[0]*f)*Math.exp(-f*n.q[0])*(1-c)+(.62+c)*Math.sin(Fe*n.res[1]*f+.5)*Math.exp(-f*n.q[1])+(.22+c*1.3)*Math.sin(Fe*n.res[2]*f+1)*Math.exp(-f*n.q[2])+.34*v*Math.exp(-f*230))}});return P.norm(o,1),P.drive(o,1.7+t*.5),P.norm(o,.75)}for(let i of["A","B","C"])for(let t=0;t<3;t++)nr["eng"+i+t]=e=>Xv(i,t,e);var hf={flats:{bpm:148,key:2,sc:[0,2,4,5,7,9,10],ch:[0,0,5,3],seed:11},ridge:{bpm:154,key:7,sc:[0,2,4,6,7,9,11],ch:[0,4,1,5],seed:23},bazaar:{bpm:142,key:9,sc:[0,2,3,5,7,8,11],ch:[0,0,3,4],seed:37},causeway:{bpm:160,key:4,sc:[0,2,3,5,7,8,10],ch:[0,5,2,6],seed:41},pass:{bpm:156,key:4,sc:[0,1,4,5,7,8,10],ch:[0,1,0,6],seed:53},menu:{bpm:112,key:9,sc:[0,2,3,5,7,9,10],ch:[0,3,5,4],seed:5,soft:1}};function Yv(i){let t=qv(i.seed),e=()=>{let u=4+(t()*4|0),p=[];for(let g=0;g<16;g++)(g%4===0?t()<.8:g%2===0?t()<.62:t()<.16)?(u=Pe(u+[-2,-1,-1,0,1,1,2,3][t()*8|0],1,11),p.push(u)):p.push(null);return p},n=e(),s=e(),r=e(),a=n.slice();for(let u=10;u<16;u++)a[u]=u===12?7:null;let o=[n,s,n,a],c=[r,s,r,a],l=u=>i.sc[(u%7+7)%7]+12*Math.floor(u/7),h=Array.from({length:16},(u,p)=>p%4===0?1:p%2===0?t()<.6?1:0:t()<.3?1:0),d=Array.from({length:16},(u,p)=>t()<(p%2?.35:.55)?t()<.6?"skinHi":"skinLo":null);return(u,p)=>{let g=(u>>3)%4,v=u%8,m=i.ch[u%4],f=i.key+l(m),b=[],y=i.soft,_=v===7&&p>=8,w=(R,I,S)=>b.push([R,I,S]);y?p%8===0&&w("kick",0,.5):((p%8===0||p===10&&g!==2||_&&p%4===2)&&w("kick",0,.95),(p%8===4||_&&p>11)&&w("snare",0,.6),p%2===0&&w("hat",0,p%4===2?.3:.18)),d[p]&&w(d[p],0,y?.38:.5),g===2&&!y&&p%3===0&&w("skinLo",0,.4),h[p]&&w("bass",f-(f>7?12:0),.62),y?p%4===2&&w("chug",f+12,.1):g===1||g===3?(p===0&&w("power",f,.3),p===8&&w("power",i.key+l(m+(u%2?4:0))-(m>3?12:0),.22)):(h[p]||p%2===0)&&w("chug",f,p%4===0?.3:.19);let T=(g===3?c:o)[u%4][p];return T!==null&&(g!==0||v>=4||y)&&w("lead",i.key+l(T+(m%2?1:0))-12-(i.key>6?12:0),y?.16:.24),b}}nr.surf=i=>{let t=P.noise(P.buf(7),i);P.lp(t,1500),P.hp(t,90);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=.25+.75*Math.pow(Math.sin(n*Math.PI),2)}return P.norm(P.loop(t,.5),.6)};Object.assign(hf,{sunset:{bpm:150,key:2,sc:[0,2,4,5,7,9,10],ch:[0,5,3,4],seed:71},cliffs:{bpm:156,key:7,sc:[0,2,3,5,7,9,10],ch:[0,6,3,4],seed:88},lamps:{bpm:144,key:9,sc:[0,1,4,5,7,8,10],ch:[0,1,6,0],seed:19}});var fo=class{constructor(){this.data={},this.sfx=1,this.mus=.7,this.L=Object.keys(nr).filter(t=>!/^(rainl|siren|thunder)$/.test(t))}gen(){for(let t of this.L)this.data[t]||=nr[t](kl(77+t.length*31+t.charCodeAt(0)))}genSoon(){let t=[...this.L],e=()=>{let n=t.shift();n&&(this.data[n]||=nr[n](kl(77+n.length*31+n.charCodeAt(0))),setTimeout(e,30))};setTimeout(e,300)}start(){if(this.x){this.x.state!=="running"&&this.x.resume?.()?.catch?.(()=>{});return}let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(t)try{let e=this.x=new t({latencyHint:"interactive"});this.gen(),this.b={};for(let c of this.L){let l=e.createBuffer(1,this.data[c].length,Me);l.getChannelData(0).set(this.data[c]),this.b[c]=l,this.data[c]=null}let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(e.destination),this.gS=e.createGain(),this.gM=e.createGain(),this.gS.connect(n),this.gM.connect(n),this.duck=e.createGain(),this.duck.connect(this.gM),this.vol();let s=this.cv=e.createConvolver(),r=Math.round(e.sampleRate*1.3),a=e.createBuffer(2,r,e.sampleRate);for(let c=0;c<2;c++){let l=a.getChannelData(c),h=0;for(let d=0;d<r;d++){let u=d/r;h+=(Math.random()*2-1-h)*(.7-.55*u),l[d]=h*Math.pow(1-u,3)*Math.min(1,d/300)}}s.buffer=a,this.wet=e.createGain(),this.wet.gain.value=.3,s.connect(this.wet),this.wet.connect(this.gS);let o=(c,l=this.gS,h)=>{let d=e.createBufferSource(),u=e.createGain();d.buffer=this.b[c],d.loop=!0,u.gain.value=0,d.connect(u);let p={s:d,g:u};return h&&e.createStereoPanner?(p.p=e.createStereoPanner(),u.connect(p.p),p.p.connect(l)):u.connect(l),d.start(),p};this.muf=e.createBiquadFilter(),this.muf.type="lowpass",this.muf.Q.value=.8,this.eg=e.createGain(),this.muf.connect(this.eg),this.eg.connect(this.gS),this.eg.connect(s),this.eng={};for(let c of["A","B","C"])this.eng[c]=[0,1,2].map(l=>o("eng"+c+l,this.muf));this.hs=o("hiss"),this.wn=o("wind"),this.wh=o("whine"),this.sf=o("surf"),this.sk=o("skid"),this.gd=o("grind"),this.riv=[o("engB1",this.gS,1),o("engC1",this.gS,1),o("engA1",this.gS,1)],this.timer=setInterval(()=>this.tick(),40)}catch{this.x=null}}vol(){this.x&&(this.set(this.gS.gain,this.sfx*.8,.03),this.set(this.gM.gain,this.mus*.5,.03))}hush(t){this.x&&(t?this.x.suspend():this.x.resume())?.catch?.(()=>{})}set(t,e,n=.05){t.setTargetAtTime(e,this.x.currentTime,n)}tune(t){this.tk!==t&&(this.tk=t,this.T=hf[t],this.comp=this.T&&Yv(this.T),this.bar=this.st=this.nx=0)}tick(){if(!this.x||!this.comp||this.x.state!=="running")return;let t=this.x,e=60/this.T.bpm/4;for(this.nx<t.currentTime&&(this.nx=t.currentTime+.06);this.nx<t.currentTime+.22;){if(this.mus>0)for(let[n,s,r]of this.comp(this.bar,this.st))this.play(n,r,Math.pow(2,s/12)*(n==="hat"?.96+Math.random()*.08:1),n==="lead"?.18:n==="chug"||n==="power"?-.2:n==="skinHi"?.3:0,this.nx,this.duck);this.nx+=e,++this.st===16&&(this.st=0,this.bar++)}}play(t,e=1,n=1,s=0,r=0,a){let o=this.x;if(!o||!this.b[t]||e<.01)return;let c=o.createBufferSource(),l=o.createGain();if(c.buffer=this.b[t],c.playbackRate.value=n,l.gain.value=e,c.connect(l),s&&o.createStereoPanner){let h=o.createStereoPanner();h.pan.value=Pe(s,-1,1),l.connect(h),h.connect(a||this.gS)}else l.connect(a||this.gS);!a&&"hit smash crash thud clang pop horn land".includes(t)&&l.connect(this.cv),c.start(r)}ride(t,e,n,s={}){if(!this.x)return;let r=this.x,a=t.v,o=a/82,c=s.eng||"B",l=lf[c],h=!!t.down,d=n&&!h,u=t.air?.25:Pe(.35+t.aL*.05,.12,1),p=t.cut>0?.25:1,g=Pe(t.rpm+(t.boost?.06:0)+(t.air?.15:0),0,1.15),v=cf(l.rng[0],l.rng[1],g),m=this.ld=Wv(this.ld??.4,u,10,e);if(this.rpm=g,d&&this.pl>.5&&u<.25&&g>.55)for(let y=0;y<3;y++)this.play("pop",.2,.8+Math.random()*.5,0,r.currentTime+.05+y*.07+Math.random()*.04);this.pl=u;for(let y in this.eng)this.eng[y].forEach((_,w)=>{let T=0;if(y===c){let R=Math.log2(v/Ol[w]);T=Math.max(0,1-Math.abs(R)/1.25),(w===0&&R<0||w===2&&R>0)&&(T=1),T=Math.sqrt(T),this.set(_.s.playbackRate,Pe(v/Ol[w],.3,3),.03)}this.set(_.g.gain,T,.03)});this.set(this.muf.frequency,(500+2600*g)*(.55+1.5*m)*(t.boost?1.6:1),.04),this.set(this.eg.gain,d?(.2+.26*m+.07*g)*p*l.k*.92:h&&n?.08:0,.025),this.set(this.wh.s.playbackRate,.35+g*1.9+o,.04),this.set(this.wh.g.gain,d?.015+.04*o*(c==="C"?1.5:.8):0),this.set(this.wn.g.gain,n?Math.pow(o,1.8)*.62*(t.air?1.5:1):0,.12),this.set(this.wn.s.playbackRate,.7+o*.8),this.set(this.hs.g.gain,d&&!t.air?.12*Math.min(1,a/40)*(s.wet??.8):0,.08),this.set(this.hs.s.playbackRate,.6+o),this.set(this.sf.g.gain,s.sea??.3,.3);let f=d&&!t.air?Pe(Math.max((Math.abs(t.beta)-.09)*1.4,t.kap*.3-.06,t.lock>.6&&t.brk>.5&&Math.abs(t.beta)>.04?.16:0),0,.28):0;this.set(this.sk.g.gain,f*Math.min(1,a/10),.04),this.set(this.sk.s.playbackRate,.74+o*.5,.05),this.set(this.gd.g.gain,n?h?Pe(a/14,0,1)*.34:t.rub*.22:0,.04),this.set(this.gd.s.playbackRate,.7+o*.6),this.set(this.wet.gain,s.town?.42:.2,.3),this.set(this.duck.gain,n?h?.4:.75:1,.2);let b=(s.others||[]).map(y=>[Math.abs(y.s-t.s)+Math.abs(y.y-t.y),y]).filter(y=>y[0]<38).sort((y,_)=>y[0]-_[0]);this.riv.forEach((y,_)=>{let w=b[_],T=w?.[1];if(this.set(y.g.gain,n&&w?.24*Math.pow(1-w[0]/38,1.5):0,.08),T){let R=1+Pe((T.s>t.s?a-T.v:T.v-a)/340,-.12,.12);this.set(y.s.playbackRate,(.7+T.b.rpm*.8)*R,.08),y.p&&this.set(y.p.pan,Pe((T.y-t.y)*.3,-.85,.85),.08)}})}quiet(){if(this.x)for(let t of[...Object.values(this.eng).flat(),this.hs,this.wn,this.wh,this.sk,this.gd,...this.riv])this.set(t.g.gain,0,.08)}event(t,e){if(!this.x)return;let n=.92+Math.random()*.16,s=t.u||0,r=t.r,a=!r||r.isP,o=h=>!h||!e?1:Pe(1-Math.abs(h.s-e.s)/70,0,1),c=o(r),l=h=>h&&e?Pe((h.y-e.y)*.25,-.8,.8):0;switch(t.type){case"fall":t.why==="slide"?this.play("scrape",.7*c,.8*n,l(r)):t.why==="ko"?this.play("crash",.5*c,n,l(r)):this.play("smash",(a?.95:.7)*c,n,l(r)),this.play("thud",.5*c,.8,l(r),this.x.currentTime+.12);break;case"clank":this.play("scrape",Pe(s/9,.1,.6)*c,.7*n),this.play("thud",Pe(s/9,.1,.5)*c,1.3*n);break;case"thud":this.play("thud",Pe(s/7,.2,.8)*c,.75*n);break;case"knock":this.play("thud",Pe(s/5,.2,.8)*c,1.1*n),this.play("scrape",Pe(s/6,.15,.6)*c,n);break;case"kerb":case"drop":this.play("thud",(t.type==="kerb"?Pe(s/6,.3,.7):.3)*c,.7*n);break;case"scrape":this.play("scrape",Pe(s/5,.15,.6)*c,n);break;case"scuff":this.play("scrape",Pe(s/7,.08,.4)*c,.6*n);break;case"land":a&&t.w&&this.play("land",Pe(s/6,.2,.8),n);break;case"plant":a&&this.play("thud",Pe(s/4,.15,.5),.9*n);break;case"shift":a&&t.up&&Math.random()<.5&&this.play("pop",.2,.9+Math.random()*.3);break;case"swing":this.play("swing",.45*c,n,l(r));break;case"hit":{let h=o(t.T)*(r.isP||t.T.isP?1:.4);this.play("hit",h,t.kind==="kick"?.78*n:n,l(t.T)),t.cnt&&this.play("clang",.5,1.5),h>.6&&this.duck.gain.setTargetAtTime(.45,this.x.currentTime,.01);break}case"bump":this.play("scrape",Pe(s/8,.1,.4),1.1*n,(t.side||0)*.4),this.play("thud",Pe(s/7,.1,.5),1.2*n);break;case"near":this.play("whoosh",.9,n,t.side*.7);break;case"honk":this.play("horn",.4,t.c.k==="bus"||t.c.k==="truck"?.7:t.c.k==="auto"||t.c.k==="scoot"?1.45:1.05,l({s:0,y:t.c.x}));break;case"cash":t.big&&this.play("cash",.8);break;case"ko":this.play("cash",.8);break;case"count":this.play("beep",.7);break;case"go":this.play("go",.8);break;case"finish":this.play("go",.8,.75);break;case"boost":a&&this.play("whoosh",.5,.7);break;case"ui":this.play(t.k||"hat",t.g||.5,t.p||1);break}}};var En=(i,t,e,n,s,r,a)=>({shirt:i,jeans:t,helmet:e,accent:n,paint:s,paint2:r,skin:a}),uf=[{id:"thatha",name:"Thatha Thunder",trait:"brawler",skill:.985,aggro:.8,line:"Have you eaten? Have some steel.",look:En(["#7a1230","#ffcf5a"],"#4a2340","#f6c33b","#c7365f","#7a1f3d","#f6c33b",.9)},{id:"colonel",name:"Colonel Kudai",trait:"blocker",skill:.995,aggro:.5,line:"This lane is reserved. So is the next one.",look:En(["#1d3a22","#d8c690"],"#5a5034","#4a5a34","#d63b3b","#3f5a3a","#d8c690",.8)},{id:"idli",name:"Idli",trait:"pair",skill:.99,aggro:.7,line:"I go left.",look:En(["#0f5b5b","#f5f3ec"],"#39424f","#f5f3ec","#2f9e58","#e8e4da","#2f9e58",.7)},{id:"vada",name:"Vada",trait:"pair",skill:.985,aggro:.7,line:"I go right.",look:En(["#8a3a08","#ffd9a0"],"#39302a","#c9822b","#fff1d0","#c9822b","#4a2413",.7)},{id:"decibel",name:"DJ Decibel",trait:"wild",skill:1.005,aggro:.45,line:"Can you hear this? You will.",look:En(["#24104e","#38e0d2"],"#1c1535","#ff3f8e","#38e0d2","#2b1a5e","#38e0d2",.85)},{id:"filter",name:"Captain Filter",trait:"wild",skill:1.01,aggro:.6,line:"Four cups in. I can see sounds.",look:En(["#2a1410","#d9a76a"],"#2a2522","#d9a76a","#f2643d","#5a3420","#d9a76a",.8)},{id:"goli",name:"Goli Soda",trait:"brawler",skill:1,aggro:.85,line:"Small bottle. Big pop.",look:En(["#0c5a40","#c8f7dc"],"#18323a","#6fd9ac","#ff5a7a","#3fc48a","#115a4a",.75)},{id:"hairpin",name:"Hairpin Hari",trait:"runner",skill:1.03,aggro:.25,line:"Fight whoever you like. I will be at the finish.",look:En(["#0b0a10","#f0266f"],"#14131a","#17161c","#f0266f","#14131a","#f0266f",.85)}],ln=[{id:"kili",name:"Kili",note:"Good at everything, scared of nothing.",fist:1,tough:1,light:1,nerve:1,look:En(["#2f5f5c","#f1e4c4"],"#2b4470","#efe6d2","#a02430","#7d1016","#cdb48a",1)},{id:"surya",name:"Surya Sambar",note:"Hits like a temple bell.",fist:1.35,tough:1.05,light:.9,nerve:.95,look:En(["#8a2a0c","#ffd27a"],"#3a2430","#e0862a","#2f6fa0","#b8501a","#f4e4c0",.9)},{id:"bala",name:"Bala Bulldozer",note:"Falls rarely. Apologises never.",fist:1.12,tough:1.4,light:.84,nerve:.9,look:En(["#1c2430","#c9b27a"],"#26241f","#2f3a44","#d8a020","#2a3a48","#d8a020",.75)},{id:"mani",name:"Mani Minnal",note:"Gone before the mirror shows it.",fist:.85,tough:.9,light:1.18,nerve:1.1,look:En(["#5a1060","#ffb0d8"],"#241c3a","#f2f0f4","#e0409a","#7a1a6a","#f2c0e0",.85)},{id:"tea",name:"Tea Kadai Raja",note:"Runs on boost and hot tea.",fist:.95,tough:.95,light:1.02,nerve:1.4,look:En(["#24421c","#f0d890"],"#4a3a26","#7a9a34","#f0d890","#3c5a1e","#efe0b0",.8)}],hn=[{id:"kaapi",eng:"A",name:"Kaapi 350",note:"Smells of coffee. Steers like a dream.",top:54,acc:1,han:1.05,tough:1,price:0},{id:"murukku",eng:"B",paint:"#b8450f",paint2:"#17181b",fin:{gold:"#2a2a2c"},name:"Murukku 400",note:"Crunchy, twisty, first off the line.",top:53.3,acc:1.24,han:1.02,tough:1,price:4e3},{id:"puyal",eng:"B",paint:"#0a4d58",paint2:"#e6d6b4",fin:{leather:"#6a3a1c"},name:"Puyal 500",note:"A small cyclone with a seat.",top:55.2,acc:1.04,han:1.1,tough:1.05,price:9e3},{id:"idi",eng:"A",paint:"#0e0f12",paint2:"#b57a12",fin:{chrome:"#26262a",alu:"#2c2d31"},name:"Idi 650",note:"Heavy as thunder. Shrugs off punches.",top:56,acc:1.04,han:.88,tough:.68,price:16e3},{id:"minnal",eng:"C",paint:"#d9d6cb",paint2:"#c8102e",fin:{gold:"#c8102e"},name:"Minnal 750",note:"You will arrive before the sound does.",top:57,acc:1.12,han:.96,tough:1.22,price:28e3}],ds=[{id:"easy",name:"Easy",note:"The pack makes plenty of mistakes. Fall three times and you can still win.",pace:43.6,slip:1.4,hurt:.6,aggro:.6,hunters:1,traffic:.7,wreck:7,purse:.7},{id:"normal",name:"Normal",note:"A real race. One or two falls can be won back.",pace:45,slip:1,hurt:.9,aggro:.9,hunters:2,traffic:.9,wreck:10,purse:1},{id:"hard",name:"Hard",note:"They ride clean, hit back and remember. Do not fall.",pace:46.6,slip:.55,hurt:1.35,aggro:1.45,hunters:3,traffic:1.12,wreck:13,purse:1.6}],ir={hatch:{hw:.9,hl:1.88,h:1.6,v:17,w:3},auto:{hw:.72,hl:1.4,h:1.75,v:11.5,w:3},bus:{hw:1.28,hl:4.28,h:3.4,v:14,w:1.1},van:{hw:.86,hl:1.67,h:2,v:15.5,w:1.6},truck:{hw:.9,hl:1.92,h:1.8,v:14.5,w:1.6},scoot:{hw:.34,hl:.92,h:1.3,v:12,w:2}};var Bt=1/120,Ln=i=>i<0?-1:1,Bl=Object.keys(ir),Zv=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},$v={...Je[0],n:"Pack",help:.95,edge:1,on:.25,up:6,slide:.3,vl:[5,7.6]},ff=[["#8c1c1a",.1],["#d8d4c8",0],["#22405c",0],["#c89a2a",0],["#2c5c46",0],["#59585c",0],["#e8e4d8",0],["#7a3a1c",0],["#1c1d22",0],["#5b7f94",0]].map(([i])=>[1,3,5].map(t=>{let e=parseInt(i.slice(t,t+2),16)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4})),po=class{constructor(t,e,n,s,r){Object.assign(this,{R:t,i:e,def:n,spec:s,isP:!!r}),this.b=new ki,this.b.feel=r?this.b.feel:{...$v},this.act=null,this.reset(0,0,0)}reset(t,e,n){this.b.reset(t,e,n),Object.assign(this,{grip:100,atk:null,cd:0,hitT:9,hitDir:0,ghost:0,nerve:.35,fin:0,place:0,ko:0,falls:0,tele:0,lastBy:null,lastT:-9,combo:0,push:0,wpn:null,downT:0,draft:0,wh:0})}get riding(){return!this.b.down}get s(){return this.b.s}get y(){return this.b.y}get v(){return this.b.v}},sr=class{constructor(t){this.o=t,this.w=t.world||null,this.w&&(t.solids||=l=>this.w.solids(l)),this.L=ds[t.level??1];let e=this.L,n=this.rnd=Zv((t.seed||1)*7919+13);this.route=zt.r,this.ev=[],this.t=0,this.clock=0,this.phase="grid",this.count=3.6,this.cash=0,this.cond=100,this.kos=0,this.near=0,this.combo=0,this.comboT=0,this.acc=0,this.live=[],this.grudge=t.grudge||{},this.log={rivalFalls:0,by:{}};let s=t.rider||ln[0],r=t.bike||hn[0],a=this.P=new po(this,0,{id:"you",name:"You",trait:"you"},{top:r.top,pull:r.acc,han:r.han*s.light,tough:r.tough/s.tough,fist:s.fist,nerve:s.nerve},!0);t.ride&&(a.b=t.ride),a.reset(0,0,0),a.b.top=a.spec.top,a.b.pull=a.spec.pull,a.b.han=a.spec.han,this.all=[a],uf.forEach((l,h)=>{let d=.985+n()*.03,u=new po(this,h+1,l,{top:e.pace*(1+(r.top-54)/54*.55)*l.skill*d,pull:1.02,han:1.05,tough:1,fist:1,nerve:1});u.b.pull=1.02,u.b.han=1.05,u.gr=Math.min(1,(this.grudge[l.id]||0)*.34),this.all.push(u)});let o=this.route.start,c=[1,4,2,0,5,3,8,7];[a,...this.all.slice(1)].forEach((l,h)=>{let d=l===a?6:c[h-1],u=[-3.6,-.6,2.4][d%3];l.reset(o-5-(d/3|0)*6.2-d%3*1.5,u,0),l.b.near=t.ride?.near||l.b.near,l.b.live=this.live,t.solids&&(l.b.near=t.solids),l.ai={tgt:u,plan:n()*.1,cd:2+n()*3,side:1,mood:3+n()*7,hunt:null,pref:-4.2+n()*4.4,wob:n()*9,slipT:14+n()*30,slip:0,blind:0}}),a.b.ghost=0,this.cars=Array.from({length:34},()=>({on:!1,x:1e6,s:1e6,R:0,c:1,n:0,a:1,b:1,h:1.6,vx:0,vs:0,live:1})),this.nextA=60,this.nextB=40,this.hunters=0;for(let l=0;l<9;l++)this.put(l%3?1:-1,o+150+l*62+n()*30);this.w&&this.bind()}bind(){let t=this.w;for(let n of t.gangL)n.off=!0;let e=0;for(let n of this.all)if(!n.isP){let s=t.gangL[e]||t.addRider(n.b,n.def.look);s.b=n.b,s.off=!1,s.wk=0,s.fx=n,s.col=t.gang.look(n.def.look),n.act=s,e++}t.me.fx=this.P,t.me.wk=0,t.me.lh=t.me.lg=-1,t.fade=0,t.cs.f=t.cs.g=null,this.P.act=t.me,t.play=this,t.act=this.live}parked(t){let e=Math.floor(t/240),n=this.pk||=new Map;if(!n.has(e)){let s=[];if(this.o.solids)for(let r of this.o.solids(e*240+1)){let a=Math.abs(r.a*r.c)+Math.abs(r.b*r.n),o=Math.abs(r.a*r.n)+Math.abs(r.b*r.c);Math.abs(r.x)-a<5.5&&s.push({s:e*240+r.s,x:r.x,a,b:o,vs:0,dir:0,still:1})}n.set(e,s),n.size>60&&n.delete(n.keys().next().value)}return n.get(e)}ahead(t){let e=this.parked(t);return t%240>60&&t>0?this.live.concat(e,this.parked(t+240)):this.live.concat(e)}emit(t,e){this.ev.push({type:t,...e})}order(){return this.all.filter(t=>!t.cop).sort((t,e)=>t.fin&&e.fin?t.fin-e.fin:t.fin?-1:e.fin?1:e.s-t.s)}addCash(t,e,n){this.phase==="race"&&(this.cash+=t,this.emit("cash",{n:t,why:e,big:n}))}addNerve(t,e){t.nerve=j(t.nerve+e*t.spec.nerve,0,1)}update(t,e){for(this.c=t,this.acc+=Math.min(e,.1);this.acc>=Bt;)this.acc-=Bt,this.step(t);if(this.w)for(let n of this.all)!n.isP&&n.b.down&&(n.act.ds<420||n.act.wk?n.act.tumble(e):n.b.v=0);return this.sync(this.acc),this.acc/Bt}sync(t){let e=this.w;if(e)for(let n of this.live)n.z=e.Z-(n.s+n.vs*t)+0,n.y=-.15}step(t){this.t+=Bt;let e=this.P;for(let n of this.all)n.b.save();if(this.phase==="grid"){let n=Math.ceil(this.count);this.count-=Bt;let s=Math.ceil(this.count);s!==n&&s<=3&&s>0&&this.emit("count",{n:s}),this.traffic();for(let r of this.all){let a={steer:0,thr:0,brk:1};r.b.t+=Bt,r.b.rpm=he(r.b.rpm,r.isP?t.thr?.75:.12:.35+.3*Math.sin(this.t*5+r.i*2),9,Bt)}this.count<=0&&(this.phase="race",this.clock=0,this.emit("go",{}));return}this.clock+=Bt,this.spawn(),this.traffic(),this.hunters=0;for(let n of this.all)n.ai&&n.ai.hunt===e&&n.riding&&Math.abs(n.s-e.s)<40&&this.hunters++;for(let n of this.all){if(n.hitT+=Bt,n.cd-=Bt,n.tele=Math.max(0,n.tele-Bt),n.ghost>0&&(n.ghost-=Bt),n.b.ghost=n.ghost,n.b.live=n.ghost>0?Kv:this.live,n.b.down){this.fallen(n),n.b.step(t);continue}let s=n.isP&&this.phase!=="done"&&!this.auto?t:this.think(n);this.ride(n,s)}this.contacts(),this.comboT>0&&(this.comboT-=Bt)<=0&&(this.combo=0);for(let n of this.all)!n.fin&&n.s>=this.route.end&&!n.cop&&(n.fin=this.clock,n.isP&&(n.place=this.order().indexOf(n)+1,this.phase="done",this.emit("finish",{place:n.place})))}ride(t,e){let n=t.b,s=this.q||={},r=e.boost&&t.nerve>.02&&!n.side;t.isP?r&&(t.nerve=Math.max(0,t.nerve-Bt*.3)):r=e.boost,Object.assign(s,{steer:e.steer,thr:e.thr,brk:e.brk,boost:r}),t.push>0?(t.push-=Bt,n.pull=t.spec.pull*1.55):n.pull=t.spec.pull,n.top=t.isP?t.spec.top*(t.draft>.5?1.05:1):t.vT||t.spec.top,r&&!t.bst&&this.emit("boost",{r:t}),t.bst=r,n.step(s);for(let a of n.ev)a.r=t,a.type==="fall"?this.fell(t,a):a.type==="land"&&t.isP&&a.w&&n.airT0>.45?(this.addCash(Math.round(n.airT0*8)*10,"Air"),this.addNerve(t,.14)):a.type==="knock"&&(this.hurt(t,j(a.u*2.2,3,12),null,0),a.k&&ir[a.k]&&this.emit("scrape",{r:t})),this.ev.push(a);n.ev.length=0,n.air&&(n.airT0=n.airT),t.isP&&(n.pitch>.16&&this.phase==="race"?(t.wh+=Bt,t.wh>.35&&this.addNerve(t,Bt*.06)):(t.wh>1&&this.addCash(Math.round(t.wh*4)*10,"Wheelie"),t.wh=0),n.d>.5&&n.v>28&&this.addNerve(t,Bt*.035)),t.hitT>2.4&&(t.grip=Math.min(100,t.grip+Bt*(t.isP?9:3))),this.fight(t,e)}fight(t,e){let n=t.atk,s=t.b;if(n){n.t+=Bt,n.p=n.t/n.dur;let r=n.tgt;if(r&&r.riding&&n.p<.5){let a=r.y-s.y,o=r.s-s.s,c=1.02;Math.abs(o)<5&&Math.abs(a)<3.4&&(s.vx+=j((a-Ln(a)*c)*5,-5,5)*Bt*7,s.v=Math.max(0,s.v+j(r.v-s.v+o*1.6,-9,9)*Bt*4.5))}!n.done&&n.p>=.42&&(n.done=!0,this.strike(t,n)),n.p>=1&&(t.atk=null)}else if(e.atk&&t.cd<=0){let r=this.pick(t),a=e.atk==="kick"?"kick":"punch",o=r?Ln(r.y-s.y):Math.abs(s.inp)>.2?Ln(s.inp):t.side||1,c=a==="punch"?.4:.5;t.isP||(c=Math.max(.6,c*1.5)/(1+(this.L.aggro-1)*.3)),t.side=o,t.atk={type:a,side:o,t:0,p:0,dur:c,tgt:r,done:!1},t.cd=c+(t.isP?.05:.2),t.isP||(t.tele=c*.42),this.emit("swing",{r:t,kind:a})}}pick(t){let e=null,n=1e9;for(let s of this.all)if(s!==t&&s.riding&&!(s.ghost>.4)){let r=Math.abs(s.s-t.s),a=Math.abs(s.y-t.y);r<5&&a<3.4&&r+a*.8<n&&(n=r+a*.8,e=s)}return e}strike(t,e){let n=e.type==="kick"?1.75:1.6,s=null,r=9;for(let c of this.all)if(c!==t&&c.riding&&c.ghost<=0){let l=Math.abs(c.s-t.s),h=(c.y-t.y)*e.side;l<1.7&&h>.1&&h<n&&l+h<r&&(r=l+h,s=c)}if(!s)return;let a=s.atk&&s.atk.p<.42&&!s.atk.done,o=(e.type==="punch"?21:14)*t.spec.fist;t.isP||(o*=s.isP?.62*this.L.hurt:.8),a&&(o*=1.6,s.atk=null,s.cd=.7),o*=s.spec.tough,s.b.shove(e.side*(e.type==="kick"?7.2:2.6)*(s.isP?.8:1),(t.s-s.s)*.3,e.type==="kick"?.55:1.3),t.b.vx-=e.side*(e.type==="kick"?1.3:.5),s.hitDir=e.side,s.b.v*=.985,this.hurt(s,o,t,e.side),this.emit("hit",{r:t,T:s,kind:e.type,cnt:a,side:e.side,dmg:o}),t.isP&&(this.combo++,this.comboT=3.5,this.addNerve(t,a?.16:.08),a&&this.addCash(60,"Counter"),s.ai&&(s.ai.hunt=this.rnd()<.7*this.L.aggro&&s.def.trait!=="runner"?t:s.ai.hunt,s.ai.mood=5))}hurt(t,e,n,s){if(!t.b.down&&(t.grip-=e,t.hitT=0,n&&(t.lastBy=n,t.lastT=this.t),t.grip<=0)){let r=t.b;r.ev.push(),r.fall(n?"ko":"spill",r.v*Math.sin(r.psi)+r.vx,r.v*Math.cos(r.psi),[s||Ln(r.lean),0],4),this.fell(t,{type:"fall",why:n?"ko":"spill"}),this.ev.push({type:"fall",why:"ko",r:t}),r.ev.length=0}}fell(t,e){let n=t.lastBy&&this.t-t.lastT<2.4?t.lastBy:null;t.falls++,t.atk=null,t.grip=0,t.fallV=t.b.v,t.downS=t.s,this.log.by[e.why]=(this.log.by[e.why]||0)+(t.isP?0:1),t.isP||this.log.rivalFalls++;let s=t.b.hitO;s&&s.live&&(s.stop=2.2,s.rollV=(s.rollV||0)+Ln(s.x-t.y)*.5,s.pitV=(s.pitV||0)-.5),t.b.hitO=null,t.isP&&(this.combo=0,this.cond-=this.L.wreck*(.6+.4*j(t.fallV/50,0,1))*j(t.spec.tough,.7,1.1),this.cond<=0&&(this.cond=0,this.phase==="race"&&(this.phase="lost",this.lost="wreck",this.emit("lost",{kind:"wreck"})))),n&&n.isP&&n!==t&&(this.kos++,n.ko++,this.addNerve(n,.35),this.addCash(250+(this.combo>2?100:0),t.def.name+" down",1),this.emit("ko",{T:t})),t.lastBy=null}fallen(t){let e=t.b.down;if(t.downT=e.t,t.isP){!this.w&&e.t>(this.c?.thr?2.3:3.2)&&this.back(t.downS+t.fallV*1.15);return}t.act?.wk||(t.b.s=Math.min(t.b.s,t.downS+t.fallV*1.2*(1-Math.exp(-e.t*1.6))));let n=this.P,s=t.s>n.s-6&&t.s<n.s+130&&this.w,r=t.need||=3.2+this.rnd()*2.4;if(e.t>r&&(!s||e.t>r+5)){let a=t.act?.wk?this.w.Z-t.act.body.p[0].z:t.downS+t.fallV*1.1;t.need=0,this.up(t,a,13)}}get canStand(){let t=this.P.b.down,e=this.w?.me;return this.phase!=="lost"&&t&&t.t>1.3&&(this.c?.thr&&t.t>1.5||e?.lying)}back(t){this.up(this.P,t+2,15),this.emit("up",{r:this.P})}up(t,e,n){let s=j(t.act?.wk?t.act.body.p[0].x:t.b.y,-4.6,4.6),r=1e9;if(this.phase==="grid")return;for(let o of[s,-3.6,-.9,1.2,3.8]){let c=Math.abs(o-s)*.4+(o>0?1.5:0);for(let l of this.ahead(e))l.s>e-14&&l.s<e+60&&Math.abs(l.x-o)<l.a+.8&&(c+=20);c<r&&(r=c,t.upY=o)}t.act&&(t.act.wk=0,t.act.lh=t.act.lg=-1);let a=t.b.feel;t.b.reset(Math.max(e,this.route.start-30),t.upY,n),t.b.feel=a,t.grip=t.isP?100:78,t.ghost=t.isP?2.2:1.6,t.push=t.isP?3.2:2,t.hitT=9,t.atk=null,t.ai&&(t.ai.tgt=t.upY,t.ai.hunt=null,t.ai.blind=0)}lane(t,e,n,s){let r=this.route.zone(t);return-e*(n?r===4||r===0&&e>0?3.82-s:3.75:1.55)}put(t,e){let n=this.cars.find(u=>!u.on),s=this.route.zone(e);if(!n||e>this.route.total-80)return;let r=this.rnd()*Bl.reduce((u,p)=>u+ir[p].w,0),a=Bl[0];for(let u of Bl)if(r-=ir[u].w,r<=0){a=u;break}s===4&&a==="bus"&&(a="auto");let o=ir[a],c=this.rnd()<(a==="bus"||a==="auto"||a==="scoot"?.85:t<0?.72:.58),l=this.lane(e,t,c,o.hw);for(let u of this.live)if(Math.abs(u.s-e)<(u.dir===t?24:16)&&Ln(u.x)===Ln(l))return;let h=ff[this.rnd()*ff.length|0],d=o.v*(.88+this.rnd()*.26)*(s===4?.75:1);Object.assign(n,{on:!0,k:a,dir:t,s:e,x:l,x0:l,out:c,a:o.hw,b:o.hl,hw:o.hw,hl:o.hl,h:o.h,R:Math.hypot(o.hw,o.hl)+.4,vs:d*t,vx:0,v0:d,soft:a==="scoot"?1:0,yaw:t>0?0:Math.PI,spin:0,brk:0,lamp:1,pitch:0,roll:0,heave:0,pitV:0,rollV:0,steer:0,c:a==="auto"?[.8,.52,.02]:h,c2:a==="auto"?[.01,.15,.04]:a==="bus"?[.75,.68,.5]:h,stop:0,honk:0,close:0,ph:this.rnd()*9}),this.live.push(n)}spawn(){let t=this.P,e=this.L.traffic,n=this.route.zone(t.s+480);this.nextA-=Math.max(0,t.v-14)*Bt,this.nextB-=(t.v+14)*Bt;let s=t.s+500+this.rnd()*60,r=n===3?1.25:1;this.nextA<=0&&(this.put(1,s),this.nextA=Ft(75,200,this.rnd())/e*r),this.nextB<=0&&(this.put(-1,s),this.nextB=Ft(130,340,this.rnd())/e*r)}traffic(){let t=this.P,e=this.live;for(let n=e.length-1;n>=0;n--){let s=e[n];if(s.s<t.s-110||s.s>t.s+720){s.on=!1,e.splice(n,1);continue}let r=s.v0;s.stop>0&&(s.stop-=Bt,r=Math.min(r,3));for(let u of e)if(u!==s&&u.dir===s.dir&&Math.abs(u.x-s.x)<1.5){let p=(u.s-s.s)*s.dir-s.b-u.b;p>0&&p<16&&(r=Math.min(r,Math.abs(u.vs)*p/16))}for(let u of this.all){let p=(u.s-s.s)*s.dir-s.b;if(p>-1&&p<32&&Math.abs(u.y-s.x)<s.a+.7){let g=u.b.down?0:u.v*s.dir;g<r&&(r=Math.min(r,Math.max(0,g)+(p<5?0:p*.45)))}}let a=Math.abs(s.vs),o=a+j(r-a,-20*Bt,4*Bt),c=(o-a)/Bt;s.vs=o*s.dir,s.s+=s.vs*Bt,s.spin+=o*Bt/.29,s.brk=he(s.brk,c<-3?1:0,12,Bt),s.pitV+=((j(-c*.0022,-.02,.045)-s.pitch)*90-s.pitV*5)*Bt,s.pitch+=s.pitV*Bt,s.rollV+=((j(In(s.s)*o*o*.012*s.dir,-.05,.05)+Math.sin(s.s*.13+s.ph)*.004-s.roll)*70-s.rollV*3.6)*Bt,s.roll+=s.rollV*Bt;let l=s.s-t.s;s.out&&(s.x0=this.lane(s.s+s.dir*12,s.dir,1,s.a));let h=s.x0+(s.k==="auto"?Math.sin(this.t*.7+s.ph)*.14:0);s.dir<0&&l>0&&l<70&&Math.abs(t.y-s.x)<1.7&&(h=Math.min(4.6,s.x0+.8),s.honk||(s.honk=1,this.emit("honk",{c:s})));let d=j((h-s.x)*1.4,-1.1,1.1);s.vx=he(s.vx,d,4,Bt),s.x+=s.vx*Bt,s.steer=j(s.vx/Math.max(o,4)*1.5*s.dir,-.4,.4),s.yaw=(s.dir>0?0:Math.PI)-s.vx/Math.max(o,6)*s.dir}}contacts(){let t=this.P,e=t.b;if(t.riding&&this.phase==="race"){let n=0;for(let s of this.live){let r=Math.abs(s.s-e.s),a=Math.abs(s.x-e.y);!s.close&&r<s.b+.8&&a<s.a+1.15&&Math.abs(e.v-s.vs)>17&&t.ghost<=0&&(s.close=1,this.near++,this.combo++,this.comboT=3.5,this.addNerve(t,s.dir<0?.15:.1),this.addCash(s.dir<0?40:25,"Close"),this.emit("near",{c:s,side:Ln(s.x-e.y)})),s.dir>0&&s.s-e.s>2&&s.s-e.s<20&&a<1.3&&(n=1)}for(let s of this.all)s!==t&&s.riding&&s.s-e.s>1.5&&s.s-e.s<13&&Math.abs(s.y-e.y)<1&&(n=1);t.draft=he(t.draft,n,2.5,Bt),n&&this.addNerve(t,Bt*.03)}for(let n=0;n<this.all.length;n++){let s=this.all[n];if(!(!s.riding||s.ghost>0))for(let r=n+1;r<this.all.length;r++){let a=this.all[r];if(!a.riding||a.ghost>0)continue;let o=a.s-s.s,c=a.y-s.y;if(Math.abs(o)>1.95||Math.abs(c)>.64)continue;let l=s.b,h=a.b;if(Math.abs(s.b.pr.s-a.b.pr.s)>=1.9){let[d,u]=o>0?[s,a]:[a,s],p=d.b.v-u.b.v;p>0&&(d.b.v-=p*.7,u.b.v+=p*.25,p>5&&(d.b.shake(.3),u.b.shake(.35),u.b.cfV+=.6),p>14&&(this.hurt(u,12,d,Ln(u.y-d.y)),this.hurt(d,9,null,0)),d.b.s=u.b.s-1.96,(d.isP||u.isP)&&this.emit("bump",{u:p}))}else{let d=Ln(c||1),u=(.65-Math.abs(c))/2,p=s.isP?.7:1,g=a.isP?.7:1,v=l.v*Math.sin(l.psi)+l.vx,m=h.v*Math.sin(h.psi)+h.vx,f=(v-m)*d;l.y-=u*d*p,h.y+=u*d*g,f>0&&(l.vx-=f*d*.62*p,h.vx+=f*d*.62*g,l.leanV-=f*d*.22,h.leanV+=f*d*.22,f>1.6&&(l.shake(f*.07),h.shake(f*.07),(s.isP||a.isP)&&this.emit("bump",{u:f,side:s.isP?d:-d}),f>3&&(this.hurt(a,f*1.6*(s.isP?1:.6),s,d),this.hurt(s,f*.8,null,-d))))}}}}think(t){let e=t.ai,n=this.P,s=t.b,r=this.L,a=e.c||={steer:0,thr:1,brk:0,atk:null,boost:!1};a.atk=null,a.boost=!1;let o=t.def.trait,c=n.s-s.s,l=t.isP;e.cd-=Bt,e.mood-=Bt;let h=t.spec.top,d=this.route.zone(s.s);if(!l&&this.phase==="race"){let v=Math.abs(c),m=c>0?150:260;v>m&&(h*=1+Ln(c)*Math.min(.09,(v-m)/450*.09)*(o==="runner"?.7:1)),this.clock<8&&(h*=.9+this.clock*.0125),c>14&&c<200&&o!=="runner"&&(h*=1.03),h*=1+.02*Math.sin(this.clock*.13+t.i*2.1)}if((this.phase==="done"||s.s>this.route.end)&&(h=s.s>this.route.end+90?0:Math.min(h,27)),!l&&this.phase==="race"&&(e.slip>0?e.slip-=Bt:(e.slipT-=Bt*r.slip*(o==="wild"?1.5:o==="runner"?.7:1))<=0&&(e.slipT=16+this.rnd()*34,e.slip=1.1+this.rnd()*1.3,e.kind=this.rnd()<.55?"blind":"wide",e.dir=Math.abs(In(s.s+40))>.0012?-Ln(In(s.s+40)):this.rnd()<.5?-1:1)),!l&&e.mood<=0){e.mood=3.5+this.rnd()*6;let v=t.def.aggro*r.aggro+(t.gr||0)*.5;if(e.hunt=o!=="runner"&&this.hunters<r.hunters+(o==="pair"?1:0)&&Math.abs(c)<60&&n.riding&&n.ghost<=0&&this.clock>9&&this.rnd()<v?n:null,!e.hunt&&this.rnd()<.5*t.def.aggro){let m=this.all.find(f=>f!==t&&!f.isP&&f.riding&&Math.abs(f.s-s.s)<22);m&&(e.hunt=m)}e.side=this.rnd()<.5?1:-1,t.def.id==="idli"&&(e.side=1),t.def.id==="vada"&&(e.side=-1),e.pref=o==="wild"?-4.4+this.rnd()*8.2:-4.6+this.rnd()*5}let u=e.pref,p=e.hunt;if(p&&(!p.riding||p.ghost>0||Math.abs(p.s-s.s)>80))e.hunt=null;else if(p){let v=p.s-s.s,m=p.y-s.y;Math.abs(v)<9&&Math.abs(m)>.5&&(e.side=m>0?1:-1),u=p.y-e.side*1.12,(u<(e.near?-3.2:-5.2)||u>(e.nearR?3.2:5.2))&&(e.side*=-1,u=p.y-e.side*1.12),Math.abs(v)<60&&(h=Math.min(t.spec.top*1.09,p.v+j(v*1.1,-12,12))),o==="blocker"&&v<4&&v>-26&&(u=p.y,h=p.v+j((-6+v*-1)*.8-1,-9,6),Math.abs(v)<3&&(u=p.y-e.side*1.15)),Math.abs(v)<1.6&&Math.abs(m)<1.6&&Math.abs(m)>.5&&e.cd<=0&&(a.atk=this.rnd()<.3||Math.abs(p.y)>4&&m*p.y>0&&this.rnd()<.5?"kick":"hit",e.cd=(Ft(2,.95,j(t.def.aggro+(t.gr||0)*.3,0,1))+this.rnd()*.9)/r.aggro*(p.isP?1:1.25))}if(l&&this.auto?.fight&&this.pick(t)&&t.cd<=0&&this.rnd()<.04&&(a.atk=this.rnd()<.3?"kick":"hit"),(e.plan-=Bt)<=0){e.plan=.1+t.i%4*.012;let v=e.slip>0&&e.kind==="blind",m=d===4?4.7:5,f=this.ahead(s.s),b=1e9,y=s.y,_=0;for(let w=0;w<13;w++){let T=-m+w*m/6,R=Math.abs(T-u)*(p?1.5:.5)+Math.abs(T-s.y)*.5+(T>0&&!p?1.2:0),I=0;for(let S of f){if(v&&!S.still)continue;let x=s.v-S.vs,E=S.s-s.s;if(E<-S.b-2||E>260||x<-2)continue;let L=Math.max(0,E-S.b-1)/Math.max(x,3);if(L>4.4)continue;let D=S.a+.78,U=Math.abs(S.x-T);U<D?(R+=70/(L+.25),L<1&&(I=1)):U<D+.5&&(R+=3/(L+.3)),(T-S.x)*(s.y-S.x)<0&&L<.85&&(R+=60)}for(let S of this.all)if(S!==t&&S!==p&&S.riding){let x=S.s-s.s;x>-2&&x<16&&Math.abs(S.y-T)<1?R+=s.v>S.v?6:2:x>0&&x<60&&S.b.down&&Math.abs(S.y-T)<1.3&&(R+=25)}R<b&&(b=R,y=T,_=I)}e.near=f.some(w=>w.still&&w.x<0&&w.s>s.s-4&&w.s<s.s+70),e.nearR=f.some(w=>w.still&&w.x>0&&w.s>s.s-4&&w.s<s.s+70),e.tgt=e.slip>0&&e.kind==="wide"?j(e.dir*(Math.abs(In(s.s))>.002?6.4:5.3),e.near?-3:-9,e.nearR?3:9):y,e.brk=_}let g=e.tgt-s.y-(s.v*Math.sin(s.psi)+s.vx)*.34;return t.vT=Math.max(h,6),a.steer=Math.abs(g)<.12?0:j(g*.62,-1,1),a.thr=s.v<h?1:0,a.brk=e.brk&&s.v>16?.75:s.v>h+5?j((s.v-h)*.06,0,.8):0,h<=0&&(a.thr=0,a.brk=.5),a.brk&&(a.thr=0),a}},Kv=[];var Mt=i=>document.querySelector(i),qi=i=>[...document.querySelectorAll(i)],gs=globalThis.__FILES,mr=document.body,xe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},df=0,pf=new Set,mf={},xf=i=>{Mt("#bar i").style.transform=`scaleX(${i})`};globalThis.__load=async i=>{let t=gs[i];mf[t]||=globalThis.__imp(t).then(s=>(df++,xf(.8*df/new Set(Object.values(gs)).size),s.default));let e=await mf[t],n=Cu(e[i]);return(!/^r_/.test(i)||pf.has(i))&&(e[i]=null),pf.add(i),n};var Qr=Mt("#c"),ii=matchMedia("(pointer:coarse)").matches,or=new URLSearchParams(location.search),Ee=new fo,Kn=Object.keys(as),st={map:0,bike:0,rider:0,level:1,cash:0,races:0,wins:0,best:{},grudge:{},feel:0,view:0,sfx:1,mus:.7,q:-1};try{Object.assign(st,JSON.parse(localStorage.getItem("mk_save")||"{}"))}catch{}var si=()=>{try{localStorage.setItem("mk_save",JSON.stringify(st))}catch{}};for(let[i,t]of[["map",Kn.length],["bike",hn.length],["rider",ln.length],["level",3],["feel",Je.length],["view",er.length]])st[i]=j(st[i]|0,0,t-1);var ct,Rt=null,re="open",ra=[],jr=0,ni={},vs={},xs=!1,ri=0,gn=!0,Gi=0,gf=0,Zl=i=>i+(i===1?"st":i===2?"nd":i===3?"rd":"th"),Jv=i=>`${i/60|0}:${String(Math.floor(i%60)).padStart(2,"0")}`,Vl=i=>`${i/60|0}:${(i%60).toFixed(1).padStart(4,"0")}`,ai=(i,t,e)=>Ee.event({type:"ui",k:i,g:t,p:e}),xo=()=>{let i=innerWidth,t=innerHeight;Qr.style.width=i+"px",Qr.style.height=t+"px",ct.resize(i,t,devicePixelRatio||1)},fr=i=>{clearTimeout(gf);let t=Mt("#fade");t.style.transition="opacity .16s",t.style.opacity=1,gf=setTimeout(()=>{i(),ct.post.first=!0,t.style.transition="opacity .5s",t.style.opacity=0},170)},wi=(i,t,e,n,s,r,a,o)=>{i.up.set(0,1,0),i.position.set(t,e,n),i.lookAt(s,r,a),i.fov=o*(i.aspect<1?1.45:1)},Zn=()=>performance.now()/1e3;var Gl=[(i,t,e)=>wi(i,t.x+2.4-e*.25,.62,t.z-5.4+e*.55,t.x-.3,.95,t.z+1.5,44),(i,t,e)=>wi(i,j(t.x-3.4,-6.5,5),1+e*.1,t.z+3.4-e*.7,t.x+.4,.8,t.z-2,52),(i,t,e)=>wi(i,j(t.x*.4+2,-5,5),3.4+e*.5,t.z+9+e*.4,t.x*.6,.9,t.z-12,46),(i,t,e)=>wi(i,t.x+1.7,.46,t.z+1.9-e*.32,t.x-.15,.74,t.z-.5,48)],mo=0,na=0,cr=i=>{ct.mode="x",ct.shot=i,na=Zn(),ct.post.first=!0},yf=()=>{ct.mode="ride",ct.view=st.view,ct.post.first=!0,ct.cs.roll=0,ct.cs.f=ct.cs.g=null},_f=i=>cr((t,e)=>{i(t,e,Zn()-na),t.aspect>1.2&&t.rotateY(.15)}),ia=()=>{gn=!0,Ur(Kn[st.map]),ct.setRoute(),ct.show("all"),ct.wear(ln[st.rider],hn[st.bike]);let i=zt.r.len;Rt=new sr({ride:ct.sim,world:ct,level:1,seed:Math.random()*1e6|0,rider:ln[st.rider],bike:hn[st.bike]}),Rt.auto={fight:1};let t=i*[.03,.16,.3,.62,.72][Math.random()*5|0];Rt.all.forEach((e,n)=>{e.reset(zt.r.start+t-n*3.4+8,-3.2+n%3*2.3,40),e.ai&&(e.ai.mood=1+n*.4)}),Rt.phase="race",Rt.clock=12,Rt.cars.forEach(e=>{e.on=!1}),Rt.live.length=0;for(let e=0;e<5;e++)Rt.put(e%2?1:-1,ct.sim.s+120+e*70);ct.sim.feel=Je[0],mo=0,_f(Gl[0]),Ee.quiet()},go=i=>{gn=!1,Rt=null,ct.play=null,ct.act=[];for(let t of ct.gangL)t.off=!0;ct.me.fx=null,Ur(Kn[st.map]),ct.setRoute(),ct.sim.reset(zt.r.start-1.5,-1.3,0),ct.sim.v=0,ct.show(i),ct.wear(ln[st.rider],hn[st.bike])},Qv={race:()=>`${zt.name||as[Kn[st.map]].name}, ${hn[st.bike].name}, ${ln[st.rider].name}, ${ds[st.level].name.toLowerCase()}`,how:()=>"The controls, and what wins races",set:()=>"Handling, camera, sound and graphics",resume:()=>"",again:()=>"Back to the start line",quit:()=>"Leave this race"},un=(i,t)=>{!t&&re!==i&&ra.push(re),re=i;for(let n of qi(".scr"))n.classList.toggle("on",n.id===i);if(mr.classList.toggle("race",!i),!i){document.activeElement?.blur();return}let e=Mt("#"+i);jv(e)},jv=i=>{let t=i.querySelector("[data-a].sel")||i.querySelector(".list button, .btn");t?.closest(".list")?dr(t):i.querySelector(".btn")?.focus({preventScroll:!0}),i.querySelector(".sheet")&&(i.querySelector(".sheet").scrollTop=0)},dr=i=>{i.closest(".list").querySelectorAll("button").forEach(e=>e.classList.toggle("sel",e===i));let t=i.closest(".scr").querySelector(".say");t&&(t.textContent=Qv[i.dataset.a]?.()||"")},$n=["map","bike","rider"],tx={map:"Map",bike:"Bike",rider:"Rider"},sa=i=>{if(i==="race")return hr();un(i,!0),fr(()=>{i==="map"?(go(""),Gi=zt.r.start+260,ct.sim.s=Gi,cr((e,n)=>{let s=Math.sin(Zn()*.17)*3.2;wi(e,s,7.4+Math.sin(Zn()*.23)*1.6,n.z,s*.4,2.6,n.z-34,56)})):i==="bike"?(go("bike"),cr((e,n)=>{let s=2.25+(Zn()-na)*.16,r=e.aspect<1?3.4:2.85,a=e.aspect<1?0:-.72;wi(e,n.x+Math.sin(s)*r,.82,n.z+Math.cos(s)*r,n.x+a*Math.cos(s),.42,n.z-a*Math.sin(s),40)})):(go("all"),cr((e,n)=>{let s=2.62+Math.sin((Zn()-na)*.22)*.42,r=2.25,a=e.aspect<1?0:-.6;wi(e,n.x+Math.sin(s)*r,1.22,n.z+Math.cos(s)*r,n.x+a*Math.cos(s),.86,n.z-a*Math.sin(s),40)}))}),_o(i)},Vi=(i,t,e,n)=>[i,j((t-e)/(n-e),.08,1)],_o=i=>{let t=Mt("#"+i),e=t.querySelector(".name"),n=t.querySelector(".note"),s=t.querySelector(".bars"),r;if(i==="map"){let a=as[Kn[st.map]];e.textContent=a.name;let o=st.best[Kn[st.map]+st.level];n.textContent=`${(a.len/1e3).toFixed(1)} km. ${a.note}`+(o?` Your best is ${Vl(o.t)}, ${Zl(o.p)} place.`:""),Mt("#lvn").textContent=ds[st.level].note,qi("#lv button").forEach((c,l)=>c.setAttribute("aria-pressed",l===st.level)),ex(a)}else if(i==="bike"){let a=hn[st.bike];e.textContent=a.name,n.textContent=a.note,r=[Vi("Top speed",a.top,51,57),Vi("Pull",a.acc,.7,1.24),Vi("Turning",a.han,.7,1.1),Vi("Takes a hit",1/a.tough,.55,1.47)]}else{let a=ln[st.rider];e.textContent=a.name,n.textContent=a.note,r=[Vi("Punch",a.fist,.5,1.35),Vi("Toughness",a.tough,.5,1.4),Vi("Quickness",a.light,.6,1.18),Vi("Boost",a.nerve,.5,1.4)]}r&&r.forEach(([a,o],c)=>{let l=s.children[c*2+1];l||(s.append(xe("span","",a)),l=xe("i"),l.append(xe("b")),s.append(l)),l.firstChild.style.transform=`scaleX(${o})`})},Wl=i=>{let t=re,e={map:Kn,bike:hn,rider:ln}[t].length;st[t]=(st[t]+i+e)%e,si(),ai("swing",.4,1+i*.1),_o(t),t==="map"?fr(()=>{go(""),Gi=zt.r.start+260,ct.sim.s=Gi}):ct.wear(ln[st.rider],hn[st.bike])},bf=i=>{st.level=j(i,0,2),si(),ai("hat",.6),_o("map")};for(let i of $n){let t=Mt("#"+i),e=t.querySelector(".go"),n=$n.indexOf(i),s=[["arr","\u2039",()=>Wl(-1),"Previous"],["arr","\u203A",()=>Wl(1),"Next one"],["btn",n<2?"Next":"Race",()=>{ai("skinLo",.7),sa($n[n+1]||"race")},"","Enter"]];n<2&&s.push(["btn alt","Skip to the race",()=>hr(),"","Space"]),s.push(["btn alt push","Back",()=>Ql(),"","Esc"]);for(let[r,a,o,c,l]of s){let h=xe("button",r,a);c&&(h.setAttribute("aria-label",c),h.tabIndex=-1),l&&h.append(xe("kbd","",l)),h.onclick=o,e.append(h)}$n.forEach((r,a)=>{let o=xe("button","",`${a+1}. ${tx[r]}`);r===i&&o.setAttribute("aria-current","step"),o.tabIndex=-1,o.onclick=()=>{r!==i&&sa(r)},t.querySelector(".step").append(o)})}ds.forEach((i,t)=>{let e=xe("button","",i.name);e.onclick=()=>bf(t),e.tabIndex=-1,Mt("#lv").append(e)});var ex=i=>{let t=zt.k===Kn[st.map]?zt.r:Ur(Kn[st.map]),e=[],n=[],s=0,r=0,a=0;for(let m=t.start;m<=t.end;m+=20)a+=t.curv(m)*20*2.2,s+=Math.cos(a)*20,r+=Math.sin(a)*20,e.push([s,r,m]),n.push(t.height(m));let o=(m,f,b)=>{let y=Math.min(...m.map(I=>I[0])),_=Math.max(...m.map(I=>I[0])),w=Math.min(...m.map(I=>I[1])),T=Math.max(...m.map(I=>I[1])),R=Math.min(f/(_-y),b/Math.max(T-w,1));return I=>[(I[0]-y)*R+(f-(_-y)*R)/2,(I[1]-w)*R+(b-(T-w)*R)/2]},c=o(e,410,96),l=e.map(m=>{let[f,b]=c(m);return[f+10,b+22]}),h=m=>m.map((f,b)=>(b?"L":"M")+f[0].toFixed(1)+" "+f[1].toFixed(1)).join(""),d=Math.max(...n,8),u=`<path d="${h(l)}" fill="none" stroke="#170b1b" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="${h(l)}" fill="none" stroke="#fff1da" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;for(let m of t.S)if(m.a>t.start){let f=j(Math.round((m.a-t.start)/20),0,l.length-1);u+=`<circle cx="${l[f][0].toFixed(1)}" cy="${l[f][1].toFixed(1)}" r="5.5" fill="#170b1b" stroke="#fff1da" stroke-width="3"/>`}let p=l[0],g=l[l.length-1];u+=`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#ffb52e" stroke="#170b1b" stroke-width="3"/><circle cx="${g[0]}" cy="${g[1]}" r="9" fill="#ff3d6e" stroke="#170b1b" stroke-width="3"/>`;let v=n.map((m,f)=>[10+f/(n.length-1)*410,180-(m+1)/(d+1)*30]);u+=`<path d="${h(v)}L420 184L10 184Z" fill="#fff1da" opacity=".38"/>`,Mt("#plan").innerHTML=u},$l=(i,t,e,n)=>t.map((s,r)=>{let a=xe("button","",s);return a.onclick=()=>{n(r),si(),bo()},Mt(i).append(a),a}),nx=["Automatic","Low","Medium","High","Best"],ix=$l("#fb",Je.map(i=>i.n),0,i=>Mf(i)),sx=$l("#vb",er.map(i=>i.n),0,i=>Kl(i)),rx=$l("#qb",nx,0,i=>{st.q=i-1,ct.sc_=1,i||(st.aq=0),ct.setQ(i?i-1:ii?0:2),si()}),bo=()=>{ix.forEach((i,t)=>i.setAttribute("aria-pressed",t===st.feel)),sx.forEach((i,t)=>i.setAttribute("aria-pressed",t===st.view)),rx.forEach((i,t)=>i.setAttribute("aria-pressed",t===st.q+1)),Mt("#ft").textContent=Je[st.feel].t,Mt("#sx").value=st.sfx,Mt("#mx").value=st.mus},Mf=i=>{st.feel=(i+Je.length)%Je.length,Rt&&!gn&&(ct.sim.feel=Je[st.feel])},Kl=i=>{st.view=(i+er.length)%er.length,ct.mode==="ride"&&yf()};for(let[i,t]of[["#sx","sfx"],["#mx","mus"]])Mt(i).oninput=e=>{st[t]=Ee[t]=+e.target.value,Ee.vol(),si(),t==="sfx"&&ai("thud",.6)};Ee.sfx=st.sfx;Ee.mus=st.mus;var ax={keys:[[["\u2190","\u2192"],"Steer",["ArrowLeft","ArrowRight"]],[["\u2191"],"Gas",["ArrowUp"]],[["\u2193"],"Brake",["ArrowDown"]],[["Space"],"Boost",["Space"]],[["X"],"Punch",["KeyX"]],[["C"],"Kick",["KeyC"]],[["V"],"Change the camera",["KeyV"]],[["F"],"Change the handling",["KeyF"]],[["P"],"Pause",["KeyP"]],[["W","A","S","D"],"Ride with these instead",["KeyW","KeyA","KeyS","KeyD"]]],pads:[[["Stick"],"Steer",[]],[["RT"],"Gas",[]],[["LT"],"Brake",[]],[["A"],"Boost",[]],[["X"],"Punch",[]],[["B"],"Kick",[]],[["Y"],"Change the camera",[]],[["Menu"],"Pause",[]]]},Jl=i=>{qi("#hw button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.h===i)),Mt("#hand").style.display=i==="hand"?"":"none";let t=Mt("#keys");t.hidden=i==="hand",t.replaceChildren();for(let[e,n,s]of ax[i]||[]){let r=xe("div"),a=xe("span");e.forEach((o,c)=>{let l=xe("b","cap",o);l.dataset.c=s[c]||"",a.append(l)}),r.append(a,n),t.append(r)}};qi("#hw button").forEach(i=>{i.onclick=()=>Jl(i.dataset.h)});var Le={pos:Mt("#pos b"),gap:Mt("#gap"),clk:Mt("#clk"),sp:Mt("#sp"),gr:Mt("#gr"),rv:Mt("#rv i"),bo:Mt(".bo"),dn:Mt("#dn"),big:Mt("#big"),log:Mt("#log"),tags:Mt("#tags"),way:Mt("#way")},lr=[],zl=[],ta="",ql={},ps=(i,t,e)=>{ql[i]!==t&&(ql[i]=t,e(t))},ar=(i,t)=>{let e=Le.big;e.className=t?"name":"",e.textContent=i,e.offsetWidth,e.classList.add("see")},yo=(i,t)=>{let e=xe("div","",i+" ");for(t&&e.append(xe("b","","+"+t)),Le.log.append(e);Le.log.children.length>4;)Le.log.firstChild.remove();setTimeout(()=>e.remove(),2400)},hr=()=>{re===""&&!ri&&Rt&&!gn&&!xs&&Rt.clock<.1||(si(),window.dispatchEvent(new window.Event("mk:race")),ai("go",.4,.8),ni={},vs={},ra=[],un("",!0),fr(()=>{gn=!1,xs=!1,ri=0,Ur(Kn[st.map]),ct.setRoute(),ct.show("all"),ct.wear(ln[st.rider],hn[st.bike]),ct.fade=0,ct.sim.feel=Je[st.feel],Rt=new sr({ride:ct.sim,world:ct,level:st.level,seed:st.races*7+st.map+1+(Math.random()*1e3|0),rider:ln[st.rider],bike:hn[st.bike],grudge:st.grudge}),ct.sim.feel=Je[st.feel],Ee.tune(zt.r.tune),ta="",ql={},Le.log.replaceChildren(),Le.way.querySelectorAll("u,em").forEach(e=>e.remove());for(let e of zt.r.S)if(e.a>zt.r.start){let n=xe("u");n.style.left=(e.a-zt.r.start)/zt.r.len*100+"%",Le.way.append(n)}lr=Rt.all.map((e,n)=>xe("em",n?"":"me")),lr.slice(1).forEach(e=>Le.way.append(e)),Le.way.append(lr[0]);let i=ct.sim,t=Zn();cr((e,n)=>{let s=j((Zn()-t)/2.5,0,1),r=s*s*(3-2*s),a=Ft(2.55,Math.PI*2,r),o=Ft(6.4,4.9,r),c=Ft(.7,2.5,r);wi(e,j(n.x*(1-r*.1)+Math.sin(a)*o*.8,-7,7.4),c,n.z+Math.cos(a)*o-Ft(3,0,r),n.x*.7,Ft(.9,.8,r),n.z-Ft(1.5,7,r),Ft(38,50,r))}),!ii&&st.races<2?pr("Arrow keys to ride, X to punch, C to kick, Space to boost",9):ii&&st.races<2&&pr("Slide your left thumb to steer",6)}))},pr=(i,t)=>{let e=Mt("#hint");e.textContent=i,e.classList.add("see"),clearTimeout(pr.t),pr.t=setTimeout(()=>e.classList.remove("see"),t*1e3)},Wi=i=>{gn||!Rt||ri&&i||(xs=i,ni={},i?(ra=[],un("pause",!0),Ee.quiet()):(un("",!0),jr=0))},Sf=()=>{ri=2;let i=Rt.order(),t=Rt.P,e=Rt.phase==="lost",n=e?9:t.place,s=i.map(u=>({r:u,t:u.fin||Rt.clock+Math.max(0,zt.r.end-u.s)/45,est:!u.fin}));if(e){let u=s.findIndex(p=>p.r===t);s.push(...s.splice(u,1))}else s.sort((u,p)=>u.t-p.t);let r=e?0:Math.round([6e3,4e3,2800,1800,1200,800,500,300,150][n-1]*ds[st.level].purse),a=Rt.cash+r;st.cash+=a,st.races++,n===1&&st.wins++;for(let u of Rt.all)if(u.def.id!=="you"){let p=u.def.id;st.grudge[p]=j((st.grudge[p]||0)*.6+(u.byYou||0),0,3)}let o=Kn[st.map]+st.level,c=st.best[o],l=!e&&(!c||t.fin<c.t);e||(st.best[o]={t:Math.min(t.fin,c?.t??1e9),p:Math.min(n,c?.p??9)}),si(),Mt("#end h2").textContent=e?"Wrecked":n===1?"You won":Zl(n),Mt("#etx").textContent=e?`The bike gave up at ${zt.r.at(t.s).name}, ${Math.round((t.s-zt.r.start)/zt.r.len*100)}% of the way. Fewer falls, or Easy, and it will make it.`:n===1?t.falls?`${t.falls===1?"One fall":t.falls+" falls"} on the way and still first over the line.`:"First over the line, and not one fall.":`${i[0].def.name} took it by ${(t.fin-i[0].fin).toFixed(1)} seconds.${l&&c?" Your best time on this road, though.":""}`;let h=Mt("#sum");h.replaceChildren();for(let[u,p]of[["Time",e?"\u2013":Vl(t.fin)],["Falls",t.falls],["Knocked off",Rt.kos],["Close passes",Rt.near],["Earned","\u20B9"+a.toLocaleString("en-IN")]]){let g=xe("div");g.append(xe("dd","",p),u),h.append(g)}let d=Mt("#tab");d.replaceChildren(),s.forEach((u,p)=>{let g=xe("li",u.r===t?"me":"");g.append(xe("span","",p+1),xe("span","",u.r===t?ln[st.rider].name+" (you)":u.r.def.name),xe("span","",u.r===t&&e?"Out":p?"+"+(u.t-s[0].t).toFixed(1):Vl(u.t))),d.append(g)}),ra=[],un("end",!0),Ee.tune("menu")},ea=i=>{let t=Rt.P,e=ct.sim,n=Rt.order(),s=n.indexOf(t);ps("pos",s+1,u=>{Le.pos.textContent=u});let r=n[s-1],a=n[s+1],o=u=>Math.max(1,Math.round(Math.abs(u.s-t.s)));if((ea.t=(ea.t||0)+i)>.2){ea.t=0;let u=xe("div");r&&!r.fin&&u.append(`${r.def.name} ${o(r)} m ahead`),u.append(xe("br")),a&&u.append(`${a.def.name} ${o(a)} m behind`),Le.gap.replaceChildren(u),ps("clk",Jv(Rt.clock),p=>{Le.clk.textContent=p})}ps("sp",Math.round(e.v*3.6),u=>{Le.sp.textContent=u}),ps("gr",e.gear+1,u=>{Le.gr.textContent="Gear "+u}),Le.rv.style.transform=`scaleX(${j(e.rpm,0,1)})`,Mt(".bo b").style.transform=`scaleX(${t.nerve})`,ps("fb",t.nerve>.97,u=>Le.bo.classList.toggle("full",u)),Mt(".gp b").style.transform=`scaleX(${j(t.grip/100,0,1)})`,Mt(".bk b").style.transform=`scaleX(${Rt.cond/100})`,ps("bc",Rt.cond<30,u=>{Mt(".bk b").style.background=u?"var(--hot)":""});let c=u=>j((u-zt.r.start)/zt.r.len,0,1);Le.way.querySelector(".ln i").style.transform=`scaleX(${c(t.s)})`,lr.forEach((u,p)=>{u.style.left=c(Rt.all[p].s)*100+"%"});let l=zt.r.at(e.s).name;l!==ta&&Rt.phase==="race"&&(ta||Rt.clock>1.5)&&(ta=l,ar(l,!0));let h=e.down;ps("dn",h&&Rt.phase==="race"&&h.t>.7?ii?"Getting up":"Hold the gas to get back on":"",u=>{u&&(Le.dn.textContent=u),Le.dn.classList.toggle("see",!!u)});let d=ct.mode!=="ride"?[]:Rt.all.filter(u=>!u.isP&&u.riding&&u.s>t.s-1&&u.s<t.s+48&&u.act&&!u.act.off).sort((u,p)=>u.s-p.s).slice(0,3);for(;zl.length<3;){let u=xe("div","tag");u.append("",xe("i")),u.lastChild.append(xe("b")),Le.tags.append(u),zl.push(u)}zl.forEach((u,p)=>{let g=d[p];if(!g){u.style.opacity=0;return}let v=ct.bent(xt(g.act.pos.x,1.95+(g.act.hr||0),g.act.pos.z)).project(ct.cam);if(v.z>1||Math.abs(v.x)>1.05){u.style.opacity=0;return}let m=g.s-t.s;u.n!==g&&(u.n=g,u.firstChild.textContent=g.def.name),u.classList.toggle("hunt",g.ai?.hunt===t),u.style.opacity=j((48-m)/14,0,1),u.lastChild.style.opacity=m<14||g.grip<99?1:0,u.lastChild.firstChild.style.transform=`scaleX(${j(g.grip/100,0,1)})`,u.style.transform=`translate(${((v.x+1)/2*innerWidth).toFixed(1)}px,${((1-v.y)/2*innerHeight).toFixed(1)}px) scale(${j(1.15-m*.012,.7,1.1).toFixed(2)}) translate(-50%,-100%)`})},ox=i=>{for(let t of Rt.ev)if((i||re==="end")&&Ee.event(t,Rt.P),!!i){if(t.type==="count")ar(t.n);else if(t.type==="go")ar("Go"),yf(),ta=zt.r.at(ct.sim.s).name;else if(t.type==="cash")yo(t.why,t.n);else if(t.type==="ko")t.T.byYou=(t.T.byYou||0)+1;else if(t.type==="finish"){ri=1,Xl=2.4,ar(t.place===1?"First":Zl(t.place));let e=Zn();cr((n,s)=>{let r=Zn()-e;wi(n,j(s.x+3+r*.2,-7,7),1+r*.12,s.z-5.5+r*1.6,s.x,.85,s.z,44)})}else t.type==="lost"&&(ri=1,Xl=3.4,ar("Wrecked"));ii&&t.r?.isP&&(t.type==="fall"||t.type==="hit"||t.type==="knock")&&navigator.vibrate?.(t.type==="fall"?60:20),t.type==="fall"&&!t.r.isP&&Math.abs(t.r.s-Rt.P.s)<160&&t.why!=="ko"&&yo(t.r.def.name+" is down")}Rt.ev.length=0},Xl=0,Yl={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",Space:"b",ShiftLeft:"b",ShiftRight:"b",KeyX:"hit",KeyJ:"hit",KeyC:"kick",KeyK:"kick"},Ql=()=>{if(ai("hat",.5,.8),re==="pause")return Wi(!1);if(re==="how"||re==="set"){let i=ra.pop()||"menu";un(i,!0);return}if($n.includes(re)){let i=$n.indexOf(re);if(i)return sa($n[i-1]);un("menu",!0),fr(ia);return}re==="end"&&(un("menu",!0),fr(ia))},wf=i=>{ai("skinLo",.7),i==="race"?sa("map"):i==="how"?(Jl(ii?"hand":"keys"),un("how")):i==="set"?(bo(),un("set")):i==="back"?Ql():i==="resume"?Wi(!1):i==="again"?hr():i==="quit"&&(Ee.tune("menu"),xs=!1,un("menu",!0),fr(ia))};qi("[data-a]").forEach(i=>{i.addEventListener("click",()=>wf(i.dataset.a)),i.addEventListener("pointerenter",()=>{i.closest(".list")&&dr(i)}),i.addEventListener("focus",()=>{i.closest(".list")&&dr(i)})});var Ef=()=>{re!=="open"||Mt("#tap").hidden||(Ee.start(),Ee.tune("menu"),ai("go",.5,.75),un("menu",!0),Mt("#menu [data-a=race]")&&dr(Mt("#menu [data-a=race]")))};Mt("#open").addEventListener("pointerup",Ef);var cx=i=>{let t=Mt("#"+re),e=[...t.querySelectorAll(".list button")];if(!e.length)return;let n=e.findIndex(s=>s.classList.contains("sel"));dr(e[(n+i+e.length)%e.length]),ai("hat",.5)};addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey)return;let t=Yl[i.code];if(re===""){if(t){i.repeat||(t==="hit"||t==="kick")&&(vs.atk=t),ni[t]=1,i.preventDefault();return}if(i.repeat)return;i.code==="KeyV"?(Kl(st.view+1),si()):i.code==="KeyF"?(Mf(st.feel+1),si(),pr(`${Je[st.feel].n}. ${Je[st.feel].t}`,3.5)):i.code==="KeyP"||i.code==="Escape"?Wi(!0):i.code==="KeyM"?(Ee.mus=Ee.sfx=Ee.sfx?0:1,Ee.sfx&&(Ee.sfx=st.sfx||1,Ee.mus=st.mus),Ee.vol()):i.code==="KeyR"&&ri===0?hr():i.code==="KeyH"&&mr.classList.toggle("clean");return}if(re==="open"){i.repeat||Ef();return}if(re==="how"&&(qi(".cap").forEach(e=>{e.dataset.c===i.code&&e.classList.add("hit")}),i.code==="Space")){i.preventDefault();return}if(i.code==="Escape"||i.code==="Backspace"){i.preventDefault(),Ql();return}if($n.includes(re)){if(t==="l"||t==="r"){i.preventDefault(),Wl(t==="l"?-1:1);return}if(re==="map"&&(t==="u"||t==="d")){i.preventDefault(),bf(st.level+(t==="d"?1:-1));return}if(i.repeat)return;if(i.code==="Space"){i.preventDefault(),hr();return}if(i.code==="Enter"){i.preventDefault(),ai("skinLo",.7),sa($n[$n.indexOf(re)+1]||"race");return}}if(re==="menu"||re==="pause"){if(t==="u"||t==="d"){i.preventDefault(),cx(t==="d"?1:-1);return}if((i.code==="Enter"||i.code==="Space")&&!i.repeat){i.preventDefault();let e=Mt(`#${re} .sel`);e&&wf(e.dataset.a);return}i.code==="KeyP"&&re==="pause"&&Wi(!1)}re==="end"&&i.code==="Enter"&&!i.repeat&&document.activeElement?.tagName!=="BUTTON"&&hr()});addEventListener("keyup",i=>{Yl[i.code]&&(ni[Yl[i.code]]=0),qi(".cap.hit").forEach(t=>{t.dataset.c===i.code&&t.classList.remove("hit")})});addEventListener("blur",()=>{ni={},re===""&&!gn&&!ri&&Rt?.phase==="race"&&Wi(!0)});var ur={steer:0},$r=new Map;{let i=Mt("#ts"),t=Mt("#nub"),e=()=>{let n=0;for(let s of $r.values()){let r=j((s.x-s.x0)/58,-1,1);n=Math.sign(r)*Math.pow(Math.abs(r),1.25)}ur.steer=n};i.addEventListener("pointerdown",n=>{n.preventDefault();try{i.setPointerCapture(n.pointerId)}catch{}$r.clear(),$r.set(n.pointerId,{x:n.clientX,x0:n.clientX}),t.hidden=!1,t.style.left=n.clientX+"px",t.style.top=n.clientY+"px",e()}),i.addEventListener("pointermove",n=>{let s=$r.get(n.pointerId);s&&(s.x=n.clientX,e(),Mt("#nub i").style.transform=`translateX(${j((s.x-s.x0)/58,-1,1)*34}px)`)});for(let n of["pointerup","pointercancel"])i.addEventListener(n,s=>{$r.delete(s.pointerId),t.hidden=!0,Mt("#nub i").style.transform="",e()});for(let n of qi(".tb")){let s=n.dataset.t;n.addEventListener("pointerdown",r=>{r.preventDefault();try{n.setPointerCapture(r.pointerId)}catch{}n.classList.add("d"),s==="hit"||s==="kick"?vs.atk=s:ur[s]=1});for(let r of["pointerup","pointercancel"])n.addEventListener(r,()=>{n.classList.remove("d"),s!=="hit"&&s!=="kick"&&(ur[s]=0)})}}Mt("#pz").onclick=()=>Wi(!0);document.addEventListener("visibilitychange",()=>{document.hidden?(re===""&&Wi(!0),Ee.hush(!0)):(Ee.hush(!1),jr=0)});ii&&mr.classList.add("touch");var Kr={},lx=()=>{let i={steer:j((ni.r?1:0)-(ni.l?1:0)+ur.steer,-1,1),brk:ni.d||ur.brk?1:0,thr:ni.u||ii?1:0,boost:!!(ni.b||ur.boost),atk:vs.atk||null},t=navigator.getGamepads?.()?.[0];if(t?.connected){let e=t.axes[0],n=t.buttons,s=r=>n[r]?.pressed;Math.abs(e)>.12&&(i.steer=j(e,-1,1)),i.thr=Math.max(i.thr,n[7]?.value||0),i.brk=Math.max(i.brk,n[6]?.value||0),s(0)&&(i.boost=!0),s(2)&&!Kr[2]&&(vs.atk=i.atk="hit"),s(1)&&!Kr[1]&&(vs.atk=i.atk="kick"),s(3)&&!Kr[3]&&Kl(st.view+1),s(9)&&!Kr[9]&&Wi(!0),Kr={1:s(1),2:s(2),3:s(3),9:s(9)}}return i.brk>.1?i.thr=0:i.boost&&(i.thr=1),i},ms=16,vf=0,rr=0,Hl=0,Tf={steer:0,thr:0,brk:1};function Af(i){if(Rf||(requestAnimationFrame(Af),document.hidden))return;let t=jr?i-jr:16;jr=i;let e=Math.min(t/1e3,.05),n=1,s=!gn&&Rt&&!xs&&!(ri===2&&!1);if(Rt&&!xs){let r=gn?Tf:lx();n=Rt.update(r,e),(Rt.P.atk||r.atk&&Rt.P.cd>.25)&&(vs.atk=null),ox(!gn&&re===""),gn&&Zn()-na>5.5&&(mo=(mo+1)%Gl.length,_f(Gl[mo])),gn&&(Rt.P.fin||ct.sim.s>zt.r.end-200)&&ia(),ri===1&&(Xl-=e)<=0&&Sf()}else!Rt&&re==="map"&&(ct.sim.save(),Gi+=e*46,Gi>zt.r.end&&(Gi=zt.r.start+100),ct.sim.s=Gi,ct.sim.y=ct.sim.d=0,ct.sim.save());if(ct.draw(xs?1e-4:Math.max(e,.001),n),s&&re===""&&ea(e),ct.fade!==Hl&&!gn&&(Hl=ct.fade,Mt("#fade").style.transition="none",Mt("#fade").style.opacity=Hl),Ee.x&&Ee.ride(ct.sim,e,s&&(re===""||re==="end"),{eng:hn[st.bike].eng,others:s?Rt.all.filter(r=>!r.isP&&r.riding):[],town:[0,4].includes(zt.r.zone(ct.sim.s)),sea:.3*(1-j(ct.sim.v/45,0,.85))}),Jr=t<200?0:Jr+1,(!Jr||Jr>2)&&(ms+=(Math.min(t,250)-ms)*(Jr?.3:.05)),(rr+=t)>1600&&st.q<0&&!or.has("q")){let r=ct.sc_||1;ms>21?ct.q>0&&(ms>34||r<=.72)?(ct.sc_=1,ct.setQ(ct.q-1),st.aq=[ct.q,Date.now()],si(),rr=0,ms=16):r>.6?(ct.sc_=r*.86,xo(),rr=0,ms=16):rr=900:ms<17.4&&r<1&&(vf+=1)>8?(ct.sc_=Math.min(1,r*1.08),xo(),vf=0,rr=0):rr=900}}var hx=i=>{let t=new ki;ct={sim:t,mode:"x",me:{},cs:{},post:{},fade:0,wear(){},show(){},setRoute(){},setQ(){},draw(){}},mr.classList.add("ready"),gn=!1,Rt=new sr({ride:t,level:st.level,seed:4,rider:ln[st.rider],bike:hn[st.bike]}),Rt.auto={};for(let e=0;e<(i==="end"?60*400:2400)&&Rt.phase!=="done";e++)Rt.update(Tf,1/60);Rt.ev.length=0,lr=Rt.all.map((e,n)=>xe("em",n?"":"me")),Le.way.append(...lr),i==="end"?Sf():i==="race"?(un("",!0),ea(1),yo("Close",25),yo("Goli Soda down",250),pr("Arrow keys to ride, X to punch, C to kick, Space to boost",99),Le.big.style.animationDuration="99s",ar("Palm Mile",!0)):((i==="how"||i==="hand")&&Jl(i==="how"?"keys":"hand"),i==="set"&&bo(),un(i==="hand"?"how":i,!0),$n.includes(i)&&_o(i),i==="menu"&&dr(Mt("#menu [data-a=race]")))},Jr=0,Rf=!1,ux=i=>{if(ii)return 0;if(st.aq&&Date.now()-st.aq[1]<3*864e5)return j(st.aq[0]|0,0,2);let t="";try{let e=i.getExtension("WEBGL_debug_renderer_info");t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER))}catch{}return/swiftshader|llvmpipe|software|basic render/i.test(t)?0:/intel.*(hd|uhd)|mali|adreno|powervr/i.test(t)?1:2},fx=()=>{Rf=!0,mr.classList.remove("ready"),un("open",!0),vo("The graphics stopped. Reload the page to carry on, your picks are saved."),Mt("#msg").hidden=!1},dx=async()=>{let i=[...new Set(Object.values(gs))],t=[],e=0;for(let n of i)try{let s=(await globalThis.__imp(n)).default;for(let r in s)e+=s[r].length*.75,gs[r]!==n&&t.push(r);for(let r in gs)gs[r]===n&&!s[r]&&t.push(r)}catch{t.push(n)}Mt("#msg").textContent=`${Object.keys(gs).length} files in ${i.length} parts, ${(e/1e6).toFixed(1)} MB, missing: ${t.join(", ")||"none"}`},vo=i=>{if(or.get("screen")==="files")return dx();if(or.has("screen"))return hx(or.get("screen"));Mt("#tap").hidden=!0,Mt("#bar").hidden=!0,Mt("#msg").textContent=i};(async()=>{try{let i=Qr.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",alpha:!1});if(!i)return vo("This browser has 3D graphics turned off, so the game cannot run.");if(!i.getExtension("EXT_color_buffer_float")&&!i.getExtension("EXT_color_buffer_half_float"))return vo("This device cannot draw this game yet.");i.getExtension("OES_texture_float_linear"),ct=new uo(Qr,i),ct.q=or.has("q")?j(+or.get("q"),0,3):st.q>=0?st.q:ux(i),Qr.addEventListener("webglcontextlost",t=>{t.preventDefault(),fx()}),ct.half=ct.q<1,await ct.build(t=>xf(.8+t*.2)),xo(),addEventListener("resize",xo),ia(),ct.draw(.016,1),Mt("#bar").hidden=!0,Mt("#msg").hidden=!0,Mt("#tap").textContent=ii?"Tap to start":"Press any key",Mt("#tap").hidden=!1,mr.classList.add("ready"),globalThis.__w=ct,globalThis.__g={S:st,get R(){return Rt},get scr(){return re}},Ee.genSoon(),bo(),requestAnimationFrame(Af)}catch(i){console.error(i),vo("The game could not be loaded. Reload the page to try again.")}})();
