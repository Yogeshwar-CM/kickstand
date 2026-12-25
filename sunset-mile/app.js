var Vh=0,Cc=1,Hh=2;var Cl=1,Gh=2,zn=3,nn=0,De=1,ae=2,ai=0,Qi=1,Pc=2,Ic=3,Dc=4,$n=5,Ei=100,Wh=101,Xh=102,qh=103,Yh=104,Ns=200,Tn=201,Zh=202,$h=203,Ps=204,bn=205,Jh=206,Kh=207,Qh=208,jh=209,tu=210,eu=211,nu=212,iu=213,su=214,ka=0,Va=1,Ha=2,ns=3,Ga=4,Wa=5,Xa=6,qa=7,Pl=0,ru=1,au=2,Cn=0,ou=1,cu=2,lu=3,hu=4,uu=5,fu=6,du=7;var Il=300,is=301,ss=302,Ya=303,Za=304,Dr=306,Xn=1e3,en=1001,$a=1002,We=1003,pu=1004;var Xs=1005;var xe=1006,ha=1007;var $e=1008;var Te=1009,Dl=1010,Ll=1011,Is=1012,Ko=1013,hn=1014,Hn=1015,un=1016,Qo=1017,jo=1018,rs=1020,Ul=35902,Nl=1021,Fl=1022,ye=1023,Ol=1024,Bl=1025,ji=1026,as=1027,Lr=1028,tc=1029,zl=1030,ec=1031;var nc=1033,dr=33776,pr=33777,mr=33778,gr=33779,Ja=35840,Ka=35841,Qa=35842,ja=35843,to=36196,eo=37492,no=37496,io=37808,so=37809,ro=37810,ao=37811,oo=37812,co=37813,lo=37814,ho=37815,uo=37816,fo=37817,po=37818,mo=37819,go=37820,vo=37821,vr=36492,xo=36494,_o=36495,kl=36283,yo=36284,Mo=36285,bo=36286;var xr=2300,So=2301,ua=2302,Lc=2400,Uc=2401,Nc=2402;var mu=3200,gu=3201;var vu=0,xu=1,Mn="",Ve="srgb",hi="srgb-linear",Ur="linear",oe="srgb";var Oi=7680;var Fc=519,_u=512,yu=513,Mu=514,Vl=515,bu=516,Su=517,Eu=518,wu=519,Oc=35044,ui=35048;var Bc="300 es",Gn=2e3,_r=2001,oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fa=Math.PI/180,Eo=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function Tu(i,t){return(i%t+t)%t}function da(i,t,e){return(1-e)*i+e*t}function bs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],m=n[5],g=n[8],v=s[0],p=s[3],u=s[6],M=s[1],b=s[4],y=s[7],C=s[2],w=s[5],R=s[8];return r[0]=a*v+o*M+c*C,r[3]=a*p+o*b+c*w,r[6]=a*u+o*y+c*R,r[1]=l*v+h*M+d*C,r[4]=l*p+h*b+d*w,r[7]=l*u+h*y+d*R,r[2]=f*v+m*M+g*C,r[5]=f*p+m*b+g*w,r[8]=f*u+m*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,m=l*r-a*c,g=e*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pa=new Ut;function Hl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){let i=yr("canvas");return i.style.display="block",i}var zc={};function As(i){i in zc||(zc[i]=!0,console.warn(i))}function Ru(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Xt={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mn?Ur:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kc=[.64,.33,.3,.6,.15,.06],Vc=[.2126,.7152,.0722],Hc=[.3127,.329],Gc=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xt.define({[hi]:{primaries:kc,whitePoint:Hc,transfer:Ur,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:Vc,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:kc,whitePoint:Hc,transfer:oe,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:Vc,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});var Bi,wo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=yr("canvas")),Bi.width=t.width,Bi.height=t.height;let n=Bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Iu=0,Mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ma(s[a].image)):r.push(ma(s[a]))}else r=ma(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Du=0,sn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=en,s=en,r=xe,a=$e,o=ye,c=Te,l=i.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Fs(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case en:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case en:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Il;sn.DEFAULT_ANISOTROPY=1;var Yt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],m=c[5],g=c[9],v=c[2],p=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(m+1)/2,C=(u+1)/2,w=(h+f)/4,R=(d+v)/4,P=(g+p)/4;return b>y&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=R/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=P/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=P/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-v)/M,this.z=(f-h)/M,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Mr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends To{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ci=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ds=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ee=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==f||l!==m||h!==g){let p=1-o,u=c*f+l*m+h*g+d*v,M=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){let C=Math.sqrt(b),w=Math.atan2(C,u*M);p=Math.sin(p*w)/C,o=Math.sin(o*w)/C}let y=o*M;if(c=c*p+f*y,l=l*p+m*y,h=h*p+g*y,d=d*p+v*y,p===1-o){let C=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=C,l*=C,h*=C,d*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*m-l*f,t[e+1]=c*g+h*f+l*d-o*m,t[e+2]=l*g+h*m+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d+f*m*g;break;case"YZX":this._x=f*h*d+l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d-f*m*g;break;case"XZY":this._x=f*h*d-l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ga.copy(this).projectOnVector(t),this.sub(ga)}reflect(t){return this.sub(ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new O,Xc=new ee,Ai=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(t.matrixWorld),this.union(qs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),Ys.subVectors(this.max,Ss),zi.subVectors(t.a,Ss),ki.subVectors(t.b,Ss),Vi.subVectors(t.c,Ss),ti.subVectors(ki,zi),ei.subVectors(Vi,ki),vi.subVectors(zi,Vi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-vi.z,vi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,vi.z,0,-vi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-vi.y,vi.x,0];return!va(e,zi,ki,Vi,Ys)||(e=[1,0,0,0,1,0,0,0,1],!va(e,zi,ki,Vi,Ys))?!1:(Zs.crossVectors(ti,ei),e=[Zs.x,Zs.y,Zs.z],va(e,zi,ki,Vi,Ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Un=[new O,new O,new O,new O,new O,new O,new O,new O],xn=new O,qs=new Ai,zi=new O,ki=new O,Vi=new O,ti=new O,ei=new O,vi=new O,Ss=new O,Ys=new O,Zs=new O,xi=new O;function va(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);let o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=t.dot(xi),l=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Lu=new Ai,Es=new O,xa=new O,Ls=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);let e=Es.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(xa)),this.expandByPoint(Es.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new O,_a=new O,$s=new O,ni=new O,ya=new O,Js=new O,Ma=new O,Ao=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_a.copy(t).add(e).multiplyScalar(.5),$s.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(_a);let r=t.distanceTo(e)*.5,a=-this.direction.dot($s),o=ni.dot(this.direction),c=-ni.dot($s),l=ni.lengthSq(),h=Math.abs(1-a*a),d,f,m,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_a).addScaledVector($s,f),m}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){ya.subVectors(e,t),Js.subVectors(n,t),Ma.crossVectors(ya,Js);let a=this.direction.dot(Ma),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);let c=o*this.direction.dot(Js.crossVectors(ni,Js));if(c<0)return null;let l=o*this.direction.dot(ya.cross(ni));if(l<0||c+l>a)return null;let h=-o*ni.dot(Ma);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,f,m,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,m,g,v,p)}set(t,e,n,s,r,a,o,c,l,h,d,f,m,g,v,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=v,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),a=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,m=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,m=c*d,g=l*h,v=l*d;e[0]=f+v*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,m=c*d,g=l*h,v=l*d;e[0]=f-v*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,m=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,m=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*c,m=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Nu)}lookAt(t,e,n){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),ii.crossVectors(n,je),ii.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),ii.crossVectors(n,je)),ii.normalize(),Ks.crossVectors(je,ii),s[0]=ii.x,s[4]=Ks.x,s[8]=je.x,s[1]=ii.y,s[5]=Ks.y,s[9]=je.y,s[2]=ii.z,s[6]=Ks.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],m=n[13],g=n[2],v=n[6],p=n[10],u=n[14],M=n[3],b=n[7],y=n[11],C=n[15],w=s[0],R=s[4],P=s[8],S=s[12],x=s[1],T=s[5],D=s[9],I=s[13],B=s[2],X=s[6],k=s[10],K=s[14],W=s[3],nt=s[7],ht=s[11],mt=s[15];return r[0]=a*w+o*x+c*B+l*W,r[4]=a*R+o*T+c*X+l*nt,r[8]=a*P+o*D+c*k+l*ht,r[12]=a*S+o*I+c*K+l*mt,r[1]=h*w+d*x+f*B+m*W,r[5]=h*R+d*T+f*X+m*nt,r[9]=h*P+d*D+f*k+m*ht,r[13]=h*S+d*I+f*K+m*mt,r[2]=g*w+v*x+p*B+u*W,r[6]=g*R+v*T+p*X+u*nt,r[10]=g*P+v*D+p*k+u*ht,r[14]=g*S+v*I+p*K+u*mt,r[3]=M*w+b*x+y*B+C*W,r[7]=M*R+b*T+y*X+C*nt,r[11]=M*P+b*D+y*k+C*ht,r[15]=M*S+b*I+y*K+C*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],m=t[14],g=t[3],v=t[7],p=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*m-n*c*m)+v*(+e*c*m-e*l*f+r*a*f-s*a*m+s*l*h-r*c*h)+p*(+e*l*d-e*o*m-r*a*d+n*a*m+r*o*h-n*l*h)+u*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],m=t[11],g=t[12],v=t[13],p=t[14],u=t[15],M=d*p*l-v*f*l+v*c*m-o*p*m-d*c*u+o*f*u,b=g*f*l-h*p*l-g*c*m+a*p*m+h*c*u-a*f*u,y=h*v*l-g*d*l+g*o*m-a*v*m-h*o*u+a*d*u,C=g*d*c-h*v*c-g*o*f+a*v*f+h*o*p-a*d*p,w=e*M+n*b+s*y+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=M*R,t[1]=(v*f*r-d*p*r-v*s*m+n*p*m+d*s*u-n*f*u)*R,t[2]=(o*p*r-v*c*r+v*s*l-n*p*l-o*s*u+n*c*u)*R,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*m-n*c*m)*R,t[4]=b*R,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*u+e*f*u)*R,t[6]=(g*c*r-a*p*r-g*s*l+e*p*l+a*s*u-e*c*u)*R,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*m+e*c*m)*R,t[8]=y*R,t[9]=(g*d*r-h*v*r-g*n*m+e*v*m+h*n*u-e*d*u)*R,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*u+e*o*u)*R,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*m-e*o*m)*R,t[12]=C*R,t[13]=(h*v*s-g*d*s+g*n*f-e*v*f-h*n*p+e*d*p)*R,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*p-e*o*p)*R,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,m=r*h,g=r*d,v=a*h,p=a*d,u=o*d,M=c*l,b=c*h,y=c*d,C=n.x,w=n.y,R=n.z;return s[0]=(1-(v+u))*C,s[1]=(m+y)*C,s[2]=(g-b)*C,s[3]=0,s[4]=(m-y)*w,s[5]=(1-(f+u))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(g+b)*R,s[9]=(p-M)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hi.set(s[0],s[1],s[2]).length(),a=Hi.set(s[4],s[5],s[6]).length(),o=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let l=1/r,h=1/a,d=1/o;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Gn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,g;if(o===Gn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===_r)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*l,m=(n+s)*h,g,v;if(o===Gn)g=(a+r)*d,v=-2*d;else if(o===_r)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hi=new O,_n=new At,Uu=new O(0,0,0),Nu=new O(1,1,1),ii=new O,Ks=new O,je=new O,qc=new At,Yc=new ee,Xe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fu=0,Zc=new O,Gi=new ee,Fn=new At,Qs=new O,ws=new O,Ou=new O,Bu=new ee,$c=new O(1,0,0),Jc=new O(0,1,0),Kc=new O(0,0,1),Qc={type:"added"},zu={type:"removed"},Wi={type:"childadded",child:null},ba={type:"childremoved",child:null},Sn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Xe,n=new ee,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new Ut}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ws,Qs,this.up):Fn.lookAt(Qs,ws,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zu),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,Ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new O(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new O,On=new O,Sa=new O,Bn=new O,Xi=new O,qi=new O,jc=new O,Ea=new O,wa=new O,Ta=new O,Aa=new Yt,Ra=new Yt,Ca=new Yt,wi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),On.subVectors(n,e),Sa.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(On),c=yn.dot(Sa),l=On.dot(On),h=On.dot(Sa),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(a,Bn.y),c.addScaledVector(o,Bn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(t,e),Ra.fromBufferAttribute(t,n),Ca.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(Ra,r.y),a.addScaledVector(Ca,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),On.subVectors(t,e),yn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),yn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xi.subVectors(s,n),qi.subVectors(r,n),Ea.subVectors(t,n);let c=Xi.dot(Ea),l=qi.dot(Ea);if(c<=0&&l<=0)return e.copy(n);wa.subVectors(t,s);let h=Xi.dot(wa),d=qi.dot(wa);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Xi,a);Ta.subVectors(t,r);let m=Xi.dot(Ta),g=qi.dot(Ta);if(g>=0&&m<=g)return e.copy(r);let v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(qi,o);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return jc.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(jc,o);let u=1/(p+v+f);return a=v*u,o=f*u,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},js={h:0,s:0,l:0};function Pa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=Tu(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Pa(a,r,t+1/3),this.g=Pa(a,r,t),this.b=Pa(a,r,t-1/3)}return Xt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Gl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Xt.fromWorkingColorSpace(Oe.copy(this),t),Math.round(He(Oe.r*255,0,255))*65536+Math.round(He(Oe.g*255,0,255))*256+Math.round(He(Oe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ve){Xt.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(js);let n=da(si.h,js.h,e),s=da(si.s,js.s,e),r=da(si.l,js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new Qt;Qt.NAMES=Gl;var ku=0,os=class extends oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Fs(),this.name="",this.blending=Qi,this.side=nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ps,this.blendDst=bn,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ps&&(n.blendSrc=this.blendSrc),this.blendDst!==bn&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Sr=class extends os{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vn=Vu();function Vu(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Hu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=He(i,-65504,65504),Vn.floatView[0]=i;let t=Vn.uint32View[0],e=t>>23&511;return Vn.baseTable[e]+((t&8388607)>>Vn.shiftTable[e])}function Gu(i){let t=i>>10;return Vn.uint32View[0]=Vn.mantissaTable[Vn.offsetTable[t]+(i&1023)]+Vn.exponentTable[t],Vn.floatView[0]}var Wl={toHalfFloat:Hu,fromHalfFloat:Gu},be=new O,tr=new Nt,te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oc&&(t.usage=this.usage),t}};var Er=class extends te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wr=class extends te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends te{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wu=0,ln=new At,Ia=new Sn,Yi=new O,tn=new Ai,Ts=new Ai,Ie=new O,Be=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hl(t)?wr:Er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(tn.min,Ts.min),tn.expandByPoint(Ie),Ie.addVectors(tn.max,Ts.max),tn.expandByPoint(Ie)):(tn.expandByPoint(Ts.min),tn.expandByPoint(Ts.max))}tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ie.fromBufferAttribute(o,l),c&&(Yi.fromBufferAttribute(t,l),Ie.add(Yi)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new te(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new O,c[P]=new O;let l=new O,h=new O,d=new O,f=new Nt,m=new Nt,g=new Nt,v=new O,p=new O;function u(P,S,x){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(l),d.sub(l),m.sub(f),g.sub(f);let T=1/(m.x*g.y-g.x*m.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(T),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(T),o[P].add(v),o[S].add(v),o[x].add(v),c[P].add(p),c[S].add(p),c[x].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,S=M.length;P<S;++P){let x=M[P],T=x.start,D=x.count;for(let I=T,B=T+D;I<B;I+=3)u(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new O,y=new O,C=new O,w=new O;function R(P){C.fromBufferAttribute(s,P),w.copy(C);let S=o[P];b.copy(S),b.sub(C.multiplyScalar(C.dot(S))).normalize(),y.crossVectors(w,S);let T=y.dot(c[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,T)}for(let P=0,S=M.length;P<S;++P){let x=M[P],T=x.start,D=x.count;for(let I=T,B=T+D;I<B;I+=3)R(t.getX(I+0)),R(t.getX(I+1)),R(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,d=new O;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*h;for(let u=0;u<h;u++)f[g++]=l[m++]}return new te(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tl=new At,_i=new Ao,er=new Ls,el=new O,nr=new O,ir=new O,sr=new O,Da=new O,rr=new O,nl=new O,ar=new O,jt=class extends Sn{constructor(t=new Be,e=new Sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Da.fromBufferAttribute(d,t),a?rr.addScaledVector(Da,h):rr.addScaledVector(Da.sub(e),h))}e.add(rr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(er.containsPoint(_i.origin)===!1&&(_i.intersectSphere(er,el)===null||_i.origin.distanceToSquared(el)>(t.far-t.near)**2))&&(tl.copy(r).invert(),_i.copy(t.ray).applyMatrix4(tl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],u=a[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=M,C=b;y<C;y+=3){let w=o.getX(y),R=o.getX(y+1),P=o.getX(y+2);s=or(this,u,t,n,l,h,d,w,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,u=v;p<u;p+=3){let M=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=or(this,a,t,n,l,h,d,M,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],u=a[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=M,C=b;y<C;y+=3){let w=y,R=y+1,P=y+2;s=or(this,u,t,n,l,h,d,w,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,u=v;p<u;p+=3){let M=p,b=p+1,y=p+2;s=or(this,a,t,n,l,h,d,M,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Xu(i,t,e,n,s,r,a,o){let c;if(t.side===De?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===nn,o),c===null)return null;ar.copy(o),ar.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ar);return l<e.near||l>e.far?null:{distance:l,point:ar.clone(),object:i}}function or(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,nr),i.getVertexPosition(c,ir),i.getVertexPosition(l,sr);let h=Xu(i,t,e,n,nr,ir,sr,nl);if(h){let d=new O;wi.getBarycoord(nl,nr,ir,sr,d),s&&(h.uv=wi.getInterpolatedAttribute(s,o,c,l,d,new Nt)),r&&(h.uv1=wi.getInterpolatedAttribute(r,o,c,l,d,new Nt)),a&&(h.normal=wi.getInterpolatedAttribute(a,o,c,l,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new O,materialIndex:0};wi.getNormal(nr,ir,sr,f.normal),h.face=f,h.barycoord=d}return h}var Us=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2));function g(v,p,u,M,b,y,C,w,R,P,S){let x=y/R,T=C/P,D=y/2,I=C/2,B=w/2,X=R+1,k=P+1,K=0,W=0,nt=new O;for(let ht=0;ht<k;ht++){let mt=ht*T-I;for(let Bt=0;Bt<X;Bt++){let ie=Bt*x-D;nt[v]=ie*M,nt[p]=mt*b,nt[u]=B,l.push(nt.x,nt.y,nt.z),nt[v]=0,nt[p]=0,nt[u]=w>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(Bt/R),d.push(1-ht/P),K+=1}}for(let ht=0;ht<P;ht++)for(let mt=0;mt<R;mt++){let Bt=f+mt+X*ht,ie=f+mt+X*(ht+1),H=f+(mt+1)+X*(ht+1),Y=f+(mt+1)+X*ht;c.push(Bt,ie,Y),c.push(ie,H,Y),W+=6}o.addGroup(m,W,S),m+=W,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ke(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function qu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var Yu={clone:cs,merge:ke},Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends os{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ls=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new O,il=new Nt,sl=new Nt,Ge=class extends ls{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,il,sl),e.subVectors(sl,il)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zi=-90,$i=1,Ro=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Zi,$i,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Zi,$i,t,e);r.layers=this.layers,this.add(r);let a=new Ge(Zi,$i,t,e);a.layers=this.layers,this.add(a);let o=new Ge(Zi,$i,t,e);o.layers=this.layers,this.add(o);let c=new Ge(Zi,$i,t,e);c.layers=this.layers,this.add(c);let l=new Ge(Zi,$i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tr=class extends sn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:is,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Co=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:ai});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===$e&&(e.minFilter=xe),new Ro(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},La=new O,Ju=new O,Ku=new Ut,kn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=La.subVectors(n,e).cross(Ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(La),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ku.getNormalMatrix(t),s=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new Ls,cr=new O,Ar=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],m=s[8],g=s[9],v=s[10],p=s[11],u=s[12],M=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,p-m,y-u).normalize(),n[1].setComponents(c+r,f+l,p+m,y+u).normalize(),n[2].setComponents(c+a,f+h,p+g,y+M).normalize(),n[3].setComponents(c-a,f-h,p-g,y-M).normalize(),n[4].setComponents(c-o,f-d,p-v,y-b).normalize(),e===Gn)n[5].setComponents(c+o,f+d,p+v,y+b).normalize();else if(e===_r)n[5].setComponents(o,d,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cr.x=s.normal.x>0?t.max.x:t.min.x,cr.y=s.normal.y>0?t.max.y:t.min.y,cr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ql(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qu(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){let g=d[f],v=d[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){let v=d[m];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var hs=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,m=[],g=[],v=[],p=[];for(let u=0;u<h;u++){let M=u*f-a;for(let b=0;b<l;b++){let y=b*d-r;g.push(y,-M,0),v.push(0,0,1),p.push(b/o),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let M=0;M<o;M++){let b=M+l*u,y=M+l*(u+1),C=M+1+l*(u+1),w=M+1+l*u;m.push(b,y,w),m.push(y,C,w)}this.setIndex(m),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,df=`#ifdef USE_IRIDESCENCE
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
#endif`,pf=`#ifdef USE_BUMPMAP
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sf=`#define PI 3.141592653589793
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
} // validated`,Ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Df=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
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
}`,Hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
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
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kf=`PhysicalMaterial material;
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
#endif`,Qf=`struct PhysicalMaterial {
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
}`,jf=`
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
#endif`,td=`#if defined( RE_IndirectDiffuse )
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
#endif`,ed=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,id=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ad=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,od=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ld=`#if defined( USE_POINTS_UV )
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
#endif`,hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,md=`#ifdef USE_MORPHTARGETS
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
#endif`,gd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bd=`#ifdef USE_NORMALMAP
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
#endif`,Sd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ed=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ad=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Id=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ld=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ud=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Od=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bd=`float getShadowMask() {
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
}`,zd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kd=`#ifdef USE_SKINNING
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
#endif`,Vd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hd=`#ifdef USE_SKINNING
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
#endif`,Gd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yd=`#ifdef USE_TRANSMISSION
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
#endif`,Zd=`#ifdef USE_TRANSMISSION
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
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`#include <common>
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
}`,ap=`#if DEPTH_PACKING == 3200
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
}`,op=`#define DISTANCE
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
}`,cp=`#define DISTANCE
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`uniform float scale;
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
}`,fp=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define LAMBERT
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
}`,vp=`#define MATCAP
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
}`,xp=`#define MATCAP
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
}`,_p=`#define NORMAL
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
}`,yp=`#define NORMAL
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
}`,Mp=`#define PHONG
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
}`,bp=`#define PHONG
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
}`,Sp=`#define STANDARD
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
}`,Ep=`#define STANDARD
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
}`,wp=`#define TOON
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
}`,Tp=`#define TOON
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
}`,Ap=`uniform float size;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Pp=`uniform vec3 color;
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
}`,Ip=`uniform float rotation;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:ju,alphahash_pars_fragment:tf,alphamap_fragment:ef,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:rf,aomap_fragment:af,aomap_pars_fragment:of,batching_pars_vertex:cf,batching_vertex:lf,begin_vertex:hf,beginnormal_vertex:uf,bsdfs:ff,iridescence_fragment:df,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:xf,color_fragment:_f,color_pars_fragment:yf,color_pars_vertex:Mf,color_vertex:bf,common:Sf,cube_uv_reflection_fragment:Ef,defaultnormal_vertex:wf,displacementmap_pars_vertex:Tf,displacementmap_vertex:Af,emissivemap_fragment:Rf,emissivemap_pars_fragment:Cf,colorspace_fragment:Pf,colorspace_pars_fragment:If,envmap_fragment:Df,envmap_common_pars_fragment:Lf,envmap_pars_fragment:Uf,envmap_pars_vertex:Nf,envmap_physical_pars_fragment:qf,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:kf,gradientmap_pars_fragment:Vf,lightmap_pars_fragment:Hf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:Wf,lights_pars_begin:Xf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Zf,lights_phong_fragment:$f,lights_phong_pars_fragment:Jf,lights_physical_fragment:Kf,lights_physical_pars_fragment:Qf,lights_fragment_begin:jf,lights_fragment_maps:td,lights_fragment_end:ed,logdepthbuf_fragment:nd,logdepthbuf_pars_fragment:id,logdepthbuf_pars_vertex:sd,logdepthbuf_vertex:rd,map_fragment:ad,map_pars_fragment:od,map_particle_fragment:cd,map_particle_pars_fragment:ld,metalnessmap_fragment:hd,metalnessmap_pars_fragment:ud,morphinstance_vertex:fd,morphcolor_vertex:dd,morphnormal_vertex:pd,morphtarget_pars_vertex:md,morphtarget_vertex:gd,normal_fragment_begin:vd,normal_fragment_maps:xd,normal_pars_fragment:_d,normal_pars_vertex:yd,normal_vertex:Md,normalmap_pars_fragment:bd,clearcoat_normal_fragment_begin:Sd,clearcoat_normal_fragment_maps:Ed,clearcoat_pars_fragment:wd,iridescence_pars_fragment:Td,opaque_fragment:Ad,packing:Rd,premultiplied_alpha_fragment:Cd,project_vertex:Pd,dithering_fragment:Id,dithering_pars_fragment:Dd,roughnessmap_fragment:Ld,roughnessmap_pars_fragment:Ud,shadowmap_pars_fragment:Nd,shadowmap_pars_vertex:Fd,shadowmap_vertex:Od,shadowmask_pars_fragment:Bd,skinbase_vertex:zd,skinning_pars_vertex:kd,skinning_vertex:Vd,skinnormal_vertex:Hd,specularmap_fragment:Gd,specularmap_pars_fragment:Wd,tonemapping_fragment:Xd,tonemapping_pars_fragment:qd,transmission_fragment:Yd,transmission_pars_fragment:Zd,uv_pars_fragment:$d,uv_pars_vertex:Jd,uv_vertex:Kd,worldpos_vertex:Qd,background_vert:jd,background_frag:tp,backgroundCube_vert:ep,backgroundCube_frag:np,cube_vert:ip,cube_frag:sp,depth_vert:rp,depth_frag:ap,distanceRGBA_vert:op,distanceRGBA_frag:cp,equirect_vert:lp,equirect_frag:hp,linedashed_vert:up,linedashed_frag:fp,meshbasic_vert:dp,meshbasic_frag:pp,meshlambert_vert:mp,meshlambert_frag:gp,meshmatcap_vert:vp,meshmatcap_frag:xp,meshnormal_vert:_p,meshnormal_frag:yp,meshphong_vert:Mp,meshphong_frag:bp,meshphysical_vert:Sp,meshphysical_frag:Ep,meshtoon_vert:wp,meshtoon_frag:Tp,points_vert:Ap,points_frag:Rp,shadow_vert:Cp,shadow_frag:Pp,sprite_vert:Ip,sprite_frag:Dp},st={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Rn={basic:{uniforms:ke([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:ke([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:ke([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:ke([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:ke([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:ke([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:ke([st.points,st.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:ke([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:ke([st.common,st.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:ke([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:ke([st.sprite,st.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:ke([st.common,st.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:ke([st.lights,st.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Rn.physical={uniforms:ke([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var lr={r:0,b:0,g:0},Mi=new Xe,Lp=new At;function Up(i,t,e,n,s,r,a){let o=new Qt(0),c=r===!0?0:1,l,h,d=null,f=0,m=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function v(M){let b=!1,y=g(M);y===null?u(o,c):y&&y.isColor&&(u(y,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,b){let y=g(b);y&&(y.isCubeTexture||y.mapping===Dr)?(h===void 0&&(h=new jt(new Us(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:cs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(b.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(Mi)),h.material.toneMapped=Xt.getTransfer(y.colorSpace)!==oe,(d!==y||f!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new jt(new hs(2,2),new Ae({name:"BackgroundMaterial",uniforms:cs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(y.colorSpace)!==oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function u(M,b){M.getRGB(lr,Xl(i)),n.buffers.color.setClear(lr.r,lr.g,lr.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),c=b,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,u(o,c)},render:v,addToRenderList:p}}function Np(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(x,T,D,I,B){let X=!1,k=d(I,D,T);r!==k&&(r=k,l(r.object)),X=m(x,I,D,B),X&&g(x,I,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(x,T,D,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,T,D){let I=D.wireframe===!0,B=n[x.id];B===void 0&&(B={},n[x.id]=B);let X=B[T.id];X===void 0&&(X={},B[T.id]=X);let k=X[I];return k===void 0&&(k=f(c()),X[I]=k),k}function f(x){let T=[],D=[],I=[];for(let B=0;B<e;B++)T[B]=0,D[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:I,object:x,attributes:{},index:null}}function m(x,T,D,I){let B=r.attributes,X=T.attributes,k=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let ht=B[W],mt=X[W];if(mt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(mt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(mt=x.instanceColor)),ht===void 0||ht.attribute!==mt||mt&&ht.data!==mt.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function g(x,T,D,I){let B={},X=T.attributes,k=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let ht=X[W];ht===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(ht=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(ht=x.instanceColor));let mt={};mt.attribute=ht,ht&&ht.data&&(mt.data=ht.data),B[W]=mt,k++}r.attributes=B,r.attributesNum=k,r.index=I}function v(){let x=r.newAttributes;for(let T=0,D=x.length;T<D;T++)x[T]=0}function p(x){u(x,0)}function u(x,T){let D=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;D[x]=1,I[x]===0&&(i.enableVertexAttribArray(x),I[x]=1),B[x]!==T&&(i.vertexAttribDivisor(x,T),B[x]=T)}function M(){let x=r.newAttributes,T=r.enabledAttributes;for(let D=0,I=T.length;D<I;D++)T[D]!==x[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function b(x,T,D,I,B,X,k){k===!0?i.vertexAttribIPointer(x,T,D,B,X):i.vertexAttribPointer(x,T,D,I,B,X)}function y(x,T,D,I){v();let B=I.attributes,X=D.getAttributes(),k=T.defaultAttributeValues;for(let K in X){let W=X[K];if(W.location>=0){let nt=B[K];if(nt===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor)),nt!==void 0){let ht=nt.normalized,mt=nt.itemSize,Bt=t.get(nt);if(Bt===void 0)continue;let ie=Bt.buffer,H=Bt.type,Y=Bt.bytesPerElement,it=H===i.INT||H===i.UNSIGNED_INT||nt.gpuType===Ko;if(nt.isInterleavedBufferAttribute){let j=nt.data,bt=j.stride,wt=nt.offset;if(j.isInstancedInterleavedBuffer){for(let Rt=0;Rt<W.locationSize;Rt++)u(W.location+Rt,j.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)p(W.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Rt=0;Rt<W.locationSize;Rt++)b(W.location+Rt,mt/W.locationSize,H,ht,bt*Y,(wt+mt/W.locationSize*Rt)*Y,it)}else{if(nt.isInstancedBufferAttribute){for(let j=0;j<W.locationSize;j++)u(W.location+j,nt.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let j=0;j<W.locationSize;j++)p(W.location+j);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let j=0;j<W.locationSize;j++)b(W.location+j,mt/W.locationSize,H,ht,mt*Y,mt/W.locationSize*j*Y,it)}}else if(k!==void 0){let ht=k[K];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(W.location,ht);break;case 3:i.vertexAttrib3fv(W.location,ht);break;case 4:i.vertexAttrib4fv(W.location,ht);break;default:i.vertexAttrib1fv(W.location,ht)}}}}M()}function C(){P();for(let x in n){let T=n[x];for(let D in T){let I=T[D];for(let B in I)h(I[B].object),delete I[B];delete T[D]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;let T=n[x.id];for(let D in T){let I=T[D];for(let B in I)h(I[B].object),delete I[B];delete T[D]}delete n[x.id]}function R(x){for(let T in n){let D=n[T];if(D[x.id]===void 0)continue;let I=D[x.id];for(let B in I)h(I[B].object),delete I[B];delete D[x.id]}}function P(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function Fp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function c(l,h,d,f){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Op(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==ye&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Te&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Hn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:w}}function Bp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let M=r?0:n,b=M*4,y=u.clippingState||null;c.value=y,y=h(g,f,b,m);for(let C=0;C!==b;++C)y[C]=e[C];u.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let u=m+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<u)&&(p=new Float32Array(u));for(let b=0,y=m;b!==v;++b,y+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function zp(i){let t=new WeakMap;function e(a,o){return o===Ya?a.mapping=is:o===Za&&(a.mapping=ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ya||o===Za)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Co(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var us=class extends ls{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ki=4,rl=[.125,.215,.35,.446,.526,.582],Ti=20,Ua=new us,al=new Qt,Na=null,Fa=0,Oa=0,Ba=!1,Si=(1+Math.sqrt(5))/2,Ji=1/Si,ol=[new O(-Si,Ji,0),new O(Si,Ji,0),new O(-Ji,0,Si),new O(Ji,0,Si),new O(0,Si,-Ji),new O(0,Si,Ji),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Rr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Na,Fa,Oa),this._renderer.xr.enabled=Ba,t.scissorTest=!1,hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xe,minFilter:xe,generateMipmaps:!1,type:un,format:ye,colorSpace:hi,depthBuffer:!1},s=cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kp(r)),this._blurMaterial=Vp(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Ua)}_sceneToCubeUV(t,e,n,s){let o=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(al),h.toneMapping=Cn,h.autoClear=!1;let m=new Sr({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new jt(new Us,m),v=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(al),v=!0);for(let u=0;u<6;u++){let M=u%3;M===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):M===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));let b=this._cubeSize;hr(s,M*b,u>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;hr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ua)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ol[(s-r-1)%ol.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new jt(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ti-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):Ti;p>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ti}`);let u=[],M=0;for(let R=0;R<Ti;++R){let P=R/v,S=Math.exp(-P*P/2);u.push(S),R===0?M+=S:R<p&&(M+=2*S)}for(let R=0;R<u.length;R++)u[R]=u[R]/M;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let y=this._sizeLods[s],C=3*y*(s>b-Ki?s-b+Ki:0),w=4*(this._cubeSize-y);hr(e,C,w,3*y,2*y),c.setRenderTarget(e),c.render(d,Ua)}};function kp(i){let t=[],e=[],n=[],s=i,r=i-Ki+1+rl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ki?c=rl[a-i+Ki-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,v=3,p=2,u=1,M=new Float32Array(v*g*m),b=new Float32Array(p*g*m),y=new Float32Array(u*g*m);for(let w=0;w<m;w++){let R=w%3*2/3-1,P=w>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];M.set(S,v*g*w),b.set(f,p*g*w);let x=[w,w,w,w,w,w];y.set(x,u*g*w)}let C=new Be;C.setAttribute("position",new te(M,v)),C.setAttribute("uv",new te(b,p)),C.setAttribute("faceIndex",new te(y,u)),t.push(C),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cl(i,t,e){let n=new Je(i,t,e);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vp(i,t,e){let n=new Float32Array(Ti),s=new O(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ic(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function ll(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function hl(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function ic(){return`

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
	`}function Hp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ya||c===Za,h=c===is||c===ss;if(l||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Rr(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Rr(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Gp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&As("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wp(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let p=0,u=v.length;p<u;p++)t.remove(v[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let v=m[g];for(let p=0,u=v.length;p<u;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(d){let f=[],m=d.index,g=d.attributes.position,v=0;if(m!==null){let M=m.array;v=m.version;for(let b=0,y=M.length;b<y;b+=3){let C=M[b+0],w=M[b+1],R=M[b+2];f.push(C,w,w,R,R,C)}}else if(g!==void 0){let M=g.array;v=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let C=b+0,w=b+1,R=b+2;f.push(C,w,w,R,R,C)}}else return;let p=new(Hl(f)?wr:Er)(f,1);p.version=v;let u=r.get(d);u&&t.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Xp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function l(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];e.update(p,n,1)}function d(f,m,g,v){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)l(f[u]/a,m[u],v[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,v,0,g);let u=0;for(let M=0;M<g;M++)u+=m[M]*v[M];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function qp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yp(i,t,e){let n=new WeakMap,s=new Yt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;m===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*C*4*d),R=new ci(w,y,C,d);R.type=Hn,R.needsUpdate=!0;let P=b*4;for(let x=0;x<d;x++){let T=p[x],D=u[x],I=M[x],B=y*C*4*x;for(let X=0;X<T.count;X++){let k=X*P;m===!0&&(s.fromBufferAttribute(T,X),w[B+k+0]=s.x,w[B+k+1]=s.y,w[B+k+2]=s.z,w[B+k+3]=0),g===!0&&(s.fromBufferAttribute(D,X),w[B+k+4]=s.x,w[B+k+5]=s.y,w[B+k+6]=s.z,w[B+k+7]=0),v===!0&&(s.fromBufferAttribute(I,X),w[B+k+8]=s.x,w[B+k+9]=s.y,w[B+k+10]=s.z,w[B+k+11]=I.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new Nt(y,C)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Zp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var qn=class extends sn{constructor(t,e,n,s,r,a,o,c,l,h=ji){if(h!==ji&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ji&&(n=hn),n===void 0&&h===as&&(n=rs),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=c!==void 0?c:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yl=new sn,ul=new qn(1,1),Zl=new ci,$l=new Ds,Jl=new Tr,fl=[],dl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fl[s];if(r===void 0&&(r=new Float32Array(s),fl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nr(i,t){let e=dl[t];e===void 0&&(e=new Int32Array(t),dl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $p(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function jp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),Ce(e,n)}}function tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;ml.set(n),i.uniformMatrix3fv(this.addr,!1,ml),Ce(e,n)}}function em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;pl.set(n),i.uniformMatrix4fv(this.addr,!1,pl),Ce(e,n)}}function nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ul.compareFunction=Vl,r=ul):r=Yl,e.setTexture2D(t||r,s)}function um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$l,s)}function fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jl,s)}function dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zl,s)}function pm(i){switch(i){case 5126:return $p;case 35664:return Jp;case 35665:return Kp;case 35666:return Qp;case 35674:return jp;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return am;case 36294:return om;case 36295:return cm;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return dm}}function mm(i,t){i.uniform1fv(this.addr,t)}function gm(i,t){let e=ds(t,this.size,2);i.uniform2fv(this.addr,e)}function vm(i,t){let e=ds(t,this.size,3);i.uniform3fv(this.addr,e)}function xm(i,t){let e=ds(t,this.size,4);i.uniform4fv(this.addr,e)}function _m(i,t){let e=ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ym(i,t){let e=ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mm(i,t){let e=ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bm(i,t){i.uniform1iv(this.addr,t)}function Sm(i,t){i.uniform2iv(this.addr,t)}function Em(i,t){i.uniform3iv(this.addr,t)}function wm(i,t){i.uniform4iv(this.addr,t)}function Tm(i,t){i.uniform1uiv(this.addr,t)}function Am(i,t){i.uniform2uiv(this.addr,t)}function Rm(i,t){i.uniform3uiv(this.addr,t)}function Cm(i,t){i.uniform4uiv(this.addr,t)}function Pm(i,t,e){let n=this.cache,s=t.length,r=Nr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Yl,r[a])}function Im(i,t,e){let n=this.cache,s=t.length,r=Nr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$l,r[a])}function Dm(i,t,e){let n=this.cache,s=t.length,r=Nr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Jl,r[a])}function Lm(i,t,e){let n=this.cache,s=t.length,r=Nr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zl,r[a])}function Um(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return vm;case 35666:return xm;case 35674:return _m;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return Sm;case 35668:case 35672:return Em;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Lm}}var Po=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pm(e.type)}},Io=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Um(e.type)}},Do=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},za=/(\w+)(\])?(\[|\.)?/g;function vl(i,t){i.seq.push(t),i.map[t.id]=t}function Nm(i,t,e){let n=i.name,s=n.length;for(za.lastIndex=0;;){let r=za.exec(n),a=za.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){vl(e,l===void 0?new Po(o,i,t):new Io(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Do(o),vl(e,d)),e=d}}}var es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Nm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fm=37297,Om=0;function Bm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _l=new Ut;function zm(i){Xt._getMatrix(_l,Xt.workingColorSpace,i);let t=`mat3( ${_l.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case Ur:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Bm(i.getShaderSource(t),a)}else return s}function km(i,t){let e=zm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vm(i,t){let e;switch(t){case ou:e="Linear";break;case cu:e="Reinhard";break;case lu:e="Cineon";break;case hu:e="ACESFilmic";break;case fu:e="AgX";break;case du:e="Neutral";break;case uu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ur=new O;function Hm(){Xt.getLuminanceCoefficients(ur);let i=ur.x.toFixed(4),t=ur.y.toFixed(4),e=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Wm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rs(i){return i!==""}function Ml(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lo(i){return i.replace(qm,Zm)}var Ym=new Map;function Zm(i,t){let e=Ot[t];if(e===void 0){let n=Ym.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lo(e)}var $m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sl(i){return i.replace($m,Jm)}function Jm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function El(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Km(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case Dr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ss&&(t="ENVMAP_MODE_REFRACTION"),t}function tg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pl:t="ENVMAP_BLENDING_MULTIPLY";break;case ru:t="ENVMAP_BLENDING_MIX";break;case au:t="ENVMAP_BLENDING_ADD";break}return t}function eg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ng(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Km(e),l=Qm(e),h=jm(e),d=tg(e),f=eg(e),m=Gm(e),g=Wm(r),v=s.createProgram(),p,u,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),u.length>0&&(u+=`
`)):(p=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),u=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Cn?Vm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Hm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=Lo(a),a=Ml(a,e),a=bl(a,e),o=Lo(o),o=Ml(o,e),o=bl(o,e),a=Sl(a),o=Sl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=M+p+a,y=M+u+o,C=xl(s,s.VERTEX_SHADER,b),w=xl(s,s.FRAGMENT_SHADER,y);s.attachShader(v,C),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v).trim(),I=s.getShaderInfoLog(C).trim(),B=s.getShaderInfoLog(w).trim(),X=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,w);else{let K=yl(s,C,"vertex"),W=yl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+K+`
`+W)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||B==="")&&(k=!1);k&&(T.diagnostics={runnable:X,programLog:D,vertexShader:{log:I,prefix:p},fragmentShader:{log:B,prefix:u}})}s.deleteShader(C),s.deleteShader(w),P=new es(s,v),S=Xm(s,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Fm)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Om++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=w,this}var ig=0,Uo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new No(t),e.set(t,n)),n}},No=class{constructor(t){this.id=ig++,this.code=t,this.usedTimes=0}};function sg(i,t,e,n,s,r,a){let o=new br,c=new Uo,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,x,T,D,I){let B=D.fog,X=I.geometry,k=S.isMeshStandardMaterial?D.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),W=K&&K.mapping===Dr?K.image.height:null,nt=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,mt=ht!==void 0?ht.length:0,Bt=0;X.morphAttributes.position!==void 0&&(Bt=1),X.morphAttributes.normal!==void 0&&(Bt=2),X.morphAttributes.color!==void 0&&(Bt=3);let ie,H,Y,it;if(nt){let re=Rn[nt];ie=re.vertexShader,H=re.fragmentShader}else ie=S.vertexShader,H=S.fragmentShader,c.update(S),Y=c.getVertexShaderID(S),it=c.getFragmentShaderID(S);let j=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),wt=I.isInstancedMesh===!0,Rt=I.isBatchedMesh===!0,se=!!S.map,zt=!!S.matcap,_e=!!K,F=!!S.aoMap,on=!!S.lightMap,Vt=!!S.bumpMap,Ht=!!S.normalMap,Et=!!S.displacementMap,fe=!!S.emissiveMap,St=!!S.metalnessMap,A=!!S.roughnessMap,_=S.anisotropy>0,z=S.clearcoat>0,$=S.dispersion>0,Q=S.iridescence>0,Z=S.sheen>0,yt=S.transmission>0,ot=_&&!!S.anisotropyMap,ft=z&&!!S.clearcoatMap,Wt=z&&!!S.clearcoatNormalMap,tt=z&&!!S.clearcoatRoughnessMap,dt=Q&&!!S.iridescenceMap,Tt=Q&&!!S.iridescenceThicknessMap,Pt=Z&&!!S.sheenColorMap,pt=Z&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Ft=!!S.specularColorMap,le=!!S.specularIntensityMap,L=yt&&!!S.transmissionMap,at=yt&&!!S.thicknessMap,q=!!S.gradientMap,J=!!S.alphaMap,ut=S.alphaTest>0,ct=!!S.alphaHash,Dt=!!S.extensions,ve=Cn;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Ne={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:ie,fragmentShader:H,defines:S.defines,customVertexShaderID:Y,customFragmentShaderID:it,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Rt,batchingColor:Rt&&I._colorsTexture!==null,instancing:wt,instancingColor:wt&&I.instanceColor!==null,instancingMorph:wt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:hi,alphaToCoverage:!!S.alphaToCoverage,map:se,matcap:zt,envMap:_e,envMapMode:_e&&K.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:on,bumpMap:Vt,normalMap:Ht,displacementMap:f&&Et,emissiveMap:fe,normalMapObjectSpace:Ht&&S.normalMapType===xu,normalMapTangentSpace:Ht&&S.normalMapType===vu,metalnessMap:St,roughnessMap:A,anisotropy:_,anisotropyMap:ot,clearcoat:z,clearcoatMap:ft,clearcoatNormalMap:Wt,clearcoatRoughnessMap:tt,dispersion:$,iridescence:Q,iridescenceMap:dt,iridescenceThicknessMap:Tt,sheen:Z,sheenColorMap:Pt,sheenRoughnessMap:pt,specularMap:Gt,specularColorMap:Ft,specularIntensityMap:le,transmission:yt,transmissionMap:L,thicknessMap:at,gradientMap:q,opaque:S.transparent===!1&&S.blending===Qi&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:ct,combine:S.combine,mapUv:se&&v(S.map.channel),aoMapUv:F&&v(S.aoMap.channel),lightMapUv:on&&v(S.lightMap.channel),bumpMapUv:Vt&&v(S.bumpMap.channel),normalMapUv:Ht&&v(S.normalMap.channel),displacementMapUv:Et&&v(S.displacementMap.channel),emissiveMapUv:fe&&v(S.emissiveMap.channel),metalnessMapUv:St&&v(S.metalnessMap.channel),roughnessMapUv:A&&v(S.roughnessMap.channel),anisotropyMapUv:ot&&v(S.anisotropyMap.channel),clearcoatMapUv:ft&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(S.sheenRoughnessMap.channel),specularMapUv:Gt&&v(S.specularMap.channel),specularColorMapUv:Ft&&v(S.specularColorMap.channel),specularIntensityMapUv:le&&v(S.specularIntensityMap.channel),transmissionMapUv:L&&v(S.transmissionMap.channel),thicknessMapUv:at&&v(S.thicknessMap.channel),alphaMapUv:J&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ht||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!X.attributes.uv&&(se||J),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:bt,skinning:I.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Bt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:se&&S.map.isVideoTexture===!0&&Xt.getTransfer(S.map.colorSpace)===oe,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(S.emissiveMap.colorSpace)===oe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ae,flipSided:S.side===De,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Dt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&S.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function u(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let T in S.defines)x.push(T),x.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(M(x,S),b(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let x=g[S.type],T;if(x){let D=Rn[x];T=Yu.clone(D.uniforms)}else T=S.uniforms;return T}function C(S,x){let T;for(let D=0,I=h.length;D<I;D++){let B=h[D];if(B.cacheKey===x){T=B,++T.usedTimes;break}}return T===void 0&&(T=new ng(i,x,S,r),h.push(T)),T}function w(S){if(--S.usedTimes===0){let x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:y,acquireProgram:C,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:P}}function rg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ag(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,m,g,v,p){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=v,u.group=p),t++,u}function o(d,f,m,g,v,p){let u=a(d,f,m,g,v,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(d,f,m,g,v,p){let u=a(d,f,m,g,v,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||ag),n.length>1&&n.sort(f||wl),s.length>1&&s.sort(f||wl)}function h(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function og(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Tl,i.set(n,[a])):s>=r.length?(a=new Tl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Qt};break;case"SpotLight":e={position:new O,direction:new O,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function lg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hg=0;function ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fg(i){let t=new cg,e=lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new At,a=new At;function o(l){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,v=0,p=0,u=0,M=0,b=0,y=0,C=0,w=0,R=0;l.sort(ug);for(let S=0,x=l.length;S<x;S++){let T=l[S],D=T.color,I=T.intensity,B=T.distance,X=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=D.r*I,d+=D.g*I,f+=D.b*I;else if(T.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(T.sh.coefficients[k],I);R++}else if(T.isDirectionalLight){let k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let K=T.shadow,W=e.get(T);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=T.shadow.matrix,M++}n.directional[m]=k,m++}else if(T.isSpotLight){let k=t.get(T);k.position.setFromMatrixPosition(T.matrixWorld),k.color.copy(D).multiplyScalar(I),k.distance=B,k.coneCos=Math.cos(T.angle),k.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),k.decay=T.decay,n.spot[v]=k;let K=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,K.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[v]=K.matrix,T.castShadow){let W=e.get(T);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=X,y++}v++}else if(T.isRectAreaLight){let k=t.get(T);k.color.copy(D).multiplyScalar(I),k.halfWidth.set(T.width*.5,0,0),k.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=k,p++}else if(T.isPointLight){let k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),k.distance=T.distance,k.decay=T.decay,T.castShadow){let K=T.shadow,W=e.get(T);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=T.shadow.matrix,b++}n.point[g]=k,g++}else if(T.isHemisphereLight){let k=t.get(T);k.skyColor.copy(T.color).multiplyScalar(I),k.groundColor.copy(T.groundColor).multiplyScalar(I),n.hemi[u]=k,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==u||P.numDirectionalShadows!==M||P.numPointShadows!==b||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=u,P.numDirectionalShadows=M,P.numPointShadows=b,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=R,n.version=hg++)}function c(l,h){let d=0,f=0,m=0,g=0,v=0,p=h.matrixWorldInverse;for(let u=0,M=l.length;u<M;u++){let b=l[u];if(b.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(b.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function Al(i){let t=new fg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function dg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Al(i),t.set(s,[o])):r>=a.length?(o=new Al(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fo=class extends os{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends os{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
}`;function gg(i,t,e){let n=new Ar,s=new Nt,r=new Nt,a=new Yt,o=new Fo({depthPacking:gu}),c=new Oo,l={},h=e.maxTextureSize,d={[nn]:De,[De]:nn,[ae]:ae},f=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new jt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl;let u=this.type;this.render=function(w,R,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),x=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ai),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=u!==zn&&this.type===zn,B=u===zn&&this.type!==zn;for(let X=0,k=w.length;X<k;X++){let K=w[X],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let nt=W.getFrameExtents();if(s.multiply(nt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,W.mapSize.y=r.y)),W.map===null||I===!0||B===!0){let mt=this.type!==zn?{minFilter:We,magFilter:We}:{};W.map!==null&&W.map.dispose(),W.map=new Je(s.x,s.y,mt),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ht=W.getViewportCount();for(let mt=0;mt<ht;mt++){let Bt=W.getViewport(mt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),D.viewport(a),W.updateMatrices(K,mt),n=W.getFrustum(),y(R,P,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===zn&&M(W,P),W.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(S,x,T)};function M(w,R){let P=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Je(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,P,m,v,null)}function b(w,R,P,S){let x=null,T=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)x=T;else if(x=P.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let D=x.uuid,I=R.uuid,B=l[D];B===void 0&&(B={},l[D]=B);let X=B[I];X===void 0&&(X=x.clone(),B[I]=X,R.addEventListener("dispose",C)),x=X}if(x.visible=R.visible,x.wireframe=R.wireframe,S===zn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:d[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let D=i.properties.get(x);D.light=P}return x}function y(w,R,P,S,x){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===zn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let I=t.update(w),B=w.material;if(Array.isArray(B)){let X=I.groups;for(let k=0,K=X.length;k<K;k++){let W=X[k],nt=B[W.materialIndex];if(nt&&nt.visible){let ht=b(w,nt,S,x);w.onBeforeShadow(i,w,R,P,I,ht,W),i.renderBufferDirect(P,null,I,ht,w,W),w.onAfterShadow(i,w,R,P,I,ht,W)}}}else if(B.visible){let X=b(w,B,S,x);w.onBeforeShadow(i,w,R,P,I,X,null),i.renderBufferDirect(P,null,I,X,w,null),w.onAfterShadow(i,w,R,P,I,X,null)}}let D=w.children;for(let I=0,B=D.length;I<B;I++)y(D[I],R,P,S,x)}function C(w){w.target.removeEventListener("dispose",C);for(let P in l){let S=l[P],x=w.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}var vg={[ka]:Va,[Ha]:Xa,[Ga]:qa,[ns]:Wa,[Va]:ka,[Xa]:Ha,[qa]:Ga,[Wa]:ns};function xg(i,t){function e(){let L=!1,at=new Yt,q=null,J=new Yt(0,0,0,0);return{setMask:function(ut){q!==ut&&!L&&(i.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){L=ut},setClear:function(ut,ct,Dt,ve,Ne){Ne===!0&&(ut*=ve,ct*=ve,Dt*=ve),at.set(ut,ct,Dt,ve),J.equals(at)===!1&&(i.clearColor(ut,ct,Dt,ve),J.copy(at))},reset:function(){L=!1,q=null,J.set(-1,0,0,0)}}}function n(){let L=!1,at=!1,q=null,J=null,ut=null;return{setReversed:function(ct){if(at!==ct){let Dt=t.get("EXT_clip_control");at?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);let ve=ut;ut=null,this.setClear(ve)}at=ct},getReversed:function(){return at},setTest:function(ct){ct?j(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(ct){q!==ct&&!L&&(i.depthMask(ct),q=ct)},setFunc:function(ct){if(at&&(ct=vg[ct]),J!==ct){switch(ct){case ka:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ct}},setLocked:function(ct){L=ct},setClear:function(ct){ut!==ct&&(at&&(ct=1-ct),i.clearDepth(ct),ut=ct)},reset:function(){L=!1,q=null,J=null,ut=null,at=!1}}}function s(){let L=!1,at=null,q=null,J=null,ut=null,ct=null,Dt=null,ve=null,Ne=null;return{setTest:function(re){L||(re?j(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(re){at!==re&&!L&&(i.stencilMask(re),at=re)},setFunc:function(re,gn,Dn){(q!==re||J!==gn||ut!==Dn)&&(i.stencilFunc(re,gn,Dn),q=re,J=gn,ut=Dn)},setOp:function(re,gn,Dn){(ct!==re||Dt!==gn||ve!==Dn)&&(i.stencilOp(re,gn,Dn),ct=re,Dt=gn,ve=Dn)},setLocked:function(re){L=re},setClear:function(re){Ne!==re&&(i.clearStencil(re),Ne=re)},reset:function(){L=!1,at=null,q=null,J=null,ut=null,ct=null,Dt=null,ve=null,Ne=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,u=null,M=null,b=null,y=null,C=null,w=null,R=new Qt(0,0,0),P=0,S=!1,x=null,T=null,D=null,I=null,B=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=K>=2);let nt=null,ht={},mt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),ie=new Yt().fromArray(mt),H=new Yt().fromArray(Bt);function Y(L,at,q,J){let ut=new Uint8Array(4),ct=i.createTexture();i.bindTexture(L,ct),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<q;Dt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(at+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return ct}let it={};it[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(ns),Vt(!1),Ht(Cc),j(i.CULL_FACE),F(ai);function j(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function bt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function wt(L,at){return d[L]!==at?(i.bindFramebuffer(L,at),d[L]=at,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=at),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Rt(L,at){let q=m,J=!1;if(L){q=f.get(at),q===void 0&&(q=[],f.set(at,q));let ut=L.textures;if(q.length!==ut.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Dt=ut.length;ct<Dt;ct++)q[ct]=i.COLOR_ATTACHMENT0+ct;q.length=ut.length,J=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,J=!0);J&&i.drawBuffers(q)}function se(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let zt={[Ei]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};zt[qh]=i.MIN,zt[Yh]=i.MAX;let _e={[Ns]:i.ZERO,[Tn]:i.ONE,[Zh]:i.SRC_COLOR,[Ps]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[Qh]:i.DST_COLOR,[Jh]:i.DST_ALPHA,[$h]:i.ONE_MINUS_SRC_COLOR,[bn]:i.ONE_MINUS_SRC_ALPHA,[jh]:i.ONE_MINUS_DST_COLOR,[Kh]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[nu]:i.ONE_MINUS_CONSTANT_COLOR,[iu]:i.CONSTANT_ALPHA,[su]:i.ONE_MINUS_CONSTANT_ALPHA};function F(L,at,q,J,ut,ct,Dt,ve,Ne,re){if(L===ai){v===!0&&(bt(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),L!==$n){if(L!==p||re!==S){if((u!==Ei||y!==Ei)&&(i.blendEquation(i.FUNC_ADD),u=Ei,y=Ei),re)switch(L){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,b=null,C=null,w=null,R.set(0,0,0),P=0,p=L,S=re}return}ut=ut||at,ct=ct||q,Dt=Dt||J,(at!==u||ut!==y)&&(i.blendEquationSeparate(zt[at],zt[ut]),u=at,y=ut),(q!==M||J!==b||ct!==C||Dt!==w)&&(i.blendFuncSeparate(_e[q],_e[J],_e[ct],_e[Dt]),M=q,b=J,C=ct,w=Dt),(ve.equals(R)===!1||Ne!==P)&&(i.blendColor(ve.r,ve.g,ve.b,Ne),R.copy(ve),P=Ne),p=L,S=!1}function on(L,at){L.side===ae?bt(i.CULL_FACE):j(i.CULL_FACE);let q=L.side===De;at&&(q=!q),Vt(q),L.blending===Qi&&L.transparent===!1?F(ai):F(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(L){x!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),x=L)}function Ht(L){L!==Vh?(j(i.CULL_FACE),L!==T&&(L===Cc?i.cullFace(i.BACK):L===Hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),T=L}function Et(L){L!==D&&(k&&i.lineWidth(L),D=L)}function fe(L,at,q){L?(j(i.POLYGON_OFFSET_FILL),(I!==at||B!==q)&&(i.polygonOffset(at,q),I=at,B=q)):bt(i.POLYGON_OFFSET_FILL)}function St(L){L?j(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function A(L){L===void 0&&(L=i.TEXTURE0+X-1),nt!==L&&(i.activeTexture(L),nt=L)}function _(L,at,q){q===void 0&&(nt===null?q=i.TEXTURE0+X-1:q=nt);let J=ht[q];J===void 0&&(J={type:void 0,texture:void 0},ht[q]=J),(J.type!==L||J.texture!==at)&&(nt!==q&&(i.activeTexture(q),nt=q),i.bindTexture(L,at||it[L]),J.type=L,J.texture=at)}function z(){let L=ht[nt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function yt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Wt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(L){ie.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ie.copy(L))}function pt(L){H.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),H.copy(L))}function Gt(L,at){let q=l.get(at);q===void 0&&(q=new WeakMap,l.set(at,q));let J=q.get(L);J===void 0&&(J=i.getUniformBlockIndex(at,L.name),q.set(L,J))}function Ft(L,at){let J=l.get(at).get(L);c.get(at)!==J&&(i.uniformBlockBinding(at,J,L.__bindingPointIndex),c.set(at,J))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},nt=null,ht={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,u=null,M=null,b=null,y=null,C=null,w=null,R=new Qt(0,0,0),P=0,S=!1,x=null,T=null,D=null,I=null,B=null,ie.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:bt,bindFramebuffer:wt,drawBuffers:Rt,useProgram:se,setBlending:F,setMaterial:on,setFlipSided:Vt,setCullFace:Ht,setLineWidth:Et,setPolygonOffset:fe,setScissorTest:St,activeTexture:A,bindTexture:_,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:dt,texImage3D:Tt,updateUBOMapping:Gt,uniformBlockBinding:Ft,texStorage2D:Wt,texStorage3D:tt,texSubImage2D:Z,texSubImage3D:yt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:Pt,viewport:pt,reset:le}}function Rl(i,t,e,n){let s=_g(n);switch(e){case Nl:return i*t;case Ol:return i*t;case Bl:return i*t*2;case Lr:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case zl:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case Fl:return i*t*3/s.components*s.byteLength;case ye:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case dr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:case ja:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vr:case xo:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kl:case yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mo:case bo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _g(i){switch(i){case Te:case Dl:return{byteLength:1,components:1};case Is:case Ll:case un:return{byteLength:2,components:1};case Qo:case jo:return{byteLength:2,components:4};case hn:case Ko:case Hn:return{byteLength:4,components:1};case Ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function yg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return m?new OffscreenCanvas(A,_):yr("canvas")}function v(A,_,z){let $=1,Q=St(A);if((Q.width>z||Q.height>z)&&($=z/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor($*Q.width),yt=Math.floor($*Q.height);d===void 0&&(d=g(Z,yt));let ot=_?g(Z,yt):d;return ot.width=Z,ot.height=yt,ot.getContext("2d").drawImage(A,0,0,Z,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+yt+")."),ot}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function p(A){return A.generateMipmaps}function u(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,_,z,$,Q=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=_;if(_===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),_===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),_===i.RGBA){let yt=Q?Ur:Xt.getTransfer($);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=yt===oe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(A,_){let z;return A?_===null||_===hn||_===rs?z=i.DEPTH24_STENCIL8:_===Hn?z=i.DEPTH32F_STENCIL8:_===Is&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===hn||_===rs?z=i.DEPTH_COMPONENT24:_===Hn?z=i.DEPTH_COMPONENT32F:_===Is&&(z=i.DEPTH_COMPONENT16),z}function C(A,_){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==We&&A.minFilter!==xe?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function w(A){let _=A.target;_.removeEventListener("dispose",w),P(_),_.isVideoTexture&&h.delete(_)}function R(A){let _=A.target;_.removeEventListener("dispose",R),x(_)}function P(A){let _=n.get(A);if(_.__webglInit===void 0)return;let z=A.source,$=f.get(z);if($){let Q=$[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(A),Object.keys($).length===0&&f.delete(z)}n.remove(A)}function S(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let z=A.source,$=f.get(z);delete $[_.__cacheKey],a.memory.textures--}function x(A){let _=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let Q=0;Q<_.__webglFramebuffer[$].length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[$][Q]);else i.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)i.deleteFramebuffer(_.__webglFramebuffer[$]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=A.textures;for(let $=0,Q=z.length;$<Q;$++){let Z=n.get(z[$]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(z[$])}n.remove(A)}let T=0;function D(){T=0}function I(){let A=T;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),T+=1,A}function B(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function X(A,_){let z=n.get(A);if(A.isVideoTexture&&Et(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(z,A,_);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function k(A,_){let z=n.get(A);if(A.version>0&&z.__version!==A.version){H(z,A,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function K(A,_){let z=n.get(A);if(A.version>0&&z.__version!==A.version){H(z,A,_);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function W(A,_){let z=n.get(A);if(A.version>0&&z.__version!==A.version){Y(z,A,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let nt={[Xn]:i.REPEAT,[en]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},ht={[We]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[xe]:i.LINEAR,[ha]:i.LINEAR_MIPMAP_NEAREST,[$e]:i.LINEAR_MIPMAP_LINEAR},mt={[_u]:i.NEVER,[wu]:i.ALWAYS,[yu]:i.LESS,[Vl]:i.LEQUAL,[Mu]:i.EQUAL,[Eu]:i.GEQUAL,[bu]:i.GREATER,[Su]:i.NOTEQUAL};function Bt(A,_){if(_.type===Hn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===xe||_.magFilter===ha||_.magFilter===Xs||_.magFilter===$e||_.minFilter===xe||_.minFilter===ha||_.minFilter===Xs||_.minFilter===$e)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,nt[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,nt[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,nt[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ht[_.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ht[_.minFilter]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,mt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===We||_.minFilter!==Xs&&_.minFilter!==$e||_.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ie(A,_){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",w));let $=_.source,Q=f.get($);Q===void 0&&(Q={},f.set($,Q));let Z=B(_);if(Z!==A.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[Z].usedTimes++;let yt=Q[A.__cacheKey];yt!==void 0&&(Q[A.__cacheKey].usedTimes--,yt.usedTimes===0&&S(_)),A.__cacheKey=Z,A.__webglTexture=Q[Z].texture}return z}function H(A,_,z){let $=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=i.TEXTURE_3D);let Q=ie(A,_),Z=_.source;e.bindTexture($,A.__webglTexture,i.TEXTURE0+z);let yt=n.get(Z);if(Z.version!==yt.__version||Q===!0){e.activeTexture(i.TEXTURE0+z);let ot=Xt.getPrimaries(Xt.workingColorSpace),ft=_.colorSpace===Mn?null:Xt.getPrimaries(_.colorSpace),Wt=_.colorSpace===Mn||ot===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let tt=v(_.image,!1,s.maxTextureSize);tt=fe(_,tt);let dt=r.convert(_.format,_.colorSpace),Tt=r.convert(_.type),Pt=b(_.internalFormat,dt,Tt,_.colorSpace,_.isVideoTexture);Bt($,_);let pt,Gt=_.mipmaps,Ft=_.isVideoTexture!==!0,le=yt.__version===void 0||Q===!0,L=Z.dataReady,at=C(_,tt);if(_.isDepthTexture)Pt=y(_.format===as,_.type),le&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Pt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Pt,tt.width,tt.height,0,dt,Tt,null));else if(_.isDataTexture)if(Gt.length>0){Ft&&le&&e.texStorage2D(i.TEXTURE_2D,at,Pt,Gt[0].width,Gt[0].height);for(let q=0,J=Gt.length;q<J;q++)pt=Gt[q],Ft?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,pt.width,pt.height,dt,Tt,pt.data):e.texImage2D(i.TEXTURE_2D,q,Pt,pt.width,pt.height,0,dt,Tt,pt.data);_.generateMipmaps=!1}else Ft?(le&&e.texStorage2D(i.TEXTURE_2D,at,Pt,tt.width,tt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,dt,Tt,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,tt.width,tt.height,0,dt,Tt,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ft&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Pt,Gt[0].width,Gt[0].height,tt.depth);for(let q=0,J=Gt.length;q<J;q++)if(pt=Gt[q],_.format!==ye)if(dt!==null)if(Ft){if(L)if(_.layerUpdates.size>0){let ut=Rl(pt.width,pt.height,_.format,_.type);for(let ct of _.layerUpdates){let Dt=pt.data.subarray(ct*ut/pt.data.BYTES_PER_ELEMENT,(ct+1)*ut/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ct,pt.width,pt.height,1,dt,Dt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,pt.width,pt.height,tt.depth,dt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Pt,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,pt.width,pt.height,tt.depth,dt,Tt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Pt,pt.width,pt.height,tt.depth,0,dt,Tt,pt.data)}else{Ft&&le&&e.texStorage2D(i.TEXTURE_2D,at,Pt,Gt[0].width,Gt[0].height);for(let q=0,J=Gt.length;q<J;q++)pt=Gt[q],_.format!==ye?dt!==null?Ft?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Pt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,pt.width,pt.height,dt,Tt,pt.data):e.texImage2D(i.TEXTURE_2D,q,Pt,pt.width,pt.height,0,dt,Tt,pt.data)}else if(_.isDataArrayTexture)if(Ft){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Pt,tt.width,tt.height,tt.depth),L)if(_.layerUpdates.size>0){let q=Rl(tt.width,tt.height,_.format,_.type);for(let J of _.layerUpdates){let ut=tt.data.subarray(J*q/tt.data.BYTES_PER_ELEMENT,(J+1)*q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,tt.width,tt.height,1,dt,Tt,ut)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,Tt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,tt.width,tt.height,tt.depth,0,dt,Tt,tt.data);else if(_.isData3DTexture)Ft?(le&&e.texStorage3D(i.TEXTURE_3D,at,Pt,tt.width,tt.height,tt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,Tt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,tt.width,tt.height,tt.depth,0,dt,Tt,tt.data);else if(_.isFramebufferTexture){if(le)if(Ft)e.texStorage2D(i.TEXTURE_2D,at,Pt,tt.width,tt.height);else{let q=tt.width,J=tt.height;for(let ut=0;ut<at;ut++)e.texImage2D(i.TEXTURE_2D,ut,Pt,q,J,0,dt,Tt,null),q>>=1,J>>=1}}else if(Gt.length>0){if(Ft&&le){let q=St(Gt[0]);e.texStorage2D(i.TEXTURE_2D,at,Pt,q.width,q.height)}for(let q=0,J=Gt.length;q<J;q++)pt=Gt[q],Ft?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,dt,Tt,pt):e.texImage2D(i.TEXTURE_2D,q,Pt,dt,Tt,pt);_.generateMipmaps=!1}else if(Ft){if(le){let q=St(tt);e.texStorage2D(i.TEXTURE_2D,at,Pt,q.width,q.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Tt,tt)}else e.texImage2D(i.TEXTURE_2D,0,Pt,dt,Tt,tt);p(_)&&u($),yt.__version=Z.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Y(A,_,z){if(_.image.length!==6)return;let $=ie(A,_),Q=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let Z=n.get(Q);if(Q.version!==Z.__version||$===!0){e.activeTexture(i.TEXTURE0+z);let yt=Xt.getPrimaries(Xt.workingColorSpace),ot=_.colorSpace===Mn?null:Xt.getPrimaries(_.colorSpace),ft=_.colorSpace===Mn||yt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Wt=_.isCompressedTexture||_.image[0].isCompressedTexture,tt=_.image[0]&&_.image[0].isDataTexture,dt=[];for(let J=0;J<6;J++)!Wt&&!tt?dt[J]=v(_.image[J],!0,s.maxCubemapSize):dt[J]=tt?_.image[J].image:_.image[J],dt[J]=fe(_,dt[J]);let Tt=dt[0],Pt=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),Gt=b(_.internalFormat,Pt,pt,_.colorSpace),Ft=_.isVideoTexture!==!0,le=Z.__version===void 0||$===!0,L=Q.dataReady,at=C(_,Tt);Bt(i.TEXTURE_CUBE_MAP,_);let q;if(Wt){Ft&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Gt,Tt.width,Tt.height);for(let J=0;J<6;J++){q=dt[J].mipmaps;for(let ut=0;ut<q.length;ut++){let ct=q[ut];_.format!==ye?Pt!==null?Ft?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,ct.width,ct.height,Pt,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Gt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,ct.width,ct.height,Pt,pt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Gt,ct.width,ct.height,0,Pt,pt,ct.data)}}}else{if(q=_.mipmaps,Ft&&le){q.length>0&&at++;let J=St(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Gt,J.width,J.height)}for(let J=0;J<6;J++)if(tt){Ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,dt[J].width,dt[J].height,Pt,pt,dt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Gt,dt[J].width,dt[J].height,0,Pt,pt,dt[J].data);for(let ut=0;ut<q.length;ut++){let Dt=q[ut].image[J].image;Ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Dt.width,Dt.height,Pt,pt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Gt,Dt.width,Dt.height,0,Pt,pt,Dt.data)}}else{Ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pt,pt,dt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Gt,Pt,pt,dt[J]);for(let ut=0;ut<q.length;ut++){let ct=q[ut];Ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Pt,pt,ct.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Gt,Pt,pt,ct.image[J])}}}p(_)&&u(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function it(A,_,z,$,Q,Z){let yt=r.convert(z.format,z.colorSpace),ot=r.convert(z.type),ft=b(z.internalFormat,yt,ot,z.colorSpace),Wt=n.get(_),tt=n.get(z);if(tt.__renderTarget=_,!Wt.__hasExternalTextures){let dt=Math.max(1,_.width>>Z),Tt=Math.max(1,_.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,ft,dt,Tt,_.depth,0,yt,ot,null):e.texImage2D(Q,Z,ft,dt,Tt,0,yt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Ht(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,tt.__webglTexture,0,Vt(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,tt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(A,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let $=_.depthTexture,Q=$&&$.isDepthTexture?$.type:null,Z=y(_.stencilBuffer,Q),yt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Vt(_);Ht(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Z,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,A)}else{let $=_.textures;for(let Q=0;Q<$.length;Q++){let Z=$[Q],yt=r.convert(Z.format,Z.colorSpace),ot=r.convert(Z.type),ft=b(Z.internalFormat,yt,ot,Z.colorSpace),Wt=Vt(_);z&&Ht(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,ft,_.width,_.height):Ht(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,ft,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ft,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);let Q=$.__webglTexture,Z=Vt(_);if(_.depthTexture.format===ji)Ht(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(_.depthTexture.format===as)Ht(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function wt(A){let _=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=$}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");bt(_.__webglFramebuffer,A)}else if(z){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=i.createRenderbuffer(),j(_.__webglDepthbuffer[$],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),j(_.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(A,_,z){let $=n.get(A);_!==void 0&&it($.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&wt(A)}function se(A){let _=A.texture,z=n.get(A),$=n.get(_);A.addEventListener("dispose",R);let Q=A.textures,Z=A.isWebGLCubeRenderTarget===!0,yt=Q.length>1;if(yt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=_.version,a.memory.textures++),Z){z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[ot]=[];for(let ft=0;ft<_.mipmaps.length;ft++)z.__webglFramebuffer[ot][ft]=i.createFramebuffer()}else z.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let ot=0;ot<_.mipmaps.length;ot++)z.__webglFramebuffer[ot]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(yt)for(let ot=0,ft=Q.length;ot<ft;ot++){let Wt=n.get(Q[ot]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Ht(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){let ft=Q[ot];z.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ot]);let Wt=r.convert(ft.format,ft.colorSpace),tt=r.convert(ft.type),dt=b(ft.internalFormat,Wt,tt,ft.colorSpace,A.isXRRenderTarget===!0),Tt=Vt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,dt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,z.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),j(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,_);for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0)for(let ft=0;ft<_.mipmaps.length;ft++)it(z.__webglFramebuffer[ot][ft],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else it(z.__webglFramebuffer[ot],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);p(_)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ot=0,ft=Q.length;ot<ft;ot++){let Wt=Q[ot],tt=n.get(Wt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),Bt(i.TEXTURE_2D,Wt),it(z.__webglFramebuffer,A,Wt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),p(Wt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ot=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),Bt(ot,_),_.mipmaps&&_.mipmaps.length>0)for(let ft=0;ft<_.mipmaps.length;ft++)it(z.__webglFramebuffer[ft],A,_,i.COLOR_ATTACHMENT0,ot,ft);else it(z.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,ot,0);p(_)&&u(ot),e.unbindTexture()}A.depthBuffer&&wt(A)}function zt(A){let _=A.textures;for(let z=0,$=_.length;z<$;z++){let Q=_[z];if(p(Q)){let Z=M(A),yt=n.get(Q).__webglTexture;e.bindTexture(Z,yt),u(Z),e.unbindTexture()}}}let _e=[],F=[];function on(A){if(A.samples>0){if(Ht(A)===!1){let _=A.textures,z=A.width,$=A.height,Q=i.COLOR_BUFFER_BIT,Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(A),ot=_.length>1;if(ot)for(let ft=0;ft<_.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<_.length;ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let Wt=n.get(_[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,z,$,0,0,z,$,Q,i.NEAREST),c===!0&&(_e.length=0,F.length=0,_e.push(i.COLOR_ATTACHMENT0+ft),A.depthBuffer&&A.resolveDepthBuffer===!1&&(_e.push(Z),F.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<_.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let Wt=n.get(_[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Vt(A){return Math.min(s.maxSamples,A.samples)}function Ht(A){let _=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Et(A){let _=a.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function fe(A,_){let z=A.colorSpace,$=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==hi&&z!==Mn&&(Xt.getTransfer(z)===oe?($!==ye||Q!==Te)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function St(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=Rt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ht}function Mg(i,t){function e(n,s=Mn){let r,a=Xt.getTransfer(s);if(n===Te)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.BYTE;if(n===Ll)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Fl)return i.RGB;if(n===ye)return i.RGBA;if(n===Ol)return i.LUMINANCE;if(n===Bl)return i.LUMINANCE_ALPHA;if(n===ji)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Lr)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===zl)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===dr||n===pr||n===mr||n===gr)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Ka||n===Qa||n===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===to||n===eo||n===no)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===to||n===eo)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===no)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===io)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===so)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ro)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ao)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===co)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===po)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===go)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vr||n===xo||n===_o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vr)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===yo||n===Mo||n===bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bo=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Se=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bg={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),u=this._getHandJoint(l,v);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eg=`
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

}`,zo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:Sg,fragmentShader:Eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ko=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,m=null,g=null,v=new zo,p=e.getContextAttributes(),u=null,M=null,b=[],y=[],C=new Nt,w=null,R=new Ge;R.viewport=new Yt;let P=new Ge;P.viewport=new Yt;let S=[R,P],x=new Bo,T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=b[H];return Y===void 0&&(Y=new Cs,b[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=b[H];return Y===void 0&&(Y=new Cs,b[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=b[H];return Y===void 0&&(Y=new Cs,b[H]=Y),Y.getHandSpace()};function I(H){let Y=y.indexOf(H.inputSource);if(Y===-1)return;let it=b[Y];it!==void 0&&(it.update(H.inputSource,H.frame,l||a),it.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let H=0;H<b.length;H++){let Y=y[H];Y!==null&&(y[H]=null,b[H].disconnect(Y))}T=null,D=null,v.reset(),t.setRenderTarget(u),m=null,f=null,d=null,s=null,M=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let Y={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Je(m.framebufferWidth,m.framebufferHeight,{format:ye,type:Te,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Y=null,it=null,j=null;p.depth&&(j=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=p.stencil?as:ji,it=p.stencil?rs:hn);let bt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Je(f.textureWidth,f.textureHeight,{format:ye,type:Te,depthTexture:new qn(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(H){for(let Y=0;Y<H.removed.length;Y++){let it=H.removed[Y],j=y.indexOf(it);j>=0&&(y[j]=null,b[j].disconnect(it))}for(let Y=0;Y<H.added.length;Y++){let it=H.added[Y],j=y.indexOf(it);if(j===-1){for(let wt=0;wt<b.length;wt++)if(wt>=y.length){y.push(it),j=wt;break}else if(y[wt]===null){y[wt]=it,j=wt;break}if(j===-1)break}let bt=b[j];bt&&bt.connect(it)}}let k=new O,K=new O;function W(H,Y,it){k.setFromMatrixPosition(Y.matrixWorld),K.setFromMatrixPosition(it.matrixWorld);let j=k.distanceTo(K),bt=Y.projectionMatrix.elements,wt=it.projectionMatrix.elements,Rt=bt[14]/(bt[10]-1),se=bt[14]/(bt[10]+1),zt=(bt[9]+1)/bt[5],_e=(bt[9]-1)/bt[5],F=(bt[8]-1)/bt[0],on=(wt[8]+1)/wt[0],Vt=Rt*F,Ht=Rt*on,Et=j/(-F+on),fe=Et*-F;if(Y.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(fe),H.translateZ(Et),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),bt[10]===-1)H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let St=Rt+Et,A=se+Et,_=Vt-fe,z=Ht+(j-fe),$=zt*se/A*St,Q=_e*se/A*St;H.projectionMatrix.makePerspective(_,z,$,Q,St,A),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function nt(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Y=H.near,it=H.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(it=v.depthFar)),x.near=P.near=R.near=Y,x.far=P.far=R.far=it,(T!==x.near||D!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,D=x.far),R.layers.mask=H.layers.mask|2,P.layers.mask=H.layers.mask|4,x.layers.mask=R.layers.mask|P.layers.mask;let j=H.parent,bt=x.cameras;nt(x,j);for(let wt=0;wt<bt.length;wt++)nt(bt[wt],j);bt.length===2?W(x,R,P):x.projectionMatrix.copy(R.projectionMatrix),ht(H,x,j)};function ht(H,Y,it){it===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(it.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Eo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let mt=null;function Bt(H,Y){if(h=Y.getViewerPose(l||a),g=Y,h!==null){let it=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let j=!1;it.length!==x.cameras.length&&(x.cameras.length=0,j=!0);for(let wt=0;wt<it.length;wt++){let Rt=it[wt],se=null;if(m!==null)se=m.getViewport(Rt);else{let _e=d.getViewSubImage(f,Rt);se=_e.viewport,wt===0&&(t.setRenderTargetTextures(M,_e.colorTexture,f.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(M))}let zt=S[wt];zt===void 0&&(zt=new Ge,zt.layers.enable(wt),zt.viewport=new Yt,S[wt]=zt),zt.matrix.fromArray(Rt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Rt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(se.x,se.y,se.width,se.height),wt===0&&(x.matrix.copy(zt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),j===!0&&x.cameras.push(zt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let wt=d.getDepthInformation(it[0]);wt&&wt.isValid&&wt.texture&&v.init(t,wt,s.renderState)}}for(let it=0;it<b.length;it++){let j=y[it],bt=b[it];j!==null&&bt!==void 0&&bt.update(j,Y,l||a)}mt&&mt(H,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let ie=new ql;ie.setAnimationLoop(Bt),this.setAnimationLoop=function(H){mt=H},this.dispose=function(){}}},bi=new Xe,wg=new At;function Tg(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Xl(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,M,b,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,y)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),v(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?c(p,u,M,b):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===De&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===De&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let M=t.get(u),b=M.envMap,y=M.envMapRotation;b&&(p.envMap.value=b,bi.copy(y),bi.x*=-1,bi.y*=-1,bi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),p.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(bi)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,M,b){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*M,p.scale.value=b*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,M){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===De&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function v(p,u){let M=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ag(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let y=b.program;n.uniformBlockBinding(M,y)}function l(M,b){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",p));let C=b.program;n.updateUBOMapping(M,C);let w=t.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function h(M){let b=d();M.__bindingPointIndex=b;let y=i.createBuffer(),C=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let b=s[M.id],y=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,R=y.length;w<R;w++){let P=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,x=P.length;S<x;S++){let T=P[S];if(m(T,w,S,C)===!0){let D=T.__offset,I=Array.isArray(T.value)?T.value:[T.value],B=0;for(let X=0;X<I.length;X++){let k=I[X],K=v(k);typeof k=="number"||typeof k=="boolean"?(T.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+B,T.__data)):k.isMatrix3?(T.__data[0]=k.elements[0],T.__data[1]=k.elements[1],T.__data[2]=k.elements[2],T.__data[3]=0,T.__data[4]=k.elements[3],T.__data[5]=k.elements[4],T.__data[6]=k.elements[5],T.__data[7]=0,T.__data[8]=k.elements[6],T.__data[9]=k.elements[7],T.__data[10]=k.elements[8],T.__data[11]=0):(k.toArray(T.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,b,y,C){let w=M.value,R=b+"_"+y;if(C[R]===void 0)return typeof w=="number"||typeof w=="boolean"?C[R]=w:C[R]=w.clone(),!0;{let P=C[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return C[R]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(M){let b=M.uniforms,y=0,C=16;for(let R=0,P=b.length;R<P;R++){let S=Array.isArray(b[R])?b[R]:[b[R]];for(let x=0,T=S.length;x<T;x++){let D=S[x],I=Array.isArray(D.value)?D.value:[D.value];for(let B=0,X=I.length;B<X;B++){let k=I[B],K=v(k),W=y%C,nt=W%K.boundary,ht=W+nt;y+=nt,ht!==0&&C-ht<K.storage&&(y+=C-ht),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=K.storage}}}let w=y%C;return w>0&&(y+=C-w),M.__size=y,M.__cache={},this}function v(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function p(M){let b=M.target;b.removeEventListener("dispose",p);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Cr=class{constructor(t={}){let{canvas:e=Au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),v=new Int32Array(4),p=null,u=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=Cn,this.toneMappingExposure=1;let y=this,C=!1,w=0,R=0,P=null,S=-1,x=null,T=new Yt,D=new Yt,I=null,B=new Qt(0),X=0,k=e.width,K=e.height,W=1,nt=null,ht=null,mt=new Yt(0,0,k,K),Bt=new Yt(0,0,k,K),ie=!1,H=new Ar,Y=!1,it=!1,j=new At,bt=new At,wt=new O,Rt=new Yt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function _e(){return P===null?W:1}let F=n;function on(E,U){return e.getContext(E,U)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ct,!1),F===null){let U="webgl2";if(F=on(U,E),F===null)throw on(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Vt,Ht,Et,fe,St,A,_,z,$,Q,Z,yt,ot,ft,Wt,tt,dt,Tt,Pt,pt,Gt,Ft,le,L;function at(){Vt=new Gp(F),Vt.init(),Ft=new Mg(F,Vt),Ht=new Op(F,Vt,t,Ft),Et=new xg(F,Vt),Ht.reverseDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),fe=new qp(F),St=new rg,A=new yg(F,Vt,Et,St,Ht,Ft,fe),_=new zp(y),z=new Hp(y),$=new Qu(F),le=new Np(F,$),Q=new Wp(F,$,fe,le),Z=new Zp(F,Q,$,fe),Pt=new Yp(F,Ht,A),tt=new Bp(St),yt=new sg(y,_,z,Vt,Ht,le,tt),ot=new Tg(y,St),ft=new og,Wt=new dg(Vt),Tt=new Up(y,_,z,Et,Z,m,c),dt=new gg(y,Z,Ht),L=new Ag(F,fe,Ht,Et),pt=new Fp(F,Vt,fe),Gt=new Xp(F,Vt,fe),fe.programs=yt.programs,y.capabilities=Ht,y.extensions=Vt,y.properties=St,y.renderLists=ft,y.shadowMap=dt,y.state=Et,y.info=fe}at();let q=new ko(y,F);this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(k,K,!1))},this.getSize=function(E){return E.set(k,K)},this.setSize=function(E,U,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,K=U,e.width=Math.floor(E*W),e.height=Math.floor(U*W),V===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(k*W,K*W).floor()},this.setDrawingBufferSize=function(E,U,V){k=E,K=U,W=V,e.width=Math.floor(E*V),e.height=Math.floor(U*V),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(mt)},this.setViewport=function(E,U,V,G){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,U,V,G),Et.viewport(T.copy(mt).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Bt)},this.setScissor=function(E,U,V,G){E.isVector4?Bt.set(E.x,E.y,E.z,E.w):Bt.set(E,U,V,G),Et.scissor(D.copy(Bt).multiplyScalar(W).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(E){Et.setScissorTest(ie=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){ht=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(E=!0,U=!0,V=!0){let G=0;if(E){let N=!1;if(P!==null){let et=P.texture.format;N=et===nc||et===ec||et===tc}if(N){let et=P.texture.type,lt=et===Te||et===hn||et===Is||et===rs||et===Qo||et===jo,vt=Tt.getClearColor(),xt=Tt.getClearAlpha(),It=vt.r,Lt=vt.g,_t=vt.b;lt?(g[0]=It,g[1]=Lt,g[2]=_t,g[3]=xt,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=It,v[1]=Lt,v[2]=_t,v[3]=xt,F.clearBufferiv(F.COLOR,0,v))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT),V&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),Wt.dispose(),St.dispose(),_.dispose(),z.dispose(),Z.dispose(),le.dispose(),L.dispose(),yt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Mc),q.removeEventListener("sessionend",bc),gi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=fe.autoReset,U=dt.enabled,V=dt.autoUpdate,G=dt.needsUpdate,N=dt.type;at(),fe.autoReset=E,dt.enabled=U,dt.autoUpdate=V,dt.needsUpdate=G,dt.type=N}function ct(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dt(E){let U=E.target;U.removeEventListener("dispose",Dt),ve(U)}function ve(E){Ne(E),St.remove(E)}function Ne(E){let U=St.get(E).programs;U!==void 0&&(U.forEach(function(V){yt.releaseProgram(V)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,V,G,N,et){U===null&&(U=se);let lt=N.isMesh&&N.matrixWorld.determinant()<0,vt=Bh(E,U,V,G,N);Et.setMaterial(G,lt);let xt=V.index,It=1;if(G.wireframe===!0){if(xt=Q.getWireframeAttribute(V),xt===void 0)return;It=2}let Lt=V.drawRange,_t=V.attributes.position,qt=Lt.start*It,he=(Lt.start+Lt.count)*It;et!==null&&(qt=Math.max(qt,et.start*It),he=Math.min(he,(et.start+et.count)*It)),xt!==null?(qt=Math.max(qt,0),he=Math.min(he,xt.count)):_t!=null&&(qt=Math.max(qt,0),he=Math.min(he,_t.count));let de=he-qt;if(de<0||de===1/0)return;le.setup(N,G,vt,V,xt);let Ye,Jt=pt;if(xt!==null&&(Ye=$.get(xt),Jt=Gt,Jt.setIndex(Ye)),N.isMesh)G.wireframe===!0?(Et.setLineWidth(G.wireframeLinewidth*_e()),Jt.setMode(F.LINES)):Jt.setMode(F.TRIANGLES);else if(N.isLine){let Mt=G.linewidth;Mt===void 0&&(Mt=1),Et.setLineWidth(Mt*_e()),N.isLineSegments?Jt.setMode(F.LINES):N.isLineLoop?Jt.setMode(F.LINE_LOOP):Jt.setMode(F.LINE_STRIP)}else N.isPoints?Jt.setMode(F.POINTS):N.isSprite&&Jt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Jt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Mt=N._multiDrawStarts,Ln=N._multiDrawCounts,Kt=N._multiDrawCount,vn=xt?$.get(xt).bytesPerElement:1,Fi=St.get(G).currentProgram.getUniforms();for(let Qe=0;Qe<Kt;Qe++)Fi.setValue(F,"_gl_DrawID",Qe),Jt.render(Mt[Qe]/vn,Ln[Qe])}else if(N.isInstancedMesh)Jt.renderInstances(qt,de,N.count);else if(V.isInstancedBufferGeometry){let Mt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ln=Math.min(V.instanceCount,Mt);Jt.renderInstances(qt,de,Ln)}else Jt.render(qt,de)};function re(E,U,V){E.transparent===!0&&E.side===ae&&E.forceSinglePass===!1?(E.side=De,E.needsUpdate=!0,Ws(E,U,V),E.side=nn,E.needsUpdate=!0,Ws(E,U,V),E.side=ae):Ws(E,U,V)}this.compile=function(E,U,V=null){V===null&&(V=E),u=Wt.get(V),u.init(U),b.push(u),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),E!==V&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();let G=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let et=N.material;if(et)if(Array.isArray(et))for(let lt=0;lt<et.length;lt++){let vt=et[lt];re(vt,V,N),G.add(vt)}else re(et,V,N),G.add(et)}),b.pop(),u=null,G},this.compileAsync=function(E,U,V=null){let G=this.compile(E,U,V);return new Promise(N=>{function et(){if(G.forEach(function(lt){St.get(lt).currentProgram.isReady()&&G.delete(lt)}),G.size===0){N(E);return}setTimeout(et,10)}Vt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let gn=null;function Dn(E){gn&&gn(E)}function Mc(){gi.stop()}function bc(){gi.start()}let gi=new ql;gi.setAnimationLoop(Dn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(E){gn=E,q.setAnimationLoop(E),E===null?gi.stop():gi.start()},q.addEventListener("sessionstart",Mc),q.addEventListener("sessionend",bc),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,U,P),u=Wt.get(E,b.length),u.init(U),b.push(u),bt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),H.setFromProjectionMatrix(bt),it=this.localClippingEnabled,Y=tt.init(this.clippingPlanes,it),p=ft.get(E,M.length),p.init(),M.push(p),q.enabled===!0&&q.isPresenting===!0){let et=y.xr.getDepthSensingMesh();et!==null&&la(et,U,-1/0,y.sortObjects)}la(E,U,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(nt,ht),zt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,zt&&Tt.addToRenderList(p,E),this.info.render.frame++,Y===!0&&tt.beginShadows();let V=u.state.shadowsArray;dt.render(V,E,U),Y===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=p.opaque,N=p.transmissive;if(u.setupLights(),U.isArrayCamera){let et=U.cameras;if(N.length>0)for(let lt=0,vt=et.length;lt<vt;lt++){let xt=et[lt];Ec(G,N,E,xt)}zt&&Tt.render(E);for(let lt=0,vt=et.length;lt<vt;lt++){let xt=et[lt];Sc(p,E,xt,xt.viewport)}}else N.length>0&&Ec(G,N,E,U),zt&&Tt.render(E),Sc(p,E,U);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,U),le.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(u=b[b.length-1],Y===!0&&tt.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function la(E,U,V,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||H.intersectsSprite(E)){G&&Rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);let lt=Z.update(E),vt=E.material;vt.visible&&p.push(E,lt,vt,V,Rt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||H.intersectsObject(E))){let lt=Z.update(E),vt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rt.copy(E.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Rt.copy(lt.boundingSphere.center)),Rt.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(vt)){let xt=lt.groups;for(let It=0,Lt=xt.length;It<Lt;It++){let _t=xt[It],qt=vt[_t.materialIndex];qt&&qt.visible&&p.push(E,lt,qt,V,Rt.z,_t)}}else vt.visible&&p.push(E,lt,vt,V,Rt.z,null)}}let et=E.children;for(let lt=0,vt=et.length;lt<vt;lt++)la(et[lt],U,V,G)}function Sc(E,U,V,G){let N=E.opaque,et=E.transmissive,lt=E.transparent;u.setupLightsView(V),Y===!0&&tt.setGlobalState(y.clippingPlanes,V),G&&Et.viewport(T.copy(G)),N.length>0&&Gs(N,U,V),et.length>0&&Gs(et,U,V),lt.length>0&&Gs(lt,U,V),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ec(E,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new Je(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?un:Te,minFilter:$e,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));let et=u.state.transmissionRenderTarget[G.id],lt=G.viewport||T;et.setSize(lt.z,lt.w);let vt=y.getRenderTarget();y.setRenderTarget(et),y.getClearColor(B),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),zt&&Tt.render(V);let xt=y.toneMapping;y.toneMapping=Cn;let It=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),Y===!0&&tt.setGlobalState(y.clippingPlanes,G),Gs(E,V,G),A.updateMultisampleRenderTarget(et),A.updateRenderTargetMipmap(et),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let _t=0,qt=U.length;_t<qt;_t++){let he=U[_t],de=he.object,Ye=he.geometry,Jt=he.material,Mt=he.group;if(Jt.side===ae&&de.layers.test(G.layers)){let Ln=Jt.side;Jt.side=De,Jt.needsUpdate=!0,wc(de,V,G,Ye,Jt,Mt),Jt.side=Ln,Jt.needsUpdate=!0,Lt=!0}}Lt===!0&&(A.updateMultisampleRenderTarget(et),A.updateRenderTargetMipmap(et))}y.setRenderTarget(vt),y.setClearColor(B,X),It!==void 0&&(G.viewport=It),y.toneMapping=xt}function Gs(E,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,et=E.length;N<et;N++){let lt=E[N],vt=lt.object,xt=lt.geometry,It=G===null?lt.material:G,Lt=lt.group;vt.layers.test(V.layers)&&wc(vt,U,V,xt,It,Lt)}}function wc(E,U,V,G,N,et){E.onBeforeRender(y,U,V,G,N,et),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(y,U,V,G,E,et),N.transparent===!0&&N.side===ae&&N.forceSinglePass===!1?(N.side=De,N.needsUpdate=!0,y.renderBufferDirect(V,U,G,N,E,et),N.side=nn,N.needsUpdate=!0,y.renderBufferDirect(V,U,G,N,E,et),N.side=ae):y.renderBufferDirect(V,U,G,N,E,et),E.onAfterRender(y,U,V,G,N,et)}function Ws(E,U,V){U.isScene!==!0&&(U=se);let G=St.get(E),N=u.state.lights,et=u.state.shadowsArray,lt=N.state.version,vt=yt.getParameters(E,N.state,et,U,V),xt=yt.getProgramCacheKey(vt),It=G.programs;G.environment=E.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(E.isMeshStandardMaterial?z:_).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",Dt),It=new Map,G.programs=It);let Lt=It.get(xt);if(Lt!==void 0){if(G.currentProgram===Lt&&G.lightsStateVersion===lt)return Ac(E,vt),Lt}else vt.uniforms=yt.getUniforms(E),E.onBeforeCompile(vt,y),Lt=yt.acquireProgram(vt,xt),It.set(xt,Lt),G.uniforms=vt.uniforms;let _t=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(_t.clippingPlanes=tt.uniform),Ac(E,vt),G.needsLights=kh(E),G.lightsStateVersion=lt,G.needsLights&&(_t.ambientLightColor.value=N.state.ambient,_t.lightProbe.value=N.state.probe,_t.directionalLights.value=N.state.directional,_t.directionalLightShadows.value=N.state.directionalShadow,_t.spotLights.value=N.state.spot,_t.spotLightShadows.value=N.state.spotShadow,_t.rectAreaLights.value=N.state.rectArea,_t.ltc_1.value=N.state.rectAreaLTC1,_t.ltc_2.value=N.state.rectAreaLTC2,_t.pointLights.value=N.state.point,_t.pointLightShadows.value=N.state.pointShadow,_t.hemisphereLights.value=N.state.hemi,_t.directionalShadowMap.value=N.state.directionalShadowMap,_t.directionalShadowMatrix.value=N.state.directionalShadowMatrix,_t.spotShadowMap.value=N.state.spotShadowMap,_t.spotLightMatrix.value=N.state.spotLightMatrix,_t.spotLightMap.value=N.state.spotLightMap,_t.pointShadowMap.value=N.state.pointShadowMap,_t.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Lt,G.uniformsList=null,Lt}function Tc(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=es.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Ac(E,U){let V=St.get(E);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Bh(E,U,V,G,N){U.isScene!==!0&&(U=se),A.resetTextureUnits();let et=U.fog,lt=G.isMeshStandardMaterial?U.environment:null,vt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:hi,xt=(G.isMeshStandardMaterial?z:_).get(G.envMap||lt),It=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Lt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),_t=!!V.morphAttributes.position,qt=!!V.morphAttributes.normal,he=!!V.morphAttributes.color,de=Cn;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(de=y.toneMapping);let Ye=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Jt=Ye!==void 0?Ye.length:0,Mt=St.get(G),Ln=u.state.lights;if(Y===!0&&(it===!0||E!==x)){let cn=E===x&&G.id===S;tt.setState(G,E,cn)}let Kt=!1;G.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==Ln.state.version||Mt.outputColorSpace!==vt||N.isBatchedMesh&&Mt.batching===!1||!N.isBatchedMesh&&Mt.batching===!0||N.isBatchedMesh&&Mt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Mt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Mt.instancing===!1||!N.isInstancedMesh&&Mt.instancing===!0||N.isSkinnedMesh&&Mt.skinning===!1||!N.isSkinnedMesh&&Mt.skinning===!0||N.isInstancedMesh&&Mt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Mt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Mt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Mt.instancingMorph===!1&&N.morphTexture!==null||Mt.envMap!==xt||G.fog===!0&&Mt.fog!==et||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==tt.numPlanes||Mt.numIntersection!==tt.numIntersection)||Mt.vertexAlphas!==It||Mt.vertexTangents!==Lt||Mt.morphTargets!==_t||Mt.morphNormals!==qt||Mt.morphColors!==he||Mt.toneMapping!==de||Mt.morphTargetsCount!==Jt)&&(Kt=!0):(Kt=!0,Mt.__version=G.version);let vn=Mt.currentProgram;Kt===!0&&(vn=Ws(G,U,N));let Fi=!1,Qe=!1,ys=!1,pe=vn.getUniforms(),An=Mt.uniforms;if(Et.useProgram(vn.program)&&(Fi=!0,Qe=!0,ys=!0),G.id!==S&&(S=G.id,Qe=!0),Fi||x!==E){Et.buffers.depth.getReversed()?(j.copy(E.projectionMatrix),Cu(j),Pu(j),pe.setValue(F,"projectionMatrix",j)):pe.setValue(F,"projectionMatrix",E.projectionMatrix),pe.setValue(F,"viewMatrix",E.matrixWorldInverse);let Qn=pe.map.cameraPosition;Qn!==void 0&&Qn.setValue(F,wt.setFromMatrixPosition(E.matrixWorld)),Ht.logarithmicDepthBuffer&&pe.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pe.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Qe=!0,ys=!0)}if(N.isSkinnedMesh){pe.setOptional(F,N,"bindMatrix"),pe.setOptional(F,N,"bindMatrixInverse");let cn=N.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),pe.setValue(F,"boneTexture",cn.boneTexture,A))}N.isBatchedMesh&&(pe.setOptional(F,N,"batchingTexture"),pe.setValue(F,"batchingTexture",N._matricesTexture,A),pe.setOptional(F,N,"batchingIdTexture"),pe.setValue(F,"batchingIdTexture",N._indirectTexture,A),pe.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&pe.setValue(F,"batchingColorTexture",N._colorsTexture,A));let Ms=V.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&Pt.update(N,V,vn),(Qe||Mt.receiveShadow!==N.receiveShadow)&&(Mt.receiveShadow=N.receiveShadow,pe.setValue(F,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(An.envMap.value=xt,An.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(An.envMapIntensity.value=U.environmentIntensity),Qe&&(pe.setValue(F,"toneMappingExposure",y.toneMappingExposure),Mt.needsLights&&zh(An,ys),et&&G.fog===!0&&ot.refreshFogUniforms(An,et),ot.refreshMaterialUniforms(An,G,W,K,u.state.transmissionRenderTarget[E.id]),es.upload(F,Tc(Mt),An,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(es.upload(F,Tc(Mt),An,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pe.setValue(F,"center",N.center),pe.setValue(F,"modelViewMatrix",N.modelViewMatrix),pe.setValue(F,"normalMatrix",N.normalMatrix),pe.setValue(F,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let cn=G.uniformsGroups;for(let Qn=0,jn=cn.length;Qn<jn;Qn++){let Rc=cn[Qn];L.update(Rc,vn),L.bind(Rc,vn)}}return vn}function zh(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function kh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,U,V){St.get(E.texture).__webglTexture=U,St.get(E.depthTexture).__webglTexture=V;let G=St.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){let V=St.get(E);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,V=0){P=E,w=U,R=V;let G=!0,N=null,et=!1,lt=!1;if(E){let xt=St.get(E);if(xt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(F.FRAMEBUFFER,null),G=!1;else if(xt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(xt.__hasExternalTextures)A.rebindTextures(E,St.get(E.texture).__webglTexture,St.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let _t=E.depthTexture;if(xt.__boundDepthTexture!==_t){if(_t!==null&&St.has(_t)&&(E.width!==_t.image.width||E.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(lt=!0);let Lt=St.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?N=Lt[U][V]:N=Lt[U],et=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?N=St.get(E).__webglMultisampledFramebuffer:Array.isArray(Lt)?N=Lt[V]:N=Lt,T.copy(E.viewport),D.copy(E.scissor),I=E.scissorTest}else T.copy(mt).multiplyScalar(W).floor(),D.copy(Bt).multiplyScalar(W).floor(),I=ie;if(Et.bindFramebuffer(F.FRAMEBUFFER,N)&&G&&Et.drawBuffers(E,N),Et.viewport(T),Et.scissor(D),Et.setScissorTest(I),et){let xt=St.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,V)}else if(lt){let xt=St.get(E.texture),It=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.__webglTexture,V||0,It)}S=-1},this.readRenderTargetPixels=function(E,U,V,G,N,et,lt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(vt=vt[lt]),vt){Et.bindFramebuffer(F.FRAMEBUFFER,vt);try{let xt=E.texture,It=xt.format,Lt=xt.type;if(!Ht.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&V>=0&&V<=E.height-N&&F.readPixels(U,V,G,N,Ft.convert(It),Ft.convert(Lt),et)}finally{let xt=P!==null?St.get(P).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(E,U,V,G,N,et,lt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(vt=vt[lt]),vt){let xt=E.texture,It=xt.format,Lt=xt.type;if(!Ht.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-G&&V>=0&&V<=E.height-N){Et.bindFramebuffer(F.FRAMEBUFFER,vt);let _t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.bufferData(F.PIXEL_PACK_BUFFER,et.byteLength,F.STREAM_READ),F.readPixels(U,V,G,N,Ft.convert(It),Ft.convert(Lt),0);let qt=P!==null?St.get(P).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,qt);let he=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ru(F,he,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,et),F.deleteBuffer(_t),F.deleteSync(he),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,V=0){E.isTexture!==!0&&(As("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);let G=Math.pow(2,-V),N=Math.floor(E.image.width*G),et=Math.floor(E.image.height*G),lt=U!==null?U.x:0,vt=U!==null?U.y:0;A.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,lt,vt,N,et),Et.unbindTexture()},this.copyTextureToTexture=function(E,U,V=null,G=null,N=0){E.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let et,lt,vt,xt,It,Lt,_t,qt,he,de=E.isCompressedTexture?E.mipmaps[N]:E.image;V!==null?(et=V.max.x-V.min.x,lt=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,xt=V.min.x,It=V.min.y,Lt=V.isBox3?V.min.z:0):(et=de.width,lt=de.height,vt=de.depth||1,xt=0,It=0,Lt=0),G!==null?(_t=G.x,qt=G.y,he=G.z):(_t=0,qt=0,he=0);let Ye=Ft.convert(U.format),Jt=Ft.convert(U.type),Mt;U.isData3DTexture?(A.setTexture3D(U,0),Mt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Mt=F.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Mt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Ln=F.getParameter(F.UNPACK_ROW_LENGTH),Kt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),vn=F.getParameter(F.UNPACK_SKIP_PIXELS),Fi=F.getParameter(F.UNPACK_SKIP_ROWS),Qe=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,de.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,xt),F.pixelStorei(F.UNPACK_SKIP_ROWS,It),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Lt);let ys=E.isDataArrayTexture||E.isData3DTexture,pe=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let An=St.get(E),Ms=St.get(U),cn=St.get(An.__renderTarget),Qn=St.get(Ms.__renderTarget);Et.bindFramebuffer(F.READ_FRAMEBUFFER,cn.__webglFramebuffer),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let jn=0;jn<vt;jn++)ys&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(E).__webglTexture,N,Lt+jn),E.isDepthTexture?(pe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(U).__webglTexture,N,he+jn),F.blitFramebuffer(xt,It,et,lt,_t,qt,et,lt,F.DEPTH_BUFFER_BIT,F.NEAREST)):pe?F.copyTexSubImage3D(Mt,N,_t,qt,he+jn,xt,It,et,lt):F.copyTexSubImage2D(Mt,N,_t,qt,he+jn,xt,It,et,lt);Et.bindFramebuffer(F.READ_FRAMEBUFFER,null),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else pe?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Mt,N,_t,qt,he,et,lt,vt,Ye,Jt,de.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Mt,N,_t,qt,he,et,lt,vt,Ye,de.data):F.texSubImage3D(Mt,N,_t,qt,he,et,lt,vt,Ye,Jt,de):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,_t,qt,et,lt,Ye,Jt,de.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,_t,qt,de.width,de.height,Ye,de.data):F.texSubImage2D(F.TEXTURE_2D,N,_t,qt,et,lt,Ye,Jt,de);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ln),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Kt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,vn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Fi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Qe),N===0&&U.generateMipmaps&&F.generateMipmap(Mt),Et.unbindTexture()},this.copyTextureToTexture3D=function(E,U,V=null,G=null,N=0){return E.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),As('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,V,G,N)},this.initRenderTarget=function(E){St.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),Et.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,Et.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var li=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Yn=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=We,h=We,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class extends te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Pr=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new O,f=new O,m=[],g=[],v=[],p=[];for(let u=0;u<=n;u++){let M=[],b=u/n,y=0;u===0&&a===0?y=.5/e:u===n&&c===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let w=C/e;d.x=-t*Math.cos(s+w*r)*Math.sin(a+b*o),d.y=t*Math.cos(a+b*o),d.z=t*Math.sin(s+w*r)*Math.sin(a+b*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),p.push(w+y,1-b),M.push(l++)}h.push(M)}for(let u=0;u<n;u++)for(let M=0;M<e;M++){let b=h[u][M+1],y=h[u][M],C=h[u+1][M],w=h[u+1][M+1];(u!==0||a>0)&&m.push(b,y,w),(u!==n-1||c<Math.PI)&&m.push(y,C,w)}this.setIndex(m),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function fr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vo=class extends fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,o=2*e-n;break;case Nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Uc:a=t,c=2*n-e;break;case Nc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,u=-f*p+2*f*v-f*g,M=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,b=(-1-m)*p+(1.5+m)*v+.5*g,y=m*p-m*v;for(let C=0;C!==o;++C)r[C]=u*a[h+C]+M*a[l+C]+b*a[c+C]+y*a[d+C];return r}},Ho=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},Go=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Rg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,m=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[m+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=So;var Ri=class extends wn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=xr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends wn{};Wo.prototype.ValueTypeName="color";var Xo=class extends wn{};Xo.prototype.ValueTypeName="number";var qo=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ee.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ir=class extends wn{InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends wn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=xr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends wn{};Yo.prototype.ValueTypeName="vector";var Zo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Cg=new Zo,$o=class{constructor(t){this.manager=t!==void 0?t:Cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var sc="\\[\\]\\.:\\/",Pg=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",Ig="[^"+sc.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",rc),Lg=/(WCOD+)?/.source.replace("WCOD",Ig),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),Fg=new RegExp("^"+Dg+Lg+Ug+Ng+"$"),Og=["material","materials","bones","map"],Jo=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(t){let e=Fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Jo;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Bg={Int8Array,Uint8Array,Int16Array,Uint16Array,Uint32Array,Float32Array};async function Kl(i){let t=new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")));return new Uint8Array(await t.arrayBuffer())}var Ql=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Fr=class{constructor(t){this.dv=t;let e=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0);this.h=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),this.o=4+e}raw(t){return this.dv.subarray(this.o+t[0],this.o+t[0]+t[1])}get(t){let[e,n,s,r]=t,a=Bg[r],o=new a(n),c=a.BYTES_PER_ELEMENT,l=n/s,h=this.dv,d=this.o+e;for(let f=0;f<s;f++){let m=0;if(c===1)for(let g=0;g<l;g++)m=m+h[d++]&255,o[g*s+f]=m;else{let g=d+l,v=d+2*l,p=d+3*l;for(let u=0;u<l;u++){let M=h[d+u]|h[g+u]<<8;c===4&&(M|=h[v+u]<<16|h[p+u]<<24),m=m+(M>>>1^-(M&1))|0,o[u*s+f]=m}d+=l*c}}return o}};async function ac(i,t,e,n=1){let s=await globalThis.__decode(i),r=t||Math.max(1,s.width*n|0),a=e||Math.max(1,s.height*n|0),o=globalThis.__canvas(r,a),c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0,r,a),s.close?.();let l=c.getImageData(0,0,r,a);return{data:new Uint8Array(l.data.buffer,l.data.byteOffset,r*a*4),width:r,height:a}}globalThis.__decode||=async i=>{let t=i instanceof Uint8Array?new Blob([i]):await(await fetch(i)).blob();try{return await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{return new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=n,s.src=URL.createObjectURL(t)})}};globalThis.__canvas||=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};function rn(i,t={}){let e=new Yn(i.data,i.width,i.height,t.format||ye,t.type||Te);return e.internalFormat=null,e.colorSpace=t.srgb?Ve:Mn,e.wrapS=e.wrapT=t.clamp?en:Xn,e.magFilter=xe,e.minFilter=t.nomip?xe:$e,e.generateMipmaps=!t.nomip,e.anisotropy=t.an??8,e.needsUpdate=!0,e}function Or(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*4*i.length);i.forEach((a,o)=>s.set(a.data,o*e*n*4));let r=new ci(s,e,n,i.length);return r.format=ye,r.type=Te,r.colorSpace=t.srgb?Ve:Mn,r.wrapS=r.wrapT=t.clamp?en:Xn,r.magFilter=xe,r.minFilter=t.nomip?xe:$e,r.generateMipmaps=!t.nomip,r.anisotropy=t.an??8,r.needsUpdate=!0,r}function jl(i){let t=new Uint16Array(i.length);for(let e=0;e<i.length;e++)t[e]=Wl.toHalfFloat(Math.min(65e3,i[e]));return t}var th=38*Math.PI/180,oc=5.5*Math.PI/180,Ct=(i=0,t=0,e=0)=>new O(i,t,e),$t={uSunD:{value:Ct(Math.sin(th)*Math.cos(oc),Math.sin(oc),-Math.cos(th)*Math.cos(oc))},uSunE:{value:Ct(7.2,3.15,1.35).multiplyScalar(.86/Math.PI)},tSky:{value:null},tSkyD:{value:null},tProbe:{value:null},tShR:{value:null},tShG:{value:null},tShB:{value:null},tSunV:{value:null},uBd:{value:Array.from({length:52},()=>new Nt)},uCamZ:{value:0},uMir:{value:0},uTime:{value:0},uHead:{value:0},uFog:{value:1},uBike:{value:new Yt},uBikeR:{value:new Yt},tShadow:{value:null},uShM:{value:new At},uRes:{value:new Nt(1,1)},uTail:{value:new Yt},uLamp:{value:new Yt(0,0,0,0)},uLampD:{value:new Nt(0,1)},tDyn:{value:null},uDynM:{value:new At},uDynK:{value:0},uOc:{value:Array.from({length:20},()=>new Yt(0,9e3,0,0))}};var fn=`uniform vec2 uBd[52]; uniform float uCamZ,uMir; 
 vec3 bend(vec3 p){ float f=clamp((uCamZ-p.z+40.)/14.,0.,50.); int i=int(f); f-=float(i); vec2 a=uBd[i],b=uBd[i+1]; float h=f*f*(3.-2.*f); float x=mix(a.x,b.x,h)+14.*(a.y*(f*f*f-2.*f*f+f)+b.y*(f*f*f-f*f)); return vec3(p.x+x,p.y,p.z); }`,dn="vec4 place(vec3 w){ if(uMir>.5) w.y=-.30-w.y; return projectionMatrix*viewMatrix*vec4(bend(w),1.); }",an=`
 uniform vec3 uSunD,uSunE; uniform sampler2D tSky; uniform highp sampler2DArray tProbe; uniform highp sampler3D tShR,tShG,tShB,tSunV; uniform float uTime,uHead,uFog,uMir; uniform vec4 uBike,uBikeR,uTail; uniform highp sampler2D tShadow; uniform mat4 uShM; uniform vec4 uLamp; uniform vec2 uLampD; uniform highp sampler2D tDyn; uniform mat4 uDynM; uniform float uDynK;
 float sq(float x){ return x*x; }
 vec2 octE(vec3 d){ d/=abs(d.x)+abs(d.y)+abs(d.z); vec2 p=d.xz; if(d.y<0.) p=(1.-abs(d.zx))*vec2(d.x>=0.?1.:-1.,d.z>=0.?1.:-1.); return p*.5+.5; }
 vec3 dec(vec3 c){ return c*c*8.; }
 vec3 skyLow(vec3 d){ d.y=max(d.y,0.); float az=atan(d.x,-d.z)-uHead; return texture2D(tSky,vec2(az/6.2831853+.5,sqrt(asin(clamp(d.y,0.,1.))/1.5707963)*.96+.02)).rgb; }
 // path-traced surroundings, one map every 12 m, blended along the road and shifted for where the surface really is
 vec3 probe(vec3 P,vec3 R,float r){ float f=-P.z/12.-.5; float a=floor(f); float k=f-a; vec3 c=vec3(0.); float l=clamp(r*1.35-.05,0.,1.)*5.; 
  for(int i=0;i<2;i++){ float ia=a+float(i); vec3 C=vec3(0.,.95,-(ia*12.+6.)); vec3 q=P-C; vec3 inv=1./(R+vec3(1e-5)); vec3 lo=vec3(-10.,-.2,-60.)+vec3(0.,0.,C.z),hi=vec3(400.,90.,60.)+vec3(0.,0.,C.z); vec3 t=max((lo-P)*inv,(hi-P)*inv); float d=min(min(t.x,t.y),t.z); vec3 v=normalize(q+R*max(d,.5)); vec2 u=octE(v); float n=128./exp2(l); u=mix(vec2(.5/n),vec2(1.-.5/n),u); c+=dec(textureLod(tProbe,vec3(u,mod(ia+20.,20.)),l).rgb)*(i==0?1.-k:k); } return c; }
 vec4 vol(highp sampler3D t,vec3 P){ float y=P.x; float v=y<-3.?(y+7.8)/4.8:y<3.?1.+(y+3.)/6.:2.+(y-3.)/4.2; return texture(t,vec3(-P.z/240.,(clamp(v,0.,3.)+.5)/4.,clamp((P.y-1.)/3.,0.,1.)*.5+.25)); }
 vec3 irr(vec3 P,vec3 N){ vec4 b=vec4(1.,N); return max(vec3(dot(vol(tShR,P),b),dot(vol(tShG,P),b),dot(vol(tShB,P),b)),vec3(.004)); }
 // long shadows of everything that moves
 float dyn(vec3 P){ if(uDynK<.5) return 1.; vec3 q=(uDynM*vec4(P,1.)).xyz*.5+.5; if(q.x<.002||q.x>.998||q.y<.004||q.y>.996||q.z>1.) return 1.; float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831,s=0.; for(int i=0;i<5;i++){ float r=sqrt((float(i)+.5)/5.),t=a+float(i)*2.39996; s+=step(q.z-.0007,texture2D(tDyn,q.xy+vec2(cos(t)*.0011,sin(t)*.0050)*r).r); } return s*.2; }
 float sunAt(vec3 P){ return dyn(P)* texture(tSunV,vec3(-P.z/240.,(P.x+9.)/18.,(clamp(P.y,.0,3.15)/3.2*3.+.5)/4.)).r; }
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
`,qe="precision highp float; precision highp sampler2DArray; precision highp sampler3D;";function Le(i){return new Ae({glslVersion:null,...i,uniforms:{...$t,...i.uniforms}})}var eh=`attribute vec4 pos; attribute vec4 nrm; attribute vec2 uv0,luv; attribute vec4 col; attribute vec4 iA; attribute vec2 iB; uniform float uSc; uniform vec3 uOff; ${fn} ${dn} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB;
 void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.y; vM=pos.w; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s, 0.,1.,0., s,0.,c); vec3 w=R*p+iA.xyz; w=vec3(w.x,w.y,w.z); vP=w; vN=R*nrm.xyz; vU=uv0; vL=luv; vC=col; vB=iB; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,zg=`${qe} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; uniform sampler2DArray tC,tN,tLm; uniform sampler2D tGr,tSg; ${an}
 const float TL[8]=float[8](2.,2.,1.,1.,1.,1.,1.,.4); const vec3 NE[5]=vec3[5](vec3(1.,.055,.30),vec3(.03,.72,1.),vec3(1.,.33,.03),vec3(.10,1.,.22),vec3(1.,.80,.58));
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int m=int(vM+.5); vec3 N=normalize(vN); vec3 V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(!gl_FrontFacing&&m==13) N=-N; vec3 Ng=N; vec3 tint=vC.rgb*2.; float A=vC.a; vec3 base=tint; float r=.6,me=0.; float ao=1.; vec3 em=vec3(0.);
  if(m>=16&&m<=20){ float f=pow(1.-abs(dot(N,V)),1.5); vec3 c=NE[m-16]; float dv=length(vRel); em=mix(mix(c,vec3(1.),.62),c,smoothstep(.0,.55,f))*mix(9.,3.,smoothstep(40.,160.,dv))*(uMir>.5?.66:1.); gl_FragColor=vec4(fogged(em,vRel,vP.y),1.); return; }
  if(m==15){ gl_FragColor=vec4(fogged(vC.rgb*8.*mix(.62,.30,smoothstep(40.,160.,length(vRel))),vRel,vP.y),1.); return; }
  vec2 uv=vU*(m==8?1./16384.:1./512.);
  if(m<8){ vec2 u=uv/TL[m]; float l=float(m); vec3 c=texture(tC,vec3(u,l)).rgb; vec4 n=texture(tN,vec3(u,l)); vec4 g=texture2D(tGr,vec2(uv.x,uv.y-1.)*.25); base=c*tint; float kr=(m==7||m==3)?.45:1.; float kg=m==7?0.:m==3?.4:m==4?.5:m==5?.6:1.; float f=min(A*(.22+1.5*g.r)*kr+A*A*g.g*.55*kg,.93); base=mix(base,base*vec3(.17,.145,.115),f); r=clamp(n.b+.12*f,.05,1.);
   vec3 q0=dFdx(vRel),q1=dFdy(vRel); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 nv=N; if(uMir>.5) nv.y=-nv.y; vec3 a=cross(q1,nv),b=cross(nv,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); vec2 t=(n.rg*2.-1.)*vec2(1.,-1.); vec3 nn=normalize(T*iv*t.x+B*iv*t.y+nv*sqrt(max(1.-dot(t,t),.05))); if(uMir>.5) nn.y=-nn.y; N=nn; }
  else if(m==8){ vec3 c=texture2D(tSg,uv).rgb; vec4 g=texture2D(tGr,uv*2.); base=c*tint; base*=1.-.6*min(A*(.2+g.r),.8); r=.42; }
  else { base=mix(base,base*vec3(.5,.45,.38),A*.6); if(m==9){ r=.16; me=1.; } else if(m==10){ r=.42; me=.9; } else if(m==11) r=.42; else if(m==12) r=.7; else if(m==13) r=.5; else if(m==14) r=.05; }
  vec3 E; float S; if(vB.x>=0.){ vec4 L=texture(tLm,vec3(vL.x,vL.y,vB.x)); E=L.rgb*L.rgb*3.; S=L.a*dyn(vP); float gl=max(dot(Ng,uSunD),.12); S=min(S/gl,1.1)*max(dot(N,uSunD),0.); } else { E=irr(vP,N)*(.55+.45*smoothstep(0.,.5,vP.y)); S=sunAt(vP)*max(dot(N,uSunD),0.); if(m==13) S=max(S,sunAt(vP)*.35*max(dot(-N,uSunD),0.)); }
  float nv=max(dot(N,V),.02); vec3 f0=mix(vec3(.04),base,me); vec3 dc=base*(1.-me); float r2=r; 
  vec3 c=dc*(E+uSunE*S+tailL(vP,N)); float fd=smoothstep(45.,150.,length(vRel)); r2=mix(r2,max(r2,.62),fd); if(vB.x<0.&&vP.y<.08) r2=max(r2,.72); vec3 R=reflect(-V,N); vec2 eb=envB(r2,nv); float occ=clamp(dot(E,vec3(.5))*2.6,0.,1.); if(r2<.72||me>.1) c+=probe(vP,R,r2)*(f0*eb.x+eb.y)*mix(occ,1.,.35); c+=uSunE*3.14159*sunSpec(N,V,f0,r2,S);
  gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`,kg=`${qe} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; ${an} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN),V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(dot(N,V)<0.) N=-N; N=normalize(N+.012*vec3(sin(vP.y*5.+vP.z*2.),sin(vP.z*4.1),0.)); float f=.04+.96*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.03)*f*1.1+uSunE*3.14*sunSpec(N,V,vec3(.04),.09,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(fogged(c,vRel,vP.y)*1.,min(f+.10,1.)); }`;function nh(i,t){let e={tC:{value:t.c},tN:{value:t.n},tLm:{value:t.lm},tGr:{value:t.gr},tSg:{value:t.sg}},n={},s=new Se;s.matrixAutoUpdate=!1;for(let r in i.h.mesh){let a=i.h.mesh[r],o=(g,v,p,u=te)=>new u(i.get(g),v,p),c={pos:o(a.pos,4,!1),nrm:o(a.nrm,4,!0),uv0:o(a.uv,2,!1),luv:o(a.luv,2,!0),col:o(a.col,4,!0)},l=g=>{let v=new Zn;for(let b in c)v.setAttribute(b,c[b]);v.setAttribute("position",c.pos);let p=i.get(g);if(!p.length)return null;v.setIndex(new te(p,1));let u=new En(new Float32Array(256*4),4),M=new En(new Float32Array(256*2),2);return u.setUsage(ui),M.setUsage(ui),v.setAttribute("iA",u),v.setAttribute("iB",M),v.instanceCount=0,v},h={...e,uSc:{value:a.sc},uOff:{value:new O(...a.off)}},d=Le({vertexShader:eh,fragmentShader:zg,uniforms:h,side:r[0]==="b"&&r.length===2?nn:ae}),f=Le({vertexShader:eh,fragmentShader:kg,uniforms:h,transparent:!0,depthWrite:!1,side:ae,blending:$n,blendSrc:Tn,blendDst:bn}),m=n[r]={h:a,set:[]};for(let[g,v,p]of[["near",a.idx,d],["far",a.far,d],["glass",a.glass,f]]){let u=l(v);if(!u)continue;let M=new jt(u,p);M.frustumCulled=!1,M.matrixAutoUpdate=!1,M.renderOrder=g==="glass"?6:1,s.add(M),m[g]=M}}return{group:s,kinds:n}}function ih(i){let t=[],e=[],n=[],s=(c,l,h,d,f,m=1)=>{for(let g=0;g<76;g++)for(let v=0;v<m;v++){let p=304-g*16,u=p-16,M=c+(l-c)*v/m,b=c+(l-c)*(v+1)/m,y=h+(d-h)*v/m,C=h+(d-h)*(v+1)/m,w=t.length/3;t.push(M,y,p,b,C,p,b,C,u,M,y,u),e.push(f,f,f,f),n.push(w,w+1,w+2,w,w+2,w+3)}};s(-5.8,5.8,-.15,-.15,0),s(-26,-5.98,0,0,1),s(5.98,9,0,0,2),s(9,12,-1,-1.3,3),s(12,30,-1.3,-2,3,6),s(30,40,-2,-2.9,3,4);for(let c=0;c<76;c++){let l=304-c*16,h=l-16,d=t.length/3;t.push(-13.5,0,l,-13.5,0,h,-13.5,8.2,h,-13.5,8.2,l),e.push(4,4,4,4),n.push(d,d+1,d+2,d,d+2,d+3)}let r=new Be;r.setAttribute("position",new we(t,3)),r.setAttribute("k",new we(e,1)),r.setIndex(n);let a=Le({side:ae,uniforms:{tAc:{value:i.ac},tAn:{value:i.an},tAh:{value:i.ah},tRm:{value:i.rm},tC:{value:i.c},tN:{value:i.n},tGr:{value:i.gr},tGl:{value:i.gl},tGs:{value:i.gs},tRef:{value:null},uZ0:{value:0},uNoRef:{value:0},uSmear:{value:0}},vertexShader:`attribute float k; uniform float uZ0; ${fn} ${dn} varying vec3 vP,vRel; flat varying float vK; void main(){ vec3 w=position; w.z+=uZ0; vP=w; vK=k; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${qe} varying vec3 vP,vRel; flat varying float vK; uniform sampler2D tAc,tAn,tAh,tRm,tGr,tGl,tGs,tRef; uniform sampler2DArray tC,tN; uniform vec2 uRes; uniform float uNoRef,uSmear; uniform vec4 uOc[20]; ${an}
     float hs(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
     void main(){ if(uMir>.5) discard; float d=length(vRel); if(vK>3.5){ vec2 u=vec2(-vP.z,vP.y)*.5; u.y=-u.y; vec3 c=texture(tC,vec3(u,0.)).rgb; vec4 g=texture2D(tGr,vec2(-vP.z,-vP.y)*.13); c*=vec3(.62,.50,.42)*(1.-.75*min(g.r+g.g*.6,1.)); float t=clamp(vP.y/8.,0.,1.); c*=vec3(.12,.075,.10)+vec3(.42,.26,.30)*t*t; gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); return; } vec3 V=-vRel/d; vec2 q=vec2(-vP.z,vP.x); vec3 N=vec3(0.,1.,0.); vec3 base; float r=.7; vec3 f0=vec3(.04); float pud=0.; float wet=0.;
      vec2 gu=vec2(-vP.z/240.,1.-(9.-vP.x)/19.); vec4 A=texture2D(tGl,vec2(gu.x,gu.y)); vec3 E=A.rgb*A.rgb*3.; float S=texture2D(tGs,gu).r; if(vK>2.5){ E=vec3(.30,.18,.30); S=smoothstep(9.,16.,vP.x)*.095; }
      // the machine above keeps light off the ground
      vec2 bp=vec2(vP.x-uBike.x,vP.z-uBike.z); float cy=uBikeR.x,sy=uBikeR.y; vec2 l=vec2(bp.x*cy-bp.y*sy,bp.x*sy+bp.y*cy); float occ=1.-.86*exp(-sq(l.x/.30))*smoothstep(1.35,.55,abs(l.y))*uBike.w; float tyre=1.-.93*exp(-sq(l.x/.085))*(exp(-sq((l.y+.74)/.15))+exp(-sq((l.y-.70)/.17)))*uBike.w; occ*=tyre;
      if(vK<2.5&&d<90.) for(int i=0;i<20;i++){ vec4 b=uOc[i]; if(b.w<=0.) break; vec2 q=abs(vP.xz-b.xy)-vec2(b.z,b.w); float sd=length(max(q,0.))+min(max(q.x,q.y),0.); float w=min(b.z,.6); occ*=1.-.84*smoothstep(w*.75+.10,-w*.55,sd); } shBias=0.; float lb=length(bp); float sh=lb<12.?mix(shBike(vP,.0012+.0011*lb),1.,smoothstep(7.,11.5,lb)):1.;
      float keep=smoothstep(.25,.95,vK<2.5?min(sh,occ):1.);
      if(vK<.5){ vec2 u=q/1.2; vec2 u2=vec2(u.x*.31+u.y*.12,u.y*.31-u.x*.12); vec3 c=texture2D(tAc,u).rgb; vec3 n=texture2D(tAn,u).rgb; float h=texture2D(tAh,u).r; if(keep<.98){ float ll=log2(1024.*max(length(dFdx(u)),length(dFdy(u)))); vec3 cs=vec3(0.),ns=vec3(0.); float hh=0.,jj=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=0;i<10;i++){ vec2 w=u+vec2((float(i)+jj-5.)*uSmear/12.,0.); cs+=textureLod(tAc,w,ll).rgb; ns+=textureLod(tAn,w,ll).rgb; hh+=textureLod(tAh,w,ll).r; } float kk=1.-keep; c=mix(c,cs*.1,kk); n=mix(n,ns*.1,kk); h=mix(h,hh*.1,kk); } c=mix(c,texture2D(tAc,u2).rgb,.35+.35*smoothstep(12.,40.,d)); vec3 M=texture2D(tRm,vec2(q.x/60.,(q.y+5.8)/11.6)).rgb; float mac=vn(q*vec2(.05,.35))*.6+vn(q*vec2(.35,.9)+7.)*.4;
       base=c/1.6*(.80+.5*mac); base=mix(base,vec3(.012),M.b*.72); vec3 pc=vec3(.50,.47,.40)*(.7+.3*h); float pt=M.g*smoothstep(.10,.45,h+M.g*.45); base=mix(base,pc,pt*.86); r=mix(n.b,.62,pt); r=mix(r,.55,M.b*.8); vec2 t=(n.rg*2.-1.)*mix(1.,.35,max(pt,M.b*.7));
       float lev=(M.r-.5)/.16; float water=smoothstep(.10,-.55,lev+(h-.5)*.55); wet=smoothstep(1.7,-.2,lev+mac*.6-.3); pud=water; base*=mix(1.,.42,wet); r=mix(r,.24,wet*.85); r=mix(r,.045,pud); 
       vec2 rp=(vec2(vn(q*7.+uTime*.6),vn(q*7.+9.-uTime*.5))-.5)*.012; t=mix(t,rp,pud); float fl=smoothstep(60.,8.,d); N=normalize(vec3(t.y,1./mix(.35,1.,fl),-t.x)); if(pud>.5) N=normalize(vec3(rp.x,1.,rp.y)); f0=vec3(mix(.04,.022,max(wet,pud))); }
      else if(vK<2.5){ vec2 u=q*.5; u.y=-u.y; vec3 c=texture(tC,vec3(u,3.)).rgb; vec3 n=texture(tN,vec3(u,3.)).rgb; vec4 g=texture2D(tGr,q*.13); vec3 tint=vK<1.5?vec3(.62,.60,.56):vec3(.72,.62,.55); base=c*tint; float f=min(.55*(.2+g.r)*.5+.3*g.g*.6,.9); base=mix(base,base*vec3(.17,.145,.115),f); vec2 t=n.rg*2.-1.; wet=smoothstep(.45,.85,g.g*.7+vn(q*.4)*.5); r=mix(n.b,.22,wet*.8); base*=mix(1.,.55,wet); N=normalize(vec3(-t.y,1.4,-t.x)); f0=vec3(.035); }
      else { float a=vn(q*1.1)*.5+vn(q*4.3)*.3+vn(q*13.)*.2; float w=smoothstep(25.,33.,vP.x+vn(q*.12)*5.); base=mix(vec3(.46,.33,.22),vec3(.17,.12,.085),w)*(.72+.45*a); r=mix(.9,.16,w); N=normalize(vec3((vn(q*3.)-.5)*.5*(1.-w),1.,(vn(q*3.+5.)-.5)*.5*(1.-w))); }
      S*=dyn(vP)*sh*mix(1.,tyre,.9*step(vK,2.5)); E*=occ; E+=tailL(vP,vec3(0.,1.,0.));
      float gl=max(uSunD.y,.02); float nl=max(dot(N,uSunD),0.); float nv=max(dot(N,V),.02); vec3 c=base*(E+uSunE*S*mix(1.,min(nl/gl,3.),.8)); vec2 eb=envB(r,nv); vec3 fr=f0*eb.x+eb.y;
      vec3 R=reflect(-V,N); R.y=abs(R.y)+.003; vec3 e;
      if(vK<.5&&uNoRef<.5){ // mirrored picture of the street, smeared as rough tar smears it
        vec2 uv=gl_FragCoord.xy/uRes; vec2 o=N.xz*vec2(.9,1.)*(.05+.10*pud); o.y=abs(o.y)*1.; float rr=clamp(r*1.25-.03,0.,1.); vec3 a=vec3(0.),w=vec3(0.); float bl=rr*(.05+.55/(1.+d*.09)); for(int i=-3;i<=3;i++){ float fi=float(i)+.35*(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5); float k=exp(-fi*fi*.18); vec2 s=uv+vec2(N.x*.10*(1.-pud)+o.x*.4,-N.z*.08*(1.-pud)+fi*bl*.33); s.y=min(s.y,.995); a+=min(textureLod(tRef,s,clamp(rr*6.5,0.,5.)).rgb,vec3(24.))*k; w+=k; } e=a/w; vec3 pe=probe(vP+vec3(0.,.15,0.),R,r); e=mix(e,pe,smoothstep(.34,.6,r)); }
      else if(vK>2.5) e=skyLow(R); else e=probe(vP,R,r);
      float so=clamp(dot(E,vec3(.4))*2.6,0.,1.)*mix(1.,occ,.6); c+=e*fr*mix(so,1.,max(pud,vK<.5?.5:0.)*occ); vec3 sp=uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),nl)*min(S*(vK>2.5?1.:10.),1.); c+=min(sp,vec3(16.))*.62;
      gl_FragColor=vec4(fogged(c,vRel,vP.y),keep); }`}),o=new jt(r,a);return o.frustumCulled=!1,o.renderOrder=2,o}function sh(){let i=new hs(1,1,40,90),t=i.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s)+.5,a=t.getY(s)+.5;t.setXYZ(s,33+5200*r**3.2,-2.45,220-5200*a**2.4)}i.computeVertexNormals();let e=Le({side:ae,uniforms:{uSun0:{value:1}},vertexShader:`${fn} ${dn} varying vec3 vP,vRel; void main(){ vec3 w=position; w.z+=uCamZ; vP=w; vec3 b=bend(vec3(w.x,w.y,max(w.z,uCamZ-650.))); b.z=w.z; vRel=b-cameraPosition; if(uMir>.5){ gl_Position=vec4(2.,2.,2.,1.); return; } gl_Position=projectionMatrix*viewMatrix*vec4(b,1.); }`,fragmentShader:`${qe} varying vec3 vP,vRel; ${an} float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } vec3 nd(vec2 p){ vec2 i=floor(p),f=fract(p); vec2 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=hs(i),b=hs(i+vec2(1,0)),c=hs(i+vec2(0,1)),d=hs(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx)); }
     void main(){ float d=length(vRel); vec3 V=-vRel/d; vec2 p=vec2(vP.x,vP.z); vec2 s=vec2(0.); float h=0.; float a=.55,f=.055; vec2 w=vec2(-.9,.25); for(int i=0;i<7;i++){ float fw=smoothstep(.9,.25,f*d*.0032); if(fw<=0.) break; vec3 n=nd(p*f*vec2(1.6,.7)+w*uTime*(.5+.12*float(i))+float(i)*17.); h+=(n.x-.5)*a; s+=n.yz*vec2(1.6,.7)*a*f*fw; a*=.52; f*=1.93; p=mat2(.86,.5,-.5,.86)*p; w=w.yx*vec2(1.,-1.); }
      float vr=.035+.10*smoothstep(20.,700.,d); vec3 N=normalize(vec3(-s.x*1.5,1.,-s.y*1.5)); float nv=max(dot(N,V),.0); float F=.02+.98*pow(1.-nv,5.); F=mix(F,.42,smoothstep(60.,900.,d)*.75); vec3 R=reflect(-V,N); R.y=abs(R.y)+vr*.8; vec3 c=skyLow(normalize(R))*F; float sh=smoothstep(33.,64.,vP.x+h*5.); c+=mix(vec3(.13,.115,.085),vec3(.012,.040,.045),sh)*(.8+.5*h)*(1.-F); vec3 Ns=N; vec3 H=normalize(V+uSunD); float al=vr*vr*1.4+.004; float sp=dGGX(max(dot(Ns,H),0.),sqrt(al)*1.05); c+=uSunE*3.14*min(sp*.05,14.)*(.35+.65*pow(1.-max(dot(V,H),0.),2.));
      // surf: three lines of broken white running in
      float fo=0.; for(int i=0;i<3;i++){ float t=fract(uTime*.045+float(i)*.333); float x=mix(72.,34.,t)+nd(vec2(vP.z*.03,float(i)*9.+floor(uTime*.045+float(i)*.333))).x*9.+nd(vec2(vP.z*.16,float(i)*5.)).x*2.; float k=vP.x-x; float n=nd(vP.xz*vec2(1.3,.8)+uTime*.2).x*.6+nd(vP.xz*4.).x*.4; fo=max(fo,(smoothstep(-.4,.2,k)*smoothstep(5.+6.*t,0.,k)*smoothstep(.30,.75,n+smoothstep(3.,0.,k)*.5))*smoothstep(0.,.25,t)*smoothstep(1.,.85,t)); } c=mix(c,vec3(.86,.70,.72)*.75+uSunE*.10,fo*.9*smoothstep(500.,60.,d)); gl_FragColor=vec4(fogged(c,vRel,0.),1.); }`}),n=new jt(i,e);return n.frustumCulled=!1,n.renderOrder=3,n}function rh(){let i=Le({side:ae,depthWrite:!1,vertexShader:"uniform float uMir; varying vec3 v; void main(){ v=position; vec3 p=position; if(uMir>.5) p.y=-p.y; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*p,1.); gl_Position=q.xyww; }",fragmentShader:`${qe} varying vec3 v; uniform sampler2D tSkyD; ${an}
   void main(){ vec3 d=normalize(v); float az=atan(d.x,-d.z)-uHead; float t=sqrt(asin(clamp(d.y,0.,1.))/1.5707963); vec3 c=skyLow(d); if(uMir<.5){ float dt=texture2D(tSkyD,vec2(az/6.2831853+.5,t)).r; c*=dt*dt*4.; } float s=dot(d,uSunD); float cl=1.; c+=vec3(1.,.62,.32)*smoothstep(.99988,.99994,s)*60.; c+=vec3(1.,.50,.24)*(1.6*pow(max(s,0.),2600.)+.9*pow(max(s,0.),420.)+.30*pow(max(s,0.),70.)); 
    // far headland, a lighthouse and the first lights over there
    float a=az+uHead; float hh=0.; { float x=a*24.; float n=sin(x*.9+1.)*.5+sin(x*2.3)*.3+sin(x*5.7+2.)*.12+sin(x*13.)*.05; hh=(.0135+.0075*n)*smoothstep(.30,.02,a)*smoothstep(-.9,-.55,a); hh+=.0022*smoothstep(.7,.3,a)*smoothstep(-.3,.2,a)*(1.+.6*sin(x*9.)); } float e=d.y; float w=fwidth(e)*1.2+1e-5; float mk=smoothstep(w,-w,e-hh); float lx=abs(a-.155); float lt=smoothstep(.0011,.0008,lx)*smoothstep(.031,.0305,e); mk=max(mk,lt*step(0.,e)); vec3 hc=mix(vec3(.16,.10,.17),c,.62); c=mix(c,hc,mk); if(e<hh&&e>0.){ vec2 g=vec2(a*420.,e*900.); vec2 i=floor(g); float r=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5); if(r>.955) c+=vec3(1.,.62,.28)*smoothstep(.5,.1,length(fract(g)-.5))*1.6*(uMir>.5?0.:1.); } float bl=pow(max(sin(uTime*1.1),0.),24.); c+=vec3(1.,.85,.6)*bl*3.*smoothstep(.004,0.,length(vec2(a-.155,e-.0315)));
    gl_FragColor=vec4(c,1.); }`}),t=new jt(new Pr(1,48,32),i);return t.frustumCulled=!1,t.renderOrder=4,t}function ah(i,t){let e=new Se,n=[],s=Le({side:ae,vertexShader:`attribute vec4 pos,nrm,col; attribute vec4 iA; attribute vec2 iB; uniform float uSc,uTime; uniform vec3 uOff; ${fn} ${dn} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.x; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=R*p; float h=w.y; vW=col.a; vH=length(p.xz); float g=sin(uTime*.9+iA.x+iA.z*.13)*.5+sin(uTime*2.1+iA.z*.31)*.25; w.x-=(.10+.10*g)*pow(h/10.,2.); float k=vW; w+=vec3(-.32,.05,.10)*k*k*(.8+.6*g)+vec3(.05,.07,.05)*k*k*sin(uTime*vec3(5.1,4.3,6.2)+dot(p,vec3(1.7,.9,2.3))+iA.z); w+=iA.xyz; vP=w; vN=R*nrm.xyz; vM=nrm.w*127.; vC=col.rgb*col.rgb; vU=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${qe} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; ${an} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN); vec3 V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); vec3 b=vC; float nl=dot(N,uSunD); if(!gl_FrontFacing&&vM>.5){ N=-N; nl=-nl; } vec3 E; float S; float low=smoothstep(3.2,.4,vP.y)*step(abs(vP.x),9.); E=mix(vec3(.25,.155,.26)*(.85+.25*N.y)+vec3(.20,.075,.03)*max(N.x*.8-N.z*.6,0.),irr(vP,N),low); S=mix(1.,sunAt(vP),low); if(vP.x>9.) S*=smoothstep(-1.5,2.5,vP.y); vec3 c;
      if(vM<.5){ float g=fract(sin(dot(floor(vP.yy*vec2(30.,7.)),vec2(12.9,78.2)))*43758.5); b*=.8+.35*g; c=b*(E+uSunE*S*max(nl,0.)); }
      else { float deep=smoothstep(.1,2.6,vH); E*=mix(.22,.80,deep); S*=mix(.18,.80,deep); c=b*.68*(E+uSunE*S*max(nl,0.))+b*vec3(1.7,1.9,.7)*.34*(uSunE*S*max(-nl,0.)+E); float nv=max(dot(N,V),.03); vec3 R=reflect(-V,N); c+=skyLow(R)*(.03+.22*pow(1.-nv,5.))*.7*deep; c+=min(uSunE*3.14*sunSpec(N,V,vec3(.04),.46,max(nl,0.))*S,vec3(1.6))*.6; }
      c*=mix(1.,.8,step(.5,vM)); gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`}),r=3;for(let a=0;a<r;a++)for(let o=0;o<3;o++){let c=i.h.palm[a][o],l=new Zn;l.setAttribute("pos",new te(i.get(c.pos),4)),l.setAttribute("position",l.attributes.pos),l.setAttribute("nrm",new te(i.get(c.nrm),4,!0)),l.setAttribute("col",new te(i.get(c.col),4,!0)),l.setIndex(new te(i.get(c.idx),1));let h=new En(new Float32Array(800),4),d=new En(new Float32Array(400),2);h.setUsage(ui),d.setUsage(ui),l.setAttribute("iA",h),l.setAttribute("iB",d),l.instanceCount=0;let f=s.clone();f.uniforms={...s.uniforms,uSc:{value:c.sc},uOff:{value:new O(...c.off)}};let m=new jt(l,f);m.frustumCulled=!1,m.renderOrder=1,e.add(m),(n[a]||=[])[o]=m}return{group:e,L:n}}function oh(i){let t=[],e=[],n=[];for(let o of i){let c=o.length;for(let l=0;l<c;l++){let h=o[Math.max(0,l-1)],d=o[Math.min(c-1,l+1)];for(let f of[-1,1])t.push(...o[l]),e.push(d[0]-h[0],d[1]-h[1],d[2]-h[2],f);if(l){let f=t.length/3;n.push(f-4,f-3,f-2,f-3,f-1,f-2)}}}let s=new Zn;s.setAttribute("position",new we(t,3)),s.setAttribute("d",new we(e,4)),s.setIndex(n),s.setAttribute("iz",new En(new Float32Array(4),1)),s.instanceCount=0;let r=Le({transparent:!0,depthWrite:!1,side:ae,vertexShader:`attribute vec4 d; attribute float iz; uniform vec2 uRes; ${fn} ${dn} varying float a; varying vec3 vRel; void main(){ vec3 w=position; w.z+=iz; vec4 A=place(w),B=place(w+normalize(d.xyz)*.3); vec2 t=normalize((B.xy/B.w-A.xy/A.w)*uRes+1e-5); vRel=bend(w)-cameraPosition; float r=.011; float px=r*uRes.y*projectionMatrix[1][1]/A.w*.5; float w0=max(px,.7); a=min(px/w0,1.)*.95; A.xy+=vec2(-t.y,t.x)*d.w*w0/uRes*2.*A.w; gl_Position=A; }`,fragmentShader:`${qe} varying float a; varying vec3 vRel; ${an} void main(){ vec3 c=vec3(.012,.010,.012); gl_FragColor=vec4(fogged(c,vRel,8.),a); }`}),a=new jt(s,r);return a.frustumCulled=!1,a.renderOrder=5,a}var Vg=["body","steer","forkLow","wheelF","wheelR","swing","chain"],cc=`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; uniform mat4 uM; ${fn} ${dn} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM; void main(){ vO=pos.xyz*uSc; vec3 w=(uM*vec4(vO,1.)).xyz; vP=w; vN=mat3(uM)*nrm.xyz; vU=uv0/4096.; vC=col; vM=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,lc=`varying vec3 vP,vN,vRel; ${an}
 float hs3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hs3(i),hs3(i+vec3(1,0,0)),f.x),mix(hs3(i+vec3(0,1,0)),hs3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs3(i+vec3(0,0,1)),hs3(i+vec3(1,0,1)),f.x),mix(hs3(i+vec3(0,1,1)),hs3(i+vec3(1,1,1)),f.x),f.y),f.z); }
 vec3 tbn(vec3 N,vec2 uv,vec2 t){ t.y=-t.y; vec3 q0=dFdx(vRel),q1=dFdy(vRel); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 nv=N; if(uMir>.5) nv.y=-nv.y; vec3 a=cross(q1,nv),b=cross(nv,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-16)); vec3 n=normalize(T*iv*t.x+B*iv*t.y+nv*sqrt(max(1.-dot(t,t),.05))); if(uMir>.5) n.y=-n.y; return n; }
 vec3 eye(){ return -normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); }`;function hh(i,t){let e=i.h.mat,n=e.length,s=v=>e.findIndex(p=>p.n===v),r=new Se,a={},o=new Se,c={uC:{value:e.map(v=>new Yt(...v.c,v.r))},uQ:{value:e.map(v=>new Yt(v.m,v.cc,0,0))},uE:{value:e.map(v=>new O(...v.e))},tHeat:{value:t.heat},tLea:{value:t.leather},tScr:{value:t.screen},tPla:{value:t.plate},tTyr:{value:t.tyre},uBrk:{value:0},uSpin:{value:0}},l=`${qe} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; uniform vec4 uC[${n}],uQ[${n}]; uniform vec3 uE[${n}]; uniform sampler2D tHeat,tLea,tScr,tPla,tTyr; uniform float uBrk,uPart; ${lc}
   uniform vec2 uFan; void main(){ if(uMir>.5&&vP.y<-.17) discard; float rr=length(vO.yz); bool zone=uFan.x>.5&&rr>.07&&rr<.225; if(uFan.y>.5?!zone:zone) discard; int m=int(vM+.5); vec3 N=normalize(vN),V=eye(); if(dot(N,V)<-.2&&!gl_FrontFacing) N=-N; vec4 c4=uC[m]; vec3 base=c4.rgb; float r=c4.a,me=uQ[m].x,cc=uQ[m].y; float ao=vC.r,gr=vC.g,ed=vC.b; vec2 uv=vU; vec3 em=uE[m];
    float nz=n3(vO*34.)*.6+n3(vO*140.)*.4,nf=n3(vO*420.);
    if(m==${s("heat")}) base=texture2D(tHeat,uv).rgb; else if(m==${s("plate")}) base=texture2D(tPla,uv).rgb; else if(m==${s("screen")}){ base=vec3(.01); em=texture2D(tScr,uv).rgb*1.2; }
    if(m==${s("leather")}){ vec2 t=texture2D(tLea,uv).rg*2.-1.; N=tbn(N,uv,t); base*=.8+.6*nz; r+=.12*nz-.1*ed; } else if(m==${s("tyre")}){ vec2 t=texture2D(tTyr,uv).rg*2.-1.; N=tbn(N,uv,t); base=mix(vec3(.012),vec3(.045,.040,.036),.35*nz+.4*gr); r=.72+.2*nz; }
    if(m==${s("taillight")}) em*=.8+uBrk*7.; if(m==${s("headlight")}) em*=1.6;
    // dust, oil and rubbed edges
    float dirt=clamp(gr*(.45+.9*nz),0.,1.); bool pt=m==${s("paint")}||m==${s("paint2")}; if(pt){ base*=.93+.14*nf; r=mix(r,.34,dirt*.5); float wear=smoothstep(.72,1.,ed*(.55+.7*nz)); base=mix(base,vec3(.42,.38,.35),wear*.55); } else if(me>.5){ r=clamp(r+.16*nz*(.4+dirt)-.05,.04,1.); base*=.86+.24*nz; } else r=clamp(r+.1*(nz-.5),.05,1.);
    if(m==${s("black")}){ float w=smoothstep(.70,1.,ed*(.5+.7*nz)); base=mix(base,vec3(.32,.31,.30),w*.5); me=mix(me,1.,w*.5); base+=.006; }
    base=mix(base,vec3(.115,.082,.055),dirt*(pt?.30:.46)); me*=1.-.55*dirt; r=mix(r,.82,dirt*(pt?.35:.62)); float ccw=cc*(1.-.55*dirt);
    float nv=max(dot(N,V),.02); vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me); vec3 E=irr(vP,N)*ao*ao*1.05; float S=sunAt(vP)*shBike(vP+N*.006,.0022); float nl=max(dot(N,uSunD),0.); vec3 R=reflect(-V,N); vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.); 
    // the ground and the rider block part of what a low surface can see
    float gd=smoothstep(-.02,-.35,R.y)*.35; vec3 c=dc*(E+uSunE*S*nl+tailL(vP,N)*step(.5,1.)); c+=probe(vP,R,r)*(f0*eb.x+eb.y)*so*(1.-gd); c+=uSunE*3.14159*sunSpec(N,V,f0,max(r,.07),nl)*S;
    if(pt){ float fl=hs3(floor(vO*900.)); vec3 H=normalize(V+uSunD); c+=base*uSunE*S*nl*pow(max(dot(N,H),0.),18.)*(fl>.72?5.:.6)*.8; }
    if(ccw>0.){ float F=.04+.96*pow(1.-nv,5.); vec3 nn=normalize(N+(vec3(n3(vO*9.),n3(vO*9.+4.),n3(vO*9.+8.))-.5)*.012); vec3 Rc=reflect(-V,nn); c*=1.-F*ccw; c+=probe(vP,Rc,.035)*F*ccw*so*(1.-gd); c+=uSunE*3.14159*sunSpec(N,V,vec3(.04),.085,nl)*S*ccw; }
    c+=em; if(uFan.y>.5){ gl_FragColor=vec4(c,.30); return; } gl_FragColor=vec4(c,uMir>.5?1.:0.); }`,h=`${qe} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; ${lc} void main(){ vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; float F=.05+.95*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.02)*F+uSunE*3.14*sunSpec(N,V,vec3(.05),.06,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(c,F+.06); }`,d=new Ae({side:ae,uniforms:{},vertexShader:"attribute vec4 pos; uniform float uSc; uniform mat4 uM; void main(){ gl_Position=projectionMatrix*viewMatrix*uM*vec4(pos.xyz*uSc,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),f=[],m=0,g=v=>{let p=new Be;for(let[u,M,b,y]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["col","col",4,!0],["uv0","uv",2,!1]])p.setAttribute(u,new te(i.get(v[M]),b,y));return p.setAttribute("position",p.attributes.pos),p.setIndex(new te(i.get(v.idx),1)),p};for(let v of Vg){let p=i.h.part[v],u=g(p),M=i.h.far?.[v],b=M&&g(M),y=new At,C={...c,uSc:{value:p.sc},uM:{value:y},uFan:{value:new Nt}},w=new jt(u,Le({uniforms:C,vertexShader:cc,fragmentShader:l,side:ae}));w.frustumCulled=!1,r.add(w),a[v]={m:y,at:Ct(...p.at),mesh:w,near:u,far:b||u,sc:p.sc,fsc:M?M.sc:p.sc,u:C};let R=i.get(p.glass);if(R.length){let S=u.clone();S.setIndex(new te(R,1));let x=new jt(S,Le({uniforms:C,vertexShader:cc,fragmentShader:h,transparent:!0,depthWrite:!1,side:ae,blending:$n,blendSrc:Tn,blendDst:bn,blendSrcAlpha:Ns,blendDstAlpha:Tn}));x.frustumCulled=!1,x.renderOrder=7,r.add(x)}if(v==="wheelF"||v==="wheelR")for(let S=0;S<9;S++){let x=new At,T=new jt(u,Le({uniforms:{...C,uM:{value:x},uFan:{value:new Nt(1,1)}},vertexShader:cc,fragmentShader:l,side:ae,transparent:!0,depthWrite:!1,blending:$n,blendSrc:Ps,blendDst:bn,blendSrcAlpha:Ns,blendDstAlpha:Tn}));T.frustumCulled=!1,T.renderOrder=5,T.visible=!1,r.add(T),f.push({z:T,m:x,i:S,p:v,u:C})}let P=new jt(b||u,d.clone());P.material.uniforms={uSc:{value:M?M.sc:p.sc},uM:C.uM},P.frustumCulled=!1,o.add(P)}return{g:r,sh:o,parts:a,uni:c,spin(v,p){m=v>.01?1:0;for(let u of f)u.u.uFan.value.x=m,u.m.copy(a[u.p].m).multiply(new At().makeRotationX((u.i-4)*.105*v)),u.z.visible=!!m},fan(v){for(let p of f)p.z.visible=v&&!!m,p.u.uFan.value.x=v?m:0},lod(v){for(let p in a){let u=a[p];u.mesh.geometry=v?u.far:u.near,u.u.uSc.value=v?u.fsc:u.sc}}}}async function uh(i,t){let e=i.h,n=e.bones,s=n.length,r=Object.fromEntries(n.map((x,T)=>[x.n,T])),a=Array.from({length:s},()=>new At),o=new Se,c=new Se,l=e.anim,h=512,d=Math.ceil(l.verts/h),f=d*l.frames,m=new Float32Array(h*f*4),g=new Uint8Array(h*f*4),v=i.get(l.p),p=i.get(l.n),u=new Int16Array(l.verts*3),M=new Int8Array(l.verts*3);for(let x=0;x<l.frames;x++)for(let T=0;T<l.verts;T++){let D=(x*d*h+T)*4;for(let I=0;I<3;I++){let B=T*3+I,X=(x*l.verts+T)*3+I;u[B]+=v[X],M[B]+=p[X],m[D+I]=l.offset[I]+l.scale[I]*u[B],g[D+I]=M[B]+128}}let b=new Yn(jl(m.map((x,T)=>T%4===3?0:x)),h,f,ye,un);b.needsUpdate=!0;let y=new Yn(g,h,f,ye,Te);y.needsUpdate=!0;for(let x of[b,y])x.minFilter=x.magFilter=We;let C={uBn:{value:a},tAp:{value:b},tAnm:{value:y},uFr:{value:0},uWnd:{value:new Nt}},w=(x,T,D)=>`attribute vec4 pos,nrm,ji,wt; attribute vec2 uv0; uniform float uSc,uFr; uniform vec2 uWnd; uniform mat4 uBn[${s}]; ${T?"uniform highp sampler2D tAp,tAnm;":""} ${x?"":fn+dn+"varying vec3 vP,vN,vRel,vO; varying vec2 vU;"}
   void main(){ vec3 p=pos.xyz*uSc,n=nrm.xyz; ${T?`int id=gl_VertexID; int f0=int(uFr)%${l.frames},f1=(f0+1)%${l.frames}; float fk=fract(uFr); ivec2 a=ivec2(id%${h},id/${h}); p=mix(texelFetch(tAp,a+ivec2(0,f0*${d}),0).xyz,texelFetch(tAp,a+ivec2(0,f1*${d}),0).xyz,fk); n=normalize(mix(texelFetch(tAnm,a+ivec2(0,f0*${d}),0).xyz,texelFetch(tAnm,a+ivec2(0,f1*${d}),0).xyz,fk)*2.-1.004); { float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z); float a1=p.y*24.+p.x*7.-uWnd.x,a2=p.x*21.-p.y*13.+uWnd.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*uWnd.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*uWnd.y); }`:""} ${D?"p-=n*.013*smoothstep(.93,1.0,p.y);":""} mat4 M=uBn[int(ji.x)]*wt.x+uBn[int(ji.y)]*wt.y+uBn[int(ji.z)]*wt.z+uBn[int(ji.w)]*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${x?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=p; vP=w; vN=mat3(M)*n; vU=uv0; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,R={skin:1,shirt:2,tank:2,jeans:2,hair:3,visor:4},P=`${qe} varying vec3 vO; varying vec2 vU; uniform sampler2D tB,tNm,tO; ${lc} 
   void main(){ if(uMir>.5&&vP.y<-.17) discard; vec2 uv=vU; vec4 b4=texture2D(tB,uv); 
    #if KIND==3
     if(b4.a<.42) discard;
    #endif
    vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; vec3 Ng=N; N=tbn(N,uv,texture2D(tNm,uv).rg*2.-1.); vec3 o=texture2D(tO,uv).rgb; vec3 base=b4.rgb; float r=clamp(o.g,.06,1.),me=o.b,ao=o.r;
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
    gl_FragColor=vec4(c,uMir>.5?1.:0.); }`;for(let x in e.mesh){let T=e.mesh[x],D=new Be;for(let[W,nt,ht,mt]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["uv0","uv",2,!0],["ji","ji",4,!1],["wt","wt",4,!0]])D.setAttribute(W,new te(i.get(T[nt]),ht,mt));D.setAttribute("position",D.attributes.pos),D.setIndex(new te(i.get(T.idx),1));let I=x==="shirt",B=t[x],X={...C,uSc:{value:T.sc},tB:{value:B.b},tNm:{value:B.n},tO:{value:B.o}},k=R[x]||0,K=new jt(D,Le({uniforms:X,defines:{KIND:k,CLOTH:I?1:0},vertexShader:w(!1,I,x==="tank"),fragmentShader:P,side:ae,...x==="visor"?{transparent:!0,depthWrite:!1,blending:$n,blendSrc:Tn,blendDst:bn,blendSrcAlpha:Ns,blendDstAlpha:Tn}:{}}));if(K.frustumCulled=!1,K.renderOrder=x==="visor"?8:0,K.userData.small="hair extras tank visor gloves".includes(x),o.add(K),x!=="visor"){let W=new jt(D,new Ae({side:ae,uniforms:{...C,uSc:X.uSc},vertexShader:w(!0,I),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}));W.frustumCulled=!1,c.add(W)}}let S=n.map(x=>Ct(...x.p));return{g:o,sh:c,pal:a,uni:C,idx:r,P0:S,anim:l}}var u0=new ee,f0=new ee,ch=Ct(),Hg=Ct(),Pi=Ct(),d0=new At,p0=Ct(1,1,1),ps=(i,t,e,n)=>{let s=i.idx[t],r=i.P0[s];i.pal[s].makeRotationFromQuaternion(e),ch.copy(r).negate().applyQuaternion(e).add(n),i.pal[s].setPosition(ch)};function lh(i,t,e,n,s,r,a,o){let c=i.P0[i.idx[t]],l=i.P0[i.idx[e]],h=i.P0[i.idx[n]],d=c.distanceTo(l),f=l.distanceTo(h);Pi.subVectors(r,s);let m=Math.min(Pi.length(),(d+f)*.999);Pi.normalize();let g=(d*d-f*f+m*m)/(2*m),v=Math.sqrt(Math.max(0,d*d-g*g)),p=Hg.copy(a).addScaledVector(Pi,-a.dot(Pi)).normalize(),u=Ct().copy(s).addScaledVector(Pi,g).addScaledVector(p,v),M=Ct().copy(s).addScaledVector(Pi,m),b=new ee().setFromUnitVectors(Ct().subVectors(l,c).normalize(),Ct().subVectors(u,s).normalize()),y=new ee().setFromUnitVectors(Ct().subVectors(h,l).normalize(),Ct().subVectors(M,u).normalize());ps(i,t,b,s),ps(i,e,y,u),ps(i,n,o,M)}function fh(i,t){let e=p=>i.P0[i.idx[p]],n=new ee,s=e("hips").clone().add(Ct(t.hang*.55,t.bob*.6+Math.sin(t.t*1.7)*.0015,t.tuck*.02)),r=new ee().setFromEuler(new Xe(-t.tuck*.16+t.bob*1.2,-t.hang*.35,-t.hang*1));ps(i,"hips",new ee().slerp(r,.35),s);let a=s.clone(),o="hips",c=["spine","chest","neck"],l=new ee().slerp(r,.35),h=[.62,1,.8];c.forEach((p,u)=>{a=a.clone().add(Ct().subVectors(e(p),e(o)).applyQuaternion(l)),l=new ee().slerp(r,1).multiply(n.clone()),u===0&&(l=new ee().slerp(r,.7)),u===2&&(l=new ee().slerp(r,.6)),ps(i,p,l,a),o=p});let d=a.clone().add(Ct().subVectors(e("head"),e("neck")).applyQuaternion(l)),f=new ee().setFromEuler(new Xe(.02+t.tuck*.05+Math.sin(t.t*23)*t.shk,t.look,-t.lean*-.62,"YXZ"));ps(i,"head",f,d);let m=new ee().slerp(r,1),g=i.idx.chest,v=i.pal[g];for(let p of["L","R"]){let u=p==="L"?-1:1,M=e("upperarm_"+p).clone().applyMatrix4(v),b=Ct(0,.96,-.47),y=Ct(0,.91,.4147).normalize(),C=e("hand_"+p).clone().sub(b).applyAxisAngle(y,-t.bar).add(b),w=new ee().setFromAxisAngle(y,-t.bar),R=Ct().subVectors(e("forearm_"+p),e("upperarm_"+p).clone().add(e("hand_"+p)).multiplyScalar(.5));lh(i,"upperarm_"+p,"forearm_"+p,"hand_"+p,M,C,R,w);let P=e("thigh_"+p).clone().applyMatrix4(i.pal[i.idx.hips]),S=Ct().subVectors(e("shin_"+p),e("thigh_"+p).clone().add(e("foot_"+p)).multiplyScalar(.5));S.x+=u*Math.max(0,t.hang*u)*2.2,lh(i,"thigh_"+p,"shin_"+p,"foot_"+p,P,e("foot_"+p).clone(),S,n)}for(let p of i.pal)p.premultiply(t.M)}var Gg="varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Wg="precision highp float; varying vec2 v; ",Br=class{constructor(t){this.r=t,this.cam=new ls,this.sc=new li;let e=new Be;e.setAttribute("position",new we([-1,-1,0,3,-1,0,-1,3,0],3)),this.q=new jt(e),this.q.frustumCulled=!1,this.sc.add(this.q);let n=()=>({value:null}),s=()=>({value:new Nt}),r=(a,o)=>new Ae({vertexShader:Gg,fragmentShader:Wg+a,uniforms:o,depthTest:!1,depthWrite:!1});this.mb=r(`uniform sampler2D tC; uniform highp sampler2D tD; uniform mat4 uIV,uPV; uniform vec2 uPx; uniform float uK,uCap,uLane; uniform vec3 uCp; float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
     void main(){ vec4 c=texture2D(tC,v); float z=texture2D(tD,v).r; vec4 w=uIV*vec4(v*2.-1.,z*2.-1.,1.); w/=w.w; vec4 p=uPV*vec4(w.xyz,1.); float ln=smoothstep(9.2,7.4,abs(w.x))*smoothstep(7.,2.,w.y)*uLane; vec2 vel=(v-(p.xy/p.w*.5+.5))*uK*c.a*mix(1.,w.y<-.09?.30:.06,ln); float l=length(vel/uPx); if(l<.8){ gl_FragColor=vec4(c.rgb,c.a); return; } vel*=min(1.,uCap/l); l=min(l,uCap); int nn=int(clamp(l*.55,6.,22.)); float j=hs(gl_FragCoord.xy)-.5; vec3 s=c.rgb; float n=1.; for(int i=1;i<=nn;i++){ float t=(float(i)-.5+j)/float(nn)-.5; vec4 q=texture2D(tC,v+vel*t); float k=mix(.0,1.,smoothstep(.2,.8,q.a)); s+=min(q.rgb,vec3(30.))*k; n+=k; } gl_FragColor=vec4(s/n,c.a); }`,{tC:n(),tD:n(),uIV:{value:new At},uPV:{value:new At},uPx:s(),uK:{value:1},uCap:{value:30},uLane:{value:1},uCp:{value:new O}}),this.dn=r("uniform sampler2D tC; uniform vec2 uPx; uniform float uF; vec3 s(vec2 o){ vec3 c=texture2D(tC,v+o*uPx).rgb; if(uF>.5){ c=min(c,vec3(40.)); float l=max(c.r,max(c.g,c.b)); c*=1./(1.+l*.06); } return c; } void main(){ vec3 a=s(vec2(-2.,-2.)),b=s(vec2(0.,-2.)),c=s(vec2(2.,-2.)),d=s(vec2(-2.,0.)),e=s(vec2(0.)),f=s(vec2(2.,0.)),g=s(vec2(-2.,2.)),h=s(vec2(0.,2.)),i=s(vec2(2.,2.)),j=s(vec2(-1.,-1.)),k=s(vec2(1.,-1.)),l=s(vec2(-1.,1.)),m=s(vec2(1.,1.)); gl_FragColor=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }",{tC:n(),uPx:s(),uF:{value:0}}),this.up=r("uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uW; void main(){ vec3 s=vec3(0.); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) s+=texture2D(tC,v+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y))); gl_FragColor=vec4(mix(texture2D(tB,v).rgb,s/16.,uW),1.); }",{tC:n(),tB:n(),uPx:s(),uW:{value:.6}}),this.ray=r("uniform sampler2D tC; uniform highp sampler2D tD; uniform vec2 uS,uA; uniform float uOn; float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 d=(uS-v); float j=hs(gl_FragCoord.xy); vec3 s=vec3(0.); float w=1.; for(int i=0;i<28;i++){ vec2 p=v+d*(float(i)+j)/28.*.92; if(p.x>1.||p.y>1.||p.x<0.||p.y<0.) { vec2 e=clamp(p,vec2(.002),vec2(.998)); p=e; } float z=step(.99995,texture2D(tD,p).r); float f=smoothstep(.62,0.,length((p-uS)*uA)); s+=min(texture2D(tC,p).rgb,vec3(5.))*z*f*w; w*=.972; } gl_FragColor=vec4(s/18.*uOn,1.); }",{tC:n(),tD:n(),uS:s(),uA:s(),uOn:{value:1}}),this.co=r(`uniform sampler2D tC,tB,tR,tDirt; uniform highp sampler2D tD; uniform vec2 uPx; uniform float uT,uExp,uRz,uA,uLane; float hs(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
     vec3 agx(vec3 x){ const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); x=A*max(x,0.); x=clamp((log2(max(x,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=x*x,x4=x2*x2; x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; float l=dot(x,vec3(.2126,.7152,.0722)); x=pow(max(x,0.),vec3(1.27)); x=l+(x-l)*1.0+(x-l)*.18; const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return clamp(I*x,0.,1.); }
     void main(){ vec2 d=v-.5; float am=texture2D(tC,v).a*step(texture2D(tD,v).r,.99999); vec2 dr=d*uRz*smoothstep(.0,1.,am); vec3 c=vec3(0.); float ww=0.; if(uRz*am>.002){ for(int i=0;i<9;i++){ float t=(float(i)+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))/9.; vec4 q=texture2D(tC,v-dr*t*smoothstep(uLane>.5?.34:.12,uLane>.5?.8:.7,length((d-vec2(0.,.14*uLane))*vec2(1.,.8)))); float k=.02+q.a; c+=q.rgb*k; ww+=k; } c/=ww; } else c=texture2D(tC,v).rgb;
       vec3 b=texture2D(tB,v).rgb; c=mix(c,b,.05)+b*.006; c+=texture2D(tR,v).rgb*vec3(1.,.62,.40)*.034; c*=uExp; c*=1.-dot(d,d)*mix(.62,.34,uLane); c=agx(c);
      c=mix(c,c*c*(3.-2.*c),.22); vec3 sh=vec3(.90,.99,1.12),hl=vec3(1.015,1.,.985); float l=dot(c,vec3(.3,.6,.1)); c*=mix(sh,hl,smoothstep(.15,.75,l)); c+=(hs(vec3(gl_FragCoord.xy,fract(uT)*61.))-.5)*.011*(1.-l*.6); gl_FragColor=vec4(c,dot(c,vec3(.299,.587,.114))); }`,{tC:n(),tB:n(),tR:n(),tD:n(),uPx:s(),uT:{value:0},uExp:{value:1},uRz:{value:0},uLane:{value:1},uA:{value:1}}),this.fx=r("uniform sampler2D tC; uniform vec2 uPx; void main(){ vec4 m=texture2D(tC,v); float n=texture2D(tC,v+vec2(0.,uPx.y)).a,s=texture2D(tC,v-vec2(0.,uPx.y)).a,e=texture2D(tC,v+vec2(uPx.x,0.)).a,w=texture2D(tC,v-vec2(uPx.x,0.)).a; float mx=max(max(n,s),max(e,w)),mn=min(min(n,s),min(e,w)); mx=max(mx,m.a); mn=min(mn,m.a); vec3 c=m.rgb; if(mx-mn>max(.045,mx*.13)){ vec2 d=vec2(-(n-s),(e-w)); float k=max((n+s+e+w)*.03,.008); float r=1./(min(abs(d.x),abs(d.y))+k); d=clamp(d*r,vec2(-6.),vec2(6.))*uPx; vec3 a=.5*(texture2D(tC,v+d*(1./3.-.5)).rgb+texture2D(tC,v+d*(2./3.-.5)).rgb); vec4 q=.5*vec4(a,0.)+.25*(texture2D(tC,v-d*.5)+texture2D(tC,v+d*.5)); float l=dot(q.rgb,vec3(.299,.587,.114)); c=l<mn||l>mx?a:q.rgb; } else { vec3 a=texture2D(tC,v+vec2(uPx.x,0.)).rgb+texture2D(tC,v-vec2(uPx.x,0.)).rgb+texture2D(tC,v+vec2(0.,uPx.y)).rgb+texture2D(tC,v-vec2(0.,uPx.y)).rgb; c=max(c+(c*4.-a)*.09,0.); } gl_FragColor=vec4(c,1.); }",{tC:n(),uPx:s()}),this.pv=new At,this.cur=new At,this.first=!0,this.lv=6}size(t,e,n){this.W=t,this.H=e;for(let c of this.all||[])c.dispose();this.all=[];let s={type:un,minFilter:xe,magFilter:xe,depthBuffer:!1},r=(c,l,h={})=>{let d=new Je(Math.max(1,c|0),Math.max(1,l|0),{...s,...h});return this.all.push(d),d};this.main=r(t,e,{samples:n,depthBuffer:!0}),this.main.depthTexture=new qn(t,e,hn),this.ref=r(t*.5,e*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:$e,samples:0}),this.a=r(t,e),this.b=[],this.c=[];let a=t/2,o=e/2;for(let c=0;c<this.lv;c++,a/=2,o/=2)this.b.push(r(a,o)),this.c.push(r(a,o));this.s=r(t/4,e/4),this.l=r(t,e,{type:Te}),this.first=!0}run(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}finish(t,e,n=null){let s=this.mb.uniforms,r=(d,f)=>d.value.set(1/f.width,1/f.height);this.cur.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.uIV.value.copy(this.cur).invert(),this.first&&(this.pv.copy(this.cur),this.first=!1),s.uPV.value.copy(this.pv),e.prev&&s.uPV.value.multiply(e.prev),s.tC.value=this.main.texture,s.tD.value=this.main.depthTexture,r(s.uPx,this.main),s.uK.value=e.blur,s.uLane.value=this.co.uniforms.uLane.value=e.lane?1:0,s.uCap.value=this.W*.021,this.run(this.mb,this.a),this.pv.copy(this.cur);let a=this.dn.uniforms,o=this.a;for(let d=0;d<this.lv;d++)a.tC.value=o.texture,r(a.uPx,o),a.uF.value=d?0:1,this.run(this.dn,this.b[d]),o=this.b[d];let c=this.up.uniforms;for(let d=this.lv-2;d>=0;d--)c.tC.value=o.texture,c.tB.value=this.b[d].texture,r(c.uPx,o),c.uW.value=.64,this.run(this.up,this.c[d]),o=this.c[d];let l=this.ray.uniforms;l.tC.value=this.b[0].texture,l.tD.value=this.main.depthTexture,l.uS.value.copy(e.sun),l.uA.value.set(this.W/this.H,1),l.uOn.value=e.sunOn,this.run(this.ray,this.s);let h=this.co.uniforms;h.tC.value=this.a.texture,h.tB.value=o.texture,h.tR.value=this.s.texture,h.tD.value=this.main.depthTexture,h.uT.value=e.t%97,h.uExp.value=e.exp,h.uRz.value=e.rad,this.run(this.co,this.l),this.fx.uniforms.tC.value=this.l.texture,r(this.fx.uniforms.uPx,this.l),this.run(this.fx,n)}};var Zt=.008333333333333333,gt=(i,t,e)=>i<t?t:i>e?e:i,ce=(i,t,e)=>i+(t-i)*e,me=(i,t,e)=>(e=gt((e-i)/(t-i),0,1),e*e*(3-2*e)),Ee=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),pn=i=>i<0?-1:1,zr=i=>{let t=Math.floor(i),e=i-t,n=s=>{let r=Math.sin(s*127.1)*43758.5453;return r-Math.floor(r)};return ce(n(t),n(t+1),e*e*(3-2*e))},ms=i=>.0011*Math.sin(i*.0061+.4)+7e-4*Math.sin(i*.0137+2),mn=[{n:"Street",t:"Balanced: leans, turns and straightens up when you let go",G:25,max:.6,w:14,rate:4.2,vl:[4.8,7.4],k:3.4,kr:4.2,bend:.72,edge:.75,acc:13,brk:17,mu:1.12,slide:.6,grip:1,cam:.82},{n:"Quick",t:"Light: darts across with little lean, easiest to ride",G:34,max:.46,w:16.5,rate:5.2,vl:[6,8.8],k:4.4,kr:5.6,bend:.88,edge:1,acc:17,brk:25,mu:1.25,slide:.35,grip:2,cam:.7},{n:"Raw",t:"Heavy: big lean, holds its line until you steer it back, can slide out",G:12.5,max:.86,w:8.6,rate:2.8,lean:1,k:1.5,kr:2.6,bend:.5,edge:.4,acc:10,brk:12,mu:1.04,slide:1,grip:0,cam:.92}],Xg=["s","d","y","psi","lean","yaw","pitch","cf","cr","bar","hang","tuck","v","spin","hf","hr"],hc=.5,Os=5.7,kr=8.3-.34,Vr=-9.35,Hr=i=>Math.abs(i)>5.84?.15:0,Gr=class{constructor(){this.obs=[],this.ev=[],this.feel=mn[0],this.top=54,this.reset(20,.9,0),this.t=0,this.acc=0}reset(t,e,n){Object.assign(this,{s:t,y:e,d:e,psi:0,v:n,lean:0,leanV:0,r:0,beta:0,yaw:0,pitch:0,pitchV:0,cf:.04,cr:.04,cfV:0,crV:0,bar:0,hang:0,tuck:.1,spin:this.spin||0,brk:0,aL:0,h:0,hf:Hr(e),hr:Hr(e),hfV:0,hrV:0,side:Math.abs(e)>5.8?pn(e):0,boost:!1,down:null,over:0,use:0,rub:0,jolt:0,inp:0}),this.pr||={},this.save()}save(){for(let t of Xg)this.pr[t]=this[t]}at(t,e){return ce(this.pr[t],this[t],e)}update(t,e){for(this.acc+=Math.min(e,.1);this.acc>=Zt;)this.acc-=Zt,this.save(),this.step(t);return this.acc/Zt}fall(t,e,n,s,r){this.down||(this.down={why:t,vx:e,vs:n,n:s||[0,0],u:r||0,t:0},this.ev.push({type:"fall",why:t}))}step(t){this.t+=Zt;let e=this;if(e.down){e.down.t+=Zt;return}let n=e.feel,s=n.G,r=ms(e.s),a=e.top*(t.boost?1.17:1),o=me(.6,5,e.v),c=n.mu*s,l=gt(e.use,0,.98),h=c*Math.sqrt(1-l*l),d=t.thr*n.acc*(t.boost?1.6:1)*(1-Math.pow(gt(e.v/a,0,1.4),2.2));d<0&&(d=Math.max(d,-9)),t.thr||(d-=1.6+e.v*.045),e.brk=Ee(e.brk,t.brk,14,Zt),e.brk>.01&&e.v>.1&&(d-=Math.min(n.brk*e.brk,Math.max(h,c*.3))),e.rub>0&&(d-=5*e.rub),e.v=Math.max(0,e.v+d*Zt),e.v<.15&&!t.thr&&(e.v=0),e.aL=Ee(e.aL,e.v>.3?d:0,16,Zt),e.boost=!!t.boost;{let H=gt(t.steer,-1,1),Y=pn(H);if(Math.abs(H)<.02)e.inp=0;else{e.inp*Y<0&&(e.inp=0);let it=Math.abs(H),j=Math.abs(e.inp);e.inp=Y*(j<it?Math.min(it,Math.max(j,Math.min(it,.52))+2.6*Zt):it)}}let f=e.inp,m=Math.max(e.v,3),g=s*Math.tan(n.max),v=1.7/n.w,p=e.psi+e.r*v,u;if(n.lean&&Math.abs(f)>.04)u=f*Math.min(g*ce(.75,1,me(10,35,e.v)),m*1.5)*(1-me(.55,1.15,pn(f)*p*m/11));else{let H=n.lean?9:ce(n.vl[0],n.vl[1],me(8,45,e.v)),Y=f*Math.min(H/m,.55),it=pn(Y)||1,j=Math.max(0,(e.side?it>0?e.side>0?kr:30:e.side<0?-Vr:30:Os-.12)-it*e.y-.1);if(n.edge>.5&&f){let bt=Math.max(0,it*p)*m,wt=Math.sqrt(2*.42*g*Math.max(0,j-bt*.16))/m+(1-n.edge)*.02;Y=it*Math.min(Math.abs(Y),wt)}u=m*(f?n.k:n.kr)*(Y-p)}if(n.edge>.5||n.edge&&!f){let H=pn(p),Y=m*Math.abs(p),it=Math.max(.12,(e.side?H===e.side?H>0?kr:-Vr:30:Os-.12)-H*e.y-.15),j=Y*Y/(2*it);Y>.15&&j>g*.3&&H*u>-j&&(u=ce(u,-H*Math.min(j*1.15,g),Math.min(1,n.edge+.2)))}u+=r*e.v*e.v*n.bend;let M=Math.atan(u/s);M=n.max*Math.tanh(M/n.max)*o*(1-.22*e.brk);let b=n.w*ce(.7,1,me(2,12,e.v))*(1-.14*me(34,60,e.v));e.leanV+=(b*b*(M-e.lean)-1.8*b*e.leanV)*Zt,e.leanV=gt(e.leanV,-n.rate,n.rate),e.lean+=e.leanV*Zt;let y=s*Math.tan(e.lean),C=c*Math.sqrt(Math.max(.1,1-Math.pow(gt(e.aL/c,-.95,.95),2))),w=gt(y,-C,C);e.use=Math.abs(w)/c;let R=Math.max(0,Math.abs(y)-C)/s;e.over=R,e.r=ce(gt(w/m,-1.5,1.5)*o,0,e.v<.3?1:0),e.psi+=(e.r-r*e.v)*Zt;let P=Math.cos(e.psi),S=Math.sin(e.psi);e.y+=e.v*S*Zt,e.s+=e.v*P/(1-r*e.y)*Zt;let x=n.slide*pn(e.lean)*gt(R*1.5+me(.72,1,e.use)*(Math.max(0,e.aL)/s)*.55+e.brk*me(.25,.8,e.use)*.22,0,.62)*me(5,14,e.v);if(e.beta=Ee(e.beta,x,7,Zt),n.slide>=1&&Math.abs(e.beta)>.4&&e.v>8){e.fall("slide",e.v*S,e.v*P);return}e.d=e.y-hc*Math.sin(e.lean);let T=e.v*S-hc*Math.cos(e.lean)*e.leanV*.35;if(e.rub=Math.max(0,e.rub-Zt*5),e.jolt=Ee(e.jolt,0,6,Zt),e.side){e.side*e.d<5.52&&(e.side=0,e.ev.push({type:"drop"}));let H=e.y+.16*Math.sin(e.lean);if(H>kr||H<Vr){let Y=pn(H),it=Y>0?kr:Vr,j=Y*T;if(e.y+=it-H,j>5.5){e.fall("wall",e.v*S,e.v*P,[-Y,0],j);return}j>.05&&(e.bounce(Y,j,.3,.5,-1),e.ev.push({type:"scrape",u:j})),e.rub=1}}else{let H=pn(e.d);if(H*e.d>Os){let Y=H*T,it=Y/Math.max(e.v,1);Y>(n.edge>.5?5:e.v<7?.7:2.6)&&it>.07?(e.side=H,e.ev.push({type:"kerb",u:Y}),e.v-=Math.min(e.v*.06,2),e.leanV-=H*Y*.16,e.jolt=1):(e.y-=H*(H*e.d-Os),e.d=H*Os,Y>0&&(e.bounce(H,Y,.18,.3,1),Y>.5&&e.ev.push({type:"scuff",u:Y})))}}if(e.hit(),e.down)return;{let H=e.side?.15:0,Y=e.side?.15:0,it=gt(e.v*.45,1,5),j=(Rt,se,zt)=>(Rt<zt-1e-4?(se=0,Rt=Math.min(zt,Rt+it*Zt)):Rt>zt&&(se-=17*Zt,Rt+=se*Zt,Rt<=zt&&(Rt=zt,se=0)),[Rt,se]),bt=e.hf,wt=e.hr;[e.hf,e.hfV]=j(e.hf,e.hfV,H),e.lagT=e.hf!==e.hr?(e.lagT||0)+e.v*Zt:0,(e.lagT>1.44||e.v<1||Math.abs(e.hr-Y)<.001)&&([e.hr,e.hrV]=j(e.hr,e.hrV,Y)),e.hf>bt?e.cfV+=(e.hf-bt)*9:e.hf===H&&bt>H&&(e.cfV+=1.1),e.hr>wt?e.crV+=(e.hr-wt)*9:e.hr===Y&&wt>Y&&(e.crV+=1.1)}e.yaw=e.psi+e.beta-gt(hc*Math.cos(e.lean)*e.leanV/Math.max(e.v,9),-.16,.16)*.8;let D=b*b*(M-e.lean)-1.8*b*e.leanV;e.bar=Ee(e.bar,gt(-D*.0042*o+Math.atan(1.44*e.r/m)*1.5-e.beta*.8+f*.3*(1-me(1,5,e.v)),-.5,.5),22,Zt),e.hang=Ee(e.hang,gt(f*.085+e.lean*.17,-.2,.2)*o,9,Zt),e.tuck=Ee(e.tuck,t.brk>.3?.02:me(12,52,e.v)*.8+(t.boost?.2:0),3.5,Zt);let I=e.aL/s,B=t.thr>.8&&I>.6?gt((I-.6)*.3,0,.13)*me(26,6,e.v):0,X=I<-.86&&e.v>9?-gt((-I-.86)*.35,0,.05):0;e.pitchV+=((B||X)-e.pitch)*60*Zt-e.pitchV*11*Zt,e.pitch+=e.pitchV*Zt;let k=me(3,40,e.v),K=e.side?2.2:1,W=((zr(e.s*1.7)-.5)*.2*k+(zr(e.s*.31+9)-.5)*.22)*K,nt=((zr((e.s-1.44)*1.7)-.5)*.2*k+(zr((e.s-1.44)*.31+9)-.5)*.22)*K,ht=(1/Math.cos(e.lean)-1)*.06,mt=24,Bt=gt(.038-I*.044+ht,0,.11),ie=gt(.038+I*.032+ht,0,.1);e.cfV+=((Bt-e.cf)*mt*mt-e.cfV*mt*.62+W*26)*Zt,e.cf=gt(e.cf+e.cfV*Zt,-.005,.12),e.crV+=((ie-e.cr)*mt*mt-e.crV*mt*.62+nt*26)*Zt,e.cr=gt(e.cr+e.crV*Zt,-.005,.11),e.spin+=e.v*Zt/.3175}bounce(t,e,n,s,r){let a=this,o=-t*n*e;a.v=Math.max(1,a.v-s*e),a.psi=Math.asin(gt(o/Math.max(a.v,2),-.5,.5)),a.leanV+=t*r*e*.28,a.jolt=Math.max(a.jolt,gt(e/4,0,1)),a.cfV+=e*.12}hit(){let t=this,e=Math.sin(t.psi),n=Math.cos(t.psi),s=(t.s%240+240)%240;for(let r of t.obs){let a=r.s-(r.live?t.s:s);if(r.live||(a>120?a-=240:a<-120&&(a+=240)),Math.abs(a)>r.R+1.6)continue;let o=r.x-t.y;if(!(Math.abs(o)>r.R+1.6))for(let[c,l]of[[.86,.2],[.1,.33],[-.8,.22]]){let h=c*e-o,d=c*n-a,f=h*r.c-d*r.n,m=h*r.n+d*r.c,g=gt(f,-r.a,r.a),v=gt(m,-r.b,r.b),p=f-g,u=m-v,M=Math.hypot(p,u);if(M>l)continue;let b;if(M<1e-4){let X=r.a-Math.abs(f),k=r.b-Math.abs(m);X<k?(p=pn(f),u=0,b=X+l):(p=0,u=pn(m),b=k+l)}else p/=M,u/=M,b=l-M;let y=p*r.c+u*r.n,C=-p*r.n+u*r.c;if(Math.abs(C)>.5){let X=Math.abs(r.a*r.c)+Math.abs(r.b*r.n)+l-Math.abs(h);X<(t.feel.edge>.5?.42:.26)&&(y=pn(h),C=0,b=X,t.v*=c>0?.8:.97,t.leanV+=y*1.1)}let w=t.v*e-(r.vx||0),R=t.v*n-(r.vs||0),P=-(w*y+R*C);if(t.y+=y*b,t.s+=C*b,P<=0)continue;if(P>(r.soft?7:4.2)){t.fall(r.k||"hit",t.v*e,t.v*n,[y,C],P);return}let S=w+y*P*1.2,x=R+C*P*1.2,T=Math.hypot(S,x),D=Math.max(0,1-.3*P/Math.max(T,.5)),I=S*D+(r.vx||0),B=x*D+(r.vs||0);t.v=Math.max(.2,Math.hypot(I,Math.max(B,0))),t.psi=gt(Math.atan2(I,Math.max(B,.3)),-.6,.6),t.leanV-=y*P*.3*pn(1),t.jolt=Math.max(t.jolt,gt(P/3,.2,1)),t.ev.push({type:"knock",u:P,k:r.k});return}}}};var ue=(i=0,t=0,e=0)=>new O(i,t,e),Pe=1/120,fc=i=>Hr(i)-.15,Xr=-9.75,qr=8.26,dh={PEL:0,NECK:1,HEAD:2,SL:3,SR:4,EL:5,ER:6,HL:7,HR:8,HPL:9,HPR:10,KL:11,KR:12,FL:13,FR:14},Li=15,ph=["hips","neck","head","upperarm_L","upperarm_R","forearm_L","forearm_R","hand_L","hand_R","thigh_L","thigh_R","shin_L","shin_R","foot_L","foot_R"],Wr=()=>Array.from({length:Li},()=>ue()),uc=ue(0,.13,-.01),Bs=[.13,.11,.165,.08,.08,.055,.055,.05,.05,.11,.11,.075,.075,.07,.07],ks=[.34,.34,.8,.6,.6,1.5,1.5,2.2,2.2,.6,.6,1.1,1.1,1.7,1.7],gs=ks.map(i=>1/i),zs=gs.reduce((i,t)=>i+t,0),pi=ue(),dc=ue(),ze=ue(),Ii=ue(),Di=ue(),Kn=ue(),mh=ue(),di=new ee,qg=new At,fi=ue();function gh(i,t,e,n,s,r){ze.subVectors(t,i);let a=ze.length()||.001,o=(e+n)*.99;a>o&&(t.copy(i).addScaledVector(ze,o/a),a=o,ze.subVectors(t,i)),ze.divideScalar(a);let c=gt((e*e-n*n+a*a)/(2*a),-e,e),l=Math.sqrt(Math.max(0,e*e-c*c));return mh.copy(s).addScaledVector(ze,-s.dot(ze)).normalize(),r.copy(i).addScaledVector(ze,c).addScaledVector(mh,l)}var Yr=class{constructor(t){this.R=t;let e=o=>t.P0[t.idx[o]],n=this.rest=ph.map((o,c)=>c===2?e(o).clone().add(uc):e(o).clone()),s=(o,c)=>n[o].distanceTo(n[c]);this.L={torso:s(0,1),head:s(1,2),shW:n[dh.SR].x,hipW:n[dh.HPR].x,ua:s(3,5),fa:s(5,7),th:s(9,11),sh:s(11,13)};let r=[[0,1],[1,2],[1,3],[1,4],[3,4],[0,9],[0,10],[9,10],[3,9],[4,10],[3,10],[4,9],[3,5],[5,7],[4,6],[6,8],[9,11],[11,13],[10,12],[12,14]];this.sticks=r.map(([o,c])=>[o,c,s(o,c)]),this.apart=[[0,2,.66],[3,7,.22],[4,8,.22],[9,13,.36],[10,14,.36],[11,12,.17],[13,14,.15],[1,11,.36],[1,12,.36],[7,0,.2],[8,0,.2],[5,0,.3],[6,0,.3]],this.p=Wr(),this.q=Wr(),this.w=Wr();let a=(o,c,l,h)=>{let d=Wr(),f=this.L;d[1].set(0,f.torso,0),d[2].set(0,f.torso+f.head*.96,-.06);for(let m of[-1,1]){let g=m<0?0:1,v=d[3+g].set(m*f.shW,f.torso-.06,0),p=d[9+g].set(m*f.hipW,-.02,-.02);gh(v,d[7+g].set(...o[g]),f.ua,f.fa,dc.set(m*.7,h,.7),d[5+g]),gh(p,d[13+g].set(...c[g]),f.th,f.sh,dc.set(m*.25,.2,l),d[11+g])}return d};this.TUCK=a([[-.12,.62,-.3],[.14,.58,-.28]],[[-.15,-.4,-.14],[.16,-.52,-.06]],-1,-.4),this.SPRD=a([[-.46,.72,-.1],[.5,.22,-.08]],[[-.24,-.8,-.05],[.2,-.68,-.16]],-1,.1),this.LIMP=a([[-.42,.3,-.05],[.36,.12,-.1]],[[-.2,-.85,.02],[.17,-.76,-.08]],-1,-.2),this.f0=this.frames(this.rest).map(o=>o.clone().invert())}start(t,e,n){let s=this.R,r=ue();ph.forEach((a,o)=>{let c=s.idx[a];this.p[o].copy(s.P0[c]),o===2&&this.p[o].add(uc),this.p[o].applyMatrix4(s.pal[c]),r.addScaledVector(this.p[o],gs[o]/zs)});for(let a=0;a<Li;a++)ze.subVectors(this.p[a],r),pi.crossVectors(e,ze).add(t),this.q[a].copy(this.p[a]).addScaledVector(pi,-Pe);this.gT=0,this.air=0,this.flip=n,this.speed=t.length(),this.v0=0,this.still=0}step(){let t=this.p,e=this.q,n=15*Pe*Pe,s=0,r=0,a=0,o=0,c=0;for(let g=0;g<Li;g++){let v=gs[g]/zs;a+=(t[g].x-e[g].x)*v,o+=(t[g].y-e[g].y)*v,c+=(t[g].z-e[g].z)*v}let l=this.gT>0&&this.air<.06,h=1-(l?3.4:.5)*Pe,d=Math.hypot(a,c),f=d/Pe;l&&!this.v0&&(this.v0=f);let m=l?Math.min(d,Math.max(9,this.v0/2.7)*Pe*Pe)/(d||1):0;for(let g=0;g<Li;g++){let v=t[g],p=e[g],u=a+(v.x-p.x-a)*h-a*m,M=o+(v.y-p.y-o)*h,b=c+(v.z-p.z-c)*h-c*m;p.copy(v),v.x+=u,v.y+=M-n,v.z+=b}{Di.subVectors(t[1],t[0]).normalize(),Ii.subVectors(t[10],t[9]).add(pi.subVectors(t[4],t[3])),Ii.addScaledVector(Di,-Ii.dot(Di)).normalize(),Kn.crossVectors(Ii,Di);let g=me(0,.22,this.gT),v=l?me(5,1.2,f):0,p=ce(ce(.075,.05,g),.012,v),u=this.flip,M=0,b=0,y=0;for(let C=2;C<Li;C++){let w=u>0||C<3?C:C%2?C+1:C-1,R=this.TUCK[w],P=this.SPRD[w],S=this.LIMP[w],x=C<3?1:u,T=ce(ce(R.x,P.x,g),S.x,v)*x,D=ce(ce(R.y,P.y,g),S.y,v),I=ce(ce(R.z,P.z,g),S.z,v);fi.copy(t[0]).addScaledVector(Ii,T).addScaledVector(Di,D).addScaledVector(Kn,I).sub(t[C]).multiplyScalar(p);let B=fi.length();B>.03&&fi.multiplyScalar(.03/B),t[C].add(fi),e[C].addScaledVector(fi,.72),M+=fi.x*.28*gs[C],b+=fi.y*.28*gs[C],y+=fi.z*.28*gs[C]}M/=zs,b/=zs,y/=zs;for(let C=0;C<Li;C++)e[C].x+=M,e[C].y+=b,e[C].z+=y}for(let g=0;g<6;g++){let v=(p,u,M,b)=>{let y=t[p],C=t[u],w=C.x-y.x,R=C.y-y.y,P=C.z-y.z,S=Math.sqrt(w*w+R*R+P*P)||.001;if(b&&S>=M)return;let x=(S-M)/S/(ks[p]+ks[u]),T=x*ks[p],D=x*ks[u];y.x+=w*T,y.y+=R*T,y.z+=P*T,C.x-=w*D,C.y-=R*D,C.z-=P*D};for(let[p,u,M]of this.sticks)v(p,u,M);for(let[p,u,M]of this.apart)v(p,u,M,!0);if(g===2||g===5)for(let p=0;p<Li;p++){let u=t[p],M=e[p];u.x>qr-Bs[p]?(u.x=qr-Bs[p],M.x<u.x&&(M.x=u.x+(u.x-M.x)*.2)):u.x<Xr+Bs[p]&&(u.x=Xr+Bs[p],M.x>u.x&&(M.x=u.x+(u.x-M.x)*.2));let b=u.y-fc(u.x)-Bs[p];if(b>=0||(b<-.1&&u.y-fc(u.x)>-.12,u.y-=b,g<5))continue;r++;let y=u.x-M.x,C=u.z-M.z,w=Math.min(0,u.y-M.y+b);w<-.03&&p<3&&(s=Math.max(s,-w/Pe));let R=Math.hypot(y,C),P=R>0?Math.max(0,1-(3*Pe*Pe+Math.max(0,-w)*.25)/R):0,S=p<2?-w*.1:0;M.x=u.x-y*P,M.y=u.y-S,M.z=u.z-C*P}}Di.subVectors(t[1],t[0]),Ii.subVectors(t[10],t[9]),Kn.crossVectors(Di,Ii).normalize();for(let[g,v,p,u]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let M=t[g],b=t[v],y=t[p];ze.addVectors(M,y).multiplyScalar(.5);let C=((b.x-ze.x)*Kn.x+(b.y-ze.y)*Kn.y+(b.z-ze.z)*Kn.z)*u;if(C<.02){let w=(.02-C)*.5*u;b.addScaledVector(Kn,w),M.addScaledVector(Kn,-w*.5),y.addScaledVector(Kn,-w*.5)}}return r>1?(this.gT+=Pe,this.air=0):this.air+=Pe,this.speed=f,this.still=f<1&&l?this.still+Pe:0,s}shove(t,e,n,s){this.p[s].x+=t*n,this.p[s].z+=e*n}frames(t){let e=[],n=(c,l)=>{let h=c.clone().normalize(),d=l.clone().addScaledVector(h,-l.dot(h)).normalize(),f=ue().crossVectors(d,h);return new ee().setFromRotationMatrix(qg.makeBasis(d,h,f))},s=(c,l)=>ue().subVectors(t[l],t[c]),r=s(0,1),a=s(9,10).normalize(),o=s(3,4).normalize();e[0]=n(r,a),e[1]=n(r,o),e[2]=n(s(1,2),o);for(let[c,l,h,d,f]of[[3,5,7,o,3],[4,6,8,o,5],[9,11,13,a,7],[10,12,14,a,9]]){let m=s(c,l),g=s(l,h),v=ue().crossVectors(m,g).multiplyScalar((f>5,1)),p=m.length()*g.length();v.divideScalar(p||1),this.sg||(this.tmp=1);let u=(this.sgn||={})[f]||=v.dot(d)<0?-1:1,M=v.multiplyScalar(u).addScaledVector(d,.18);e[f]=n(m,M),e[f+1]=n(g,M)}return e}place(){let t=this.R,e=this.p,n=this.frames(e),s=f=>di.copy(n[f]).multiply(this.f0[f]).clone(),r=(f,m,g)=>{let v=t.idx[f];t.pal[v].makeRotationFromQuaternion(m),pi.copy(t.P0[v]).negate().applyQuaternion(m).add(g),t.pal[v].setPosition(pi)},a=f=>t.P0[t.idx[f]],o=s(0),c=s(1),l=o.clone().slerp(c,.5);r("hips",o,e[0]);let h=e[0].clone().add(ue().subVectors(a("spine"),a("hips")).applyQuaternion(o));r("spine",l,h),h.add(ue().subVectors(a("chest"),a("spine")).applyQuaternion(l)),r("chest",c,h),r("neck",c.clone().slerp(s(2),.5),e[1]);let d=s(2);r("head",d,e[2].clone().sub(uc.clone().applyQuaternion(d))),[["L",3,5,7,3],["R",4,6,8,5]].forEach(([f,m,g,v,p])=>{r("upperarm_"+f,s(p),e[m]);let u=s(p+1);r("forearm_"+f,u,e[g]),r("hand_"+f,u,e[v])}),[["L",9,11,13,7],["R",10,12,14,9]].forEach(([f,m,g,v,p])=>{r("thigh_"+f,s(p),e[m]);let u=s(p+1);r("shin_"+f,u,e[g]),r("foot_"+f,u,e[v])})}},$r=[];for(let i of[-.74,.7])for(let t=0;t<8;t++){let e=t/8*Math.PI*2;$r.push([0,.318+Math.sin(e)*.316,i+Math.cos(e)*.316,.75])}for(let i of[-1,1])$r.push([i*.43,1.02,-.4,.5],[i*.3,.36,.12,.45],[i*.2,.86,-.2,.5],[i*.16,.8,.55,.5],[i*.27,.42,.75,.45],[i*.19,.55,-.6,.5]);$r.push([0,.9,.86,.5],[0,.92,-.74,.5],[0,1.18,-.4,.5]);var Zr=class{constructor(){this.p=ue(),this.q=new ee,this.v=ue(),this.w=ue(),this.C=ue(0,.52,0),this.I=ue(1/.3,1/.34,1/.13)}start(t,e,n){t.decompose(this.p,this.q,pi),this.p.add(pi.copy(this.C).applyQuaternion(this.q)),this.v.copy(e),this.w.copy(n),this.spin=1}inv(t,e){return di.copy(this.q).invert(),e.copy(t).applyQuaternion(di).multiply(this.I).applyQuaternion(this.q)}step(){let t=ue(),e=ue(0,1,0),n=ue(),s=ue(),r=ue();this.v.y-=15*Pe;let a=0,o=0;for(let h=0;h<3;h++)for(let[d,f,m,g]of $r){t.set(d,f,m).sub(this.C).applyQuaternion(this.q);let v=this.p.x+t.x,p=this.p.y+t.y,u=(b,y)=>{r.crossVectors(this.w,t).add(this.v);let C=r.dot(b);if(C>0&&y<.02)return;let w=(D,I)=>(n.crossVectors(t,D),this.inv(n,s),1+dc.crossVectors(s,t).dot(D)),R=(D,I)=>{this.v.addScaledVector(D,I),n.crossVectors(t,D),this.inv(n,s),this.w.addScaledVector(s,I)},P=C<-1.2?.16:0,S=Math.max(0,(-(1+P)*C+Math.min(y,.05)*14)/w(b));h===0&&(a=Math.max(a,-C)),R(b,S),r.crossVectors(this.w,t).add(this.v);let x=r.addScaledVector(b,-r.dot(b)).clone(),T=x.length();if(T>.02){x.divideScalar(-T);let D=Math.min(g*S,T/w(x));R(x,D),o=Math.max(o,T)}},M=fc(v);p<M&&u(e,M-p),v>qr?u(ze.set(-1,0,0).clone(),v-qr):v<Xr&&u(ze.set(1,0,0).clone(),Xr-v)}this.p.addScaledVector(this.v,Pe),this.w.multiplyScalar(1-.5*Pe);let c=this.w.length();c>14&&this.w.multiplyScalar(14/c);let l=this.w;return di.set(l.x*Pe/2,l.y*Pe/2,l.z*Pe/2,0).multiply(this.q),this.q.set(this.q.x+di.x,this.q.y+di.y,this.q.z+di.z,this.q.w+di.w).normalize(),this.rub=Yg(this.rub||0,o,.12),a}mat(t){return t.makeRotationFromQuaternion(this.q).setPosition(pi.copy(this.C).negate().applyQuaternion(this.q).add(this.p))}},Yg=(i,t,e)=>i+(t-i)*e;var Jr=["paint","paint2","black","rubber","chrome","steel","glass","head","tail","ind","cloth","sign","canvas","dark","inside","cargo","lamp","rim"],vh=24,pc={paint:[1,1,1,.42,0,1],paint2:[1,1,1,.42,0,1],black:[.018,.018,.019,.55,0,0],rubber:[.013,.013,.013,.82,0,0],chrome:[.72,.71,.69,.16,1,0],steel:[.36,.35,.34,.42,1,0],glass:[.01,.012,.012,.04,0,0],head:[.9,.9,.88,.12,.6,1],tail:[.38,.012,.01,.16,0,1],ind:[.62,.2,.015,.18,0,1],cloth:[1,1,1,.88,0,0],sign:[1,1,1,.5,0,.5],canvas:[.03,.031,.034,.62,0,0],dark:[.008,.008,.008,.9,0,0],inside:[1,1,1,.7,0,0],cargo:[1,1,1,.8,0,0],lamp:[1,.85,.6,.4,0,0],rim:[.46,.46,.47,.34,1,0]},mc=i=>`attribute vec4 pos,nrm,col,iA,iB,iC,iD; attribute vec2 uv0; uniform float uSc; uniform vec3 uW[8]; ${i?"":fn+dn+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2;"}
 void main(){ int id=int(pos.w+.5),m=id%32,g=id/32; vec3 p=pos.xyz*uSc,n=nrm.xyz; if(g>0&&g<9){ vec3 w=uW[g-1]; float a=-iB.y*.29/w.z,c=cos(a),s=sin(a); mat3 R=mat3(1.,0.,0.,0.,c,s,0.,-s,c); if(w.y>0.){ float q=-iB.x,cc=cos(q),ss=sin(q); R=mat3(cc,0.,-ss,0.,1.,0.,ss,0.,cc)*R; } p=R*p+vec3(w.x,w.z,-w.y); n=R*n; } else { vec3 o=vec3(0.,.42,0.); vec3 q=p-o; float cp=cos(iB.w),sp=sin(iB.w),cr=cos(iC.w),sr=sin(iC.w); mat3 R=mat3(1.,0.,0.,0.,cp,sp,0.,-sp,cp)*mat3(cr,sr,0.,-sr,cr,0.,0.,0.,1.); p=R*q+o; p.y+=iD.w; n=R*n; }
  float c=cos(iA.w),s=sin(iA.w); mat3 Y=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=Y*p+iA.xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=pos.xyz*uSc; vP=w; vN=Y*n; vU=uv0; vC=col; vI=iB; vT=iC; vT2=iD.xyz; vM=m; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,xh=`${qe} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2; uniform vec4 uC[${Jr.length}]; uniform vec2 uQ[${Jr.length}]; uniform sampler2D tAt; ${an}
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
  gl_FragColor=vec4(fogged(c+em,vRel,vP.y),1.); }`;function _h(i,t){let e={uC:{value:Jr.map(o=>new Yt(...pc[o].slice(0,4)))},uQ:{value:Jr.map(o=>new Nt(pc[o][4],pc[o][5]))},tAt:{value:t}},n={},s=new Se,r=new Se;s.matrixAutoUpdate=r.matrixAutoUpdate=!1;for(let o in i.h.v){let c=i.h.v[o],l=Array.from({length:8},(d,f)=>new O(...c.w[f]||[0,0,1])),h=n[o]={l:[],w:c.w};c.l.forEach((d,f)=>{let m={};for(let C of["iA","iB","iC","iD"])m[C]=new En(new Float32Array(vh*4),4),m[C].setUsage(ui);let g={pos:[d.pos,4,!1],nrm:[d.nrm,4,!0],uv0:[d.uv,2,!0],col:[d.col,4,!0]},v={};for(let C in g)v[C]=new te(i.get(g[C][0]),g[C][1],g[C][2]);let p=C=>{let w=i.get(C);if(!w.length)return null;let R=new Zn;for(let P in v)R.setAttribute(P,v[P]);R.setAttribute("position",v.pos);for(let P in m)R.setAttribute(P,m[P]);return R.setIndex(new te(w,1)),R.instanceCount=0,R},u={...e,uSc:{value:d.sc},uW:{value:l}},M={ia:m,n:0,ms:[]},b=(C,w,R,P)=>{if(!C)return;let S=new jt(C,w);S.frustumCulled=!1,S.matrixAutoUpdate=!1,S.renderOrder=R,P.add(S),M.ms.push(S)},y=p(d.idx);b(y,Le({uniforms:u,vertexShader:mc(0),fragmentShader:xh,side:ae}),0,s),b(p(d.glass),Le({uniforms:u,defines:{GLASS:1},vertexShader:mc(0),fragmentShader:xh,side:ae,transparent:!0,depthWrite:!1,blending:$n,blendSrc:Tn,blendDst:bn}),6,s),f>0&&b(y,new Ae({uniforms:{...$t,...u},vertexShader:mc(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",side:ae}),0,r),h.l.push(M)})}return{group:s,sh:r,kinds:n,fill:(o,c)=>{for(let l in n)for(let h of n[l].l)h.n=0;for(let l of o){let h=n[l.k];if(!h)continue;let d=c(l);if(d<0)continue;let f=h.l[Math.min(d,h.l.length-1)],m=f.n;if(m>=vh)continue;f.n++;let g=f.ia;g.iA.setXYZW(m,l.x,l.y,l.z,l.yaw),g.iB.setXYZW(m,l.steer||0,l.spin||0,(l.lamp?2:0)+(l.brk?.999:0),l.pitch||0),g.iC.setXYZW(m,...l.c,l.roll||0),g.iD.setXYZW(m,...l.c2||l.c,l.heave||0)}for(let l in n)for(let h of n[l].l){for(let d of h.ms)d.geometry.instanceCount=h.n,d.visible=h.n>0;if(h.n)for(let d in h.ia)h.ia[d].needsUpdate=!0}}}}var yh=i=>(globalThis.__load||(async t=>new Uint8Array(await(await fetch(t)).arrayBuffer())))(i),vs=[{px:.85,ms:0,pal:[0,26],near:20,far:260,cars:[7,24,220],sh:1024,bike:1,mir:.4},{px:1,ms:2,pal:[13,48],near:40,far:380,cars:[14,42,330],sh:1536,mir:.5},{px:1.25,ms:4,pal:[22,72],near:62,far:520,cars:[22,62,460],sh:2048,mir:.5},{px:1.75,ms:4,pal:[36,110],near:110,far:640,cars:[32,90,560],sh:2048,mir:.5}],Vs=[{n:"Road view",roll:.07,lag:.012},{n:"Low view",roll:.24,lag:.02},{n:"Rider's eye",roll:.55,lag:0}],Kr=class{constructor(t,e){let n=this.r=new Cr({canvas:t,context:e,antialias:!1,powerPreference:"high-performance",stencil:!1});n.outputColorSpace=hi,n.toneMapping=Cn,n.autoClear=!1,n.sortObjects=!0,n.debug.checkShaderErrors=!!globalThis.__SHADERLOG,n.info.autoReset=!1,this.scene=new li,this.scene.matrixWorldAutoUpdate=!1,this.cam=new Ge(60,1.7,.08,6e3),this.post=new Br(n),this.q=3,this.sim=new Gr,this.M=new At,this.t=0,this.cs={d:.9,roll:0,fov:58,lag:0,y:0,ps:0,j:0},this.fade=0,this.fa=0,this.Z=0,this.mode="ride",this.view=0,this.look=0}async build(t=()=>{}){let e=async w=>new Fr(await Kl(await yh(w+".gz"))),n=async w=>ac(await yh(w),0,0,this.half&&!/road_m|asphalt|^l[mg]|gs|sky/.test(w)?.5:1);t(.02);let[s,r,a,o,c]=await Promise.all(["town","env","bike","rider","cast"].map(e));t(.35);let l=["plaster","concrete","brick","tiles","wood","metalpaint","rust","fabric"],[h,d,f,m,g]=await Promise.all([Promise.all(l.map(w=>n(`t_${w}_c.webp`))),Promise.all(l.map(w=>n(`t_${w}_n.webp`))),Promise.all([...Array(8)].map((w,R)=>n(`lm${R}.webp`))),Promise.all([...Array(8)].map((w,R)=>n(`ls${R}.webp`))),Promise.all(["t_grime.webp","t_signs.webp","t_asphalt_c.webp","t_asphalt_n.webp","t_asphalt_h.webp","t_road_m.webp","lg.webp","gs.webp","sky_d.webp"].map(w=>n(w)))]);t(.6),f.forEach((w,R)=>{for(let P=0;P<w.data.length;P+=4)w.data[P+3]=m[R].data[P]});let v=r.h,p=(w,R,P,S,x,T)=>{let D=new Ds(w,R,P,S);return D.format=x,D.type=T,D.minFilter=D.magFilter=xe,D.wrapS=Xn,D.wrapT=D.wrapR=en,D.unpackAlignment=1,D.needsUpdate=!0,D};{let w=new Yn(r.get(v.sky.d),v.sky.w,v.sky.h,ye,un);w.wrapS=Xn,w.minFilter=w.magFilter=xe,w.needsUpdate=!0,$t.tSky.value=w,this.skyD=g[8]}{let{n:w,layers:R,lv:P}=v.probe,S=P.map((T,D)=>{let I=w>>D,B=r.get(T),X=new Uint8Array(I*I*R*4);for(let k=0;k<I*I*R;k++)X[k*4]=B[k*3],X[k*4+1]=B[k*3+1],X[k*4+2]=B[k*3+2],X[k*4+3]=255;return X}),x=new ci(S[0],w,w,R);x.format=ye,x.type=Te,x.minFilter=$e,x.magFilter=xe,x.generateMipmaps=!0,x.needsUpdate=!0,x.onUpdate=()=>{let T=this.r.getContext();for(let D=1;D<6;D++)T.texSubImage3D(T.TEXTURE_2D_ARRAY,D,0,0,0,w>>D,w>>D,R,T.RGBA,T.UNSIGNED_BYTE,S[D]);T.texParameteri(T.TEXTURE_2D_ARRAY,T.TEXTURE_MAX_LEVEL,5)},$t.tProbe.value=x}["tShR","tShG","tShB"].forEach((w,R)=>{$t[w].value=p(r.get(v.sh.d[R]),40,4,2,ye,un)});{let w=v.sun,R=p(r.get(w.d),w.w,w.h,4,Lr,Te);$t.tSunV.value=R}let u={c:Or(h,{srgb:!0}),n:Or(d),lm:Or(f,{clamp:!0,an:4}),gr:rn(g[0]),sg:rn(g[1],{srgb:!0}),ac:rn(g[2],{srgb:!0,an:16}),an:rn(g[3],{an:16}),ah:rn(g[4],{an:16}),rm:rn(g[5],{an:16}),gl:rn(g[6],{an:4}),gs:rn(g[7],{an:16})};t(.7),this.tw=nh(s,u),this.gr=ih(u),this.sea=sh(),this.sky=rh(),this.sky.material.uniforms.tSkyD.value=rn(this.skyD,{an:1}),this.sky.material.uniforms.tSkyD.value.wrapT=en,this.pl=ah(r),this.layout=v.layout;for(let w of[this.tw.group,this.gr,this.sea,this.sky,this.pl.group])this.scene.add(w);t(.8),this.cars=_h(c,rn(await n("v_atlas.webp"),{srgb:!0})),this.scene.add(this.cars.group),this.dy=new li,this.dy.matrixWorldAutoUpdate=!1,this.dy.add(this.cars.sh),this.dc=new us(-36,36,6.5,-6.5,1,200),this.act=[];{let w=v.layout.inst.filter(T=>T.n==="pole").map(T=>T.p).sort((T,D)=>T[0]-D[0]),R=[],P=(T,D,I,B)=>{let X=[];for(let k=0;k<=B;k++){let K=k/B;X.push([ce(T[0],D[0],K),ce(T[1],D[1],K)-I*4*K*(1-K),ce(T[2],D[2],K)])}R.push(X)},S=5,x=()=>(S=S*16807%2147483647)/2147483647;w.forEach((T,D)=>{let I=w[(D+1)%w.length],B=I[0]+(D===w.length-1?240:0);for(let[X,k]of[[-.95,9.05],[-.35,9.05],[.45,9.05],[.95,9.05],[-.95,8.25],[.95,8.25]])P([-(T[1]+X*.3)-10,k,-T[0]],[-(I[1]+X*.3)-10,k,-B],1.1+x()*.4,18);for(let X=0;X<5;X++)P([-T[1]-10,7.2+.05*X,-T[0]],[-9.9,4.3+x()*3,-(T[0]+x()*18-9)],.35,10)}),this.wr=oh(R),this.scene.add(this.wr)}let M=async(w,R)=>rn(await ac(a.raw(w)),R),b=a.h.tex;this.bk=hh(a,{heat:await M(b.mk_heat_col,{srgb:!0}),leather:await M(b.mk_leather_nor),screen:await M(b.mk_screen_col,{srgb:!0}),plate:await M(b.mk_plate_col,{srgb:!0}),tyre:await M(b.mk_tyre_nor)}),t(.88);let y={};await Promise.all(Object.keys(o.h.mesh).map(async w=>{let[R,P,S]=await Promise.all(["b","n","o"].map(T=>n(`r_${w}_${T}.webp`))),x=(T,D)=>{let I=rn(T,D);return I.flipY=!1,I};y[w]={b:x(R,{srgb:!0}),n:x(P),o:x(S)}})),this.rd=await uh(o,y),this.actor=new Se,this.actor.add(this.bk.g,this.rd.g),this.scene.add(this.actor),this.shs=new li,this.shs.add(this.bk.sh,this.rd.sh),this.shs.matrixWorldAutoUpdate=!1,this.sc=new us(-1.35,1.35,1.1,-1.1,.1,14);let C=v.layout.inst.map(w=>({n:w.n,x:-w.p[1]-10,y:w.p[2],z:-w.p[0],r:Math.PI/2+w.r,s:w.s,b:w.n[0]==="b"&&w.n.length===2}));this.items=C,this.pals=v.layout.palms.map(([w,R,P,S,x,T])=>({v:w%3,x:-P-10,y:S,z:-R,r:x,s:T})),this.solid(s),this.body=new Yr(this.rd),this.wreck=new Zr,this.setQ(this.q),t(1)}solid(t){let e=this.sim.obs=[],n={cart:1,menu:1,chairs:1,bin:1},s={lamp:.13,pole:.16,roadsign:.07,bollard:.13},r={};for(let a of this.items){if(a.b||a.n==="kerb"||a.n==="wall"||a.n==="boat"||a.n==="manhole"||a.n==="drain"||Math.abs(a.x)>9)continue;let o=r[a.n]||=(()=>{let h=t.h.mesh[a.n],d=t.get(h.pos),f=9e9,m=-9e9,g=9e9,v=-9e9;for(let u=0;u<d.length;u+=4){let M=d[u]*h.sc+h.off[0],b=d[u+2]*h.sc+h.off[2];d[u+1]*h.sc+h.off[1]>1.6||(f=Math.min(f,M),m=Math.max(m,M),g=Math.min(g,b),v=Math.max(v,b))}let p=s[a.n];return p?[0,0,p,p]:[(f+m)/2,(g+v)/2,(m-f)/2*.94,(v-g)/2*.94]})(),c=Math.cos(a.r),l=Math.sin(a.r);e.push({k:a.n,x:a.x+c*o[0]+l*o[1],s:-(a.z-l*o[0]+c*o[1]),c,n:-l,a:o[2],b:o[3],R:Math.hypot(o[2],o[3])+.4,soft:n[a.n],h:s[a.n]?6:1.5})}for(let a of this.pals)Math.abs(a.x)<9&&e.push({k:"palm",x:a.x,s:-a.z,c:1,n:0,a:.19*a.s,b:.19*a.s,R:.7,h:9});for(let a of e)a.s=(a.s%240+240)%240}setQ(t){this.q=t,this.sh&&(this.sh.dispose(),this.sh.depthTexture.dispose());let e=vs[t].sh;this.sh=new Je(e,e),this.sh.depthTexture=new qn(e,e,hn),$t.tShadow.value=this.sh.depthTexture,this.ds&&(this.ds.dispose(),this.ds.depthTexture.dispose());let n=t<1?1024:2048;this.ds=new Je(n,n/4),this.ds.depthTexture=new qn(n,n/4,hn),$t.tDyn.value=this.ds.depthTexture,this.w&&this.resize(this.w,this.h,this.dpr)}resize(t,e,n=1){this.w=t,this.h=e,this.dpr=n;let s=Math.min(n,vs[this.q].px)*(this.sc_||1),r=Math.round(t*s),a=Math.round(e*s);this.r.setPixelRatio(1),this.r.setSize(r,a,!1),this.post.size(r,a,vs[this.q].ms),this.cam.aspect=t/e,$t.uRes.value.set(r,a)}place(t){let e=vs[this.q],n=t?{near:-9,far:170,pal:[0,16]}:e,s=this.cam.position.z,r=this.tw.kinds,a={};for(let h in r)a[h]={near:0,far:0,glass:0};for(let h of this.items){let d=r[h.n],f=h.b?20:3,m=a[h.n],g=h.b?n.near:h.n==="boat"?200:n.near*.55,v=h.b||h.n==="lamp"||h.n==="pole"?n.far:h.n==="wall"||h.n==="kerb"?n.far*.7:n.far*.45,p=h.z+Math.ceil((s-h.z)/240)*240;for(let u=p+240;u>s-v-20;u-=240){let M=s-u;if(M<(this.mode==="ride"?-f-14:-270))continue;if(M>v)break;let b=Math.abs(M)<g?"near":"far",y=d[b]||d.near,C=m[b]++;if(C<256&&(y.geometry.attributes.iA.setXYZW(C,h.x,h.y,u,h.r),y.geometry.attributes.iB.setXY(C,h.b?+h.n[1]:-1,h.s)),d.glass&&Math.abs(M)<g){let w=m.glass++;w<256&&(d.glass.geometry.attributes.iA.setXYZW(w,h.x,h.y,u,h.r),d.glass.geometry.attributes.iB.setXY(w,-1,h.s))}}}for(let h in r)for(let d of["near","far","glass"]){let f=r[h][d];f&&(f.geometry.instanceCount=Math.min(256,a[h][d]),f.visible=a[h][d]>0,f.geometry.attributes.iA.needsUpdate=f.geometry.attributes.iB.needsUpdate=!0)}let o=[[0,0,0],[0,0,0],[0,0,0]];for(let h of this.pals)for(let d=h.z+Math.ceil((s-h.z)/240)*240+240;d>s-n.far;d-=240){let f=Math.hypot(s-d,h.x-this.cam.position.x);if(s-d<(this.mode==="ride"?-16:-270))continue;let m=f<n.pal[0]?0:f<n.pal[1]?1:2,g=this.pl.L[h.v][m],v=o[h.v][m]++;v<200&&(g.geometry.attributes.iA.setXYZW(v,h.x,h.y,d,h.r),g.geometry.attributes.iB.setXY(v,h.s,0))}for(let h=0;h<3;h++)for(let d=0;d<3;d++){let f=this.pl.L[h][d];f.geometry.instanceCount=Math.min(200,o[h][d]),f.visible=o[h][d]>0,f.geometry.attributes.iA.needsUpdate=f.geometry.attributes.iB.needsUpdate=!0}if(t)return;let c=this.wr.geometry,l=Math.ceil(s/240)*240;for(let h=0;h<4;h++)c.attributes.iz.setX(h,l+240-240*h);c.instanceCount=4,c.attributes.iz.needsUpdate=!0,this.gr.material.uniforms.uZ0.value=Math.round(s/16)*16}machine(t){let e=this.sim,n=this.wk,s=I=>e.at(I,n?1:t),r=-(s("s")-this.Z),a=s("d"),o=s("lean"),c=this.M;if(n){this.wreck.mat(c);let I=this.wreck.v;c.elements[12]+=I.x*this.fa,c.elements[13]+=I.y*this.fa,c.elements[14]+=I.z*this.fa,this.pos=Ct(c.elements[12],-.15,c.elements[14])}else{let I=Math.atan((s("hf")-s("hr"))/1.44),B=s("pitch")+I;c.makeRotationFromQuaternion(new ee().setFromEuler(new Xe(0,-s("yaw"),0)).multiply(new ee().setFromEuler(new Xe(B,0,-o,"ZXY"))));let X=s("pitch")<0,k=Ct(0,0,X?-.74:.7).applyMatrix4(c);c.setPosition(a,-.158-k.y+s(X?"hf":"hr")+Math.abs(Math.sin(o))*.03,r),this.pos=Ct(a,-.15+s("hr"),r),this.com=Ct(s("y"),0,r)}let l=s("cf"),h=s("cr"),d=(h-l)/1.44,f=new At().makeRotationX(d).setPosition(0,-(h+(l-h)*.486),0),m=new At().multiplyMatrices(c,f),g=this.bk.parts,v=s("bar"),p=(I,B)=>I.multiply(new At().makeTranslation(B.x,B.y,B.z));this.B=m,g.body.m.copy(m);let u=Ct(0,Math.cos(24.5*Math.PI/180),Math.sin(24.5*Math.PI/180)),M=p(m.clone(),g.steer.at).multiply(new At().makeRotationAxis(u,-v));g.steer.m.copy(M);let b=p(M.clone(),u.clone().multiplyScalar(l/u.y));g.forkLow.m.copy(b);let y=-s("spin");g.wheelF.m.copy(p(b.clone(),g.wheelF.at.clone().sub(g.steer.at))).multiply(new At().makeRotationX(y));let C=Ct(0,.32,.7),w=Ct(0,h,0),R=C.clone().add(w),P=Math.atan2(R.y-g.swing.at.y,R.z-g.swing.at.z)-Math.atan2(C.y-g.swing.at.y,C.z-g.swing.at.z);if(g.swing.m.copy(p(m.clone(),g.swing.at)).multiply(new At().makeRotationX(-P)),g.chain.m.copy(p(m.clone(),g.swing.at)).multiply(new At().makeRotationX(-P)).multiply(new At().makeTranslation(-g.swing.at.x,-g.swing.at.y,-g.swing.at.z)),g.wheelR.m.copy(p(m.clone(),R)).multiply(new At().makeRotationX(y*.99)),this.bk.uni.uBrk.value=e.brk,this.rd.uni.uFr.value=this.t*20*ce(.35,1.15,gt(e.v/45,0,1))%this.rd.anim.frames,fh(this.rd,{M:m,hang:s("hang"),lean:o,bob:(e.cfV+e.crV)*-.018,tuck:s("tuck"),bar:v,look:gt(-o*.22-e.inp*.2,-.42,.42)+this.look,t:this.t,shk:me(20,60,e.v)*.004+e.jolt*.05}),n){this.body.place();let I=this.body.p,B=this.body.q,X=this.fa*120,k=(I[0].x-B[0].x)*X,K=(I[0].y-B[0].y)*X,W=(I[0].z-B[0].z)*X;for(let nt of this.rd.pal)nt.elements[12]+=k,nt.elements[13]+=K,nt.elements[14]+=W;this.who=Ct(I[0].x+k,I[0].y+K,I[0].z+W)}let S=n?this.pos.clone().lerp(this.who,.5).setY(.3):Ct(a+Math.sin(o)*.5,.42+s("hr"),r),x=n?gt(.8+this.pos.distanceTo(this.who)*.62,1.35,4):1.35;x!==this.sz&&(this.sz=x,this.sc.left=-x,this.sc.right=x,this.sc.top=x*.815,this.sc.bottom=-x*.815,this.sc.updateProjectionMatrix()),$t.uBike.value.set(a,0,r,n?0:1-gt(s("hr")*3,0,.3)),$t.uBikeR.value.set(Math.cos(s("yaw")),Math.sin(s("yaw")),0,0);let T=Ct(0,.8,.86).applyMatrix4(m);this.rd.uni.uWnd.value.set(this.t*ce(9,24,gt(e.v/50,0,1)),gt(e.v/45,0,1)),this.bk.spin(this.mode!=="ride"?gt((e.v-5)/8,0,1):0,y),$t.uTail.value.set(T.x,T.y,T.z,.16+e.brk*1.5);{let I=Ct(0,.86,-.72).applyMatrix4(m);$t.uLamp.value.set(I.x,I.y,I.z,n?0:this.lamp??1.5),$t.uLampD.value.set(Math.sin(s("psi")),Math.cos(s("psi")))}let D=this.sc;D.position.copy(S).addScaledVector($t.uSunD.value,6),D.up.set(0,1,0),D.lookAt(S),D.updateMatrixWorld(),$t.uShM.value.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse)}camera(t,e){let n=this.sim,s=this.cs,r=d=>n.at(d,t),a=this.pos.z,o=this.pos.x,c=r("v"),l=r("lean"),h=this.cam;if(this.wk){let d=this.who,f=Ct().lerpVectors(d,this.pos,gt(1.6/(1+d.distanceTo(this.pos)),0,.4));s.f||=h.position.clone(),s.g||=f.clone(),s.g.lerp(f,1-Math.exp(-9*e));let m=gt(this.pos.z-d.z,-4,6.5),g=Ct(gt(f.x*.72+.5,-5.5,5.5),1.55+Math.max(0,m)*.12,Math.max(f.z+4.2,d.z+Math.max(0,m)+3.2));s.f.lerp(g,1-Math.exp(-(3.2+s.f.distanceTo(g)*.25)*e)),h.position.copy(s.f),h.up.set(0,1,0),h.lookAt(s.g.x,Math.max(s.g.y,.1)+.1,s.g.z),s.roll=Ee(s.roll,0,4,e),h.rotateZ(s.roll),s.fov=Ee(s.fov,52+gt((1.1-h.aspect)/.6,0,1)*16,4,e),h.fov=s.fov}else if(this.mode==="ride"){let d=n.feel,f=Vs[this.view],m=this.view===0,g=this.view===2;s.f=s.g=null,s.d=Ee(s.d,this.com.x,18,e),Math.abs(s.d-this.com.x)>1.5&&(s.d=this.com.x),s.ps=Ee(s.ps,r("psi")*d.cam+gt(n.r*(m?.16:.1),-.12,.12),11,e),s.lag=Ee(s.lag,gt(n.aL*f.lag,-.45,.5),3.5,e),s.y=Ee(s.y,(n.cf+n.cr)*.5,9,e),s.h=Ee(s.h||0,r("hr"),7,e),s.j=Math.max(n.jolt,Ee(s.j,0,7,e));let v=gt((1.1-h.aspect)/.6,0,1),p=Math.sin(s.ps),u=Math.cos(s.ps),M=this.t,b=me(8,54,c),y=(m?0:me(25,60,c)*.004)+s.j*(m?.01:.022),C=-l*f.roll*me(4,20,c),w=Math.sin(M*61)*y,R=Math.sin(M*73+1)*y;if(m){let P=ce(4.6,5.55,b)+s.lag+v*1.2,S=ce(2.62,3.12,b)+v*.35,x=.34,T=gt(s.d+x*u-p*P,-7.6,7.4);s.fov=Ee(s.fov,ce(49,52,b)+(n.boost?4:0)+v*9,4,e),h.position.set(T+w,-.15+s.h*.7+S+R,a+P*u+x*p);let D=Math.tan(s.fov*Math.PI/360),I=Math.atan(D*ce(.36,.3,v)),B=30+c*.5,X=ms(n.s+B*.5),k=s.ps*.92+gt(X*B*.55,-.05,.05);h.up.set(0,1,0),h.lookAt(h.position.x+Math.sin(k),h.position.y-Math.tan(I),h.position.z-Math.cos(k))}else if(g){let P=Ct(0,1.62,-.06).applyMatrix4(this.rd.pal[4]);s.fov=Ee(s.fov,70+b*6+v*10,4,e),h.position.set(P.x+w*.5,P.y+R*.5,P.z),h.up.set(0,1,0),h.lookAt(P.x+p*10,P.y-2.6,P.z-u*10)}else{let P=2.95+c*.006+s.lag+v*.9,S=1.36-me(15,60,c)*.16,x=.26,T=gt(s.d+x*u-p*P,-9.1,8),D=10+c*.05;h.position.set(T+w,-.15+s.h+S-(s.y-.04)*.35+R,a+P*u+x*p),s.fov=Ee(s.fov,52+me(10,60,c)*14+(n.boost?5:0)+v*12,4,e),h.up.set(0,1,0),h.lookAt(s.d+x*.3+p*D,-.15+s.h*.6+.98+v*.1,a-u*D)}s.roll=Ee(s.roll,C,13,e),h.rotateZ(s.roll),h.fov=s.fov}else this.shot&&this.shot(h,this.pos,this);h.near=this.mode==="ride"&&this.view===2&&!this.wk?.31:.08,h.updateProjectionMatrix(),h.updateMatrixWorld()}bends(){let t=this.cam.position.z,e=this.Z-t,n=$t.uBd.value,s=0,r=0,a=0,o=2,c=[];for(let m=0,g=e;m<372;m++,g+=o)m%7===0&&c.push([r,s]),s+=ms(g)*o,r+=s*o;let l=0,h=0,d=[];for(let m=0,g=e;m<=24;m++,g-=o)m%1===0&&d.push([h,l]),l-=ms(g)*o,h-=l*o;for(let m=0;m<52;m++){let g=m*14-40;if(g<0){let v=d[Math.min(24,Math.round(-g/o))];n[m].set(v[0],v[1])}else{let v=g/14,p=Math.floor(v),u=v-p,M=c[p],b=c[p+1]||M;n[m].set(ce(M[0],b[0],u),ce(M[1],b[1],u))}}$t.uCamZ.value=t;let f=this.head=this.head||0;$t.uHead.value=-f}falling(t){let e=this.sim,n=e.down,s=1/120;if(!n){this.fade=Math.max(0,this.fade-t*2.6);return}let r=this.M;if(!this.wk){this.wk=1,this.fa=0,this.cs.f=null;let o=-n.vs,c=n.u,l=n.n[0],h=-n.n[1],d=Math.sign(e.lean)||Math.sign(l)||1,f=Ct(n.vx,0,o);if(n.why==="slide")this.wreck.start(r,f.clone(),Ct(0,-e.r-e.beta*4,-d*3.2)),this.body.start(Ct(n.vx*.98-d*.4,.2,o*.97),Ct(-.4,-e.r,-d*2.4),d);else{let m=Math.abs(h),g=Ct(n.vx+l*c*1.13,gt(c*.05,.3,2.2)*m,o+h*c*1.13);this.wreck.start(r,g,Ct(-gt(c*.2,.5,5)*m,-Math.sign(l||.5)*(1-m)*2.5-(this.t*7%1-.5)*2*m,-Math.sign(l||d)*-(1-m)*3-d*m)),this.body.start(Ct(n.vx+l*c*.45*(1-m),.8+gt(c*.09,0,2.8)*(.35+.65*m),o+h*c*.22),Ct(-gt(c*.22,.8,4.6)*m-.3,0,-Math.sign(l||d)*(1-m)*2.2),d)}}for(this.fa+=Math.min(t,.1);this.fa>=s;){this.fa-=s;let o=this.wreck,c=o.step();this.block(o);let l=this.body.step();this.bump(this.body),c>2.2&&n.t-(this.lh||-1)>.12&&(this.lh=n.t,e.ev.push({type:"clank",u:c})),l>2&&n.t-(this.lg||-1)>.15&&(this.lg=n.t,e.ev.push({type:"thud",u:l}))}if(e.v=this.wreck.v.length(),e.rub=this.wreck.rub||0,(n.t>1.6&&(e.v<.6&&this.body.still>.7||n.t>5.6)||this.fade>0&&n.t>1.6)&&(this.fade=Math.min(1,this.fade+t*3),this.fade>=1)){let o=this.Z-this.body.p[0].z+9,c=e.feel;this.wk=0,this.lh=this.lg=-1,e.reset(o,.9,9),e.feel=c,e.ev.push({type:"up"}),this.cs.f=this.cs.g=null,this.cs.d=.9,this.cs.ps=0,this.post.first=!0}}near(t,e,n,s,r){let a=((this.Z-e)%240+240)%240;for(let o of this.sim.obs){let c=a-(o.live?(o.s%240+240)%240:o.s);c>120?c-=240:c<-120&&(c+=240);let l=t-o.x;if(Math.abs(c)>o.R+s||Math.abs(l)>o.R+s||n>o.h)continue;let h=l*o.c-c*o.n,d=l*o.n+c*o.c,f=h-gt(h,-o.a,o.a),m=d-gt(d,-o.b,o.b),g=Math.hypot(f,m),v;if(!(g>s)){if(g<1e-4){let p=o.a-Math.abs(h),u=o.b-Math.abs(d);p<u?(f=h<0?-1:1,m=0,v=p+s):(f=0,m=d<0?-1:1,v=u+s)}else f/=g,m/=g,v=s-g;r(f*o.c+m*o.n,-(-f*o.n+m*o.c),v)}}}block(t){let e=Ct(0,0,1).applyQuaternion(t.q);for(let n of[-.65,0,.65]){let s=t.p.x+e.x*n,r=t.p.z+e.z*n;this.near(s,r,t.p.y+e.y*n-.2,.36,(a,o,c)=>{t.p.x+=a*c,t.p.z+=o*c;let l=t.v.x*a+t.v.z*o;l<0&&(t.v.x-=a*l*1.2,t.v.z-=o*l*1.2,t.v.multiplyScalar(.96),t.w.y+=(a*e.z-o*e.x)*n*-l*.8)})}}bump(t){for(let e=0;e<15;e++){let n=t.p[e],s=t.q[e];this.near(n.x,n.z,n.y,.09,(r,a,o)=>{n.x+=r*o,n.z+=a*o;let c=(n.x-s.x)*r+(n.z-s.z)*a-o;c<0&&(s.x+=r*(c+o)*1,s.z+=a*(c+o)*1)})}}advance(t,e){if(this.falling(t),this.t+=t,$t.uTime.value=this.t%3600,this.sim.s-this.Z>2400){let n=Math.floor((this.sim.s-this.Z)/240)*240;this.Z+=n,this.post.shift=-n}this.machine(e),this.camera(e,t),this.head=(this.head||0)+ms(this.sim.s)*this.sim.v*t,this.head=gt(this.head,-.35,.35)}draw(t,e){let n=this.r;n.info.reset(),this.advance(t,e),this.bends(),this.scene.updateMatrixWorld(),this.shs.updateMatrixWorld(),this.movers(),n.setRenderTarget(this.sh),n.clear(),n.render(this.shs,this.sc);let s=this.post;$t.uMir.value=1,this.gr.visible=this.sea.visible=this.wr.visible=!1,this.bk.fan(!1),this.place(!0),this.cars.fill(this.act,this.pickM),this.bk.lod(!0);for(let h of this.rd.g.children)h.userData.small&&(h.visible=!1);this.q<1&&(this.pl.group.visible=!1),n.setRenderTarget(s.ref),n.setClearColor(0,1),n.clear(),this.swap(!0),n.render(this.scene,this.cam),this.swap(!1),$t.uMir.value=0,this.gr.visible=this.sea.visible=this.wr.visible=this.pl.group.visible=!0;for(let h of this.rd.g.children)h.visible=!0;this.bk.lod(!!vs[this.q].bike),this.bk.fan(!0),this.place(),this.cars.fill(this.act,this.pick),this.gr.material.uniforms.tRef.value=s.ref.texture,this.gr.material.uniforms.uSmear.value=Math.max(.002,this.mode==="ride"?this.sim.v*.0085:this.sim.v*.0085),n.setRenderTarget(s.main),n.setClearColor(0,1),n.clear(),n.render(this.scene,this.cam);let r=$t.uSunD.value.clone(),a=Math.sin($t.uHead.value),o=this.cam.position.clone().addScaledVector(r,1e3).project(this.cam),c=r.clone().applyQuaternion(this.cam.quaternion.clone().conjugate()).z<0,l=new At;s.shift&&(s.first=!0,s.shift=0),s.finish(this.cam,{lane:this.mode==="ride"&&this.view!==1,t:this.t,exp:this.exp||.94,blur:gt(.0062/Math.max(t,.004),.12,.6),rad:me(34,62,this.sim.v)*.035+(this.sim.boost?.06:0),sun:new Nt(o.x*.5+.5,o.y*.5+.5),sunOn:c?me(2.2,1,Math.max(Math.abs(o.x),Math.abs(o.y))):0,prev:l},this.out||null)}movers(){let t=this.act,e=this.cam.position,n=this.r,s=f=>Math.hypot(f.x-e.x,f.z-e.z),r=new O(0,0,-1).applyQuaternion(this.cam.quaternion),a=this.dc,o=e.x+r.x*30,c=Math.round((e.z+r.z*34)*4)/4,l=vs[this.q].cars;$t.uDynK.value=0;for(let f of t)f.ds=s(f);t.length&&(a.position.set(o*.3,0,c).addScaledVector($t.uSunD.value,100),a.up.set(0,1,0),a.lookAt(o*.3,0,c),a.updateMatrixWorld(),$t.uDynM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this.cars.fill(t,f=>f.ds>130?-1:f.ds<30?1:2),n.setRenderTarget(this.ds),n.clear(),n.render(this.dy,a),$t.uDynK.value=1);let h=$t.uOc.value,d=t.filter(f=>f.ds<95&&r.x*(f.x-e.x)+r.z*(f.z-e.z)>-6).sort((f,m)=>f.ds-m.ds);for(let f=0;f<20;f++){let m=d[f];m?h[f].set(m.x,m.z,m.hw,m.hl):h[f].w=0}this.pick=f=>r.x*(f.x-e.x)+r.z*(f.z-e.z)<-8||f.ds>l[2]?-1:f.ds<l[0]?0:f.ds<l[1]?1:2,this.pickM=f=>f.ds>110?-1:f.ds<26?1:2}swap(t){let e=this.tw.kinds;for(let n in e)for(let s of["near"]){let r=e[n][s];r&&r.material.side===(t?nn:De)&&(r.material.side=t?De:nn)}}};var Ue=Math.PI*2,Ke=(i,t,e)=>i<t?t:i>e?e:i,Sh=(i,t,e)=>i+(t-i)*e,Mh=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),bh=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Me=32e3,rt={buf:i=>new Float32Array(Math.round(i*Me)),noise(i,t,e=1){for(let n=0;n<i.length;n++)i[n]+=(t()*2-1)*e;return i},lp(i,t,e=t){let n=0;for(let s=0;s<i.length;s++){let r=1-Math.exp(-Ue*Sh(t,e,s/i.length)/Me);n+=(i[s]-n)*r,i[s]=n}return i},hp(i,t){let e=0,n=1-Math.exp(-Ue*t/Me);for(let s=0;s<i.length;s++)e+=(i[s]-e)*n,i[s]-=e;return i},env(i,t,e){for(let n=0;n<i.length;n++){let s=n/Me;i[n]*=Math.min(1,s/t)*Math.exp(-s/e)*Math.min(1,(i.length-n)/200)}return i},sine(i,t,e,n,s=1){let r=0;for(let a=0;a<i.length;a++){let o=a/Me;r+=Ue*(e+(t-e)*Math.exp(-o/n))/Me,i[a]+=Math.sin(r)*s}return i},drive(i,t){for(let e=0;e<i.length;e++)i[e]=Math.tanh(i[e]*t);return i},norm(i,t=.9){let e=1e-6;for(let n of i)e=Math.max(e,Math.abs(n));for(let n=0;n<i.length;n++)i[n]*=t/e;return i},mix(i,t,e=1,n=0){n=Math.round(n*Me);for(let s=0;s<t.length&&s+n<i.length;s++)i[s+n]+=t[s]*e;return i},loop(i,t=.05){let e=Math.round(t*Me),n=i.length-e,s=i.slice(0,n);for(let r=0;r<e;r++){let a=r/e;s[r]=i[r]*Math.sqrt(a)+i[n+r]*Math.sqrt(1-a)}return s},pluck(i,t,e,n,s){let r=rt.buf(t),a=Me/i-(1-n)/n,o=Math.floor(a),c=a-o,l=new Float32Array(o+1),h=0;for(let m=0;m<l.length;m++)h+=(s()*2-1-h)*e,l[m]=h;let d=0,f=0;for(let m=0;m<r.length;m++){let g=(d+1)%l.length,v=l[d]*c+l[g]*(1-c);f=v*n+f*(1-n),r[m]=v,l[d]=f*.9965,d=g}return r}},Eh={pop(i){let t=rt.noise(rt.buf(.16),i);rt.lp(t,2600,400),rt.env(t,8e-4,.02);let e=rt.sine(rt.buf(.16),210,84,.02);return rt.env(e,.001,.035),rt.norm(rt.drive(rt.mix(t,e,1.2),2.4),.8)},skid(i){let t=Math.round(Me*1.6),e=new Float32Array(t),n=0,s=0,r=0;for(let a=0;a<t;a++)r+=(i()*2-1-r)*.004,n+=(1040+r*5200)/Me,s+=(1570+r*6900)/Me,e[a]=Math.sin(Ue*n)*.5+Math.sin(Ue*s)*.28+Math.sin(Ue*n*2)*.2+(i()*2-1)*.5;return rt.hp(e,500),rt.lp(e,4200),rt.norm(rt.loop(e,.2),.6)},grind(i){let t=rt.noise(rt.buf(1.4),i);rt.hp(t,900),rt.lp(t,6500);let e=1;for(let n=0;n<t.length;n++){n%260===0&&(e=.35+i()*.65);let s=n/Me;t[n]=t[n]*e+.16*Math.sin(Ue*1730*s+3*Math.sin(Ue*31*s))*e+.1*Math.sin(Ue*2870*s)}return rt.norm(rt.loop(t,.15),.55)},crash(i){let t=rt.noise(rt.buf(1.5),i);rt.lp(t,6500,260),rt.env(t,.001,.3);for(let n=0;n<7;n++){let s=300+i()*2600,r=rt.sine(rt.buf(.5),s,s*.97,.1);rt.env(r,.001,.05+i()*.09),rt.mix(t,r,.28,n*.09+i()*.07)}let e=rt.sine(rt.buf(.6),130,38,.07);return rt.env(e,.001,.16),rt.mix(t,e,1.5),rt.norm(rt.drive(t,2))},thud(i){let t=rt.sine(rt.buf(.25),120,48,.03);rt.env(t,.001,.07);let e=rt.lp(rt.noise(rt.buf(.25),i),900);return rt.env(e,.001,.04),rt.norm(rt.mix(t,e,1.4),.8)},scrape(i){let t=rt.noise(rt.buf(.5),i);rt.hp(t,1800);for(let n=0;n<t.length;n++)t[n]*=.5+.5*Math.sin(n/Me*Ue*61);let e=rt.sine(rt.buf(.5),2300,1700,.3,.3);return rt.mix(t,e),rt.env(t,.004,.16),rt.norm(t,.55)},hiss(i){let t=rt.noise(rt.buf(2),i);return rt.hp(t,2600),rt.lp(t,9e3),rt.norm(rt.loop(t,.3),.5)},whine(i){let e=Math.round(Me/160)*60,n=new Float32Array(e);for(let s=0;s<e;s++){let r=s/Me;n[s]=Math.sin(Ue*160*r)*.5+Math.sin(Ue*160*2*r)*.35+Math.sin(Ue*160*3*r+.6)*.3+Math.sin(Ue*160*5*r)*.13}return rt.drive(n,2),rt.norm(n,.5)},wind(i){let t=rt.noise(rt.buf(2.4),i);return rt.lp(t,900),rt.hp(t,160),rt.norm(rt.loop(t,.3),.7)}},wh={A:{f:[0],g:[1],rng:[1300,6200],res:[74,168,410],q:[70,120,210],k:1.25},B:{f:[0,.375],g:[1,.86],rng:[1300,8600],res:[92,236,560],q:[95,170,260],k:1.05},C:{f:[0,.25,.5,.75],g:[1,.9,.97,.88],rng:[1500,12400],res:[128,330,880],q:[150,240,340],k:.85}},gc=[2100,5e3,9200];function Zg(i,t,e){let n=wh[i],s=Me/(gc[t]/120),r=Math.max(8,Math.round(1.1*Me/s)),a=Math.round(s*r),o=new Float32Array(a),c=t*.22;for(let l=0;l<r;l++)n.f.forEach((h,d)=>{let f=Math.floor((l+h+(e()-.5)*.006)*s+a)%a,m=n.g[d]*(.86+e()*.28),g=Math.min(a,Math.round(Me*.06)),v=0;for(let p=0;p<g;p++){let u=p/Me;v+=(e()*2-1-v)*.5,o[(f+p)%a]+=m*(Math.sin(Ue*n.res[0]*u)*Math.exp(-u*n.q[0])*(1-c)+(.62+c)*Math.sin(Ue*n.res[1]*u+.5)*Math.exp(-u*n.q[1])+(.22+c*1.3)*Math.sin(Ue*n.res[2]*u+1)*Math.exp(-u*n.q[2])+.34*v*Math.exp(-u*230))}});return rt.norm(o,1),rt.drive(o,1.7+t*.5),rt.norm(o,.75)}Eh.surf=i=>{let t=rt.noise(rt.buf(7),i);rt.lp(t,1500),rt.hp(t,90);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=.25+.75*Math.pow(Math.sin(n*Math.PI),2)}return rt.norm(rt.loop(t,.5),.6)};var Qr=class{constructor(){this.data={},this.L=["engB0","engB1","engB2","pop","hiss","wind","whine","surf","skid","grind","crash","thud","scrape"]}gen(){for(let t of this.L)this.data[t]||=t.startsWith("eng")?Zg("B",+t[4],bh(91+ +t[4])):Eh[t](bh(77+t.length*31+t.charCodeAt(0)))}start(){if(this.x){this.x.resume?.();return}let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(t)try{let e=this.x=new t({latencyHint:"interactive"});this.gen();let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(n),n.connect(e.destination);let s=e.createConvolver(),r=Math.round(e.sampleRate*1.3),a=e.createBuffer(2,r,e.sampleRate);for(let l=0;l<2;l++){let h=a.getChannelData(l),d=0;for(let f=0;f<r;f++){let m=f/r;d+=(Math.random()*2-1-d)*(.7-.55*m),h[f]=d*Math.pow(1-m,3)*Math.min(1,f/300)}}s.buffer=a;let o=e.createGain();o.gain.value=.32,s.connect(o),o.connect(this.out),this.b={};for(let l of this.L){let h=e.createBuffer(1,this.data[l].length,Me);h.getChannelData(0).set(this.data[l]),this.b[l]=h}let c=(l,h=this.out)=>{let d=e.createBufferSource(),f=e.createGain();return d.buffer=this.b[l],d.loop=!0,f.gain.value=0,d.connect(f),f.connect(h),d.start(),{s:d,g:f}};this.muf=e.createBiquadFilter(),this.muf.type="lowpass",this.muf.Q.value=.8,this.eg=e.createGain(),this.muf.connect(this.eg),this.eg.connect(this.out),this.eg.connect(s),this.eng=[0,1,2].map(l=>c("engB"+l,this.muf)),this.hs=c("hiss"),this.wn=c("wind"),this.wh=c("whine"),this.sf=c("surf"),this.sk=c("skid"),this.gd=c("grind"),this.cv=s}catch{this.x=null}}set(t,e,n=.05){t.setTargetAtTime(e,this.x.currentTime,n)}mute(t){this.m=t,this.x&&this.set(this.out.gain,t?0:.8,.03)}ride(t,e,n,s){if(!this.x)return;let r=t.v,a=r/82,o=r/t.top,c=[0,.2,.37,.54,.71,.86,1.2],l=wh.B,h=this.gr||0;o>c[h+1]*.985&&h<5?(h++,this.cut=.11,Math.random()<.5&&this.pop(.25)):h>0&&o<c[h]*.8&&(h--,this.bl=.12),this.gr=h;let d=Ke((o-(h?c[h]*.62:0))/(c[h+1]-(h?c[h]*.62:0)),0,1.05),f=t.down?.1:Ke(.35+t.aL*.05,.12,1);t.down&&(d=.04),t.boost&&!t.down&&(d+=.06),this.bl>0&&(this.bl-=n,d+=.2),this.rq=Mh(this.rq??.1,d,13,n);let m=1;this.cut>0&&(this.cut-=n,m=.25);let g=Sh(l.rng[0],l.rng[1],this.rq),v=this.ld=Mh(this.ld??.4,f,10,n);if(this.pl>.5&&f<.25&&this.rq>.55)for(let p=0;p<3;p++)this.pop(.2,.05+p*.07+Math.random()*.04);this.pl=f,this.set(this.sk.g.gain,s&&!t.down?Ke((Math.abs(t.beta)-.1)*1.3,0,.26)*Math.min(1,r/10):0,.04),this.set(this.sk.s.playbackRate,.74+a*.5,.05),this.set(this.gd.g.gain,s?t.down?Ke(r/14,0,1)*.34:t.rub*.22:0,.04),this.set(this.gd.s.playbackRate,.7+a*.6),this.eng.forEach((p,u)=>{let M=Math.log2(g/gc[u]),b=Math.max(0,1-Math.abs(M)/1.25);(u===0&&M<0||u===2&&M>0)&&(b=1),this.set(p.s.playbackRate,Ke(g/gc[u],.3,3),.03),this.set(p.g.gain,Math.sqrt(b),.03)}),this.set(this.muf.frequency,(500+2600*this.rq)*(.55+1.5*v)*(t.boost?1.6:1),.04),this.set(this.eg.gain,s?(.2+.26*v+.07*this.rq)*m*.95:0,.025),this.set(this.wh.s.playbackRate,.35+this.rq*1.9+a,.04),this.set(this.wh.g.gain,s?.015+.03*a:0),this.set(this.wn.g.gain,s?Math.pow(a,1.8)*.62:0,.12),this.set(this.wn.s.playbackRate,.7+a*.8),this.set(this.hs.g.gain,s?.12*Math.min(1,r/40)*e:0,.08),this.set(this.hs.s.playbackRate,.6+a),this.set(this.sf.g.gain,s?.34*(1-Ke(r/45,0,.85)):.3,.3)}event(t){if(!this.x)return;let e=t.u||0,n=.92+Math.random()*.16;t.type==="fall"?(t.why==="slide"?this.play("scrape",.7,.8*n):this.play("crash",.85,n),this.play("thud",.5,.8,.12)):t.type==="clank"?(this.play("scrape",Ke(e/9,.1,.6),.7*n),this.play("thud",Ke(e/9,.1,.5),1.3*n)):t.type==="thud"?this.play("thud",Ke(e/7,.2,.8),.75*n):t.type==="knock"?(this.play("thud",Ke(e/5,.2,.8),1.1*n),this.play("scrape",Ke(e/6,.15,.6),n)):t.type==="kerb"||t.type==="drop"?(this.play("thud",t.type==="kerb"?Ke(e/6,.3,.7):.3,.7*n),this.play("thud",.25,.8*n,.06)):t.type==="scrape"?this.play("scrape",Ke(e/5,.1,.6),n):t.type==="scuff"&&this.play("scrape",Ke(e/7,.08,.4),.6*n)}play(t,e,n=1,s=0){let r=this.x,a=r.createBufferSource(),o=r.createGain();a.buffer=this.b[t],a.playbackRate.value=n,o.gain.value=e,a.connect(o),o.connect(this.out),o.connect(this.cv),a.start(r.currentTime+s)}pop(t,e=0){let n=this.x,s=n.createBufferSource(),r=n.createGain();s.buffer=this.b.pop,s.playbackRate.value=.85+Math.random()*.4,r.gain.value=t,s.connect(r),r.connect(this.out),s.start(n.currentTime+e)}};var ne=i=>document.querySelector(i),Th=globalThis.__FILES,Ah=0,Rh={},Lh=i=>{ne("#bar i").style.transform=`scaleX(${i})`};globalThis.__load=async i=>{let t=Th[i];Rh[t]||=globalThis.__imp(t).then(s=>(Ah++,Lh(.8*Ah/new Set(Object.values(Th)).size),s.default));let e=await Rh[t],n=Ql(e[i]);return e[i]=null,n};var ia=ne("#c"),sa=matchMedia("(pointer:coarse)").matches,ra=new URLSearchParams(location.search),kt,In=!1,ta=0,ea=0,Ui=16;var Pn={},Ni=new Qr;var Hs={steer:0,on:!1},vc=i=>{ne("#go").hidden=!0,ne("#bar").hidden=!0,ne("#msg").textContent=i},aa=()=>{let i=innerWidth,t=innerHeight;ia.style.width=i+"px",ia.style.height=t+"px",kt.resize(i,t,devicePixelRatio||1)},$g=[null,(i,t)=>{i.up.set(0,1,0),i.position.set(t.x+2.9,.42,t.z-1.1),i.lookAt(t.x-.1,.56,t.z+.05),i.fov=i.aspect<1?62:40},(i,t)=>{i.up.set(0,1,0),i.position.set(t.x-1.75,.5,t.z+2.35),i.lookAt(t.x+.25,.72,t.z-.7),i.fov=i.aspect<1?70:50},(i,t)=>{i.up.set(0,1,0),i.position.set(t.x+1.15,.72,t.z-2.6),i.lookAt(t.x-.1,.72,t.z),i.fov=i.aspect<1?60:42}],_c=i=>{ta=i,kt.mode=ta?"x":"ride",kt.shot=$g[ta],kt.post.first=!0},_s=0;var yc=(i,t)=>{if(_s=(i+Vs.length)%Vs.length,kt.view=_s,kt.post.first=!0,kt.cs.roll=0,ne("#cam").textContent=Vs[_s].n,!t)try{localStorage.setItem("mk_view",_s)}catch{}},oa={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",Space:"d",ShiftLeft:"b",ShiftRight:"b"};addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey))if(oa[i.code])In&&(Pn[oa[i.code]]=1,i.preventDefault());else{if(i.repeat)return;i.code==="KeyC"&&In?yc(_s+1):i.code==="KeyF"?ca(mi+1):/^Digit[123]$/.test(i.code)?ca(+i.code[5]-1):i.code==="KeyM"?Nh():i.code==="KeyH"?document.body.classList.toggle("clean"):i.code==="Enter"&&!In&&!ne("#go").hidden&&document.activeElement!==ne("#go")&&Fh()}});addEventListener("keyup",i=>{oa[i.code]&&(Pn[oa[i.code]]=0)});addEventListener("blur",()=>{Pn={}});var mi=0,Ch=0,Uh=()=>{ne("#ft").textContent=mn[mi].t,ne("#ft").classList.add("see"),clearTimeout(Ch),Ch=setTimeout(()=>ne("#ft").classList.remove("see"),4200)},ca=(i,t)=>{if(mi=(i+mn.length)%mn.length,In&&(kt.sim.feel=mn[mi]),document.querySelectorAll("#fb button").forEach((e,n)=>e.setAttribute("aria-pressed",n===mi)),!t){Uh();try{localStorage.setItem("mk_feel",mn[mi].n)}catch{}}};mn.forEach((i,t)=>{let e=document.createElement("button");e.textContent=i.n,e.onclick=()=>{ca(t),e.blur()},ne("#fb").append(e)});{let i=ra.get("feel");try{i||=localStorage.getItem("mk_feel")}catch{}let t=mn.findIndex(e=>e.n.toLowerCase()===String(i).toLowerCase());ca(t<0?0:t,!0),ne("#ft").textContent=mn[mi].t}var jr=!1,Nh=()=>{jr=!jr,Ni.mute(jr),ne("#mute").textContent=jr?"Sound off":"Sound on"};ne("#mute").onclick=Nh;ne("#cam").onclick=i=>{yc(_s+1),i.currentTarget.blur()};var na=new Map,xc=()=>{let i=0,t=0;for(let e of na.values())if(e.k==="s"){let n=gt((e.x-e.x0)/58,-1,1);i=Math.sign(n)*Math.pow(Math.abs(n),1.25)}else t=1;Hs.steer=i,Hs.brk=t};for(let[i,t]of[[ne("#ts"),"s"],[ne("#tb"),"b"]]){i.addEventListener("pointerdown",e=>{e.preventDefault();try{i.setPointerCapture(e.pointerId)}catch{}na.set(e.pointerId,{k:t,x:e.clientX,x0:e.clientX}),t==="s"&&(ne("#nub").hidden=!1,ne("#nub").style.left=e.clientX+"px",ne("#nub").style.top=e.clientY+"px"),xc()}),i.addEventListener("pointermove",e=>{let n=na.get(e.pointerId);n&&(n.x=e.clientX,xc(),ne("#nub i").style.transform=`translateX(${gt((n.x-n.x0)/58,-1,1)*34}px)`)});for(let e of["pointerup","pointercancel"])i.addEventListener(e,n=>{na.delete(n.pointerId),ne("#nub").hidden=!0,ne("#nub i").style.transform="",xc()})}var Fh=()=>{if(!In){In=!0,document.body.classList.add("on"),Ni.start(),_c(0);{let i=0;try{i=+localStorage.getItem("mk_view")||0}catch{}yc(i,!0)}kt.sim.reset(kt.sim.s,.9,0),kt.sim.feel=mn[mi],kt.sim.ev.length=0,Pn={},Uh()}};ne("#go").onclick=Fh;document.addEventListener("visibilitychange",()=>{document.hidden?Ni.x?.suspend():In&&Ni.x?.resume(),ea=0});sa&&document.body.classList.add("touch");var Ph=0,Ih=-1,Dh=0,xs=0;function Oh(i){if(requestAnimationFrame(Oh),document.hidden)return;let t=ea?i-ea:16;ea=i;let e=Math.min(t/1e3,.05),n;if(In){n={steer:gt((Pn.r?1:0)-(Pn.l?1:0)+Hs.steer,-1,1),brk:Pn.d||Hs.brk?1:0,thr:sa?Hs.brk?0:1:Pn.u||Pn.b?1:0,boost:!!Pn.b},n.brk&&(n.thr=0);let a=navigator.getGamepads?.()?.[0];if(a?.connected){let o=a.axes[0];Math.abs(o)>.12&&(n.steer=gt(o,-1,1)),n.thr=Math.max(n.thr,a.buttons[7]?.value||0),n.brk=Math.max(n.brk,a.buttons[6]?.value||0),a.buttons[0]?.pressed&&(n.boost=!0)}}else{let a=performance.now()/1e3;n={steer:Math.sin(a*.37)*.3-kt.sim.y*.1,thr:kt.sim.v<27?1:.32,brk:0,boost:!1};let o=Math.floor(a/7)%3+1;o!==ta&&_c(o)}let s=kt.sim.update(n,e);kt.draw(Math.max(e,.001),s),Ni.ride(kt.sim,.8,e,In);for(let a of kt.sim.ev)In&&(Ni.event(a),sa&&(a.type==="fall"||a.type==="knock")&&navigator.vibrate?.(a.type==="fall"?60:20));kt.sim.ev.length=0,kt.fade!==Ph&&(ne("#fade").style.opacity=Ph=kt.fade);let r=Math.round(kt.sim.v*3.6);if(r!==Ih&&(ne("#sp").textContent=Ih=r),t<200&&(Ui+=(t-Ui)*.05),(xs+=t)>1600&&!ra.has("q")){let a=kt.sc_||1;Ui>21?kt.q>0&&(Ui>34||a<=.72)?(kt.sc_=1,kt.setQ(kt.q-1),xs=0,Ui=16):a>.6?(kt.sc_=a*.86,aa(),xs=0,Ui=16):xs=900:Ui<17.4&&a<1&&(Dh+=1)>8?(kt.sc_=Math.min(1,a*1.08),aa(),Dh=0,xs=0):xs=900}}(async()=>{try{let i=ia.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",alpha:!1});if(!i)return vc("This browser has 3D graphics turned off, so the road cannot be shown.");if(!i.getExtension("EXT_color_buffer_float")&&!i.getExtension("EXT_color_buffer_half_float"))return vc("This device cannot draw this road yet.");i.getExtension("OES_texture_float_linear"),kt=new Kr(ia,i),kt.q=ra.has("q")?gt(+ra.get("q"),0,3):sa?0:2,kt.half=kt.q<1,kt.sim.v=24,await kt.build(t=>Lh(.8+t*.2)),aa(),addEventListener("resize",aa),_c(1),kt.draw(.016,1),ne("#bar").hidden=!0,ne("#msg").hidden=!0,ne("#go").hidden=!1,document.body.classList.add("ready"),globalThis.__w=kt,setTimeout(()=>Ni.gen(),300),requestAnimationFrame(Oh)}catch(i){console.error(i),vc("The road could not be loaded. Reload the page to try again.")}})();
