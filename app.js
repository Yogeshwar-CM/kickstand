var hd=0,Sh=1,ud=2;var Su=1,fd=2,Mi=3,Dn=0,Je=1,ee=2,Hi=0,Os=1,Eh=2,Th=3,Ah=4,Hn=5,cs=100,dd=101,pd=102,md=103,gd=104,er=200,gn=201,vd=202,xd=203,Hr=204,Sn=205,yd=206,_d=207,bd=208,Md=209,wd=210,Sd=211,Ed=212,Td=213,Ad=214,mc=0,gc=1,vc=2,Ws=3,xc=4,yc=5,_c=6,bc=7,Eu=0,Rd=1,Cd=2,oi=0,Pd=1,Id=2,Ld=3,Dd=4,Nd=5,Ud=6,kd=7;var Tu=300,qs=301,Xs=302,Mc=303,wc=304,ro=306,ci=1e3,wn=1001,Sc=1002,Fe=1003,Fd=1004;var xa=1005;var Ie=1006,Bo=1007;var dn=1008;var Be=1009,Au=1010,Ru=1011,Vr=1012,El=1013,On=1014,pn=1015,Vn=1016,Tl=1017,Al=1018,Ys=1020,Cu=35902,Pu=1021,Iu=1022,be=1023,Lu=1024,Du=1025,Hs=1026,Zs=1027,nr=1028,Rl=1029,Nu=1030,Cl=1031;var Pl=1033,Oa=33776,Ha=33777,Va=33778,Ga=33779,Ec=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Ic=37496,Lc=37808,Dc=37809,Nc=37810,Uc=37811,kc=37812,Fc=37813,zc=37814,Bc=37815,Oc=37816,Hc=37817,Vc=37818,Gc=37819,Wc=37820,qc=37821,Wa=36492,Xc=36494,Yc=36495,Uu=36283,Zc=36284,$c=36285,Kc=36286;var qa=2300,Jc=2301,Oo=2302,Rh=2400,Ch=2401,Ph=2402;var zd=3200,Bd=3201;var Od=0,Hd=1,Jn="",hn="srgb",Wi="srgb-linear",ao="linear",ve="srgb";var Es=7680;var Ih=519,Vd=512,Gd=513,Wd=514,ku=515,qd=516,Xd=517,Yd=518,Zd=519,Lh=35044,vn=35048;var Dh="300 es",Ei=2e3,Xa=2001,Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ho=Math.PI/180,Qc=180/Math.PI;function qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function un(i,t,e){return Math.max(t,Math.min(e,i))}function $d(i,t){return(i%t+t)%t}function Vo(i,t,e){return(1-e)*i+e*t}function Dr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],w=s[1],b=s[4],M=s[7],T=s[2],v=s[5],y=s[8];return r[0]=a*x+o*w+c*T,r[3]=a*m+o*b+c*v,r[6]=a*f+o*M+c*y,r[1]=l*x+h*w+d*T,r[4]=l*m+h*b+d*v,r[7]=l*f+h*M+d*y,r[2]=u*x+p*w+g*T,r[5]=u*m+p*b+g*v,r[8]=u*f+p*M+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Go.makeScale(t,e)),this}rotate(t){return this.premultiply(Go.makeRotation(-t)),this}translate(t,e){return this.premultiply(Go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Go=new $t;function Fu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){let i=Ya("canvas");return i.style.display="block",i}var Nh={};function zr(i){i in Nh||(Nh[i]=!0,console.warn(i))}function Jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var le={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=Ti(i.r),i.g=Ti(i.g),i.b=Ti(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?ao:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Uh=[.64,.33,.3,.6,.15,.06],kh=[.2126,.7152,.0722],Fh=[.3127,.329],zh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[Wi]:{primaries:Uh,whitePoint:Fh,transfer:ao,toXYZ:zh,fromXYZ:Bh,luminanceCoefficients:kh,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:Uh,whitePoint:Fh,transfer:ve,toXYZ:zh,fromXYZ:Bh,luminanceCoefficients:kh,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});var Ts,jc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=Ya("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ya("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,Za=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wo(s[a].image)):r.push(Wo(s[a]))}else r=Wo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ep=0,Nn=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wn,s=wn,r=Ie,a=dn,o=be,c=Be,l=i.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=qr(),this.name="",this.source=new Za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ci:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case Sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ci:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case Sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Tu;Nn.DEFAULT_ANISOTROPY=1;var se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,M=(p+1)/2,T=(f+1)/2,v=(h+u)/4,y=(d+x)/4,S=(g+m)/4;return b>M&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=v/n,r=y/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=S/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-x)/w,this.z=(u-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Za(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ai=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var he=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==u||l!==p||h!==g){let m=1-o,f=c*u+l*p+h*g+d*x,w=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let T=Math.sqrt(b),v=Math.atan2(T,f*w);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T}let M=o*w;if(c=c*m+u*M,l=l*m+p*M,h=h*m+g*M,d=d*m+x*M,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*p-l*u,t[e+1]=c*g+h*u+l*d-o*p,t[e+2]=l*g+h*p+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qo=new V,Oh=new he,us=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),_a.subVectors(this.max,Nr),As.subVectors(t.a,Nr),Rs.subVectors(t.b,Nr),Cs.subVectors(t.c,Nr),Ui.subVectors(Rs,As),ki.subVectors(Cs,Rs),es.subVectors(As,Cs);let e=[0,-Ui.z,Ui.y,0,-ki.z,ki.y,0,-es.z,es.y,Ui.z,0,-Ui.x,ki.z,0,-ki.x,es.z,0,-es.x,-Ui.y,Ui.x,0,-ki.y,ki.x,0,-es.y,es.x,0];return!Xo(e,As,Rs,Cs,_a)||(e=[1,0,0,0,1,0,0,0,1],!Xo(e,As,Rs,Cs,_a))?!1:(ba.crossVectors(Ui,ki),e=[ba.x,ba.y,ba.z],Xo(e,As,Rs,Cs,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vi=[new V,new V,new V,new V,new V,new V,new V,new V],Zn=new V,ya=new us,As=new V,Rs=new V,Cs=new V,Ui=new V,ki=new V,es=new V,Nr=new V,_a=new V,ba=new V,ns=new V;function Xo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var np=new us,Ur=new V,Yo=new V,Ri=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Yo)),this.expandByPoint(Ur.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new V,Zo=new V,Ma=new V,Fi=new V,$o=new V,wa=new V,Ko=new V,el=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zo.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Zo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ma),o=Fi.dot(this.direction),c=-Fi.dot(Ma),l=Fi.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zo).addScaledVector(Ma,u),p}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){$o.subVectors(e,t),wa.subVectors(n,t),Ko.crossVectors($o,wa);let a=this.direction.dot(Ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,t);let c=o*this.direction.dot(wa.crossVectors(Fi,wa));if(c<0)return null;let l=o*this.direction.dot($o.cross(Fi));if(l<0||c+l>a)return null;let h=-o*Fi.dot(Ko);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,p,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,d,u,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),a=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,g=l*h,x=l*d;e[0]=u+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,g=l*h,x=l*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),zi.crossVectors(n,In),zi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),zi.crossVectors(n,In)),zi.normalize(),Sa.crossVectors(In,zi),s[0]=zi.x,s[4]=Sa.x,s[8]=In.x,s[1]=zi.y,s[5]=Sa.y,s[9]=In.y,s[2]=zi.z,s[6]=Sa.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],w=n[3],b=n[7],M=n[11],T=n[15],v=s[0],y=s[4],S=s[8],E=s[12],_=s[1],A=s[5],P=s[9],D=s[13],N=s[2],U=s[6],k=s[10],q=s[14],z=s[3],K=s[7],J=s[11],ct=s[15];return r[0]=a*v+o*_+c*N+l*z,r[4]=a*y+o*A+c*U+l*K,r[8]=a*S+o*P+c*k+l*J,r[12]=a*E+o*D+c*q+l*ct,r[1]=h*v+d*_+u*N+p*z,r[5]=h*y+d*A+u*U+p*K,r[9]=h*S+d*P+u*k+p*J,r[13]=h*E+d*D+u*q+p*ct,r[2]=g*v+x*_+m*N+f*z,r[6]=g*y+x*A+m*U+f*K,r[10]=g*S+x*P+m*k+f*J,r[14]=g*E+x*D+m*q+f*ct,r[3]=w*v+b*_+M*N+T*z,r[7]=w*y+b*A+M*U+T*K,r[11]=w*S+b*P+M*k+T*J,r[15]=w*E+b*D+M*q+T*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*o*u+n*l*u+s*o*p-n*c*p)+x*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+e*l*d-e*o*p-r*a*d+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*d+e*o*u+s*a*d-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],w=d*m*l-x*u*l+x*c*p-o*m*p-d*c*f+o*u*f,b=g*u*l-h*m*l-g*c*p+a*m*p+h*c*f-a*u*f,M=h*x*l-g*d*l+g*o*p-a*x*p-h*o*f+a*d*f,T=g*d*c-h*x*c-g*o*u+a*x*u+h*o*m-a*d*m,v=e*w+n*b+s*M+r*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=w*y,t[1]=(x*u*r-d*m*r-x*s*p+n*m*p+d*s*f-n*u*f)*y,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*f+n*c*f)*y,t[3]=(d*c*r-o*u*r-d*s*l+n*u*l+o*s*p-n*c*p)*y,t[4]=b*y,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*y,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*y,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*y,t[8]=M*y,t[9]=(g*d*r-h*x*r-g*n*p+e*x*p+h*n*f-e*d*f)*y,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*f+e*o*f)*y,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*p-e*o*p)*y,t[12]=T*y,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*y,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*y,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*u+e*o*u)*y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,g=r*d,x=a*h,m=a*d,f=o*d,w=c*l,b=c*h,M=c*d,T=n.x,v=n.y,y=n.z;return s[0]=(1-(x+f))*T,s[1]=(p+M)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(p-M)*v,s[5]=(1-(u+f))*v,s[6]=(m+w)*v,s[7]=0,s[8]=(g+b)*y,s[9]=(m-w)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),a=Ps.set(s[4],s[5],s[6]).length(),o=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let l=1/r,h=1/a,d=1/o;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,e.setFromRotationMatrix($n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ei){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(o===Ei)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Xa)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ei){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*l,p=(n+s)*h,g,x;if(o===Ei)g=(a+r)*d,x=-2*d;else if(o===Xa)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new V,$n=new kt,ip=new V(0,0,0),sp=new V(1,1,1),zi=new V,Sa=new V,In=new V,Hh=new kt,Vh=new he,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-un(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rp=0,Gh=new V,Is=new he,yi=new kt,Ea=new V,kr=new V,ap=new V,op=new he,Wh=new V(1,0,0),qh=new V(0,1,0),Xh=new V(0,0,1),Yh={type:"added"},cp={type:"removed"},Ls={type:"childadded",child:null},Jo={type:"childremoved",child:null},Qn=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new nn,n=new he,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new $t}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Xh,t)}translateOnAxis(t,e){return Gh.copy(t).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(kr,Ea,this.up):yi.lookAt(Ea,kr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(yi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Qn.DEFAULT_UP=new V(0,1,0);Qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new V,_i=new V,Qo=new V,bi=new V,Ds=new V,Ns=new V,Zh=new V,jo=new V,tc=new V,ec=new V,nc=new se,ic=new se,sc=new se,ls=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),_i.subVectors(n,e),Qo.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(_i),c=Kn.dot(Qo),l=_i.dot(_i),h=_i.dot(Qo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(a,bi.y),c.addScaledVector(o,bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,n),sc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nc,r.x),a.addScaledVector(ic,r.y),a.addScaledVector(sc,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),_i.subVectors(t,e),Kn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Kn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ds.subVectors(s,n),Ns.subVectors(r,n),jo.subVectors(t,n);let c=Ds.dot(jo),l=Ns.dot(jo);if(c<=0&&l<=0)return e.copy(n);tc.subVectors(t,s);let h=Ds.dot(tc),d=Ns.dot(tc);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ds,a);ec.subVectors(t,r);let p=Ds.dot(ec),g=Ns.dot(ec);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ns,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Zh.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Zh,o);let f=1/(m+x+u);return a=x*f,o=u*f,e.copy(n).addScaledVector(Ds,a).addScaledVector(Ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=$d(t,1),e=un(e,0,1),n=un(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rc(a,r,t+1/3),this.g=rc(a,r,t),this.b=rc(a,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=zu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return le.fromWorkingColorSpace(en.copy(this),t),Math.round(un(en.r*255,0,255))*65536+Math.round(un(en.g*255,0,255))*256+Math.round(un(en.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=hn){le.fromWorkingColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(Ta);let n=Vo(Bi.h,Ta.h,e),s=Vo(Bi.s,Ta.s,e),r=Vo(Bi.l,Ta.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new ie;ie.NAMES=zu;var lp=0,$s=class extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=qr(),this.name="",this.blending=Os,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=Sn,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hr&&(n.blendSrc=this.blendSrc),this.blendDst!==Sn&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ka=class extends $s{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Si=hp();function hp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function up(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=un(i,-65504,65504),Si.floatView[0]=i;let t=Si.uint32View[0],e=t>>23&511;return Si.baseTable[e]+((t&8388607)>>Si.shiftTable[e])}function fp(i){let t=i>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[t]+(i&1023)]+Si.exponentTable[t],Si.floatView[0]}var Bu={toHalfFloat:up,fromHalfFloat:fp},ze=new V,Aa=new Kt,qt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}};var Ja=class extends qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qa=class extends qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends qt{constructor(t,e,n){super(new Float32Array(t),e,n)}},dp=0,Bn=new kt,ac=new Qn,Us=new V,Ln=new us,Fr=new us,Ye=new V,Ge=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?Qa:Ja)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(Ln.min,Fr.min),Ln.expandByPoint(Ye),Ye.addVectors(Ln.max,Fr.max),Ln.expandByPoint(Ye)):(Ln.expandByPoint(Fr.min),Ln.expandByPoint(Fr.max))}Ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ye.fromBufferAttribute(o,l),c&&(Us.fromBufferAttribute(t,l),Ye.add(Us)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let S=0;S<n.count;S++)o[S]=new V,c[S]=new V;let l=new V,h=new V,d=new V,u=new Kt,p=new Kt,g=new Kt,x=new V,m=new V;function f(S,E,_){l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,S),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,_),h.sub(l),d.sub(l),p.sub(u),g.sub(u);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(A),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[S].add(x),o[E].add(x),o[_].add(x),c[S].add(m),c[E].add(m),c[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let S=0,E=w.length;S<E;++S){let _=w[S],A=_.start,P=_.count;for(let D=A,N=A+P;D<N;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new V,M=new V,T=new V,v=new V;function y(S){T.fromBufferAttribute(s,S),v.copy(T);let E=o[S];b.copy(E),b.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(v,E);let A=M.dot(c[S])<0?-1:1;a.setXYZW(S,b.x,b.y,b.z,A)}for(let S=0,E=w.length;S<E;++S){let _=w[S],A=_.start,P=_.count;for(let D=A,N=A+P;D<N;D+=3)y(t.getX(D+0)),y(t.getX(D+1)),y(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,d=new V;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new qt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new kt,is=new el,Ra=new Ri,Kh=new V,Ca=new V,Pa=new V,Ia=new V,oc=new V,La=new V,Jh=new V,Da=new V,jt=class extends Qn{constructor(t=new Ge,e=new Ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){La.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(oc.fromBufferAttribute(d,t),a?La.addScaledVector(oc,h):La.addScaledVector(oc.sub(e),h))}e.add(La)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Ra.containsPoint(is.origin)===!1&&(is.intersectSphere(Ra,Kh)===null||is.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&($h.copy(r).invert(),is.copy(t.ray).applyMatrix4($h),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,T=b;M<T;M+=3){let v=o.getX(M),y=o.getX(M+1),S=o.getX(M+2);s=Na(this,f,t,n,l,h,d,v,y,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=Na(this,a,t,n,l,h,d,w,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,T=b;M<T;M+=3){let v=M,y=M+1,S=M+2;s=Na(this,f,t,n,l,h,d,v,y,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=m,b=m+1,M=m+2;s=Na(this,a,t,n,l,h,d,w,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pp(i,t,e,n,s,r,a,o){let c;if(t.side===Je?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Dn,o),c===null)return null;Da.copy(o),Da.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Da);return l<e.near||l>e.far?null:{distance:l,point:Da.clone(),object:i}}function Na(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ca),i.getVertexPosition(c,Pa),i.getVertexPosition(l,Ia);let h=pp(i,t,e,n,Ca,Pa,Ia,Jh);if(h){let d=new V;ls.getBarycoord(Jh,Ca,Pa,Ia,d),s&&(h.uv=ls.getInterpolatedAttribute(s,o,c,l,d,new Kt)),r&&(h.uv1=ls.getInterpolatedAttribute(r,o,c,l,d,new Kt)),a&&(h.normal=ls.getInterpolatedAttribute(a,o,c,l,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new V,materialIndex:0};ls.getNormal(Ca,Pa,Ia,u.normal),h.face=u,h.barycoord=d}return h}var Wr=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function g(x,m,f,w,b,M,T,v,y,S,E){let _=M/y,A=T/S,P=M/2,D=T/2,N=v/2,U=y+1,k=S+1,q=0,z=0,K=new V;for(let J=0;J<k;J++){let ct=J*A-D;for(let ot=0;ot<U;ot++){let _t=ot*_-P;K[x]=_t*w,K[m]=ct*b,K[f]=N,l.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[f]=v>0?1:-1,h.push(K.x,K.y,K.z),d.push(ot/y),d.push(1-J/S),q+=1}}for(let J=0;J<S;J++)for(let ct=0;ct<y;ct++){let ot=u+ct+U*J,_t=u+ct+U*(J+1),W=u+(ct+1)+U*(J+1),nt=u+(ct+1)+U*J;c.push(ot,_t,nt),c.push(_t,W,nt),z+=6}o.addGroup(p,z,E),p+=z,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ou(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var gp={clone:Ks,merge:ln},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends $s{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Js=class extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new V,Qh=new Kt,jh=new Kt,fn=class extends Js{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qc*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,jh),e.subVectors(jh,Qh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ks=-90,Fs=1,nl=class extends Qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(ks,Fs,t,e);s.layers=this.layers,this.add(s);let r=new fn(ks,Fs,t,e);r.layers=this.layers,this.add(r);let a=new fn(ks,Fs,t,e);a.layers=this.layers,this.add(a);let o=new fn(ks,Fs,t,e);o.layers=this.layers,this.add(o);let c=new fn(ks,Fs,t,e);c.layers=this.layers,this.add(c);let l=new fn(ks,Fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ja=class extends Nn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},il=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ja(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ie}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wr(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Hi});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===dn&&(e.minFilter=Ie),new nl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},cc=new V,yp=new V,_p=new $t,wi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_p.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new Ri,Ua=new V,to=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],w=s[13],b=s[14],M=s[15];if(n[0].setComponents(c-r,u-l,m-p,M-f).normalize(),n[1].setComponents(c+r,u+l,m+p,M+f).normalize(),n[2].setComponents(c+a,u+h,m+g,M+w).normalize(),n[3].setComponents(c-a,u-h,m-g,M-w).normalize(),n[4].setComponents(c-o,u-d,m-x,M-b).normalize(),e===Ei)n[5].setComponents(c+o,u+d,m+x,M+b).normalize();else if(e===Xa)n[5].setComponents(o,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Qs=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let w=f*u-a;for(let b=0;b<l;b++){let M=b*d-r;g.push(M,-w,0),x.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<o;w++){let b=w+l*f,M=w+l*(f+1),T=w+1+l*(f+1),v=w+1+l*f;p.push(b,M,v),p.push(M,T,v)}this.setIndex(p),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,_m=`struct PhysicalMaterial {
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
}`,bm=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,V0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Mp,alphahash_pars_fragment:wp,alphamap_fragment:Sp,alphamap_pars_fragment:Ep,alphatest_fragment:Tp,alphatest_pars_fragment:Ap,aomap_fragment:Rp,aomap_pars_fragment:Cp,batching_pars_vertex:Pp,batching_vertex:Ip,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Np,iridescence_fragment:Up,bumpmap_pars_fragment:kp,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:Op,color_fragment:Hp,color_pars_fragment:Vp,color_pars_vertex:Gp,color_vertex:Wp,common:qp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Zp,displacementmap_vertex:$p,emissivemap_fragment:Kp,emissivemap_pars_fragment:Jp,colorspace_fragment:Qp,colorspace_pars_fragment:jp,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:am,fog_fragment:om,fog_pars_fragment:cm,gradientmap_pars_fragment:lm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:fm,lights_pars_begin:dm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:vm,lights_phong_pars_fragment:xm,lights_physical_fragment:ym,lights_physical_pars_fragment:_m,lights_fragment_begin:bm,lights_fragment_maps:Mm,lights_fragment_end:wm,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Pm,map_particle_pars_fragment:Im,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Nm,morphcolor_vertex:Um,morphnormal_vertex:km,morphtarget_pars_vertex:Fm,morphtarget_vertex:zm,normal_fragment_begin:Bm,normal_fragment_maps:Om,normal_pars_fragment:Hm,normal_pars_vertex:Vm,normal_vertex:Gm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:Zm,opaque_fragment:$m,packing:Km,premultiplied_alpha_fragment:Jm,project_vertex:Qm,dithering_fragment:jm,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:o0,skinning_pars_vertex:c0,skinning_vertex:l0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:f0,tonemapping_fragment:d0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:v0,uv_pars_vertex:x0,uv_vertex:y0,worldpos_vertex:_0,background_vert:b0,background_frag:M0,backgroundCube_vert:w0,backgroundCube_frag:S0,cube_vert:E0,cube_frag:T0,depth_vert:A0,depth_frag:R0,distanceRGBA_vert:C0,distanceRGBA_frag:P0,equirect_vert:I0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:k0,meshlambert_vert:F0,meshlambert_frag:z0,meshmatcap_vert:B0,meshmatcap_frag:O0,meshnormal_vert:H0,meshnormal_frag:V0,meshphong_vert:G0,meshphong_frag:W0,meshphysical_vert:q0,meshphysical_frag:X0,meshtoon_vert:Y0,meshtoon_frag:Z0,points_vert:$0,points_frag:K0,shadow_vert:J0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:tg},dt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ai={basic:{uniforms:ln([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ln([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ln([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ln([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ln([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ln([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ln([dt.points,dt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ln([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ln([dt.common,dt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ln([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ln([dt.sprite,dt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:ln([dt.common,dt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:ln([dt.lights,dt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ai.physical={uniforms:ln([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ka={r:0,b:0,g:0},rs=new nn,eg=new kt;function ng(i,t,e,n,s,r,a){let o=new ie(0),c=r===!0?0:1,l,h,d=null,u=0,p=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function x(w){let b=!1,M=g(w);M===null?f(o,c):M&&M.isColor&&(f(M,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,b){let M=g(b);M&&(M.isCubeTexture||M.mapping===ro)?(h===void 0&&(h=new jt(new Wr(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Ks(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,v,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rs.copy(b.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(rs)),h.material.toneMapped=le.getTransfer(M.colorSpace)!==ve,(d!==M||u!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new jt(new Qs(2,2),new De({name:"BackgroundMaterial",uniforms:Ks(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=le.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,b){w.getRGB(ka,Ou(i)),n.buffers.color.setClear(ka.r,ka.g,ka.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),c=b,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(o,c)},render:x,addToRenderList:m}}function ig(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(_,A,P,D,N){let U=!1,k=d(D,P,A);r!==k&&(r=k,l(r.object)),U=p(_,D,P,N),U&&g(_,D,P,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(_,A,P,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,A,P){let D=P.wireframe===!0,N=n[_.id];N===void 0&&(N={},n[_.id]=N);let U=N[A.id];U===void 0&&(U={},N[A.id]=U);let k=U[D];return k===void 0&&(k=u(c()),U[D]=k),k}function u(_){let A=[],P=[],D=[];for(let N=0;N<e;N++)A[N]=0,P[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:D,object:_,attributes:{},index:null}}function p(_,A,P,D){let N=r.attributes,U=A.attributes,k=0,q=P.getAttributes();for(let z in q)if(q[z].location>=0){let J=N[z],ct=U[z];if(ct===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor)),J===void 0||J.attribute!==ct||ct&&J.data!==ct.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(_,A,P,D){let N={},U=A.attributes,k=0,q=P.getAttributes();for(let z in q)if(q[z].location>=0){let J=U[z];J===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(J=_.instanceColor));let ct={};ct.attribute=J,J&&J.data&&(ct.data=J.data),N[z]=ct,k++}r.attributes=N,r.attributesNum=k,r.index=D}function x(){let _=r.newAttributes;for(let A=0,P=_.length;A<P;A++)_[A]=0}function m(_){f(_,0)}function f(_,A){let P=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;P[_]=1,D[_]===0&&(i.enableVertexAttribArray(_),D[_]=1),N[_]!==A&&(i.vertexAttribDivisor(_,A),N[_]=A)}function w(){let _=r.newAttributes,A=r.enabledAttributes;for(let P=0,D=A.length;P<D;P++)A[P]!==_[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function b(_,A,P,D,N,U,k){k===!0?i.vertexAttribIPointer(_,A,P,N,U):i.vertexAttribPointer(_,A,P,D,N,U)}function M(_,A,P,D){x();let N=D.attributes,U=P.getAttributes(),k=A.defaultAttributeValues;for(let q in U){let z=U[q];if(z.location>=0){let K=N[q];if(K===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),K!==void 0){let J=K.normalized,ct=K.itemSize,ot=t.get(K);if(ot===void 0)continue;let _t=ot.buffer,W=ot.type,nt=ot.bytesPerElement,wt=W===i.INT||W===i.UNSIGNED_INT||K.gpuType===El;if(K.isInterleavedBufferAttribute){let lt=K.data,Lt=lt.stride,Bt=K.offset;if(lt.isInstancedInterleavedBuffer){for(let Jt=0;Jt<z.locationSize;Jt++)f(z.location+Jt,lt.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Jt=0;Jt<z.locationSize;Jt++)m(z.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let Jt=0;Jt<z.locationSize;Jt++)b(z.location+Jt,ct/z.locationSize,W,J,Lt*nt,(Bt+ct/z.locationSize*Jt)*nt,wt)}else{if(K.isInstancedBufferAttribute){for(let lt=0;lt<z.locationSize;lt++)f(z.location+lt,K.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let lt=0;lt<z.locationSize;lt++)m(z.location+lt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let lt=0;lt<z.locationSize;lt++)b(z.location+lt,ct/z.locationSize,W,J,ct*nt,ct/z.locationSize*lt*nt,wt)}}else if(k!==void 0){let J=k[q];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}w()}function T(){S();for(let _ in n){let A=n[_];for(let P in A){let D=A[P];for(let N in D)h(D[N].object),delete D[N];delete A[P]}delete n[_]}}function v(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let P in A){let D=A[P];for(let N in D)h(D[N].object),delete D[N];delete A[P]}delete n[_.id]}function y(_){for(let A in n){let P=n[A];if(P[_.id]===void 0)continue;let D=P[_.id];for(let N in D)h(D[N].object),delete D[N];delete P[_.id]}}function S(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function sg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function c(l,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function rg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==be&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Be&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==pn&&!S)}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:T,maxSamples:v}}function ag(i){let t=this,e=null,n=0,s=!1,r=!1,a=new wi,o=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,b=w*4,M=f.clippingState||null;c.value=M,M=h(g,u,b,p);for(let T=0;T!==b;++T)M[T]=e[T];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,M=p;b!==x;++b,M+=4)a.copy(d[b]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function og(i){let t=new WeakMap;function e(a,o){return o===Mc?a.mapping=qs:o===wc&&(a.mapping=Xs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Mc||o===wc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new il(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var js=class extends Js{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bs=4,tu=[.125,.215,.35,.446,.526,.582],hs=20,lc=new js,eu=new ie,hc=null,uc=0,fc=0,dc=!1,os=(1+Math.sqrt(5))/2,zs=1/os,nu=[new V(-os,zs,0),new V(os,zs,0),new V(-zs,0,os),new V(zs,0,os),new V(0,os,-zs),new V(0,os,zs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],eo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,fc),this._renderer.xr.enabled=dc,t.scissorTest=!1,Fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ie,minFilter:Ie,generateMipmaps:!1,type:Vn,format:be,colorSpace:Wi,depthBuffer:!1},s=iu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cg(r)),this._blurMaterial=lg(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,s){let o=new fn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(eu),h.toneMapping=oi,h.autoClear=!1;let p=new Ka({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new jt(new Wr,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(eu),x=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):w===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let b=this._cubeSize;Fa(s,w*b,f>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qs||t.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Fa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,lc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nu[(s-r-1)%nu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new jt(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*hs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):hs;m>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let f=[],w=0;for(let y=0;y<hs;++y){let S=y/x,E=Math.exp(-S*S/2);f.push(E),y===0?w+=E:y<m&&(w+=2*E)}for(let y=0;y<f.length;y++)f[y]=f[y]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;let M=this._sizeLods[s],T=3*M*(s>b-Bs?s-b+Bs:0),v=4*(this._cubeSize-M);Fa(e,T,v,3*M,2*M),c.setRenderTarget(e),c.render(d,lc)}};function cg(i){let t=[],e=[],n=[],s=i,r=i-Bs+1+tu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Bs?c=tu[a-i+Bs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*p),b=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let v=0;v<p;v++){let y=v%3*2/3-1,S=v>2?0:-1,E=[y,S,0,y+2/3,S,0,y+2/3,S+1,0,y,S,0,y+2/3,S+1,0,y,S+1,0];w.set(E,x*g*v),b.set(u,m*g*v);let _=[v,v,v,v,v,v];M.set(_,f*g*v)}let T=new Ge;T.setAttribute("position",new qt(w,x)),T.setAttribute("uv",new qt(b,m)),T.setAttribute("faceIndex",new qt(M,f)),t.push(T),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function iu(i,t,e){let n=new En(i,t,e);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lg(i,t,e){let n=new Float32Array(hs),s=new V(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function su(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function ru(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Il(){return`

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
	`}function hg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Mc||c===wc,h=c===qs||c===Xs;if(l||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new eo(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new eo(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ug(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(d){let u=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let b=0,M=w.length;b<M;b+=3){let T=w[b+0],v=w[b+1],y=w[b+2];u.push(T,v,v,y,y,T)}}else if(g!==void 0){let w=g.array;x=g.version;for(let b=0,M=w.length/3-1;b<M;b+=3){let T=b+0,v=b+1,y=b+2;u.push(T,v,v,y,y,T)}}else return;let m=new(Fu(u)?Qa:Ja)(u,1);m.version=x;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function dg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*x[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function pg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mg(i,t,e){let n=new WeakMap,s=new se;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let E=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*T*4*d),y=new Ai(v,M,T,d);y.type=pn,y.needsUpdate=!0;let S=b*4;for(let _=0;_<d;_++){let A=m[_],P=f[_],D=w[_],N=M*T*4*_;for(let U=0;U<A.count;U++){let k=U*S;p===!0&&(s.fromBufferAttribute(A,U),v[N+k+0]=s.x,v[N+k+1]=s.y,v[N+k+2]=s.z,v[N+k+3]=0),g===!0&&(s.fromBufferAttribute(P,U),v[N+k+4]=s.x,v[N+k+5]=s.y,v[N+k+6]=s.z,v[N+k+7]=0),x===!0&&(s.fromBufferAttribute(D,U),v[N+k+8]=s.x,v[N+k+9]=s.y,v[N+k+10]=s.z,v[N+k+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new Kt(M,T)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function gg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Ci=class extends Nn{constructor(t,e,n,s,r,a,o,c,l,h=Hs){if(h!==Hs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hs&&(n=On),n===void 0&&h===Zs&&(n=Ys),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=c!==void 0?c:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vu=new Nn,au=new Ci(1,1),Gu=new Ai,Wu=new Gr,qu=new ja,ou=[],cu=[],lu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oo(i,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),qe(e,n)}}function Mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;hu.set(n),i.uniformMatrix3fv(this.addr,!1,hu),qe(e,n)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),qe(e,n)}}function Sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function Lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(au.compareFunction=ku,r=au):r=Vu,e.setTexture2D(t||r,s)}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wu,s)}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qu,s)}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gu,s)}function kg(i){switch(i){case 5126:return vg;case 35664:return xg;case 35665:return yg;case 35666:return _g;case 35674:return bg;case 35675:return Mg;case 35676:return wg;case 5124:case 35670:return Sg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Ug}}function Fg(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function Bg(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function Og(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Hg(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vg(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gg(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wg(i,t){i.uniform1iv(this.addr,t)}function qg(i,t){i.uniform2iv(this.addr,t)}function Xg(i,t){i.uniform3iv(this.addr,t)}function Yg(i,t){i.uniform4iv(this.addr,t)}function Zg(i,t){i.uniform1uiv(this.addr,t)}function $g(i,t){i.uniform2uiv(this.addr,t)}function Kg(i,t){i.uniform3uiv(this.addr,t)}function Jg(i,t){i.uniform4uiv(this.addr,t)}function Qg(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Vu,r[a])}function jg(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wu,r[a])}function tv(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||qu,r[a])}function ev(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gu,r[a])}function nv(i){switch(i){case 5126:return Fg;case 35664:return zg;case 35665:return Bg;case 35666:return Og;case 35674:return Hg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return qg;case 35668:case 35672:return Xg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return $g;case 36295:return Kg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}var sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kg(e.type)}},rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nv(e.type)}},al=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function fu(i,t){i.seq.push(t),i.map[t.id]=t}function iv(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),a=pc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){fu(e,l===void 0?new sl(o,i,t):new rl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new al(o),fu(e,d)),e=d}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);iv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function du(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sv=37297,rv=0;function av(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var pu=new $t;function ov(i){le._getMatrix(pu,le.workingColorSpace,i);let t=`mat3( ${pu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case ao:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+av(i.getShaderSource(t),a)}else return s}function cv(i,t){let e=ov(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lv(i,t){let e;switch(t){case Pd:e="Linear";break;case Id:e="Reinhard";break;case Ld:e="Cineon";break;case Dd:e="ACESFilmic";break;case Ud:e="AgX";break;case kd:e="Neutral";break;case Nd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var za=new V;function hv(){le.getLuminanceCoefficients(za);let i=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function fv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Br(i){return i!==""}function gu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(i){return i.replace(pv,gv)}var mv=new Map;function gv(i,t){let e=Qt[t];if(e===void 0){let n=mv.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ol(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(i){return i.replace(vv,xv)}function xv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function yv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function _v(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Xs:t="ENVMAP_TYPE_CUBE";break;case ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function Mv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eu:t="ENVMAP_BLENDING_MULTIPLY";break;case Rd:t="ENVMAP_BLENDING_MIX";break;case Cd:t="ENVMAP_BLENDING_ADD";break}return t}function wv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=yv(e),l=_v(e),h=bv(e),d=Mv(e),u=wv(e),p=uv(e),g=fv(r),x=s.createProgram(),m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),f.length>0&&(f+=`
`)):(m=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),f=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==oi?lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),a=ol(a),a=gu(a,e),a=vu(a,e),o=ol(o),o=gu(o,e),o=vu(o,e),a=xu(a),o=xu(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=w+m+a,M=w+f+o,T=du(s,s.VERTEX_SHADER,b),v=du(s,s.FRAGMENT_SHADER,M);s.attachShader(x,T),s.attachShader(x,v),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(T).trim(),N=s.getShaderInfoLog(v).trim(),U=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,v);else{let q=mu(s,T,"vertex"),z=mu(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+q+`
`+z)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||N==="")&&(k=!1);k&&(A.diagnostics={runnable:U,programLog:P,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:f}})}s.deleteShader(T),s.deleteShader(v),S=new Gs(s,x),E=dv(s,x)}let S;this.getUniforms=function(){return S===void 0&&y(this),S};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,sv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=v,this}var Ev=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ll(t),e.set(t,n)),n}},ll=class{constructor(t){this.id=Ev++,this.code=t,this.usedTimes=0}};function Tv(i,t,e,n,s,r,a){let o=new $a,c=new cl,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,_,A,P,D){let N=P.fog,U=D.geometry,k=E.isMeshStandardMaterial?P.environment:null,q=(E.isMeshStandardMaterial?e:t).get(E.envMap||k),z=q&&q.mapping===ro?q.image.height:null,K=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ct=J!==void 0?J.length:0,ot=0;U.morphAttributes.position!==void 0&&(ot=1),U.morphAttributes.normal!==void 0&&(ot=2),U.morphAttributes.color!==void 0&&(ot=3);let _t,W,nt,wt;if(K){let ge=ai[K];_t=ge.vertexShader,W=ge.fragmentShader}else _t=E.vertexShader,W=E.fragmentShader,c.update(E),nt=c.getVertexShaderID(E),wt=c.getFragmentShaderID(E);let lt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Bt=D.isInstancedMesh===!0,Jt=D.isBatchedMesh===!0,ye=!!E.map,ae=!!E.matcap,Re=!!q,O=!!E.aoMap,Ke=!!E.lightMap,re=!!E.bumpMap,ne=!!E.normalMap,Ut=!!E.displacementMap,fe=!!E.emissiveMap,Pt=!!E.metalnessMap,I=!!E.roughnessMap,R=E.anisotropy>0,G=E.clearcoat>0,tt=E.dispersion>0,it=E.iridescence>0,Q=E.sheen>0,St=E.transmission>0,pt=R&&!!E.anisotropyMap,Mt=G&&!!E.clearcoatMap,at=G&&!!E.clearcoatNormalMap,$=G&&!!E.clearcoatRoughnessMap,rt=it&&!!E.iridescenceMap,mt=it&&!!E.iridescenceThicknessMap,Tt=Q&&!!E.sheenColorMap,xt=Q&&!!E.sheenRoughnessMap,Xt=!!E.specularMap,zt=!!E.specularColorMap,ce=!!E.specularIntensityMap,F=St&&!!E.transmissionMap,ft=St&&!!E.thicknessMap,Z=!!E.gradientMap,et=!!E.alphaMap,yt=E.alphaTest>0,gt=!!E.alphaHash,Yt=!!E.extensions,Ue=oi;E.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let je={shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:_t,fragmentShader:W,defines:E.defines,customVertexShaderID:nt,customFragmentShaderID:wt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Jt,batchingColor:Jt&&D._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&D.instanceColor!==null,instancingMorph:Bt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Wi,alphaToCoverage:!!E.alphaToCoverage,map:ye,matcap:ae,envMap:Re,envMapMode:Re&&q.mapping,envMapCubeUVHeight:z,aoMap:O,lightMap:Ke,bumpMap:re,normalMap:ne,displacementMap:u&&Ut,emissiveMap:fe,normalMapObjectSpace:ne&&E.normalMapType===Hd,normalMapTangentSpace:ne&&E.normalMapType===Od,metalnessMap:Pt,roughnessMap:I,anisotropy:R,anisotropyMap:pt,clearcoat:G,clearcoatMap:Mt,clearcoatNormalMap:at,clearcoatRoughnessMap:$,dispersion:tt,iridescence:it,iridescenceMap:rt,iridescenceThicknessMap:mt,sheen:Q,sheenColorMap:Tt,sheenRoughnessMap:xt,specularMap:Xt,specularColorMap:zt,specularIntensityMap:ce,transmission:St,transmissionMap:F,thicknessMap:ft,gradientMap:Z,opaque:E.transparent===!1&&E.blending===Os&&E.alphaToCoverage===!1,alphaMap:et,alphaTest:yt,alphaHash:gt,combine:E.combine,mapUv:ye&&x(E.map.channel),aoMapUv:O&&x(E.aoMap.channel),lightMapUv:Ke&&x(E.lightMap.channel),bumpMapUv:re&&x(E.bumpMap.channel),normalMapUv:ne&&x(E.normalMap.channel),displacementMapUv:Ut&&x(E.displacementMap.channel),emissiveMapUv:fe&&x(E.emissiveMap.channel),metalnessMapUv:Pt&&x(E.metalnessMap.channel),roughnessMapUv:I&&x(E.roughnessMap.channel),anisotropyMapUv:pt&&x(E.anisotropyMap.channel),clearcoatMapUv:Mt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:xt&&x(E.sheenRoughnessMap.channel),specularMapUv:Xt&&x(E.specularMap.channel),specularColorMapUv:zt&&x(E.specularColorMap.channel),specularIntensityMapUv:ce&&x(E.specularIntensityMap.channel),transmissionMapUv:F&&x(E.transmissionMap.channel),thicknessMapUv:ft&&x(E.thicknessMap.channel),alphaMapUv:et&&x(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ne||R),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(ye||et),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Lt,skinning:D.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ot,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:ye&&E.map.isVideoTexture===!0&&le.getTransfer(E.map.colorSpace)===ve,decodeVideoTextureEmissive:fe&&E.emissiveMap.isVideoTexture===!0&&le.getTransfer(E.emissiveMap.colorSpace)===ve,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ee,flipSided:E.side===Je,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Yt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&E.extensions.multiDraw===!0||Jt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function f(E){let _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.customVertexShaderID),_.push(E.customFragmentShaderID)),E.defines!==void 0)for(let A in E.defines)_.push(A),_.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(w(_,E),b(_,E),_.push(i.outputColorSpace)),_.push(E.customProgramCacheKey),_.join()}function w(E,_){E.push(_.precision),E.push(_.outputColorSpace),E.push(_.envMapMode),E.push(_.envMapCubeUVHeight),E.push(_.mapUv),E.push(_.alphaMapUv),E.push(_.lightMapUv),E.push(_.aoMapUv),E.push(_.bumpMapUv),E.push(_.normalMapUv),E.push(_.displacementMapUv),E.push(_.emissiveMapUv),E.push(_.metalnessMapUv),E.push(_.roughnessMapUv),E.push(_.anisotropyMapUv),E.push(_.clearcoatMapUv),E.push(_.clearcoatNormalMapUv),E.push(_.clearcoatRoughnessMapUv),E.push(_.iridescenceMapUv),E.push(_.iridescenceThicknessMapUv),E.push(_.sheenColorMapUv),E.push(_.sheenRoughnessMapUv),E.push(_.specularMapUv),E.push(_.specularColorMapUv),E.push(_.specularIntensityMapUv),E.push(_.transmissionMapUv),E.push(_.thicknessMapUv),E.push(_.combine),E.push(_.fogExp2),E.push(_.sizeAttenuation),E.push(_.morphTargetsCount),E.push(_.morphAttributeCount),E.push(_.numDirLights),E.push(_.numPointLights),E.push(_.numSpotLights),E.push(_.numSpotLightMaps),E.push(_.numHemiLights),E.push(_.numRectAreaLights),E.push(_.numDirLightShadows),E.push(_.numPointLightShadows),E.push(_.numSpotLightShadows),E.push(_.numSpotLightShadowsWithMaps),E.push(_.numLightProbes),E.push(_.shadowMapType),E.push(_.toneMapping),E.push(_.numClippingPlanes),E.push(_.numClipIntersection),E.push(_.depthPacking)}function b(E,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),E.push(o.mask)}function M(E){let _=g[E.type],A;if(_){let P=ai[_];A=gp.clone(P.uniforms)}else A=E.uniforms;return A}function T(E,_){let A;for(let P=0,D=h.length;P<D;P++){let N=h[P];if(N.cacheKey===_){A=N,++A.usedTimes;break}}return A===void 0&&(A=new Sv(i,_,E,r),h.push(A)),A}function v(E){if(--E.usedTimes===0){let _=h.indexOf(E);h[_]=h[h.length-1],h.pop(),E.destroy()}}function y(E){c.remove(E)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:T,releaseProgram:v,releaseShaderCache:y,programs:h,dispose:S}}function Av(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _u(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,p,g,x,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function o(d,u,p,g,x,m){let f=a(d,u,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,u,p,g,x,m){let f=a(d,u,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||Rv),n.length>1&&n.sort(u||_u),s.length>1&&s.sort(u||_u)}function h(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Cv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new bu,i.set(n,[a])):s>=r.length?(a=new bu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new ie};break;case"SpotLight":e={position:new V,direction:new V,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Iv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lv=0;function Dv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nv(i){let t=new Pv,e=Iv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new kt,a=new kt;function o(l){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,w=0,b=0,M=0,T=0,v=0,y=0;l.sort(Dv);for(let E=0,_=l.length;E<_;E++){let A=l[E],P=A.color,D=A.intensity,N=A.distance,U=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*D,d+=P.g*D,u+=P.b*D;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],D);y++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,z=e.get(A);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=A.shadow.matrix,w++}n.directional[p]=k,p++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(P).multiplyScalar(D),k.distance=N,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[x]=k;let q=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,q.updateMatrices(A),A.castShadow&&v++),n.spotLightMatrix[x]=q.matrix,A.castShadow){let z=e.get(A);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=U,M++}x++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(P).multiplyScalar(D),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=k,m++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let q=A.shadow,z=e.get(A);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=k,g++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(D),k.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.directionalLength!==p||S.pointLength!==g||S.spotLength!==x||S.rectAreaLength!==m||S.hemiLength!==f||S.numDirectionalShadows!==w||S.numPointShadows!==b||S.numSpotShadows!==M||S.numSpotMaps!==T||S.numLightProbes!==y)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+T-v,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=y,S.directionalLength=p,S.pointLength=g,S.spotLength=x,S.rectAreaLength=m,S.hemiLength=f,S.numDirectionalShadows=w,S.numPointShadows=b,S.numSpotShadows=M,S.numSpotMaps=T,S.numLightProbes=y,n.version=Lv++)}function c(l,h){let d=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let b=l[f];if(b.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(b.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Mu(i){let t=new Nv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Uv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mu(i),t.set(s,[o])):r>=a.length?(o=new Mu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var hl=class extends $s{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends $s{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`;function zv(i,t,e){let n=new to,s=new Kt,r=new Kt,a=new se,o=new hl({depthPacking:Bd}),c=new ul,l={},h=e.maxTextureSize,d={[Dn]:Je,[Je]:Dn,[ee]:ee},u=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:kv,fragmentShader:Fv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let f=this.type;this.render=function(v,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let E=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Hi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=f!==Mi&&this.type===Mi,N=f===Mi&&this.type!==Mi;for(let U=0,k=v.length;U<k;U++){let q=v[U],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();if(s.multiply(K),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,z.mapSize.y=r.y)),z.map===null||D===!0||N===!0){let ct=this.type!==Mi?{minFilter:Fe,magFilter:Fe}:{};z.map!==null&&z.map.dispose(),z.map=new En(s.x,s.y,ct),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let J=z.getViewportCount();for(let ct=0;ct<J;ct++){let ot=z.getViewport(ct);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),P.viewport(a),z.updateMatrices(q,ct),n=z.getFrustum(),M(y,S,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===Mi&&w(z,S),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,_,A)};function w(v,y){let S=t.update(x);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new En(s.x,s.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(y,null,S,u,x,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(y,null,S,p,x,null)}function b(v,y,S,E){let _=null,A=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(A!==void 0)_=A;else if(_=S.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){let P=_.uuid,D=y.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let U=N[D];U===void 0&&(U=_.clone(),N[D]=U,y.addEventListener("dispose",T)),_=U}if(_.visible=y.visible,_.wireframe=y.wireframe,E===Mi?_.side=y.shadowSide!==null?y.shadowSide:y.side:_.side=y.shadowSide!==null?y.shadowSide:d[y.side],_.alphaMap=y.alphaMap,_.alphaTest=y.alphaTest,_.map=y.map,_.clipShadows=y.clipShadows,_.clippingPlanes=y.clippingPlanes,_.clipIntersection=y.clipIntersection,_.displacementMap=y.displacementMap,_.displacementScale=y.displacementScale,_.displacementBias=y.displacementBias,_.wireframeLinewidth=y.wireframeLinewidth,_.linewidth=y.linewidth,S.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=i.properties.get(_);P.light=S}return _}function M(v,y,S,E,_){if(v.visible===!1)return;if(v.layers.test(y.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&_===Mi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let D=t.update(v),N=v.material;if(Array.isArray(N)){let U=D.groups;for(let k=0,q=U.length;k<q;k++){let z=U[k],K=N[z.materialIndex];if(K&&K.visible){let J=b(v,K,E,_);v.onBeforeShadow(i,v,y,S,D,J,z),i.renderBufferDirect(S,null,D,J,v,z),v.onAfterShadow(i,v,y,S,D,J,z)}}}else if(N.visible){let U=b(v,N,E,_);v.onBeforeShadow(i,v,y,S,D,U,null),i.renderBufferDirect(S,null,D,U,v,null),v.onAfterShadow(i,v,y,S,D,U,null)}}let P=v.children;for(let D=0,N=P.length;D<N;D++)M(P[D],y,S,E,_)}function T(v){v.target.removeEventListener("dispose",T);for(let S in l){let E=l[S],_=v.target.uuid;_ in E&&(E[_].dispose(),delete E[_])}}}var Bv={[mc]:gc,[vc]:_c,[xc]:bc,[Ws]:yc,[gc]:mc,[_c]:vc,[bc]:xc,[yc]:Ws};function Ov(i,t){function e(){let F=!1,ft=new se,Z=null,et=new se(0,0,0,0);return{setMask:function(yt){Z!==yt&&!F&&(i.colorMask(yt,yt,yt,yt),Z=yt)},setLocked:function(yt){F=yt},setClear:function(yt,gt,Yt,Ue,je){je===!0&&(yt*=Ue,gt*=Ue,Yt*=Ue),ft.set(yt,gt,Yt,Ue),et.equals(ft)===!1&&(i.clearColor(yt,gt,Yt,Ue),et.copy(ft))},reset:function(){F=!1,Z=null,et.set(-1,0,0,0)}}}function n(){let F=!1,ft=!1,Z=null,et=null,yt=null;return{setReversed:function(gt){if(ft!==gt){let Yt=t.get("EXT_clip_control");ft?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let Ue=yt;yt=null,this.setClear(Ue)}ft=gt},getReversed:function(){return ft},setTest:function(gt){gt?lt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(gt){Z!==gt&&!F&&(i.depthMask(gt),Z=gt)},setFunc:function(gt){if(ft&&(gt=Bv[gt]),et!==gt){switch(gt){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case xc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case _c:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=gt}},setLocked:function(gt){F=gt},setClear:function(gt){yt!==gt&&(ft&&(gt=1-gt),i.clearDepth(gt),yt=gt)},reset:function(){F=!1,Z=null,et=null,yt=null,ft=!1}}}function s(){let F=!1,ft=null,Z=null,et=null,yt=null,gt=null,Yt=null,Ue=null,je=null;return{setTest:function(ge){F||(ge?lt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(ge){ft!==ge&&!F&&(i.stencilMask(ge),ft=ge)},setFunc:function(ge,Xn,mi){(Z!==ge||et!==Xn||yt!==mi)&&(i.stencilFunc(ge,Xn,mi),Z=ge,et=Xn,yt=mi)},setOp:function(ge,Xn,mi){(gt!==ge||Yt!==Xn||Ue!==mi)&&(i.stencilOp(ge,Xn,mi),gt=ge,Yt=Xn,Ue=mi)},setLocked:function(ge){F=ge},setClear:function(ge){je!==ge&&(i.clearStencil(ge),je=ge)},reset:function(){F=!1,ft=null,Z=null,et=null,yt=null,gt=null,Yt=null,Ue=null,je=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,b=null,M=null,T=null,v=null,y=new ie(0,0,0),S=0,E=!1,_=null,A=null,P=null,D=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=q>=2);let K=null,J={},ct=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),_t=new se().fromArray(ct),W=new se().fromArray(ot);function nt(F,ft,Z,et){let yt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(F,gt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<Z;Yt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(ft+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return gt}let wt={};wt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ws),re(!1),ne(Sh),lt(i.CULL_FACE),O(Hi);function lt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Lt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Bt(F,ft){return d[F]!==ft?(i.bindFramebuffer(F,ft),d[F]=ft,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ft),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Jt(F,ft){let Z=p,et=!1;if(F){Z=u.get(ft),Z===void 0&&(Z=[],u.set(ft,Z));let yt=F.textures;if(Z.length!==yt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Yt=yt.length;gt<Yt;gt++)Z[gt]=i.COLOR_ATTACHMENT0+gt;Z.length=yt.length,et=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,et=!0);et&&i.drawBuffers(Z)}function ye(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let ae={[cs]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};ae[md]=i.MIN,ae[gd]=i.MAX;let Re={[er]:i.ZERO,[gn]:i.ONE,[vd]:i.SRC_COLOR,[Hr]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[bd]:i.DST_COLOR,[yd]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[Sn]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[_d]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[Ad]:i.ONE_MINUS_CONSTANT_ALPHA};function O(F,ft,Z,et,yt,gt,Yt,Ue,je,ge){if(F===Hi){x===!0&&(Lt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),F!==Hn){if(F!==m||ge!==E){if((f!==cs||M!==cs)&&(i.blendEquation(i.FUNC_ADD),f=cs,M=cs),ge)switch(F){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,b=null,T=null,v=null,y.set(0,0,0),S=0,m=F,E=ge}return}yt=yt||ft,gt=gt||Z,Yt=Yt||et,(ft!==f||yt!==M)&&(i.blendEquationSeparate(ae[ft],ae[yt]),f=ft,M=yt),(Z!==w||et!==b||gt!==T||Yt!==v)&&(i.blendFuncSeparate(Re[Z],Re[et],Re[gt],Re[Yt]),w=Z,b=et,T=gt,v=Yt),(Ue.equals(y)===!1||je!==S)&&(i.blendColor(Ue.r,Ue.g,Ue.b,je),y.copy(Ue),S=je),m=F,E=!1}function Ke(F,ft){F.side===ee?Lt(i.CULL_FACE):lt(i.CULL_FACE);let Z=F.side===Je;ft&&(Z=!Z),re(Z),F.blending===Os&&F.transparent===!1?O(Hi):O(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let et=F.stencilWrite;o.setTest(et),et&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(F){_!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),_=F)}function ne(F){F!==hd?(lt(i.CULL_FACE),F!==A&&(F===Sh?i.cullFace(i.BACK):F===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),A=F}function Ut(F){F!==P&&(k&&i.lineWidth(F),P=F)}function fe(F,ft,Z){F?(lt(i.POLYGON_OFFSET_FILL),(D!==ft||N!==Z)&&(i.polygonOffset(ft,Z),D=ft,N=Z)):Lt(i.POLYGON_OFFSET_FILL)}function Pt(F){F?lt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function I(F){F===void 0&&(F=i.TEXTURE0+U-1),K!==F&&(i.activeTexture(F),K=F)}function R(F,ft,Z){Z===void 0&&(K===null?Z=i.TEXTURE0+U-1:Z=K);let et=J[Z];et===void 0&&(et={type:void 0,texture:void 0},J[Z]=et),(et.type!==F||et.texture!==ft)&&(K!==Z&&(i.activeTexture(Z),K=Z),i.bindTexture(F,ft||wt[F]),et.type=F,et.texture=ft)}function G(){let F=J[K];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(F){_t.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),_t.copy(F))}function xt(F){W.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),W.copy(F))}function Xt(F,ft){let Z=l.get(ft);Z===void 0&&(Z=new WeakMap,l.set(ft,Z));let et=Z.get(F);et===void 0&&(et=i.getUniformBlockIndex(ft,F.name),Z.set(F,et))}function zt(F,ft){let et=l.get(ft).get(F);c.get(ft)!==et&&(i.uniformBlockBinding(ft,et,F.__bindingPointIndex),c.set(ft,et))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,J={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,b=null,M=null,T=null,v=null,y=new ie(0,0,0),S=0,E=!1,_=null,A=null,P=null,D=null,N=null,_t.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Lt,bindFramebuffer:Bt,drawBuffers:Jt,useProgram:ye,setBlending:O,setMaterial:Ke,setFlipSided:re,setCullFace:ne,setLineWidth:Ut,setPolygonOffset:fe,setScissorTest:Pt,activeTexture:I,bindTexture:R,unbindTexture:G,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:rt,texImage3D:mt,updateUBOMapping:Xt,uniformBlockBinding:zt,texStorage2D:at,texStorage3D:$,texSubImage2D:Q,texSubImage3D:St,compressedTexSubImage2D:pt,compressedTexSubImage3D:Mt,scissor:Tt,viewport:xt,reset:ce}}function wu(i,t,e,n){let s=Hv(n);switch(e){case Pu:return i*t;case Lu:return i*t;case Du:return i*t*2;case nr:return i*t/s.components*s.byteLength;case Rl:return i*t/s.components*s.byteLength;case Nu:return i*t*2/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case Iu:return i*t*3/s.components*s.byteLength;case be:return i*t*4/s.components*s.byteLength;case Pl:return i*t*4/s.components*s.byteLength;case Oa:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case Ec:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wa:case Xc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uu:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $c:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hv(i){switch(i){case Be:case Au:return{byteLength:1,components:1};case Vr:case Ru:case Vn:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case On:case El:case pn:return{byteLength:4,components:1};case Cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Vv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return p?new OffscreenCanvas(I,R):Ya("canvas")}function x(I,R,G){let tt=1,it=Pt(I);if((it.width>G||it.height>G)&&(tt=G/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(tt*it.width),St=Math.floor(tt*it.height);d===void 0&&(d=g(Q,St));let pt=R?g(Q,St):d;return pt.width=Q,pt.height=St,pt.getContext("2d").drawImage(I,0,0,Q,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+St+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function m(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,R,G,tt,it=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=R;if(R===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),R===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),R===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),R===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),R===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),R===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),R===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),R===i.RGBA){let St=it?ao:le.getTransfer(tt);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=St===ve?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(I,R){let G;return I?R===null||R===On||R===Ys?G=i.DEPTH24_STENCIL8:R===pn?G=i.DEPTH32F_STENCIL8:R===Vr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===On||R===Ys?G=i.DEPTH_COMPONENT24:R===pn?G=i.DEPTH_COMPONENT32F:R===Vr&&(G=i.DEPTH_COMPONENT16),G}function T(I,R){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Fe&&I.minFilter!==Ie?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function v(I){let R=I.target;R.removeEventListener("dispose",v),S(R),R.isVideoTexture&&h.delete(R)}function y(I){let R=I.target;R.removeEventListener("dispose",y),_(R)}function S(I){let R=n.get(I);if(R.__webglInit===void 0)return;let G=I.source,tt=u.get(G);if(tt){let it=tt[R.__cacheKey];it.usedTimes--,it.usedTimes===0&&E(I),Object.keys(tt).length===0&&u.delete(G)}n.remove(I)}function E(I){let R=n.get(I);i.deleteTexture(R.__webglTexture);let G=I.source,tt=u.get(G);delete tt[R.__cacheKey],a.memory.textures--}function _(I){let R=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let it=0;it<R.__webglFramebuffer[tt].length;it++)i.deleteFramebuffer(R.__webglFramebuffer[tt][it]);else i.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)i.deleteFramebuffer(R.__webglFramebuffer[tt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let G=I.textures;for(let tt=0,it=G.length;tt<it;tt++){let Q=n.get(G[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(G[tt])}n.remove(I)}let A=0;function P(){A=0}function D(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function N(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function U(I,R){let G=n.get(I);if(I.isVideoTexture&&Ut(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,I,R);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+R)}function k(I,R){let G=n.get(I);if(I.version>0&&G.__version!==I.version){W(G,I,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+R)}function q(I,R){let G=n.get(I);if(I.version>0&&G.__version!==I.version){W(G,I,R);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+R)}function z(I,R){let G=n.get(I);if(I.version>0&&G.__version!==I.version){nt(G,I,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+R)}let K={[ci]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[Sc]:i.MIRRORED_REPEAT},J={[Fe]:i.NEAREST,[Fd]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Ie]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},ct={[Vd]:i.NEVER,[Zd]:i.ALWAYS,[Gd]:i.LESS,[ku]:i.LEQUAL,[Wd]:i.EQUAL,[Yd]:i.GEQUAL,[qd]:i.GREATER,[Xd]:i.NOTEQUAL};function ot(I,R){if(R.type===pn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ie||R.magFilter===Bo||R.magFilter===xa||R.magFilter===dn||R.minFilter===Ie||R.minFilter===Bo||R.minFilter===xa||R.minFilter===dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,K[R.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,K[R.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,K[R.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,J[R.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,J[R.minFilter]),R.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ct[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Fe||R.minFilter!==xa&&R.minFilter!==dn||R.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function _t(I,R){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",v));let tt=R.source,it=u.get(tt);it===void 0&&(it={},u.set(tt,it));let Q=N(R);if(Q!==I.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[Q].usedTimes++;let St=it[I.__cacheKey];St!==void 0&&(it[I.__cacheKey].usedTimes--,St.usedTimes===0&&E(R)),I.__cacheKey=Q,I.__webglTexture=it[Q].texture}return G}function W(I,R,G){let tt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(tt=i.TEXTURE_3D);let it=_t(I,R),Q=R.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+G);let St=n.get(Q);if(Q.version!==St.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let pt=le.getPrimaries(le.workingColorSpace),Mt=R.colorSpace===Jn?null:le.getPrimaries(R.colorSpace),at=R.colorSpace===Jn||pt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let $=x(R.image,!1,s.maxTextureSize);$=fe(R,$);let rt=r.convert(R.format,R.colorSpace),mt=r.convert(R.type),Tt=b(R.internalFormat,rt,mt,R.colorSpace,R.isVideoTexture);ot(tt,R);let xt,Xt=R.mipmaps,zt=R.isVideoTexture!==!0,ce=St.__version===void 0||it===!0,F=Q.dataReady,ft=T(R,$);if(R.isDepthTexture)Tt=M(R.format===Zs,R.type),ce&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Tt,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,Tt,$.width,$.height,0,rt,mt,null));else if(R.isDataTexture)if(Xt.length>0){zt&&ce&&e.texStorage2D(i.TEXTURE_2D,ft,Tt,Xt[0].width,Xt[0].height);for(let Z=0,et=Xt.length;Z<et;Z++)xt=Xt[Z],zt?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,xt.width,xt.height,rt,mt,xt.data):e.texImage2D(i.TEXTURE_2D,Z,Tt,xt.width,xt.height,0,rt,mt,xt.data);R.generateMipmaps=!1}else zt?(ce&&e.texStorage2D(i.TEXTURE_2D,ft,Tt,$.width,$.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$.width,$.height,rt,mt,$.data)):e.texImage2D(i.TEXTURE_2D,0,Tt,$.width,$.height,0,rt,mt,$.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){zt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Tt,Xt[0].width,Xt[0].height,$.depth);for(let Z=0,et=Xt.length;Z<et;Z++)if(xt=Xt[Z],R.format!==be)if(rt!==null)if(zt){if(F)if(R.layerUpdates.size>0){let yt=wu(xt.width,xt.height,R.format,R.type);for(let gt of R.layerUpdates){let Yt=xt.data.subarray(gt*yt/xt.data.BYTES_PER_ELEMENT,(gt+1)*yt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,gt,xt.width,xt.height,1,rt,Yt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,xt.width,xt.height,$.depth,rt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Tt,xt.width,xt.height,$.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,xt.width,xt.height,$.depth,rt,mt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Tt,xt.width,xt.height,$.depth,0,rt,mt,xt.data)}else{zt&&ce&&e.texStorage2D(i.TEXTURE_2D,ft,Tt,Xt[0].width,Xt[0].height);for(let Z=0,et=Xt.length;Z<et;Z++)xt=Xt[Z],R.format!==be?rt!==null?zt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,xt.width,xt.height,rt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Tt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,xt.width,xt.height,rt,mt,xt.data):e.texImage2D(i.TEXTURE_2D,Z,Tt,xt.width,xt.height,0,rt,mt,xt.data)}else if(R.isDataArrayTexture)if(zt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Tt,$.width,$.height,$.depth),F)if(R.layerUpdates.size>0){let Z=wu($.width,$.height,R.format,R.type);for(let et of R.layerUpdates){let yt=$.data.subarray(et*Z/$.data.BYTES_PER_ELEMENT,(et+1)*Z/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,$.width,$.height,1,rt,mt,yt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,rt,mt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,$.width,$.height,$.depth,0,rt,mt,$.data);else if(R.isData3DTexture)zt?(ce&&e.texStorage3D(i.TEXTURE_3D,ft,Tt,$.width,$.height,$.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,rt,mt,$.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,$.width,$.height,$.depth,0,rt,mt,$.data);else if(R.isFramebufferTexture){if(ce)if(zt)e.texStorage2D(i.TEXTURE_2D,ft,Tt,$.width,$.height);else{let Z=$.width,et=$.height;for(let yt=0;yt<ft;yt++)e.texImage2D(i.TEXTURE_2D,yt,Tt,Z,et,0,rt,mt,null),Z>>=1,et>>=1}}else if(Xt.length>0){if(zt&&ce){let Z=Pt(Xt[0]);e.texStorage2D(i.TEXTURE_2D,ft,Tt,Z.width,Z.height)}for(let Z=0,et=Xt.length;Z<et;Z++)xt=Xt[Z],zt?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,rt,mt,xt):e.texImage2D(i.TEXTURE_2D,Z,Tt,rt,mt,xt);R.generateMipmaps=!1}else if(zt){if(ce){let Z=Pt($);e.texStorage2D(i.TEXTURE_2D,ft,Tt,Z.width,Z.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,mt,$)}else e.texImage2D(i.TEXTURE_2D,0,Tt,rt,mt,$);m(R)&&f(tt),St.__version=Q.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function nt(I,R,G){if(R.image.length!==6)return;let tt=_t(I,R),it=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let Q=n.get(it);if(it.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let St=le.getPrimaries(le.workingColorSpace),pt=R.colorSpace===Jn?null:le.getPrimaries(R.colorSpace),Mt=R.colorSpace===Jn||St===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let at=R.isCompressedTexture||R.image[0].isCompressedTexture,$=R.image[0]&&R.image[0].isDataTexture,rt=[];for(let et=0;et<6;et++)!at&&!$?rt[et]=x(R.image[et],!0,s.maxCubemapSize):rt[et]=$?R.image[et].image:R.image[et],rt[et]=fe(R,rt[et]);let mt=rt[0],Tt=r.convert(R.format,R.colorSpace),xt=r.convert(R.type),Xt=b(R.internalFormat,Tt,xt,R.colorSpace),zt=R.isVideoTexture!==!0,ce=Q.__version===void 0||tt===!0,F=it.dataReady,ft=T(R,mt);ot(i.TEXTURE_CUBE_MAP,R);let Z;if(at){zt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Xt,mt.width,mt.height);for(let et=0;et<6;et++){Z=rt[et].mipmaps;for(let yt=0;yt<Z.length;yt++){let gt=Z[yt];R.format!==be?Tt!==null?zt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,0,0,gt.width,gt.height,Tt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,Xt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,0,0,gt.width,gt.height,Tt,xt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,Xt,gt.width,gt.height,0,Tt,xt,gt.data)}}}else{if(Z=R.mipmaps,zt&&ce){Z.length>0&&ft++;let et=Pt(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Xt,et.width,et.height)}for(let et=0;et<6;et++)if($){zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,rt[et].width,rt[et].height,Tt,xt,rt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Xt,rt[et].width,rt[et].height,0,Tt,xt,rt[et].data);for(let yt=0;yt<Z.length;yt++){let Yt=Z[yt].image[et].image;zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,0,0,Yt.width,Yt.height,Tt,xt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,Xt,Yt.width,Yt.height,0,Tt,xt,Yt.data)}}else{zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Tt,xt,rt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Xt,Tt,xt,rt[et]);for(let yt=0;yt<Z.length;yt++){let gt=Z[yt];zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,0,0,Tt,xt,gt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,Xt,Tt,xt,gt.image[et])}}}m(R)&&f(i.TEXTURE_CUBE_MAP),Q.__version=it.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function wt(I,R,G,tt,it,Q){let St=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),Mt=b(G.internalFormat,St,pt,G.colorSpace),at=n.get(R),$=n.get(G);if($.__renderTarget=R,!at.__hasExternalTextures){let rt=Math.max(1,R.width>>Q),mt=Math.max(1,R.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,Mt,rt,mt,R.depth,0,St,pt,null):e.texImage2D(it,Q,Mt,rt,mt,0,St,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ne(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,it,$.__webglTexture,0,re(R)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,it,$.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(I,R,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),R.depthBuffer){let tt=R.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,Q=M(R.stencilBuffer,it),St=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=re(R);ne(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Q,R.width,R.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Q,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,I)}else{let tt=R.textures;for(let it=0;it<tt.length;it++){let Q=tt[it],St=r.convert(Q.format,Q.colorSpace),pt=r.convert(Q.type),Mt=b(Q.internalFormat,St,pt,Q.colorSpace),at=re(R);G&&ne(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Mt,R.width,R.height):ne(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Mt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(R.depthTexture);tt.__renderTarget=R,(!tt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let it=tt.__webglTexture,Q=re(R);if(R.depthTexture.format===Hs)ne(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(R.depthTexture.format===Zs)ne(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Bt(I){let R=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),tt){let it=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),R.__depthDisposeCallback=it}R.__boundDepthTexture=tt}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Lt(R.__webglFramebuffer,I)}else if(G){R.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[tt]),R.__webglDepthbuffer[tt]===void 0)R.__webglDepthbuffer[tt]=i.createRenderbuffer(),lt(R.__webglDepthbuffer[tt],I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),lt(R.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(I,R,G){let tt=n.get(I);R!==void 0&&wt(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Bt(I)}function ye(I){let R=I.texture,G=n.get(I),tt=n.get(R);I.addEventListener("dispose",y);let it=I.textures,Q=I.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=R.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let Mt=0;Mt<R.mipmaps.length;Mt++)G.__webglFramebuffer[pt][Mt]=i.createFramebuffer()}else G.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<R.mipmaps.length;pt++)G.__webglFramebuffer[pt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(St)for(let pt=0,Mt=it.length;pt<Mt;pt++){let at=n.get(it[pt]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ne(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){let Mt=it[pt];G.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let at=r.convert(Mt.format,Mt.colorSpace),$=r.convert(Mt.type),rt=b(Mt.internalFormat,at,$,Mt.colorSpace,I.isXRRenderTarget===!0),mt=re(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,rt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ot(i.TEXTURE_CUBE_MAP,R);for(let pt=0;pt<6;pt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)wt(G.__webglFramebuffer[pt][Mt],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Mt);else wt(G.__webglFramebuffer[pt],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(R)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let pt=0,Mt=it.length;pt<Mt;pt++){let at=it[pt],$=n.get(at);e.bindTexture(i.TEXTURE_2D,$.__webglTexture),ot(i.TEXTURE_2D,at),wt(G.__webglFramebuffer,I,at,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(at)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,tt.__webglTexture),ot(pt,R),R.mipmaps&&R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)wt(G.__webglFramebuffer[Mt],I,R,i.COLOR_ATTACHMENT0,pt,Mt);else wt(G.__webglFramebuffer,I,R,i.COLOR_ATTACHMENT0,pt,0);m(R)&&f(pt),e.unbindTexture()}I.depthBuffer&&Bt(I)}function ae(I){let R=I.textures;for(let G=0,tt=R.length;G<tt;G++){let it=R[G];if(m(it)){let Q=w(I),St=n.get(it).__webglTexture;e.bindTexture(Q,St),f(Q),e.unbindTexture()}}}let Re=[],O=[];function Ke(I){if(I.samples>0){if(ne(I)===!1){let R=I.textures,G=I.width,tt=I.height,it=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(I),pt=R.length>1;if(pt)for(let Mt=0;Mt<R.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<R.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let at=n.get(R[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,G,tt,0,0,G,tt,it,i.NEAREST),c===!0&&(Re.length=0,O.length=0,Re.push(i.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Re.push(Q),O.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Mt=0;Mt<R.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let at=n.get(R[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let R=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function re(I){return Math.min(s.maxSamples,I.samples)}function ne(I){let R=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ut(I){let R=a.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function fe(I,R){let G=I.colorSpace,tt=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Wi&&G!==Jn&&(le.getTransfer(G)===ve?(tt!==be||it!==Be)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function Pt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=Jt,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ne}function Gv(i,t){function e(n,s=Jn){let r,a=le.getTransfer(s);if(n===Be)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.BYTE;if(n===Ru)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Iu)return i.RGB;if(n===be)return i.RGBA;if(n===Lu)return i.LUMINANCE;if(n===Du)return i.LUMINANCE_ALPHA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===nr)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===Nu)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Oa||n===Ha||n===Va||n===Ga)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Pc)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc||n===kc||n===Fc||n===zc||n===Bc||n===Oc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Xc||n===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uu||n===Zc||n===$c||n===Kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fl=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Me=class extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wv={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`,dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:qv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Qs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null,x=new dl,m=e.getContextAttributes(),f=null,w=null,b=[],M=[],T=new Kt,v=null,y=new fn;y.viewport=new se;let S=new fn;S.viewport=new se;let E=[y,S],_=new fl,A=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let nt=b[W];return nt===void 0&&(nt=new Or,b[W]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(W){let nt=b[W];return nt===void 0&&(nt=new Or,b[W]=nt),nt.getGripSpace()},this.getHand=function(W){let nt=b[W];return nt===void 0&&(nt=new Or,b[W]=nt),nt.getHandSpace()};function D(W){let nt=M.indexOf(W.inputSource);if(nt===-1)return;let wt=b[nt];wt!==void 0&&(wt.update(W.inputSource,W.frame,l||a),wt.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",U);for(let W=0;W<b.length;W++){let nt=M[W];nt!==null&&(M[W]=null,b[W].disconnect(nt))}A=null,P=null,x.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,w=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new En(p.framebufferWidth,p.framebufferHeight,{format:be,type:Be,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,wt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Zs:Hs,wt=m.stencil?Ys:On);let Lt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new En(u.textureWidth,u.textureHeight,{format:be,type:Be,depthTexture:new Ci(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(W){for(let nt=0;nt<W.removed.length;nt++){let wt=W.removed[nt],lt=M.indexOf(wt);lt>=0&&(M[lt]=null,b[lt].disconnect(wt))}for(let nt=0;nt<W.added.length;nt++){let wt=W.added[nt],lt=M.indexOf(wt);if(lt===-1){for(let Bt=0;Bt<b.length;Bt++)if(Bt>=M.length){M.push(wt),lt=Bt;break}else if(M[Bt]===null){M[Bt]=wt,lt=Bt;break}if(lt===-1)break}let Lt=b[lt];Lt&&Lt.connect(wt)}}let k=new V,q=new V;function z(W,nt,wt){k.setFromMatrixPosition(nt.matrixWorld),q.setFromMatrixPosition(wt.matrixWorld);let lt=k.distanceTo(q),Lt=nt.projectionMatrix.elements,Bt=wt.projectionMatrix.elements,Jt=Lt[14]/(Lt[10]-1),ye=Lt[14]/(Lt[10]+1),ae=(Lt[9]+1)/Lt[5],Re=(Lt[9]-1)/Lt[5],O=(Lt[8]-1)/Lt[0],Ke=(Bt[8]+1)/Bt[0],re=Jt*O,ne=Jt*Ke,Ut=lt/(-O+Ke),fe=Ut*-O;if(nt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(fe),W.translateZ(Ut),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Lt[10]===-1)W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Pt=Jt+Ut,I=ye+Ut,R=re-fe,G=ne+(lt-fe),tt=ae*ye/I*Pt,it=Re*ye/I*Pt;W.projectionMatrix.makePerspective(R,G,tt,it,Pt,I),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function K(W,nt){nt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(nt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let nt=W.near,wt=W.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),_.near=S.near=y.near=nt,_.far=S.far=y.far=wt,(A!==_.near||P!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,P=_.far),y.layers.mask=W.layers.mask|2,S.layers.mask=W.layers.mask|4,_.layers.mask=y.layers.mask|S.layers.mask;let lt=W.parent,Lt=_.cameras;K(_,lt);for(let Bt=0;Bt<Lt.length;Bt++)K(Lt[Bt],lt);Lt.length===2?z(_,y,S):_.projectionMatrix.copy(y.projectionMatrix),J(W,_,lt)};function J(W,nt,wt){wt===null?W.matrix.copy(nt.matrixWorld):(W.matrix.copy(wt.matrixWorld),W.matrix.invert(),W.matrix.multiply(nt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Qc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let ct=null;function ot(W,nt){if(h=nt.getViewerPose(l||a),g=nt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let lt=!1;wt.length!==_.cameras.length&&(_.cameras.length=0,lt=!0);for(let Bt=0;Bt<wt.length;Bt++){let Jt=wt[Bt],ye=null;if(p!==null)ye=p.getViewport(Jt);else{let Re=d.getViewSubImage(u,Jt);ye=Re.viewport,Bt===0&&(t.setRenderTargetTextures(w,Re.colorTexture,u.ignoreDepthValues?void 0:Re.depthStencilTexture),t.setRenderTarget(w))}let ae=E[Bt];ae===void 0&&(ae=new fn,ae.layers.enable(Bt),ae.viewport=new se,E[Bt]=ae),ae.matrix.fromArray(Jt.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Jt.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ye.x,ye.y,ye.width,ye.height),Bt===0&&(_.matrix.copy(ae.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),lt===!0&&_.cameras.push(ae)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let Bt=d.getDepthInformation(wt[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(t,Bt,s.renderState)}}for(let wt=0;wt<b.length;wt++){let lt=M[wt],Lt=b[wt];lt!==null&&Lt!==void 0&&Lt.update(lt,nt,l||a)}ct&&ct(W,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let _t=new Hu;_t.setAnimationLoop(ot),this.setAnimationLoop=function(W){ct=W},this.dispose=function(){}}},as=new nn,Yv=new kt;function Zv(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ou(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,b,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,w,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Je&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Je&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,as.copy(M),as.x*=-1,as.y*=-1,as.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),m.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(as)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Je&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $v(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){let M=b.program;n.uniformBlockBinding(w,M)}function l(w,b){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(w,T);let v=t.render.frame;r[w.id]!==v&&(u(w),r[w.id]=v)}function h(w){let b=d();w.__bindingPointIndex=b;let M=i.createBuffer(),T=w.__size,v=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let b=s[w.id],M=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,y=M.length;v<y;v++){let S=Array.isArray(M[v])?M[v]:[M[v]];for(let E=0,_=S.length;E<_;E++){let A=S[E];if(p(A,v,E,T)===!0){let P=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],N=0;for(let U=0;U<D.length;U++){let k=D[U],q=x(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,P+N,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,M,T){let v=w.value,y=b+"_"+M;if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:T[y]=v.clone(),!0;{let S=T[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return T[y]=v,!0}else if(S.equals(v)===!1)return S.copy(v),!0}return!1}function g(w){let b=w.uniforms,M=0,T=16;for(let y=0,S=b.length;y<S;y++){let E=Array.isArray(b[y])?b[y]:[b[y]];for(let _=0,A=E.length;_<A;_++){let P=E[_],D=Array.isArray(P.value)?P.value:[P.value];for(let N=0,U=D.length;N<U;N++){let k=D[N],q=x(k),z=M%T,K=z%q.boundary,J=z+K;M+=K,J!==0&&T-J<q.storage&&(M+=T-J),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=q.storage}}}let v=M%T;return v>0&&(M+=T-v),w.__size=M,w.__cache={},this}function x(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var no=class{constructor(t={}){let{canvas:e=Kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=oi,this.toneMappingExposure=1;let M=this,T=!1,v=0,y=0,S=null,E=-1,_=null,A=new se,P=new se,D=null,N=new ie(0),U=0,k=e.width,q=e.height,z=1,K=null,J=null,ct=new se(0,0,k,q),ot=new se(0,0,k,q),_t=!1,W=new to,nt=!1,wt=!1,lt=new kt,Lt=new kt,Bt=new V,Jt=new se,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Re(){return S===null?z:1}let O=n;function Ke(C,B){return e.getContext(C,B)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),O===null){let B="webgl2";if(O=Ke(B,C),O===null)throw Ke(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let re,ne,Ut,fe,Pt,I,R,G,tt,it,Q,St,pt,Mt,at,$,rt,mt,Tt,xt,Xt,zt,ce,F;function ft(){re=new ug(O),re.init(),zt=new Gv(O,re),ne=new rg(O,re,t,zt),Ut=new Ov(O,re),ne.reverseDepthBuffer&&u&&Ut.buffers.depth.setReversed(!0),fe=new pg(O),Pt=new Av,I=new Vv(O,re,Ut,Pt,ne,zt,fe),R=new og(M),G=new hg(M),tt=new bp(O),ce=new ig(O,tt),it=new fg(O,tt,fe,ce),Q=new gg(O,it,tt,fe),Tt=new mg(O,ne,I),$=new ag(Pt),St=new Tv(M,R,G,re,ne,ce,$),pt=new Zv(M,Pt),Mt=new Cv,at=new Uv(re),mt=new ng(M,R,G,Ut,Q,p,c),rt=new zv(M,Q,ne),F=new $v(O,fe,ne,Ut),xt=new sg(O,re,fe),Xt=new dg(O,re,fe),fe.programs=St.programs,M.capabilities=ne,M.extensions=re,M.properties=Pt,M.renderLists=Mt,M.shadowMap=rt,M.state=Ut,M.info=fe}ft();let Z=new pl(M,O);this.xr=Z,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(k,q,!1))},this.getSize=function(C){return C.set(k,q)},this.setSize=function(C,B,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,q=B,e.width=Math.floor(C*z),e.height=Math.floor(B*z),X===!0&&(e.style.width=C+"px",e.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(k*z,q*z).floor()},this.setDrawingBufferSize=function(C,B,X){k=C,q=B,z=X,e.width=Math.floor(C*X),e.height=Math.floor(B*X),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(ct)},this.setViewport=function(C,B,X,Y){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,B,X,Y),Ut.viewport(A.copy(ct).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(ot)},this.setScissor=function(C,B,X,Y){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,B,X,Y),Ut.scissor(P.copy(ot).multiplyScalar(z).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(C){Ut.setScissorTest(_t=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(C=!0,B=!0,X=!0){let Y=0;if(C){let H=!1;if(S!==null){let ht=S.texture.format;H=ht===Pl||ht===Cl||ht===Rl}if(H){let ht=S.texture.type,vt=ht===Be||ht===On||ht===Vr||ht===Ys||ht===Tl||ht===Al,At=mt.getClearColor(),Rt=mt.getClearAlpha(),Wt=At.r,Zt=At.g,Ct=At.b;vt?(g[0]=Wt,g[1]=Zt,g[2]=Ct,g[3]=Rt,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Wt,x[1]=Zt,x[2]=Ct,x[3]=Rt,O.clearBufferiv(O.COLOR,0,x))}else Y|=O.COLOR_BUFFER_BIT}B&&(Y|=O.DEPTH_BUFFER_BIT),X&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Mt.dispose(),at.dispose(),Pt.dispose(),R.dispose(),G.dispose(),Q.dispose(),ce.dispose(),F.dispose(),St.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",gh),Z.removeEventListener("sessionend",vh),ts.stop()};function et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=fe.autoReset,B=rt.enabled,X=rt.autoUpdate,Y=rt.needsUpdate,H=rt.type;ft(),fe.autoReset=C,rt.enabled=B,rt.autoUpdate=X,rt.needsUpdate=Y,rt.type=H}function gt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Yt(C){let B=C.target;B.removeEventListener("dispose",Yt),Ue(B)}function Ue(C){je(C),Pt.remove(C)}function je(C){let B=Pt.get(C).programs;B!==void 0&&(B.forEach(function(X){St.releaseProgram(X)}),C.isShaderMaterial&&St.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,X,Y,H,ht){B===null&&(B=ye);let vt=H.isMesh&&H.matrixWorld.determinant()<0,At=od(C,B,X,Y,H);Ut.setMaterial(Y,vt);let Rt=X.index,Wt=1;if(Y.wireframe===!0){if(Rt=it.getWireframeAttribute(X),Rt===void 0)return;Wt=2}let Zt=X.drawRange,Ct=X.attributes.position,ue=Zt.start*Wt,_e=(Zt.start+Zt.count)*Wt;ht!==null&&(ue=Math.max(ue,ht.start*Wt),_e=Math.min(_e,(ht.start+ht.count)*Wt)),Rt!==null?(ue=Math.max(ue,0),_e=Math.min(_e,Rt.count)):Ct!=null&&(ue=Math.max(ue,0),_e=Math.min(_e,Ct.count));let Se=_e-ue;if(Se<0||Se===1/0)return;ce.setup(H,Y,At,X,Rt);let bn,pe=xt;if(Rt!==null&&(bn=tt.get(Rt),pe=Xt,pe.setIndex(bn)),H.isMesh)Y.wireframe===!0?(Ut.setLineWidth(Y.wireframeLinewidth*Re()),pe.setMode(O.LINES)):pe.setMode(O.TRIANGLES);else if(H.isLine){let It=Y.linewidth;It===void 0&&(It=1),Ut.setLineWidth(It*Re()),H.isLineSegments?pe.setMode(O.LINES):H.isLineLoop?pe.setMode(O.LINE_LOOP):pe.setMode(O.LINE_STRIP)}else H.isPoints?pe.setMode(O.POINTS):H.isSprite&&pe.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)pe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let It=H._multiDrawStarts,gi=H._multiDrawCounts,me=H._multiDrawCount,Yn=Rt?tt.get(Rt).bytesPerElement:1,Ss=Pt.get(Y).currentProgram.getUniforms();for(let Pn=0;Pn<me;Pn++)Ss.setValue(O,"_gl_DrawID",Pn),pe.render(It[Pn]/Yn,gi[Pn])}else if(H.isInstancedMesh)pe.renderInstances(ue,Se,H.count);else if(X.isInstancedBufferGeometry){let It=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,gi=Math.min(X.instanceCount,It);pe.renderInstances(ue,Se,gi)}else pe.render(ue,Se)};function ge(C,B,X){C.transparent===!0&&C.side===ee&&C.forceSinglePass===!1?(C.side=Je,C.needsUpdate=!0,va(C,B,X),C.side=Dn,C.needsUpdate=!0,va(C,B,X),C.side=ee):va(C,B,X)}this.compile=function(C,B,X=null){X===null&&(X=C),f=at.get(X),f.init(B),b.push(f),X.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),C!==X&&C.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();let Y=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let vt=0;vt<ht.length;vt++){let At=ht[vt];ge(At,X,H),Y.add(At)}else ge(ht,X,H),Y.add(ht)}),b.pop(),f=null,Y},this.compileAsync=function(C,B,X=null){let Y=this.compile(C,B,X);return new Promise(H=>{function ht(){if(Y.forEach(function(vt){Pt.get(vt).currentProgram.isReady()&&Y.delete(vt)}),Y.size===0){H(C);return}setTimeout(ht,10)}re.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Xn=null;function mi(C){Xn&&Xn(C)}function gh(){ts.stop()}function vh(){ts.start()}let ts=new Hu;ts.setAnimationLoop(mi),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(C){Xn=C,Z.setAnimationLoop(C),C===null?ts.stop():ts.start()},Z.addEventListener("sessionstart",gh),Z.addEventListener("sessionend",vh),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,B,S),f=at.get(C,b.length),f.init(B),b.push(f),Lt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),W.setFromProjectionMatrix(Lt),wt=this.localClippingEnabled,nt=$.init(this.clippingPlanes,wt),m=Mt.get(C,w.length),m.init(),w.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ht=M.xr.getDepthSensingMesh();ht!==null&&zo(ht,B,-1/0,M.sortObjects)}zo(C,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(K,J),ae=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ae&&mt.addToRenderList(m,C),this.info.render.frame++,nt===!0&&$.beginShadows();let X=f.state.shadowsArray;rt.render(X,C,B),nt===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,H=m.transmissive;if(f.setupLights(),B.isArrayCamera){let ht=B.cameras;if(H.length>0)for(let vt=0,At=ht.length;vt<At;vt++){let Rt=ht[vt];yh(Y,H,C,Rt)}ae&&mt.render(C);for(let vt=0,At=ht.length;vt<At;vt++){let Rt=ht[vt];xh(m,C,Rt,Rt.viewport)}}else H.length>0&&yh(Y,H,C,B),ae&&mt.render(C),xh(m,C,B);S!==null&&(I.updateMultisampleRenderTarget(S),I.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(M,C,B),ce.resetDefaultState(),E=-1,_=null,b.pop(),b.length>0?(f=b[b.length-1],nt===!0&&$.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function zo(C,B,X,Y){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||W.intersectsSprite(C)){Y&&Jt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Lt);let vt=Q.update(C),At=C.material;At.visible&&m.push(C,vt,At,X,Jt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||W.intersectsObject(C))){let vt=Q.update(C),At=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Jt.copy(C.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Jt.copy(vt.boundingSphere.center)),Jt.applyMatrix4(C.matrixWorld).applyMatrix4(Lt)),Array.isArray(At)){let Rt=vt.groups;for(let Wt=0,Zt=Rt.length;Wt<Zt;Wt++){let Ct=Rt[Wt],ue=At[Ct.materialIndex];ue&&ue.visible&&m.push(C,vt,ue,X,Jt.z,Ct)}}else At.visible&&m.push(C,vt,At,X,Jt.z,null)}}let ht=C.children;for(let vt=0,At=ht.length;vt<At;vt++)zo(ht[vt],B,X,Y)}function xh(C,B,X,Y){let H=C.opaque,ht=C.transmissive,vt=C.transparent;f.setupLightsView(X),nt===!0&&$.setGlobalState(M.clippingPlanes,X),Y&&Ut.viewport(A.copy(Y)),H.length>0&&ga(H,B,X),ht.length>0&&ga(ht,B,X),vt.length>0&&ga(vt,B,X),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function yh(C,B,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new En(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Vn:Be,minFilter:dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ht=f.state.transmissionRenderTarget[Y.id],vt=Y.viewport||A;ht.setSize(vt.z,vt.w);let At=M.getRenderTarget();M.setRenderTarget(ht),M.getClearColor(N),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),ae&&mt.render(X);let Rt=M.toneMapping;M.toneMapping=oi;let Wt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),nt===!0&&$.setGlobalState(M.clippingPlanes,Y),ga(C,X,Y),I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht),re.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ct=0,ue=B.length;Ct<ue;Ct++){let _e=B[Ct],Se=_e.object,bn=_e.geometry,pe=_e.material,It=_e.group;if(pe.side===ee&&Se.layers.test(Y.layers)){let gi=pe.side;pe.side=Je,pe.needsUpdate=!0,_h(Se,X,Y,bn,pe,It),pe.side=gi,pe.needsUpdate=!0,Zt=!0}}Zt===!0&&(I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht))}M.setRenderTarget(At),M.setClearColor(N,U),Wt!==void 0&&(Y.viewport=Wt),M.toneMapping=Rt}function ga(C,B,X){let Y=B.isScene===!0?B.overrideMaterial:null;for(let H=0,ht=C.length;H<ht;H++){let vt=C[H],At=vt.object,Rt=vt.geometry,Wt=Y===null?vt.material:Y,Zt=vt.group;At.layers.test(X.layers)&&_h(At,B,X,Rt,Wt,Zt)}}function _h(C,B,X,Y,H,ht){C.onBeforeRender(M,B,X,Y,H,ht),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(M,B,X,Y,C,ht),H.transparent===!0&&H.side===ee&&H.forceSinglePass===!1?(H.side=Je,H.needsUpdate=!0,M.renderBufferDirect(X,B,Y,H,C,ht),H.side=Dn,H.needsUpdate=!0,M.renderBufferDirect(X,B,Y,H,C,ht),H.side=ee):M.renderBufferDirect(X,B,Y,H,C,ht),C.onAfterRender(M,B,X,Y,H,ht)}function va(C,B,X){B.isScene!==!0&&(B=ye);let Y=Pt.get(C),H=f.state.lights,ht=f.state.shadowsArray,vt=H.state.version,At=St.getParameters(C,H.state,ht,B,X),Rt=St.getProgramCacheKey(At),Wt=Y.programs;Y.environment=C.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(C.isMeshStandardMaterial?G:R).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",Yt),Wt=new Map,Y.programs=Wt);let Zt=Wt.get(Rt);if(Zt!==void 0){if(Y.currentProgram===Zt&&Y.lightsStateVersion===vt)return Mh(C,At),Zt}else At.uniforms=St.getUniforms(C),C.onBeforeCompile(At,M),Zt=St.acquireProgram(At,Rt),Wt.set(Rt,Zt),Y.uniforms=At.uniforms;let Ct=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ct.clippingPlanes=$.uniform),Mh(C,At),Y.needsLights=ld(C),Y.lightsStateVersion=vt,Y.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.lightProbe.value=H.state.probe,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.directionalShadowMap.value=H.state.directionalShadowMap,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotShadowMap.value=H.state.spotShadowMap,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMap.value=H.state.pointShadowMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Zt,Y.uniformsList=null,Zt}function bh(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Gs.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Mh(C,B){let X=Pt.get(C);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function od(C,B,X,Y,H){B.isScene!==!0&&(B=ye),I.resetTextureUnits();let ht=B.fog,vt=Y.isMeshStandardMaterial?B.environment:null,At=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Wi,Rt=(Y.isMeshStandardMaterial?G:R).get(Y.envMap||vt),Wt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Zt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ct=!!X.morphAttributes.position,ue=!!X.morphAttributes.normal,_e=!!X.morphAttributes.color,Se=oi;Y.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Se=M.toneMapping);let bn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pe=bn!==void 0?bn.length:0,It=Pt.get(Y),gi=f.state.lights;if(nt===!0&&(wt===!0||C!==_)){let zn=C===_&&Y.id===E;$.setState(Y,C,zn)}let me=!1;Y.version===It.__version?(It.needsLights&&It.lightsStateVersion!==gi.state.version||It.outputColorSpace!==At||H.isBatchedMesh&&It.batching===!1||!H.isBatchedMesh&&It.batching===!0||H.isBatchedMesh&&It.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&It.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&It.instancing===!1||!H.isInstancedMesh&&It.instancing===!0||H.isSkinnedMesh&&It.skinning===!1||!H.isSkinnedMesh&&It.skinning===!0||H.isInstancedMesh&&It.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&It.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&It.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&It.instancingMorph===!1&&H.morphTexture!==null||It.envMap!==Rt||Y.fog===!0&&It.fog!==ht||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==$.numPlanes||It.numIntersection!==$.numIntersection)||It.vertexAlphas!==Wt||It.vertexTangents!==Zt||It.morphTargets!==Ct||It.morphNormals!==ue||It.morphColors!==_e||It.toneMapping!==Se||It.morphTargetsCount!==pe)&&(me=!0):(me=!0,It.__version=Y.version);let Yn=It.currentProgram;me===!0&&(Yn=va(Y,B,H));let Ss=!1,Pn=!1,Ir=!1,Ee=Yn.getUniforms(),ri=It.uniforms;if(Ut.useProgram(Yn.program)&&(Ss=!0,Pn=!0,Ir=!0),Y.id!==E&&(E=Y.id,Pn=!0),Ss||_!==C){Ut.buffers.depth.getReversed()?(lt.copy(C.projectionMatrix),Qd(lt),jd(lt),Ee.setValue(O,"projectionMatrix",lt)):Ee.setValue(O,"projectionMatrix",C.projectionMatrix),Ee.setValue(O,"viewMatrix",C.matrixWorldInverse);let Di=Ee.map.cameraPosition;Di!==void 0&&Di.setValue(O,Bt.setFromMatrixPosition(C.matrixWorld)),ne.logarithmicDepthBuffer&&Ee.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ee.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,Pn=!0,Ir=!0)}if(H.isSkinnedMesh){Ee.setOptional(O,H,"bindMatrix"),Ee.setOptional(O,H,"bindMatrixInverse");let zn=H.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Ee.setValue(O,"boneTexture",zn.boneTexture,I))}H.isBatchedMesh&&(Ee.setOptional(O,H,"batchingTexture"),Ee.setValue(O,"batchingTexture",H._matricesTexture,I),Ee.setOptional(O,H,"batchingIdTexture"),Ee.setValue(O,"batchingIdTexture",H._indirectTexture,I),Ee.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Ee.setValue(O,"batchingColorTexture",H._colorsTexture,I));let Lr=X.morphAttributes;if((Lr.position!==void 0||Lr.normal!==void 0||Lr.color!==void 0)&&Tt.update(H,X,Yn),(Pn||It.receiveShadow!==H.receiveShadow)&&(It.receiveShadow=H.receiveShadow,Ee.setValue(O,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ri.envMap.value=Rt,ri.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(ri.envMapIntensity.value=B.environmentIntensity),Pn&&(Ee.setValue(O,"toneMappingExposure",M.toneMappingExposure),It.needsLights&&cd(ri,Ir),ht&&Y.fog===!0&&pt.refreshFogUniforms(ri,ht),pt.refreshMaterialUniforms(ri,Y,z,q,f.state.transmissionRenderTarget[C.id]),Gs.upload(O,bh(It),ri,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Gs.upload(O,bh(It),ri,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ee.setValue(O,"center",H.center),Ee.setValue(O,"modelViewMatrix",H.modelViewMatrix),Ee.setValue(O,"normalMatrix",H.normalMatrix),Ee.setValue(O,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let zn=Y.uniformsGroups;for(let Di=0,Ni=zn.length;Di<Ni;Di++){let wh=zn[Di];F.update(wh,Yn),F.bind(wh,Yn)}}return Yn}function cd(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function ld(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,B,X){Pt.get(C.texture).__webglTexture=B,Pt.get(C.depthTexture).__webglTexture=X;let Y=Pt.get(C);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){let X=Pt.get(C);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,X=0){S=C,v=B,y=X;let Y=!0,H=null,ht=!1,vt=!1;if(C){let Rt=Pt.get(C);if(Rt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(Rt.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Rt.__hasExternalTextures)I.rebindTextures(C,Pt.get(C.texture).__webglTexture,Pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ct=C.depthTexture;if(Rt.__boundDepthTexture!==Ct){if(Ct!==null&&Pt.has(Ct)&&(C.width!==Ct.image.width||C.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(vt=!0);let Zt=Pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[B])?H=Zt[B][X]:H=Zt[B],ht=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?H=Pt.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?H=Zt[X]:H=Zt,A.copy(C.viewport),P.copy(C.scissor),D=C.scissorTest}else A.copy(ct).multiplyScalar(z).floor(),P.copy(ot).multiplyScalar(z).floor(),D=_t;if(Ut.bindFramebuffer(O.FRAMEBUFFER,H)&&Y&&Ut.drawBuffers(C,H),Ut.viewport(A),Ut.scissor(P),Ut.setScissorTest(D),ht){let Rt=Pt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Rt.__webglTexture,X)}else if(vt){let Rt=Pt.get(C.texture),Wt=B||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.__webglTexture,X||0,Wt)}E=-1},this.readRenderTargetPixels=function(C,B,X,Y,H,ht,vt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&vt!==void 0&&(At=At[vt]),At){Ut.bindFramebuffer(O.FRAMEBUFFER,At);try{let Rt=C.texture,Wt=Rt.format,Zt=Rt.type;if(!ne.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-Y&&X>=0&&X<=C.height-H&&O.readPixels(B,X,Y,H,zt.convert(Wt),zt.convert(Zt),ht)}finally{let Rt=S!==null?Pt.get(S).__webglFramebuffer:null;Ut.bindFramebuffer(O.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(C,B,X,Y,H,ht,vt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&vt!==void 0&&(At=At[vt]),At){let Rt=C.texture,Wt=Rt.format,Zt=Rt.type;if(!ne.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-Y&&X>=0&&X<=C.height-H){Ut.bindFramebuffer(O.FRAMEBUFFER,At);let Ct=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ct),O.bufferData(O.PIXEL_PACK_BUFFER,ht.byteLength,O.STREAM_READ),O.readPixels(B,X,Y,H,zt.convert(Wt),zt.convert(Zt),0);let ue=S!==null?Pt.get(S).__webglFramebuffer:null;Ut.bindFramebuffer(O.FRAMEBUFFER,ue);let _e=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Jd(O,_e,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ct),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ht),O.deleteBuffer(Ct),O.deleteSync(_e),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,X=0){C.isTexture!==!0&&(zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);let Y=Math.pow(2,-X),H=Math.floor(C.image.width*Y),ht=Math.floor(C.image.height*Y),vt=B!==null?B.x:0,At=B!==null?B.y:0;I.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,vt,At,H,ht),Ut.unbindTexture()},this.copyTextureToTexture=function(C,B,X=null,Y=null,H=0){C.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1],B=arguments[2],H=arguments[3]||0,X=null);let ht,vt,At,Rt,Wt,Zt,Ct,ue,_e,Se=C.isCompressedTexture?C.mipmaps[H]:C.image;X!==null?(ht=X.max.x-X.min.x,vt=X.max.y-X.min.y,At=X.isBox3?X.max.z-X.min.z:1,Rt=X.min.x,Wt=X.min.y,Zt=X.isBox3?X.min.z:0):(ht=Se.width,vt=Se.height,At=Se.depth||1,Rt=0,Wt=0,Zt=0),Y!==null?(Ct=Y.x,ue=Y.y,_e=Y.z):(Ct=0,ue=0,_e=0);let bn=zt.convert(B.format),pe=zt.convert(B.type),It;B.isData3DTexture?(I.setTexture3D(B,0),It=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),It=O.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),It=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let gi=O.getParameter(O.UNPACK_ROW_LENGTH),me=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Yn=O.getParameter(O.UNPACK_SKIP_PIXELS),Ss=O.getParameter(O.UNPACK_SKIP_ROWS),Pn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Rt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Wt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Zt);let Ir=C.isDataArrayTexture||C.isData3DTexture,Ee=B.isDataArrayTexture||B.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ri=Pt.get(C),Lr=Pt.get(B),zn=Pt.get(ri.__renderTarget),Di=Pt.get(Lr.__renderTarget);Ut.bindFramebuffer(O.READ_FRAMEBUFFER,zn.__webglFramebuffer),Ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ni=0;Ni<At;Ni++)Ir&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.get(C).__webglTexture,H,Zt+Ni),C.isDepthTexture?(Ee&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,H,_e+Ni),O.blitFramebuffer(Rt,Wt,ht,vt,Ct,ue,ht,vt,O.DEPTH_BUFFER_BIT,O.NEAREST)):Ee?O.copyTexSubImage3D(It,H,Ct,ue,_e+Ni,Rt,Wt,ht,vt):O.copyTexSubImage2D(It,H,Ct,ue,_e+Ni,Rt,Wt,ht,vt);Ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ee?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(It,H,Ct,ue,_e,ht,vt,At,bn,pe,Se.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(It,H,Ct,ue,_e,ht,vt,At,bn,Se.data):O.texSubImage3D(It,H,Ct,ue,_e,ht,vt,At,bn,pe,Se):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,H,Ct,ue,ht,vt,bn,pe,Se.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,H,Ct,ue,Se.width,Se.height,bn,Se.data):O.texSubImage2D(O.TEXTURE_2D,H,Ct,ue,ht,vt,bn,pe,Se);O.pixelStorei(O.UNPACK_ROW_LENGTH,gi),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Yn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ss),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Pn),H===0&&B.generateMipmaps&&O.generateMipmap(It),Ut.unbindTexture()},this.copyTextureToTexture3D=function(C,B,X=null,Y=null,H=0){return C.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,C=arguments[2],B=arguments[3],H=arguments[4]||0),zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,X,Y,H)},this.initRenderTarget=function(C){Pt.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Ut.unbindTexture()},this.resetState=function(){v=0,y=0,S=null,Ut.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Gi=class extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Tn=class extends Nn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Fe,h=Fe,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class extends qt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var io=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new V,u=new V,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let w=[],b=f/n,M=0;f===0&&a===0?M=.5/e:f===n&&c===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let v=T/e;d.x=-t*Math.cos(s+v*r)*Math.sin(a+b*o),d.y=t*Math.cos(a+b*o),d.z=t*Math.sin(s+v*r)*Math.sin(a+b*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(v+M,1-b),w.push(l++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){let b=h[f][w+1],M=h[f][w],T=h[f+1][w],v=h[f+1][w+1];(f!==0||a>0)&&p.push(b,M,v),(f!==n-1||c<Math.PI)&&p.push(M,T,v)}this.setIndex(p),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ba(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var tr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ml=class extends tr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ch:r=t,o=2*e-n;break;case Ph:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ch:a=t,c=2*n-e;break;case Ph:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,w=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let T=0;T!==o;++T)r[T]=f*a[h+T]+w*a[l+T]+b*a[c+T]+M*a[d+T];return r}},gl=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},vl=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ba(e,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ba(t.times,Array),values:Ba(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qa:e=this.InterpolantFactoryMethodDiscrete;break;case Jc:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Kv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Jc;var fs=class extends jn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=qa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends jn{};xl.prototype.ValueTypeName="color";var yl=class extends jn{};yl.prototype.ValueTypeName="number";var _l=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)he.slerpFlat(r,0,a,l-o,a,l,c);return r}},so=class extends jn{InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends jn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=qa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends jn{};bl.prototype.ValueTypeName="vector";var Ml=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Jv=new Ml,wl=class{constructor(t){this.manager=t!==void 0?t:Jv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var mn=class extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ll="\\[\\]\\.:\\/",Qv=new RegExp("["+Ll+"]","g"),Dl="[^"+Ll+"]",jv="[^"+Ll.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",Dl),ex=/(WCOD+)?/.source.replace("WCOD",jv),nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),sx=new RegExp("^"+tx+ex+nx+ix+"$"),rx=["material","materials","bones","map"],Sl=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qv,"")}static parseTrackName(t){let e=sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Sl;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ax={Int8Array,Uint8Array,Int16Array,Uint16Array,Uint32Array,Float32Array};async function co(i){let t=new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")));return new Uint8Array(await t.arrayBuffer())}var Xu=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),sr=class{constructor(t){this.dv=t;let e=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0);this.h=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),this.o=4+e}raw(t){return this.dv.subarray(this.o+t[0],this.o+t[0]+t[1])}get(t){let[e,n,s,r]=t,a=ax[r],o=new a(n),c=a.BYTES_PER_ELEMENT,l=n/s,h=this.dv,d=this.o+e;for(let u=0;u<s;u++){let p=0;if(c===1)for(let g=0;g<l;g++)p=p+h[d++]&255,o[g*s+u]=p;else{let g=d+l,x=d+2*l,m=d+3*l;for(let f=0;f<l;f++){let w=h[d+f]|h[g+f]<<8;c===4&&(w|=h[x+f]<<16|h[m+f]<<24),p=p+(w>>>1^-(w&1))|0,o[f*s+u]=p}d+=l*c}}return o}};async function rr(i,t,e,n=1){let s=await globalThis.__decode(i),r=t||Math.max(1,s.width*n|0),a=e||Math.max(1,s.height*n|0),o=globalThis.__canvas(r,a),c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0,r,a),s.close?.();let l=c.getImageData(0,0,r,a);return{data:new Uint8Array(l.data.buffer,l.data.byteOffset,r*a*4),width:r,height:a}}globalThis.__decode||=async i=>{let t=i instanceof Uint8Array?new Blob([i]):await(await fetch(i)).blob();try{return await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{return new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=n,s.src=URL.createObjectURL(t)})}};globalThis.__canvas||=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};function Gn(i,t={}){let e=new Tn(i.data,i.width,i.height,t.format||be,t.type||Be);return e.internalFormat=null,e.colorSpace=t.srgb?hn:Jn,e.wrapS=e.wrapT=t.clamp?wn:ci,e.magFilter=Ie,e.minFilter=t.nomip?Ie:dn,e.generateMipmaps=!t.nomip,e.anisotropy=t.an??8,e.needsUpdate=!0,e}function Pi(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*4*i.length);i.forEach((a,o)=>s.set(a.data,o*e*n*4));let r=new Ai(s,e,n,i.length);return r.format=be,r.type=Be,r.colorSpace=t.srgb?hn:Jn,r.wrapS=r.wrapT=t.clamp?wn:ci,r.magFilter=Ie,r.minFilter=t.nomip?Ie:dn,r.generateMipmaps=!t.nomip,r.anisotropy=t.an??8,r.needsUpdate=!0,r}function Yu(i){let t=new Uint16Array(i.length);for(let e=0;e<i.length;e++)t[e]=Bu.toHalfFloat(Math.min(65e3,i[e]));return t}function Zu(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*i.length);i.forEach((a,o)=>{for(let c=0,l=o*e*n,h=e*n;c<h;c++)s[l+c]=a.data[c*4]});let r=new Ai(s,e,n,i.length);return r.format=nr,r.type=Be,r.unpackAlignment=1,r.wrapS=ci,r.wrapT=wn,r.magFilter=Ie,r.minFilter=dn,r.generateMipmaps=!0,r.anisotropy=t.an??8,r.needsUpdate=!0,r}var $u=38*Math.PI/180,Nl=5.5*Math.PI/180,bt=(i=0,t=0,e=0)=>new V(i,t,e),Ot={uSunD:{value:bt(Math.sin($u)*Math.cos(Nl),Math.sin(Nl),-Math.cos($u)*Math.cos(Nl))},uSunE:{value:bt(7.2,3.15,1.35).multiplyScalar(.86/Math.PI)},tSky:{value:null},tSkyD:{value:null},tProbe:{value:null},tShR:{value:null},tShG:{value:null},tShB:{value:null},tSunV:{value:null},uBd:{value:Array.from({length:52},()=>new se)},uZn:{value:new se(1e6,0,0,0)},tRt:{value:null},uS0:{value:0},uElev:{value:0},uCamZ:{value:0},uMir:{value:0},uDay:{value:0},uTime:{value:0},uHead:{value:0},uFog:{value:1},uBike:{value:new se},uBikeR:{value:new se},tShadow:{value:null},uShM:{value:new kt},uRes:{value:new Kt(1,1)},uTail:{value:new se},uLamp:{value:new se(0,0,0,0)},uLampD:{value:new Kt(0,1)},tDyn:{value:null},uDynM:{value:new kt},uDynK:{value:0},uOc:{value:Array.from({length:20},()=>new se(0,9e3,0,0))}};var ar={day:{n:"Day",az:122,el:50,e:[10.6,10,9],exp:.9,lamp:0,pre:"d_",sh:[-36,36,20,-20]},sunset:{n:"Sunset",az:38,el:5.5,e:[7.2,3.15,1.35],exp:.94,lamp:1.5,pre:"",sh:[-36,36,6.5,-6.5]}};function Ku(i){let t=i.az*Math.PI/180,e=i.el*Math.PI/180;Ot.uSunD.value.set(Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)),Ot.uSunE.value.set(...i.e).multiplyScalar(.86/Math.PI),Ot.uDay.value=i.pre?1:0}var Oe=`uniform vec4 uBd[52]; uniform float uCamZ,uMir; 
 vec3 bend(vec3 p){ float f=clamp((uCamZ-p.z+40.)/14.,0.,50.); int i=int(f); f-=float(i); vec4 a=uBd[i],b=uBd[i+1]; float h=f*f*(3.-2.*f); vec2 o=mix(a.xz,b.xz,h)+14.*(a.yw*(f*f*f-2.*f*f+f)+b.yw*(f*f*f-f*f)); return vec3(p.x+o.x,p.y+o.y,p.z); }`,Ul="uniform highp sampler2D tRt; uniform float uS0; vec4 zw(float z,out float h){ float f=clamp((uS0-z)/8.,0.,2046.); int i=int(f); f-=float(i); h=mix(texelFetch(tRt,ivec2(i,1),0).r,texelFetch(tRt,ivec2(i+1,1),0).r,f); return mix(texelFetch(tRt,ivec2(i,0),0),texelFetch(tRt,ivec2(i+1,0),0),f); }",He="vec4 place(vec3 w){ if(uMir>.5) w.y=-.30-w.y; return projectionMatrix*viewMatrix*vec4(bend(w),1.); }",$e=`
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
`,ke="precision highp float; precision highp sampler2DArray; precision highp sampler3D;";function Te(i){return new De({glslVersion:null,...i,uniforms:{...Ot,...i.uniforms}})}var Ju=`attribute vec4 pos; attribute vec4 nrm; attribute vec2 uv0,luv; attribute vec4 col; attribute vec4 iA; attribute vec2 iB; uniform float uSc; uniform vec3 uOff; ${Oe} ${He} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB;
 void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.y; vM=pos.w; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s, 0.,1.,0., s,0.,c); vec3 w=R*p+iA.xyz; w=vec3(w.x,w.y,w.z); vP=w; vN=R*nrm.xyz; vU=uv0; vL=luv; vC=col; vB=iB; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,ox=`${ke} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; uniform sampler2DArray tC,tN,tLm; uniform sampler2D tGr,tSg; ${$e}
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
  gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`,cx=`${ke} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; ${$e} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN),V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(dot(N,V)<0.) N=-N; N=normalize(N+.012*vec3(sin(vP.y*5.+vP.z*2.),sin(vP.z*4.1),0.)); float f=.04+.96*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.03)*f*1.1+uSunE*3.14*sunSpec(N,V,vec3(.04),.09,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(fogged(c,vRel,vP.y)*1.,min(f+.10,1.)); }`;function Qu(i,t){let e={tC:{value:t.c},tN:{value:t.n},tLm:{value:t.lm},tGr:{value:t.gr},tSg:{value:t.sg}},n={},s=new Me;s.matrixAutoUpdate=!1;for(let r in i.h.mesh){let a=i.h.mesh[r],o=(g,x,m,f=qt)=>new f(i.get(g),x,m),c={pos:o(a.pos,4,!1),nrm:o(a.nrm,4,!0),uv0:o(a.uv,2,!1),luv:o(a.luv,2,!0),col:o(a.col,4,!0)},l=g=>{let x=new mn;for(let b in c)x.setAttribute(b,c[b]);x.setAttribute("position",c.pos);let m=i.get(g);if(!m.length)return null;x.setIndex(new qt(m,1));let f=new Ze(new Float32Array(256*4),4),w=new Ze(new Float32Array(256*2),2);return f.setUsage(vn),w.setUsage(vn),x.setAttribute("iA",f),x.setAttribute("iB",w),x.instanceCount=0,x},h={...e,uSc:{value:a.sc},uOff:{value:new V(...a.off)}},d=Te({vertexShader:Ju,fragmentShader:ox,uniforms:h,side:r[0]==="b"&&r.length===2?Dn:ee}),u=Te({vertexShader:Ju,fragmentShader:cx,uniforms:h,transparent:!0,depthWrite:!1,side:ee,blending:Hn,blendSrc:gn,blendDst:Sn}),p=n[r]={h:a,set:[]};for(let[g,x,m]of[["near",a.idx,d],["far",a.far,d],["glass",a.glass,u]]){let f=l(x);if(!f)continue;let w=new jt(f,m);w.frustumCulled=!1,w.matrixAutoUpdate=!1,w.renderOrder=g==="glass"?6:1,s.add(w),p[g]=w}}return{group:s,kinds:n,uni:e}}var ju=(i,t,e)=>i<t?t:i>e?e:i,kl=(i,t,e)=>i+(t-i)*e,An=(i,t,e)=>(e=ju((e-i)/(t-i),0,1),e*e*(3-2*e));var lx=[[-9.35,7.96],[-9.6,8.7],[-6.95,7.02],[-6.32,6.32],[-9.35,9.35]],qi={sunset:{name:"Monsoon Coast",seg:[[0,6,"Seafront"],[1,9,"Palm Mile"],[2,10,"Red Cliffs"],[3,4,"Estuary Bridge"],[4,5,"Lamp Bazaar"],[1,8,"Long Beach"],[0,9,"Lighthouse Point"]],start:52,len:11400,seed:5,tune:"sunset",note:"Seafront to lighthouse, a bit of everything.",hard:2},cliffs:{name:"Red Cliff Run",seg:[[1,4,"Fishing Beach"],[2,13,"Red Cliffs"],[3,3,"Gorge Bridge"],[2,12,"Old Quarry Pass"],[1,6,"Shell Beach"]],start:52,len:8760,seed:23,tune:"cliffs",note:"Two long climbs, blind crests and bends.",hard:3},lamps:{name:"Harbour Dash",seg:[[0,7,"Harbour Street"],[4,9,"Lamp Bazaar"],[3,3,"Ferry Bridge"],[0,6,"Customs Road"],[4,8,"Spice Market"],[1,6,"Lighthouse Beach"]],start:52,len:9e3,seed:41,tune:"lamps",note:"Narrow and busy. Watch the autos.",hard:2}},lo=class{constructor(t){Object.assign(this,t),this.S=[];let e=0;for(let[p,g,x]of t.seg)this.S.push({z:p,a:e*240,b:(e+g)*240,name:x}),e+=g;this.cells=e,this.total=e*240,this.end=this.start+this.len;let n=this.n=this.total/2+2,s=this.K=new Float32Array(n),r=this.H=new Float32Array(n),a=t.seed*7919,o=()=>(a=a*16807%2147483647)/2147483647,c=(p,g,x)=>{for(let m=Math.floor(p/2);m*2<p+g&&m<n;m++)if(m>=0){let f=(m*2-p)/g;s[m]+=x*An(0,.3,f)*(1-An(.7,1,f))}},l=1,h=0,d=(p,g,x)=>{let m=Math.abs(h)>.16?-Math.sign(h):l;c(p,g,m*x),h+=m*x*g*.7,l=-m};for(let p of this.S){let g=p.a+(p.a?60:330),x=p.b-40;for(;g<x;){let[m,f,w,b,M,T]={0:[110,230,130,210,.0012,.0022],1:[260,470,200,320,.0013,.0024],2:[30,100,140,230,.0022,.0036],3:[900,900,1,1,0,0],4:[90,170,90,150,.0016,.0028]}[p.z],v=kl(w,b,o());if(g+v>x)break;d(g,v,kl(M,T,o())),g+=v+kl(m,f,o())}}for(let p=0;p<n;p++){let g=p*2;r[p]=0;for(let x of this.S){let m=g-x.a,f=x.b-x.a;x.z===1&&(r[p]+=1.1*(Math.sin(g*.021)*.5+Math.sin(g*.0092+1))*An(0,160,m)*(1-An(f-160,f,m))),x.z===2&&(r[p]+=25*An(-40,f*.42,m)*(1-An(f*.55,f+40,m))+1.3*Math.sin(m*.034)*An(60,260,m)*(1-An(f-260,f-60,m))),x.z===3&&(r[p]+=4.2*An(-90,f*.5,m)*(1-An(f*.5,f+90,m))+3.5*An(-200,20,m)*(1-An(f-20,f+190,m)))}}let u=(p,g,x)=>{for(let m=Math.floor(p/2);m*2<p+g;m++)m>=0&&m<n&&(r[m]+=x*.5*(1-Math.cos(Math.PI*2*(m*2-p)/g)))};this.humps=[];for(let p of this.S){let g=p.z===1?[.34,.72]:p.z===2?[.5]:[];for(let x of g){let m=p.a+(p.b-p.a)*x;u(m,52,1.45),this.humps.push(m+26)}}for(let p=0;p<3;p++){let g=r[0];for(let x=1;x<n-1;x++){let m=r[x];r[x]=g*.25+m*.5+r[x+1]*.25,g=m}}}g(t,e){let n=ju(e/2,0,this.n-1.001),s=n|0;return t[s]+(t[s+1]-t[s])*(n-s)}curv(t){return this.g(this.K,t)}height(t){return this.g(this.H,t)}slope(t){return(this.g(this.H,t+2)-this.g(this.H,t-2))/4}conv(t){return(this.g(this.H,t+3)+this.g(this.H,t-3)-2*this.g(this.H,t))/9}at(t){for(let e of this.S)if(t<e.b)return e;return this.S[this.S.length-1]}zone(t){return this.at(Math.max(0,t)).z}lim(t){return lx[this.zone(t)]}weights(t){let e=[0,0,0,0,0];for(let n of this.S){let r=(n.a?An(n.a-22,n.a+22,t):1)*(n.b<this.total?1-An(n.b-22,n.b+22,t):1);e[n.z]+=r}return e}},Xr=i=>{let t=qi[i]||qi.sunset;return Ht.k!==i&&(Ht.k=i,Ht.r=new lo(t)),Ht.r},Ht={k:"sunset",r:new lo(qi.sunset)},xn=i=>Ht.r.curv(i),Yr=i=>Ht.r.slope(i),Fl=i=>Ht.r.conv(i),ho=i=>Ht.r.lim(i),zl=i=>Ht.r.height(i);function tf(i){let t=[],e=[],n=[],s=(l,h,d,u,p,g=1)=>{for(let x=0;x<76;x++)for(let m=0;m<g;m++){let f=304-x*16,w=f-16,b=l+(h-l)*m/g,M=l+(h-l)*(m+1)/g,T=d+(u-d)*m/g,v=d+(u-d)*(m+1)/g,y=t.length/3;t.push(b,T,f,M,v,f,M,v,w,b,T,w),e.push(p,p,p,p),n.push(y,y+1,y+2,y,y+2,y+3)}},r=(l,h)=>{for(let d=1;d<l.length;d++)s(l[d-1],l[d],0,0,h(l[d-1],l[d]))};s(-5.8,5.8,-.15,-.15,0),r([-420,-230,-130,-75,-48,-33,-26],()=>5),r([-26,-22,-19,-16.5,-14,-12,-10.4,-9,-7.4,-6.7,-5.9],()=>1),r([5.9,6.7,7.8,9,10.2,12],()=>2),r([12,14,16,18.5,21,24,27,30,34,40,52],()=>3);for(let l of[-13.5,13.5])for(let h=0;h<76;h++){let d=304-h*16,u=d-16,p=t.length/3;t.push(l,0,d,l,0,u,l,8.2,u,l,8.2,d),e.push(4,4,4,4),n.push(p,p+1,p+2,p,p+2,p+3)}let a=new Ge;a.setAttribute("position",new Le(t,3)),a.setAttribute("k",new Le(e,1)),a.setIndex(n);let o=Te({side:ee,uniforms:{tAc:{value:i.ac},tAn:{value:i.an},tAh:{value:i.ah},tRm:{value:i.rm},tC:{value:i.c},tN:{value:i.n},tGr:{value:i.gr},tGl:{value:i.gl},tGs:{value:i.gs},tRef:{value:null},uZ0:{value:0},uNoRef:{value:0},uSmear:{value:0}},vertexShader:`attribute float k; uniform float uZ0; ${Oe} ${He} ${Ul} varying vec3 vP,vRel; varying vec4 vZ; flat varying float vK; 
     void main(){ vec3 w=position; w.z+=uZ0; float H; vec4 q=zw(w.z,H); float town=1.-q.x-q.y-q.z-q.w; vZ=q; vK=k; float x=w.x;
      if(k>.5&&k<3.5){ float sea=-3.4-H; if(x>0.){ float beach=x<9.?0.:mix(-1.0,-2.0,smoothstep(9.,30.,x))-.9*smoothstep(28.,40.,x)-.8*smoothstep(40.,52.,x); beach=x<9.?0.:mix(beach,beach-H,smoothstep(9.,26.,x)); float grove=-1.1*smoothstep(8.4,14.,x)-.9*smoothstep(14.,30.,x)-.9*smoothstep(28.,40.,x)-.8*smoothstep(40.,52.,x); grove-=H*smoothstep(8.6,26.,x); float drop=mix(-.05*step(7.,x),sea,pow(smoothstep(8.8,24.,x),.8)); float water=x<6.8?0.:-14.; w.y=town*beach+q.x*grove+q.y*drop+q.z*water+q.w*0.; }
       else { float cut=x>-9.8?0.:mix(0.,10.1,smoothstep(-10.,-17.,x))+1.1*smoothstep(-19.,-26.,x); float water=x>-6.8?0.:-14.; w.y=q.y*cut+q.z*water; } }
      if(k>4.5){ w.y=q.x*(-.05+.25*sin(x*.11+w.z*.02)*smoothstep(-26.,-60.,x))+q.y*(11.2+3.*sin(w.z*.013+x*.02)*smoothstep(-26.,-90.,x))-14.*q.z-3.*(town+q.w); }
      if(k>3.5&&k<4.5){ float on=x<0.?town+q.w:q.w; w.y=mix(-22.,w.y,smoothstep(.85,.99,on)); }
      vP=w; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${ke} varying vec3 vP,vRel; varying vec4 vZ; flat varying float vK; uniform sampler2D tAc,tAn,tAh,tRm,tGr,tRef; uniform highp sampler2DArray tC,tN,tGl,tGs; uniform vec2 uRes; uniform float uNoRef,uSmear,uS0; uniform vec4 uOc[20]; ${$e}
     float hs(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
     // what years of traffic do to a road: resurfaced stretches, polished tracks, oil, rubber, grit along the edges, crossings where people live. Placed by true distance, so no two stretches match
     void worn(vec2 q,float mac,float h,inout vec3 b,inout float r){ float s=uS0+q.x,y=q.y,ay=abs(y); float sg=floor(s/83.),e=fract(s/83.)*83.; float hh=hs(vec2(sg,3.)),hy=hs(vec2(sg,8.)); float half_=step(.6,hy)*step(y*(hy>.8?1.:-1.),0.); float w=fwidth(s); b*=mix(1.,.80+.42*hh,mix(1.,half_,step(.6,hy))); b=mix(b,vec3(.012),smoothstep(.07+w,.03,abs(e-.1))*.5);
      float ln=0.; for(int i=0;i<2;i++){ float c=i==0?-2.2:2.2; ln+=exp(-sq((y-c-.78)/.26))+exp(-sq((y-c+.78)/.26)); } b*=1.-.13*ln*(.6+.8*vn(vec2(s*.11,y*1.5))); r-=.10*ln;
      float oil=(exp(-sq((y-2.2)/.30))+exp(-sq((y+2.2)/.30)))*smoothstep(.35,.85,vn(vec2(s*.33,y*2.2+4.))*.7+vn(vec2(s*2.1,y*5.))*.3); b*=1.-.34*oil; r-=.14*oil;
      float cl=floor(s/37.),u=fract(s/37.)*37.,k=hs(vec2(cl,17.)); if(k>.38){ float a=2.+hs(vec2(cl,5.))*9.,L=6.+hs(vec2(cl,6.))*17.,x0=(hs(vec2(cl,7.))-.5)*7.6,t=(u-a)/L; if(t>0.&&t<1.){ float x=x0+(hs(vec2(cl,9.))-.5)*2.6*t*t; float m=smoothstep(.12,.05,abs(y-x)); if(k>.72) m=max(m,smoothstep(.12,.05,abs(y-x-1.35))); b*=1.-.55*m*smoothstep(0.,.15,t)*(1.-t*t)*(.55+.45*h)*(.5+.7*vn(vec2(s*1.7,y*9.))); } }
      float ed=smoothstep(4.15,5.75,ay+(vn(vec2(s*.35,y*1.3))-.5)*1.5),sand=ed*(.35+.75*vn(vec2(s*.09,sign(y)*7.)))*(.55+.45*vn(q*7.)); vec3 sc=mix(vec3(.23,.19,.14),vec3(.34,.27,.18),clamp(vZ.x,0.,1.)*step(0.,y)); sc=mix(sc,vec3(.26,.125,.07),vZ.y); b=mix(b,sc*(.75+.5*vn(q*19.)),clamp(sand*mix(.42,.78,clamp(vZ.x+vZ.y,0.,1.)),0.,.85)); r=mix(r,.92,sand*.6);
      float live=1.-clamp(vZ.x+vZ.y+vZ.z,0.,1.); if(live>.5){ float c=s-240.*floor(s/240.)-172.; float od=step(.5,hs(vec2(floor(s/240.),23.))); if(c>-4.6&&c<3.4&&od>.5){ float fy=max(fwidth(y),.004),z=smoothstep(.25+fy,.25-fy,abs(fract(y/.95+.25)-.5)*.95)*smoothstep(1.6+w,1.6-w,abs(c))*step(ay,5.2); float st=smoothstep(.16+w,.16-w,abs(c+3.6))*step(y,-.12)*step(-5.3,y); float pm=max(z,st)*smoothstep(.18,.55,h*.6+vn(q*2.3)*.55+.16*(1.-ln)); b=mix(b,vec3(.56,.54,.48)*(.75+.25*h),pm*.88); r=mix(r,.6,pm); } } }
     // bare earth and dry grass, in patches
     void earth(vec2 q,out vec3 b,out float r,out vec3 n){ float a=vn(q*.23)*.5+vn(q*.9)*.3+vn(q*4.1)*.2,g=smoothstep(.26,.74,a+.22*(vn(q*17.)-.5)+.12*(vn(q*43.)-.5)); float bl=vn(vec2(q.x*9.+q.y*2.,q.y*31.))*.55+vn(vec2(q.x*27.,q.y*7.))*.45; vec3 so=mix(vec3(.155,.105,.062),vec3(.20,.098,.052),vZ.y)*(.65+.6*vn(q*6.)),gr=mix(vec3(.078,.098,.034),vec3(.128,.124,.052),vn(q*.41+3.))*(.35+1.1*bl); b=mix(so,gr,g); r=.92; vec2 t=vec2(vn(q*11.)-.5,vn(q*11.+7.)-.5)*mix(.5,1.5,g); n=normalize(vec3(t.y,1.4,-t.x)); }
     void main(){ if(uMir>.5) discard; float d=length(vRel); if(vK>3.5&&vK<4.5){ vec2 u=vec2(-vP.z,vP.y)*.5; u.y=-u.y; vec3 c=texture(tC,vec3(u,0.)).rgb; vec4 g=texture2D(tGr,vec2(-vP.z,-vP.y)*.13); c*=vec3(.62,.50,.42)*(1.-.75*min(g.r+g.g*.6,1.)); float t=clamp(vP.y/8.,0.,1.); c*=mix(vec3(.12,.075,.10)+vec3(.42,.26,.30)*t*t,vec3(.55,.60,.72)+vec3(1.2,1.1,.95)*t,uDay); gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); return; } vec3 V=-vRel/d; vec2 q=vec2(-vP.z,vP.x); vec3 N=vec3(0.,1.,0.); vec3 base; float r=.7; vec3 f0=vec3(.04); float pud=0.; float wet=0.;
      vec2 gu=vec2(-vP.z/240.,1.-(9.-vP.x)/19.); float ly=zl(vP.z),zd=vP.z-uZn.x; vec4 A=texture(tGl,vec3(gu,ly)); vec3 E=A.rgb*A.rgb*3.; float S=texture(tGs,vec3(gu,ly)).r; if(abs(zd)<9.){ float o=uZn.y+uZn.z-ly,t=.5+.5*smoothstep(0.,9.,abs(zd)); vec4 A2=texture(tGl,vec3(gu,o)); E=mix(A2.rgb*A2.rgb*3.,E,t); S=mix(texture(tGs,vec3(gu,o)).r,S,t); }
      if(vK>2.5||vP.x<-9.9||vP.x>8.95){ vec3 Eo=mix(mix(vec3(.30,.18,.30),vec3(.24,.15,.24),vZ.y),vec3(.30,.46,.76),uDay); float sx=dot(vP.xz,vec2(.788,.616)),sy=dot(vP.xz,vec2(.616,-.788)); float so=mix(1.,smoothstep(.34,.62,mix(vn(vec2(sx*.55,sy*.035)),vn(vP.xz*.42)*.7+vn(vP.xz*1.7)*.3,uDay)),clamp(vZ.x*step(vP.x,30.)+vZ.y,0.,1.)); so=mix(so,mix(so,.92,.8),smoothstep(-31.,-40.,vP.x)*uDay); so*=mix(.096,.85,uDay)*(vP.x>0.?smoothstep(9.,16.,vP.x):1.); float t=vP.x>0.?smoothstep(8.6,9.4,vP.x):smoothstep(-9.6,-10.4,vP.x); if(vK>2.5) t=1.; E=mix(E,Eo,t); S=mix(S,so,t); }
      // the machine above keeps light off the ground
      vec2 bp=vec2(vP.x-uBike.x,vP.z-uBike.z); float cy=uBikeR.x,sy=uBikeR.y; vec2 l=vec2(bp.x*cy-bp.y*sy,bp.x*sy+bp.y*cy); float occ=1.-.86*exp(-sq(l.x/.30))*smoothstep(1.35,.55,abs(l.y))*uBike.w; float tyre=1.-.93*exp(-sq(l.x/.085))*(exp(-sq((l.y+.74)/.15))+exp(-sq((l.y-.70)/.17)))*uBike.w; occ*=tyre;
      if(vK<2.5&&d<90.) for(int i=0;i<20;i++){ vec4 b=uOc[i]; if(b.w<=0.) break; vec2 q=abs(vP.xz-b.xy)-vec2(b.z,b.w); float sd=length(max(q,0.))+min(max(q.x,q.y),0.); float w=min(b.z,.6); occ*=1.-.84*smoothstep(w*.75+.10,-w*.55,sd); } shBias=0.; float lb=length(bp); float sh=lb<12.?mix(shBike(vP,.0012+.0011*lb),1.,smoothstep(7.,11.5,lb)):1.;
      float keep=smoothstep(.25,.95,vK<2.5?min(sh,occ):1.);
      if(vK<.5){ vec2 u=q/1.2; vec2 u2=vec2(u.x*.31+u.y*.12,u.y*.31-u.x*.12); vec3 c=texture2D(tAc,u).rgb; vec3 n=texture2D(tAn,u).rgb; float h=texture2D(tAh,u).r; if(keep<.98){ float ll=log2(1024.*max(length(dFdx(u)),length(dFdy(u)))); vec3 cs=vec3(0.),ns=vec3(0.); float hh=0.,jj=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=0;i<10;i++){ vec2 w=u+vec2((float(i)+jj-5.)*uSmear/12.,0.); cs+=textureLod(tAc,w,ll).rgb; ns+=textureLod(tAn,w,ll).rgb; hh+=textureLod(tAh,w,ll).r; } float kk=1.-keep; c=mix(c,cs*.1,kk); n=mix(n,ns*.1,kk); h=mix(h,hh*.1,kk); } c=mix(c,texture2D(tAc,u2).rgb,.35+.35*smoothstep(12.,40.,d)); vec3 M=texture2D(tRm,vec2(q.x/60.,(q.y+5.8)/11.6)).rgb; float mac=vn(q*vec2(.05,.35))*.6+vn(q*vec2(.35,.9)+7.)*.4;
       base=c/1.6*(.80+.5*mac); base=mix(base,vec3(.012),M.b*.72); vec3 pc=vec3(.50,.47,.40)*(.7+.3*h); float pt=M.g*smoothstep(.10,.45,h+M.g*.45); base=mix(base,pc,pt*.86); r=mix(n.b,.62,pt); r=mix(r,.55,M.b*.8); worn(q,mac,h,base,r); vec2 t=(n.rg*2.-1.)*mix(1.,.35,max(pt,M.b*.7));
       float lev=(M.r-.5)/.16; float water=smoothstep(.10,-.55,lev+(h-.5)*.55); wet=smoothstep(1.7,-.2,lev+mac*.6-.3); water*=1.-uDay; wet*=1.-uDay; base*=mix(vec3(1.),vec3(1.66,1.50,1.32),uDay); pud=water; base*=mix(1.,.42,wet); r=mix(r,.24,wet*.85); r=mix(r,.045,pud); 
       vec2 rp=(vec2(vn(q*7.+uTime*.6),vn(q*7.+9.-uTime*.5))-.5)*.012; t=mix(t,rp,pud); float fl=smoothstep(60.,8.,d); N=normalize(vec3(t.y,1./mix(.35,1.,fl),-t.x)); if(pud>.5) N=normalize(vec3(rp.x,1.,rp.y)); f0=vec3(mix(.04,.022,max(wet,pud))); }
      else if(vK<2.5){ vec2 u=q*.5; u.y=-u.y; vec3 c=texture(tC,vec3(u,3.)).rgb; vec3 n=texture(tN,vec3(u,3.)).rgb; vec4 g=texture2D(tGr,q*.13); vec3 tint=vK<1.5||vZ.w>.5?vec3(.62,.60,.56):vec3(.72,.62,.55); base=c*tint; float f=min(.55*(.2+g.r)*.5+.3*g.g*.6,.9); base=mix(base,base*vec3(.17,.145,.115),f); vec2 t=n.rg*2.-1.; wet=smoothstep(.45,.85,g.g*.7+vn(q*.4)*.5)*(1.-uDay); r=mix(n.b,.22,wet*.8); base*=mix(1.,.55,wet); N=normalize(vec3(-t.y,1.4,-t.x)); f0=vec3(.035); float wild=vZ.x+vZ.y; if(wild>.01){ vec3 b2; float r2; vec3 n2; earth(q,b2,r2,n2); float e=smoothstep(.25,.75,wild+(vn(q*1.3)-.5)*.5); base=mix(base,b2,e); r=mix(r,r2,e); N=normalize(mix(N,n2,e)); } if(vZ.z>.5){ base=c*vec3(.55,.52,.46)*.8; } }
      else if(vK>4.5){ float r2; vec3 n2; earth(q,base,r2,n2); r=r2; N=n2; float pf=smoothstep(-31.,-36.,vP.x+(vn(q*.21)-.5)*5.)*clamp(vZ.x,0.,1.); if(pf>.01){ // rice behind the palms: plots with raised banks between them, some young, some ripe, some under water
        vec2 f=vec2(uS0+q.x+q.y*.14,-q.y-31.)/vec2(47.,27.); f.x+=hs(vec2(floor(f.y),2.))*.7; vec2 i=floor(f),u=fract(f); vec2 ed=min(u,1.-u)*vec2(47.,27.); float bw=fwidth(vP.x)+fwidth(vP.z)*.5,bk=1.-smoothstep(.55,.95+bw*.4,min(ed.x,ed.y)+(vn(q*.9)-.5)*.5); float k=hs(i+3.); float near_=smoothstep(190.,40.,d); float row=vn(vec2(q.x*5.,q.y*1.1))*.6+vn(q*7.)*.4; vec3 g=k<.42?vec3(.075,.145,.026):k<.70?vec3(.115,.160,.030):k<.86?vec3(.235,.205,.048):vec3(.045,.075,.035); g*=.78+.35*vn(q*.07+i)+(row-.5)*.75*near_; if(k>=.86){ r=.12; N=vec3(0.,1.,0.); } else { r=.9; N=normalize(vec3((row-.5)*.6*near_,1.,.0)); } vec3 b=mix(vec3(.12,.115,.045),vec3(.17,.12,.07),vn(q*1.7)); g=mix(g,b,bk); r=mix(r,.92,bk); base=mix(base,g,pf); } }
      else { float a=vn(q*1.1)*.5+vn(q*4.3)*.3+vn(q*13.)*.2; float w=smoothstep(25.,33.,vP.x+vn(q*.12)*5.); base=mix(vec3(.46,.33,.22),vec3(.17,.12,.085),w)*(.72+.45*a); r=mix(.9,.16,w); N=normalize(vec3((vn(q*3.)-.5)*.5*(1.-w),1.,(vn(q*3.+5.)-.5)*.5*(1.-w))); if(vZ.y>.01){ vec3 b2; float r2; vec3 n2; earth(q,b2,r2,n2); vec3 fc=normalize(cross(dFdx(vP),dFdy(vP))); if(fc.y<0.) fc=-fc; float st=smoothstep(.95,.7,fc.y); b2=mix(b2,vec3(.17,.085,.05)*(.6+.8*vn(vec2(q.x*.5,vP.y*1.7))),st); base=mix(base,b2,vZ.y); r=mix(r,.9,vZ.y); N=normalize(mix(N,normalize(fc+n2*.4),vZ.y)); } }
      S*=dyn(vP)*sh*mix(1.,tyre,.9*step(vK,2.5)); E*=occ; E+=tailL(vP,vec3(0.,1.,0.));
      float gl=max(uSunD.y,.02); float nl=max(dot(N,uSunD),0.); float nv=max(dot(N,V),.02); vec3 c=base*(E+uSunE*S*mix(1.,min(nl/gl,3.),.8)); vec2 eb=envB(r,nv); vec3 fr=f0*eb.x+eb.y;
      vec3 R=reflect(-V,N); R.y=abs(R.y)+.003; vec3 e;
      if(vK<.5&&uNoRef<.5){ // mirrored picture of the street, smeared as rough tar smears it
        if(uDay>.5) e=probe(vP+vec3(0.,.15,0.),R,max(r,.3)); else {
        vec2 uv=gl_FragCoord.xy/uRes; vec2 o=N.xz*vec2(.9,1.)*(.05+.10*pud); o.y=abs(o.y)*1.; float rr=clamp(r*1.25-.03,0.,1.); vec3 a=vec3(0.),w=vec3(0.); float bl=rr*(.05+.55/(1.+d*.09)); for(int i=-3;i<=3;i++){ float fi=float(i)+.35*(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5); float k=exp(-fi*fi*.18); vec2 s=uv+vec2(N.x*.10*(1.-pud)+o.x*.4,-N.z*.08*(1.-pud)+fi*bl*.33); s.y=min(s.y,.995); a+=min(textureLod(tRef,s,clamp(rr*6.5,0.,5.)).rgb,vec3(24.))*k; w+=k; } e=a/w; vec3 pe=probe(vP+vec3(0.,.15,0.),R,r); e=mix(e,pe,smoothstep(.34,.6,r)); } }
      else if(vK>2.5||vP.x<-9.9) e=skyLow(R)*(vK>4.5?.6:1.); else e=probe(vP,R,r);
      float so=clamp(dot(E,vec3(.4))*2.6,0.,1.)*mix(1.,occ,.6); c+=e*fr*mix(so,1.,max(pud,vK<.5?.5:0.)*occ); vec3 sp=uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),nl)*min(S*(vK>2.5?mix(1.,1.2,uDay):mix(10.,1.2,uDay)),1.); c+=min(sp,vec3(16.))*.62;
      gl_FragColor=vec4(fogged(c,vRel,vP.y),keep); }`}),c=new jt(a,o);return c.frustumCulled=!1,c.renderOrder=2,c}function ef(i){let t=Te({side:ee,uniforms:{tC:{value:i.c},tN:{value:i.n},tGr:{value:i.gr}},vertexShader:`attribute vec3 nr; uniform float uS0; ${Oe} ${He} varying vec3 vP,vRel,vN; varying vec2 vU; void main(){ vec3 w=position; vU=vec2(abs(nr.z)>.5?w.x:-w.z,w.y); w.z+=uS0; vP=w; vN=nr; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${ke} varying vec3 vP,vRel,vN; varying vec2 vU; uniform highp sampler2DArray tC,tN; uniform sampler2D tGr; ${$e} void main(){ if(uMir>.5&&vP.y<-.17) discard; float q=step(vP.y,-.03); vec2 u=vec2(vU.x,-vU.y)*.33; vec3 c=texture(tC,vec3(u,mix(0.,1.,q))).rgb; vec4 g=texture2D(tGr,vU*vec2(.11,-.11)); vec3 n=texture(tN,vec3(u,mix(0.,1.,q))).rgb; float br=0.; vec2 b=vU/vec2(.24,.09); b.x+=mod(floor(b.y),2.)*.5; vec2 f=abs(fract(b)-.5); br=max(smoothstep(.40,.46,f.x),smoothstep(.34,.44,f.y)); float bare=smoothstep(.45,.62,g.g*.7+.35*smoothstep(3.,0.,vP.y))*(1.-q); vec3 a=c*mix(vec3(.74,.60,.44),vec3(.40,.37,.33),q); a=mix(a,mix(vec3(.30,.115,.07),vec3(.36,.32,.27),br),bare); a*=1.-.62*min(g.r+.4*g.g,1.); a*=1.-.55*smoothstep(-1.5,-3.,vP.y); vec3 N=normalize(vN+vec3(n.r-.5,n.g-.5,0.)*.7); vec3 V=normalize(vRel); if(dot(N,V)>0.) N=-N; float S=mix(.0,1.,uDay)*smoothstep(-.1,.2,dot(vN,uSunD)*sign(dot(vN,-V))); vec3 E=irr(vec3(clamp(vP.x,-9.,9.),clamp(vP.y,.2,4.),vP.z),N)*1.1; gl_FragColor=vec4(fogged(a*(E+uSunE*S*max(dot(N,uSunD),0.)),vRel,vP.y),1.); }`}),e=new jt(new Ge,t);return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.set=n=>{let s=[],r=[],a=(c,l,h,d,u)=>{for(let p of[c,l,h,c,h,d])s.push(...p),r.push(...u)};n.S.forEach((c,l)=>{if(c.z===3)for(let[h,d]of[[c.a,n.S[l-1]],[c.b,n.S[l+1]]]){if(!d||d.z!==0&&d.z!==4)continue;let u=-h+(h===c.a?.06:-.06),p=[0,0,h===c.a?-1:1];for(let g of d.z===4?[-1,1]:[-1])a([g*10.02,-.6,u],[g*19.5,-.6,u],[g*19.5,8.4,u],[g*10.02,8.4,u],p);for(let g of d.z===4?[-1,1]:[-1])a([g*6.1,-14,u],[g*70,-14,u],[g*70,0,u],[g*6.1,0,u],p)}}),e.geometry.dispose();let o=e.geometry=new Ge;o.setAttribute("position",new Le(s,3)),o.setAttribute("nr",new Le(r,3)),o.boundingSphere=new Ri(new V,1e6),e.visible=s.length>0},e}function nf(){let i=new Qs(1,1,60,106),t=i.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s)+.5,a=t.getY(s)+.5;t.setXYZ(s,r<.3?-5200*((.3-r)/.3)**2.6+6:6+5200*((r-.3)/.7)**3.4,-2.45,a<.16?220+4200*((.16-a)/.16)**2.2:220-5200*((a-.16)/.84)**2.4)}i.computeVertexNormals();let e=Te({side:ee,uniforms:{uSun0:{value:1}},vertexShader:`${Oe} ${He} ${Ul} uniform float uElev; varying float vOp; varying vec3 vP,vRel; void main(){ vec3 w=position; w.z+=uCamZ; vP=w; float H; vec4 q=zw(w.z,H); vOp=q.z+q.y; vec3 b=bend(vec3(w.x,w.y,max(w.z,uCamZ-650.))); b.z=w.z; b.y=w.y-uElev; vRel=b-cameraPosition; if(uMir>.5){ gl_Position=vec4(2.,2.,2.,1.); return; } gl_Position=projectionMatrix*viewMatrix*vec4(b,1.); }`,fragmentShader:`${ke} varying vec3 vP,vRel; varying float vOp; ${$e} float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } vec3 nd(vec2 p){ vec2 i=floor(p),f=fract(p); vec2 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=hs(i),b=hs(i+vec2(1,0)),c=hs(i+vec2(0,1)),d=hs(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx)); }
     void main(){ float d=length(vRel); vec3 V=-vRel/d; vec2 p=vec2(vP.x,vP.z); vec2 s=vec2(0.); float h=0.; float a=.55,f=.055; vec2 w=vec2(-.9,.25); for(int i=0;i<7;i++){ float fw=smoothstep(.9,.25,f*d*.0032); if(fw<=0.) break; vec3 n=nd(p*f*vec2(1.6,.7)+w*uTime*(.5+.12*float(i))+float(i)*17.); h+=(n.x-.5)*a; s+=n.yz*vec2(1.6,.7)*a*f*fw; a*=.52; f*=1.93; p=mat2(.86,.5,-.5,.86)*p; w=w.yx*vec2(1.,-1.); }
      float vr=.035+.10*smoothstep(20.,700.,d); vec3 N=normalize(vec3(-s.x*1.5,1.,-s.y*1.5)); float nv=max(dot(N,V),.0); float F=.02+.98*pow(1.-nv,5.); F=mix(F,mix(.42,.20,uDay),smoothstep(60.,900.,d)*.75); vec3 R=reflect(-V,N); R.y=abs(R.y)+vr*.8; vec3 c=skyLow(normalize(R))*F*mix(1.,.72,uDay); float sh=max(smoothstep(33.,64.,vP.x+h*5.),clamp(vOp,0.,1.)); c+=mix(mix(vec3(.13,.115,.085),vec3(.012,.040,.045),sh),mix(vec3(.20,.62,.60),vec3(.022,.24,.40),sh),uDay)*(.8+.5*h)*(1.-F); vec3 Ns=N; vec3 H=normalize(V+uSunD); float al=vr*vr*1.4+.004; float sp=dGGX(max(dot(Ns,H),0.),sqrt(al)*1.05); c+=uSunE*3.14*min(sp*.05,14.)*(.35+.65*pow(1.-max(dot(V,H),0.),2.));
      // surf: three lines of broken white running in
      float fo=0.; for(int i=0;i<3;i++){ float t=fract(uTime*.045+float(i)*.333); float x=mix(72.,34.,t)+nd(vec2(vP.z*.03,float(i)*9.+floor(uTime*.045+float(i)*.333))).x*9.+nd(vec2(vP.z*.16,float(i)*5.)).x*2.; float k=vP.x-x; float n=nd(vP.xz*vec2(1.3,.8)+uTime*.2).x*.6+nd(vP.xz*4.).x*.4; fo=max(fo,(smoothstep(-.4,.2,k)*smoothstep(5.+6.*t,0.,k)*smoothstep(.30,.75,n+smoothstep(3.,0.,k)*.5))*smoothstep(0.,.25,t)*smoothstep(1.,.85,t)); } c=mix(c,mix(vec3(.86,.70,.72)*.75+uSunE*.10,vec3(2.),uDay),fo*.9*smoothstep(500.,60.,d)*(1.-clamp(vOp*1.5,0.,1.))); gl_FragColor=vec4(fogged(c,vRel,0.),1.); }`}),n=new jt(i,e);return n.frustumCulled=!1,n.renderOrder=3,n}function sf(){let i=Te({side:ee,depthWrite:!1,vertexShader:"uniform float uMir; varying vec3 v; void main(){ v=position; vec3 p=position; if(uMir>.5) p.y=-p.y; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*p,1.); gl_Position=q.xyww; }",fragmentShader:`${ke} varying vec3 v; uniform sampler2D tSkyD; ${$e}
   float h11(float n){ return fract(sin(n*127.1)*43758.5453); } float vn1(float x){ float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(h11(i),h11(i+1.),f); }
   void main(){ vec3 d=normalize(v); float az=atan(d.x,-d.z)-uHead; float t=sqrt(asin(clamp(d.y,0.,1.))/1.5707963); vec3 c=skyLow(d); if(uMir<.5){ float dt=textureLod(tSkyD,vec2(az/6.2831853+.5,t),clamp(log2(4096./6.2831853*length(fwidth(d))*1.1),0.,3.)).r; dt=mix(dt,.5,uDay*(.25+.75*smoothstep(.36,.60,t))); c*=dt*dt*4.; } float s=dot(d,uSunD); float cl=1.; c+=mix(vec3(1.,.62,.32),vec3(1.),uDay)*smoothstep(.99988,.99994,s)*60.; c+=mix(vec3(1.,.50,.24),vec3(1.,.97,.9),uDay)*(1.6*pow(max(s,0.),2600.)+.9*pow(max(s,0.),420.)+.30*pow(max(s,0.),70.)); 
    // inland: three ranges of hills one behind the other, paler with distance, over the palms and across the water by the bridge
    { float a=az+uHead,e=d.y,w=fwidth(e)*1.2+1e-5,on=smoothstep(.02,-.22,a)*smoothstep(-3.0,-2.3,a); if(on>0.&&e<.13&&e>-.02) for(int i=0;i<3;i++){ float k=float(i),x=a*(5.5+k*2.6)+k*7.3; float n=0.,m=0.,am=.5,f=1.; for(int j=0;j<6;j++){ float q=vn1(x*f+float(j)*13.1); n+=am*(1.-abs(q*2.-1.)); m+=am; am*=.5; f*=2.07; } n/=m; n=mix(n*n*1.35,vn1(x*1.3+3.)*.8,.42); float hh=on*(mix(.105,.040,k*.5)*n+.004-.003*k); float mk=smoothstep(w,-w,e-hh);
      float rx=a*(60.-k*9.)+k*5.,ry=(hh-e)*70.; float g1=vn1(rx+ry*.8),g2=vn1(rx*2.3-ry*1.6+9.),lit=clamp(.55+.8*(g1-.5)+.5*(g2-.5),0.,1.); vec3 gr=mix(mix(vec3(.10,.075,.11),vec3(.20,.12,.11),lit),mix(vec3(.030,.085,.055),vec3(.20,.27,.11),lit),uDay)*mix(.7,1.35,uDay); float hz=mix(mix(.80,.58,k*.5),mix(.68,.34,k*.5),uDay); hz=min(hz+.22*smoothstep(.02,0.,e),.95); c=mix(c,mix(gr,c,hz),mk); }
      if(on>0.&&e<.03&&e>-.02){ float x=a*150.; float hh=on*(.0075+.0050*vn1(x*.21)+.0030*vn1(x*1.3+4.)+.0014*vn1(x*4.1)); float mk=smoothstep(w,-w,e-hh); vec3 gr=mix(vec3(.05,.04,.06),mix(vec3(.030,.070,.028),vec3(.13,.20,.06),vn1(x*2.1+e*900.)*smoothstep(-.004,.012,e)),uDay); c=mix(c,mix(gr,c,mix(.45,.22,uDay)),mk); } } // the edge of the plantations
    // far headland, a lighthouse and the first lights over there
    float a=az+uHead; float hh=0.; { float x=a*24.; float n=sin(x*.9+1.)*.5+sin(x*2.3)*.3+sin(x*5.7+2.)*.12+sin(x*13.)*.05; hh=(.0135+.0075*n)*smoothstep(.30,.02,a)*smoothstep(-.9,-.55,a); hh+=.0022*smoothstep(.7,.3,a)*smoothstep(-.3,.2,a)*(1.+.6*sin(x*9.)); } float e=d.y; float w=fwidth(e)*1.2+1e-5; float mk=smoothstep(w,-w,e-hh); float lx=abs(a-.155); float lt=smoothstep(.0011,.0008,lx)*smoothstep(.031,.0305,e); mk=max(mk,lt*step(0.,e)); vec3 hc=mix(mix(vec3(.16,.10,.17),vec3(.16,.30,.30),uDay),c,mix(.62,.45,uDay)); c=mix(c,hc,mk); if(e<hh&&e>0.){ vec2 g=vec2(a*420.,e*900.); vec2 i=floor(g); float r=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5); if(r>.955&&uDay<.5) c+=vec3(1.,.62,.28)*smoothstep(.5,.1,length(fract(g)-.5))*1.6*(uMir>.5?0.:1.); } float bl=pow(max(sin(uTime*1.1),0.),24.); c+=(1.-uDay)*vec3(1.,.85,.6)*bl*3.*smoothstep(.004,0.,length(vec2(a-.155,e-.0315)));
    gl_FragColor=vec4(c,1.); }`}),t=new jt(new io(1,48,32),i);return t.frustumCulled=!1,t.renderOrder=4,t}function rf(i,t){let e=new Me,n=[],s=Te({side:ee,vertexShader:`attribute vec4 pos,nrm,col; attribute vec4 iA; attribute vec2 iB; uniform float uSc,uTime; uniform vec3 uOff; ${Oe} ${He} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.x; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=R*p; float h=w.y; vW=col.a; vH=length(p.xz); float g=sin(uTime*.9+iA.x+iA.z*.13)*.5+sin(uTime*2.1+iA.z*.31)*.25; w.x-=(.10+.10*g)*pow(h/10.,2.); float k=vW; w+=vec3(-.32,.05,.10)*k*k*(.8+.6*g)+vec3(.05,.07,.05)*k*k*sin(uTime*vec3(5.1,4.3,6.2)+dot(p,vec3(1.7,.9,2.3))+iA.z); w+=iA.xyz; vP=w; vN=R*nrm.xyz; vM=nrm.w*127.; vC=col.rgb*col.rgb; vU=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${ke} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; ${$e} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN); vec3 V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); vec3 b=vC; float nl=dot(N,uSunD); if(!gl_FrontFacing&&vM>.5){ N=-N; nl=-nl; } vec3 E; float S; float low=smoothstep(3.2,.4,vP.y)*step(abs(vP.x),9.); E=mix(mix(vec3(.25,.155,.26)*(.85+.25*N.y)+vec3(.20,.075,.03)*max(N.x*.8-N.z*.6,0.),vec3(.26,.38,.60)*(.8+.4*N.y)+vec3(.20,.19,.13)*max(-N.y*.6+.4,0.),uDay),irr(vP,N),low); S=mix(1.,sunAt(vP),low); if(vP.x>9.) S*=smoothstep(-1.5,2.5,vP.y); vec3 c;
      if(vM<.5){ float g=fract(sin(dot(floor(vP.yy*vec2(30.,7.)),vec2(12.9,78.2)))*43758.5); b*=.8+.35*g; c=b*(E+uSunE*S*max(nl,0.)); }
      else { float deep=smoothstep(.1,2.6,vH); E*=mix(.22,.80,deep); S*=mix(.18,.80,deep); c=b*.68*(E+uSunE*S*max(nl,0.))+b*vec3(1.7,1.9,.7)*.34*(uSunE*S*max(-nl,0.)+E); float nv=max(dot(N,V),.03); vec3 R=reflect(-V,N); c+=skyLow(R)*(.03+.22*pow(1.-nv,5.))*.7*deep; c+=min(uSunE*3.14*sunSpec(N,V,vec3(.04),.46,max(nl,0.))*S,vec3(mix(1.6,.9,uDay)))*.6; }
      c*=mix(1.,.8,step(.5,vM)); gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`}),r=3;for(let a=0;a<r;a++)for(let o=0;o<3;o++){let c=i.h.palm[a][o],l=new mn;l.setAttribute("pos",new qt(i.get(c.pos),4)),l.setAttribute("position",l.attributes.pos),l.setAttribute("nrm",new qt(i.get(c.nrm),4,!0)),l.setAttribute("col",new qt(i.get(c.col),4,!0)),l.setIndex(new qt(i.get(c.idx),1));let h=new Ze(new Float32Array(800),4),d=new Ze(new Float32Array(400),2);h.setUsage(vn),d.setUsage(vn),l.setAttribute("iA",h),l.setAttribute("iB",d),l.instanceCount=0;let u=s.clone();u.uniforms={...s.uniforms,uSc:{value:c.sc},uOff:{value:new V(...c.off)}};let p=new jt(l,u);p.frustumCulled=!1,p.renderOrder=1,e.add(p),(n[a]||=[])[o]=p}return{group:e,L:n}}function af(i){let t=[],e=[],n=[];for(let o of i){let c=o.length;for(let l=0;l<c;l++){let h=o[Math.max(0,l-1)],d=o[Math.min(c-1,l+1)];for(let u of[-1,1])t.push(...o[l]),e.push(d[0]-h[0],d[1]-h[1],d[2]-h[2],u);if(l){let u=t.length/3;n.push(u-4,u-3,u-2,u-3,u-1,u-2)}}}let s=new mn;s.setAttribute("position",new Le(t,3)),s.setAttribute("d",new Le(e,4)),s.setIndex(n),s.setAttribute("iz",new Ze(new Float32Array(4),1)),s.instanceCount=0;let r=Te({transparent:!0,depthWrite:!1,side:ee,vertexShader:`attribute vec4 d; attribute float iz; uniform vec2 uRes; ${Oe} ${He} varying float a; varying vec3 vRel; void main(){ vec3 w=position; w.z+=iz; vec4 A=place(w),B=place(w+normalize(d.xyz)*.3); vec2 t=normalize((B.xy/B.w-A.xy/A.w)*uRes+1e-5); vRel=bend(w)-cameraPosition; float r=.011; float px=r*uRes.y*projectionMatrix[1][1]/A.w*.5; float w0=max(px,.7); a=min(px/w0,1.)*.95; A.xy+=vec2(-t.y,t.x)*d.w*w0/uRes*2.*A.w; gl_Position=A; }`,fragmentShader:`${ke} varying float a; varying vec3 vRel; ${$e} void main(){ vec3 c=vec3(.012,.010,.012); gl_FragColor=vec4(fogged(c,vRel,8.),a); }`}),a=new jt(s,r);return a.frustumCulled=!1,a.renderOrder=5,a}function uo(i,t,e,n,s){let a=new Map,o=(b,M,T)=>(b+64)*16384+(M+64)*128+(T+64),c=i.length/3,l=e.length/3,h=new Float32Array(l*3),d=new Float32Array(l*3);for(let b=0;b<c;b+=c>9e3?3:c>3e3?2:1){let M=o(Math.floor(i[b*3]/.075),Math.floor(i[b*3+1]/.075),Math.floor(i[b*3+2]/.075)),T=a.get(M);T||a.set(M,T=[]),T.push(b)}for(let b=0;b<l;b++){let M=e[b*3],T=e[b*3+1],v=e[b*3+2],y=Math.floor(M/.075),S=Math.floor(T/.075),E=Math.floor(v/.075),_=-1,A=1e9;for(let P=0;P<12&&!(_>=0&&(P-1)*.075>Math.sqrt(A));P++)for(let D=-P;D<=P;D++)for(let N=-P;N<=P;N++)for(let U=-P;U<=P;U++){if(Math.max(Math.abs(D),Math.abs(N),Math.abs(U))!==P)continue;let k=a.get(o(y+D,S+N,E+U));if(k)for(let q of k){let z=(i[q*3]-M)**2+(i[q*3+1]-T)**2+(i[q*3+2]-v)**2;z<A&&(A=z,_=q)}}for(let P=0;P<3;P++)h[b*3+P]=_<0?e[b*3+P]:i[_*3+P]+t[_*3+P]*.016,d[b*3+P]=_<0?0:t[_*3+P]}let u=new Map,p=new Int32Array(l),g=0;for(let b=0;b<l;b++){let M=`${Math.round(e[b*3]*5e3)},${Math.round(e[b*3+1]*5e3)},${Math.round(e[b*3+2]*5e3)}`,T=u.get(M);T===void 0&&u.set(M,T=g++),p[b]=T}let x=new Float32Array(g*6),m=new Float32Array(g);for(let b=0;b<l;b++){let M=p[b];m[M]++;for(let T=0;T<3;T++)x[M*6+T]+=h[b*3+T],x[M*6+3+T]+=d[b*3+T]}for(let b=0;b<g;b++)for(let M=0;M<6;M++)x[b*6+M]/=m[b];for(let b=0;b<7;b++){let M=new Float32Array(g*6),T=new Float32Array(g);for(let v=0;v<n.length;v+=3)for(let y=0;y<3;y++){let S=p[n[v+y]],E=p[n[v+(y+1)%3]];if(S!==E){T[S]++,T[E]++;for(let _=0;_<6;_++)M[S*6+_]+=x[E*6+_],M[E*6+_]+=x[S*6+_]}}for(let v=0;v<g;v++)if(T[v])for(let y=0;y<6;y++)x[v*6+y]=x[v*6+y]*.4+M[v*6+y]/T[v]*.6}let f=new Float32Array(l*3),w=new Int8Array(l*4);for(let b=0;b<l;b++){let M=p[b],T=e[b*3+1],v=Math.hypot(x[M*6+3],x[M*6+4],x[M*6+5])||1,y=S=>S<0?0:S>1?1:S*S*(3-2*S);for(let S=0;S<3;S++)f[b*3+S]=x[M*6+S]+x[M*6+3+S]/v*.006,w[b*4+S]=Math.round(x[M*6+3+S]/v*127);w[b*4+3]=Math.round(127*y((1.36-T)/.12)*y(1-s[b]*1.6))}return{fit:f,fn:w}}var fo="vec3 tuck(vec3 p,vec3 n){ float x=abs(p.x),t=((x-.21)*.14-(p.y-1.32)*.21)/.0637; return p-n*.020*smoothstep(-.64,-.44,t)*smoothstep(.90,.70,t)*smoothstep(.09,.13,x); }";var Nt=1/120,j=(i,t,e)=>i<t?t:i>e?e:i,Ft=(i,t,e)=>i+(t-i)*e,Vt=(i,t,e)=>(e=j((e-i)/(t-i),0,1),e*e*(3-2*e)),oe=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),Wn=i=>i<0?-1:1,po=i=>{let t=Math.floor(i),e=i-t,n=s=>{let r=Math.sin(s*127.1)*43758.5453;return r-Math.floor(r)};return Ft(n(t),n(t+1),e*e*(3-2*e))},rn=[{n:"Street",t:"Balanced: leans in, holds the turn and comes upright when you let go",G:25,side:1.4,max:.86,turn:4.9,roll:1.2,w:11,on:.45,up:3.2,off:8,str:1.6,sc:2.3,vm:9,bend:.94,edge:.8,acc:13,brk:18,mu:.94,slide:.5,help:.75,lift:.34},{n:"Quick",t:"Light: tips in faster and turns harder, easiest to ride",G:34,side:1.2,max:.9,turn:7,roll:1.75,w:12,on:.4,up:3.6,off:7,str:1.9,sc:4.2,vm:10,bend:.96,edge:1,acc:17,brk:25,mu:1.1,slide:.3,help:.92,lift:.2},{n:"Raw",t:"Heavy: holds its line until you steer it back, slides out if you brake hard in a bend. For experts",G:12.5,side:1.02,max:.92,turn:6.4,roll:.95,w:7.5,lean:1,on:.25,up:2,off:4,str:.55,sc:1.6,vm:12,bend:.55,edge:.4,acc:10.5,brk:12.5,mu:1.32,slide:.9,help:.58,lift:.62}],hx=["s","d","y","psi","lean","yaw","pitch","cf","cr","bar","hang","tuck","v","spin","hf","hr","rpm"],Bl=.5,mo=5.7,cr=i=>Math.abs(i)>5.84?.15:0,Zr=.48,$r=.52,ux=.43,Kr=14,or=9.81,of=.62,go=.62,Jr=[0,.2,.37,.54,.71,.86,1.2],fx=[1.42,1.2,1.05,.96,.89,.84],Xi=class{constructor(){this.obs=null,this.near=null,this.live=[],this.nb=[],this.nbS=1e9,this.ev=[],this.feel=rn[0],this.top=54,this.pull=1,this.han=1,this.wetAt=null,this.reset(20,.9,0),this.t=0,this.acc=0}reset(t,e,n){for(Object.assign(this,{s:t,y:e,d:e,psi:0,v:n,vx:0,lean:0,leanV:0,plan:0,r:0,beta:0,betaV:0,yaw:0,pitch:0,pitchV:0,tr:0,cf:.04,cr:.04,cfV:0,crV:0,bar:0,hang:0,tuck:.1,spin:this.spin||0,kap:0,lock:0,gear:0,rpm:.1,cut:0,wob:0,wobA:0,pud:0,brk:0,aL:0,h:0,hf:cr(e),hr:cr(e),gf:cr(e),gb:cr(e),lagT:0,air:!1,airT:0,hfV:0,hrV:0,side:Math.abs(e)>5.8?Wn(e):0,boost:!1,down:null,over:0,use:0,rub:0,jolt:0,inp:0});this.gear<5&&n/this.top>Jr[this.gear+1]*.95;)this.gear++;this.nbS=1e9,this.pr||={},this.save()}save(){for(let t of hx)this.pr[t]=this[t]}at(t,e){return Ft(this.pr[t],this[t],e)}update(t,e){for(this.acc+=Math.min(e,.1);this.acc>=Nt;)this.acc-=Nt,this.save(),this.step(t);return this.acc/Nt}fall(t,e,n,s,r){this.down||(this.down={why:t,vx:e,vs:n,n:s||[0,0],u:r||0,t:0},this.ev.push({type:"fall",why:t}))}shake(t){this.wobA=Math.min(1,Math.max(this.wobA,t))}shove(t,e=0,n=1){this.vx+=t,this.leanV+=t*.42*n,this.betaV+=t*e*.5,this.shake(Math.min(.8,Math.abs(t)*.14)),this.jolt=Math.max(this.jolt,Math.min(1,Math.abs(t)*.12))}step(t){this.t+=Nt;let e=this;if(e.down){e.down.t+=Nt;return}let n=e.feel,s=n.G,r=xn(e.s),a=xn(e.s+e.v*.3),o=Yr(e.s),[c,l]=ho(e.s),h=e.hf-e.gf<.03?1:0,d=e.hr-e.gb<.03?1:0,u=e.air=!h&&!d,p=e.top*(t.boost?1.17:1),g=Vt(.6,5,e.v),x=Math.sin(e.psi),m=Math.cos(e.psi),f=Math.abs(e.lean),w=u?0:e.side?.1:e.wetAt?e.wetAt(e.s+.74,e.d+.74*x):0,b=u?0:e.side?.1:e.wetAt?e.wetAt(e.s-.7,e.d-.7*x):0;e.pud=Math.max(w,b);let M=n.mu*(1-.3*w),T=n.mu*(1-.3*b),v=h*Math.max(0,Zr-e.tr)*j(1+e.cfV*.22,.6,1.25),y=Math.max(.02,d*($r+e.tr))*j(1+e.crV*.22,.6,1.25),S=or*n.side,E=or*Math.abs(Math.tan(e.lean)),_=j(E*Zr/(M*S*Math.max(v,.05)),0,.97),A=j(E*$r/(T*S*Math.max(y,.05)),0,.97),P=M*s*v*Math.sqrt(1-_*_),D=T*s*y*Math.sqrt(1-A*A);{let at=e.v/e.top;e.cut=Math.max(0,e.cut-Nt),at>Jr[e.gear+1]*.985&&e.gear<5?(e.gear++,e.cut=.085,e.ev.push({type:"shift",up:1})):e.gear&&at<Jr[e.gear]*.8&&(e.gear--,e.ev.push({type:"shift",up:0}));let $=e.gear?Jr[e.gear]*.62:0;e.rpm=oe(e.rpm,j((at-$)/(Jr[e.gear+1]-$)+e.kap*.35,0,1.12),26,Nt)}let N=.84+.22*Math.sin(Math.PI*j(e.rpm,.12,1)*.86),U=t.thr*n.acc*e.pull*fx[e.gear]*N*(t.boost?1.6:1)*(e.cut>0?.3:1),k=0;{let at=1-Math.pow(j(e.v/p,0,1.4),2.2);at<0?(k=Math.min(9,-U*at),U=0):U*=at}U*=1-n.help*Vt(n.lift*.55,n.lift,e.pitch+e.pitchV*.1),U>D?(e.kap=oe(e.kap,j((U-D)/Math.max(D,2)*(1.3-n.help*.6),0,1.3),12,Nt),U=D*(1-.18*Math.min(1,e.kap))):e.kap=oe(e.kap,0,14,Nt),e.brk=oe(e.brk,t.brk,13,Nt);let q=0;if(e.brk>.01&&e.v>.1){let at=n.brk*e.brk*(1-.38*n.help*Vt(.12,.55,f))*(1-n.help*Vt(.1,.24,-e.pitch-e.pitchV*.1)),$=v/(v+y),rt=at*Ft(.62,$,n.help),mt=at-rt,Tt=rt>P*1.02,xt=mt>D*1.05;if(q=Math.min(rt,P)*(Tt?.88:1)+Math.min(mt,D)*(xt?.75:1),e.lock=oe(e.lock,xt||Tt?1:0,10,Nt),e.tuckT=Tt&&f>.3&&n.help<.5?(e.tuckT||0)+Nt:0,e.tuckT>.28&&e.v>8){e.fall("slide",e.v*x,e.v*m);return}}else e.lock=oe(e.lock,0,12,Nt);let z=U-k-q;u?z=-.4:t.thr||(z-=1.5+e.v*.042+1.6*e.rpm*(6-e.gear)/6),e.rub>0&&(z-=5*e.rub),z-=Math.abs(e.beta)*e.v*.16+(u?0:o*8),e.v=Math.max(0,e.v+z*Nt),e.v<.15&&!t.thr&&(e.v=0),e.aL=oe(e.aL,e.v>.3?z:0,22,Nt),e.boost=!!t.boost,e.tr=oe(e.tr,j(ux*e.aL/Kr,-.52,.8),15,Nt);{let at=j(t.steer,-1,1),$=Wn(at),rt=e.inp;if(Math.abs(at)<.02)e.inp=Math.abs(rt)<n.off*Nt?0:rt-Wn(rt)*n.off*Nt;else if(rt*$<0)e.inp=rt+$*(n.off+n.up)*Nt;else{let mt=Math.abs(at),Tt=Math.abs(rt);e.inp=$*(Tt<mt?Math.min(mt,Math.max(Tt,Math.min(mt,n.on))+n.up*Nt):Math.max(mt,Tt-n.off*Nt))}}let K=e.inp,J=Math.max(e.v,3),ct=Math.abs(t.steer)>.02,ot=n.turn*e.han*Vt(1,12,e.v)*(1-.12*Vt(38,60,e.v)),_t=.5*Math.abs(e.leanV)/n.roll*.25+1.7/n.w,W=J*(e.psi+e.r*_t-r*e.v*_t*(1-n.bend))+e.vx*.5,nt;if(ct){let at=Wn(K||t.steer),$=Math.min(n.vm,J*.42);nt=K*ot*(1-Vt(.7,1.05,at*W/$))}else nt=-j(W*n.str,-n.sc,n.sc)*Vt(2,10,e.v)-(e.v<10?e.psi*e.v*1.2*(1-Vt(2,10,e.v)):0)+K*ot*.35;if(n.edge&&(ct||n.edge>.3)){let at=Wn(W),$=Math.max(.1,(e.side?at===e.side?at>0?l:-c:30:mo-.12)-at*e.y-.12),rt=W*W/(2*$),mt=ot*.95;if(at*W>.12){let Tt=Vt(.42,.85,rt/Math.max(mt,.5))*Math.min(1,n.edge+.2);nt=Ft(nt,-at*Math.min(rt*1.12,n.turn*1.45),Tt)}ct&&at*K>0&&(nt=at*Math.min(at*nt,mt*Vt(0,.9,$-.1)))}{let at=a*e.v*e.v*n.bend,$=W*at<0&&!ct?Vt(.8,3,Math.abs(at)):0;nt=nt*(1+$*.8)+at}let wt=j(Math.atan(nt/or),-n.max,n.max)*g*(1-.15*e.brk),lt=n.w*Ft(.8,1,Vt(2,12,e.v)),Lt=n.roll*e.han*Ft(1.12,.74,Vt(10,55,e.v)),Bt=wt-e.plan,Jt=Bt*e.plan<0?Lt*Ft(1.45,1,Vt(16,50,e.v)):Lt;e.plan+=j(Bt*8.5,-Jt,Jt)*Nt;let ye=lt*lt*(e.plan-e.lean)-1.9*lt*e.leanV;e.leanV+=ye*Nt+Math.sin(e.t*2.7)*.5*Vt(4.5,1.5,e.v)*Vt(.3,1.5,e.v)*Nt,e.leanV=j(e.leanV,-5,5),e.lean+=e.leanV*Nt;let ae=or*Math.tan(e.lean),Re=Math.min(.95,q*v/(v+y)/Math.max(M*s*v,.5)),O=Math.min(.95,Math.max(U,q*y/(v+y))/Math.max(T*s*y,.5)),Ke=h*M*S*Math.max(v,n.help*.52)*Math.sqrt(1-Re*Re)/Zr*(1-(.75-.5*n.help)*Vt(.02,.25,e.pitch)),re=T*S*Math.max(y,d*n.help*.34)*Math.sqrt(1-O*O)/$r,ne=j(ae,-Ke,Ke);e.use=Math.min(1,Math.abs(ne)/Math.max(1,Math.min(Ke,re))),e.over=Math.max(0,Math.abs(ae)-Ke)/or;let Ut=Math.max(0,Math.abs(ne)-re)/or;e.r=e.v<.3?0:j(ne/J,-1.5,1.5)*g+(u?r*e.v:0),e.psi+=(e.r-r*e.v)*Nt;let fe=Math.cos(e.psi),Pt=Math.sin(e.psi);e.vx*=Math.exp(-6.5*Nt*(1-.3*e.pud)),e.y+=(e.v*Pt+e.vx)*Nt,e.s+=e.v*fe/(1-r*e.y)*Nt;{let at=Wn(Math.abs(e.beta)>.05?e.beta:e.lean),$=Math.abs(e.beta),rt=at*K<0||!t.thr?1:0,mt=j(Ut*1.7+e.kap*Vt(.1,.45,f)*.42+e.lock*Vt(.1,.42,f)*.34,0,.7);if($>.36&&!rt&&(mt+=($-.36)*.8),mt*=n.slide*at*Vt(4,13,e.v),e.betaV+=((mt-e.beta)*95*(rt&&Math.abs(mt)<$?1.25:1)-e.betaV*15)*Nt,e.beta+=e.betaV*Nt,$>.26&&e.betaV*at<-2.2&&e.v>12&&(e.leanV-=at*5*Nt*(1.2-n.help),e.shake(.35+$*.5)),n.slide>.8&&Math.abs(e.beta)>.62&&e.v>8){e.fall("slide",e.v*Pt,e.v*fe);return}}e.wobA>.004?(e.wobA*=1-3.4*Nt,e.wob=Math.sin(e.t*43)*e.wobA*.3*g):e.wob=0,e.d=e.y-Bl*Math.sin(e.lean);let I=e.v*Pt+e.vx-Bl*Math.cos(e.lean)*e.leanV*.35;if(e.rub=Math.max(0,e.rub-Nt*5),e.jolt=oe(e.jolt,0,6,Nt),e.side){e.side*e.d<5.52&&(e.side=0,e.ev.push({type:"drop"}));let at=e.y+.16*Math.sin(e.lean);if(at>l||at<c){let $=Wn(at),rt=$>0?l:c,mt=$*I;if(e.y+=rt-at,mt>5.5){e.fall("wall",e.v*Pt,e.v*fe,[-$,0],mt);return}mt>.05&&(e.bounce($,mt,.3,.5,-1),e.ev.push({type:"scrape",u:mt})),e.rub=1}}else{let at=Wn(e.d);if(at*e.d>mo){let $=at*I,rt=$/Math.max(e.v,1);$>(n.edge>.5?5:e.v<7?.7:2.6)&&rt>.07?(e.side=at,e.ev.push({type:"kerb",u:$}),e.v-=Math.min(e.v*.06,2),e.leanV-=at*$*.16,e.jolt=1,e.shake(.3)):(e.y-=at*(at*e.d-mo),e.d=at*mo,$>0&&(e.bounce(at,$,.18,.3,1),$>.5&&e.ev.push({type:"scuff",u:$})))}}if(e.hit(),e.down)return;{let at=e.side?.15:0;e.gf=at,at!==e.gb&&(e.lagT+=e.v*Nt)>1.44?(e.gb=at,e.lagT=0):at===e.gb&&(e.lagT=0);let $=j(e.v*.45,1,5),rt=e.v*e.v,mt=(Xt,zt,ce,F,ft)=>{if(Xt<ce-1e-4)return[Math.min(ce,Xt+$*Nt),0];if(Xt>ce+1e-4||F<0){if(zt-=F*Nt,Xt+=zt*Nt,Xt<=ce){if(zt<-1.4){let Z=-zt;e.ev.push({type:"land",u:Z,w:ft}),ft?e.crV+=Math.min(2.6,Z*.55):e.cfV+=Math.min(2.6,Z*.5),e.jolt=Math.max(e.jolt,Math.min(1,Z*.16)),Math.abs(e.lean)>.2&&Z>2.5&&e.shake(.2+Z*.06)}return[ce,0]}return[Xt,zt]}return[ce,0]},Tt=e.hf,xt=e.hr;[e.hf,e.hfV]=mt(e.hf,e.hfV,at,16+rt*Fl(e.s+.74),0),[e.hr,e.hrV]=mt(e.hr,e.hrV,e.gb,16+rt*Fl(e.s-.7),1),e.hf>Tt&&e.hf<=at&&(e.cfV+=(e.hf-Tt)*9),e.hr>xt&&e.hr<=e.gb&&(e.crV+=(e.hr-xt)*9),e.airT=e.air?e.airT+Nt:0}e.yaw=e.psi+e.beta-j(Bl*Math.cos(e.lean)*e.leanV/Math.max(e.v,9),-.16,.16)*.8,e.bar=oe(e.bar,j(j(-ye*.0085,-.11,.11)*g+Math.atan(1.44*e.r/J)*1.1-e.beta*.9+K*.3*(1-Vt(1,5,e.v))+e.wob*.8,-.5,.5),16,Nt),e.hang=oe(e.hang,j(e.lean*.07-j(e.leanV,-1.6,1.6)*.035+Wn(e.lean)*Math.max(0,Math.abs(e.lean)-.36)*.24,-.2,.2)*g,5.5,Nt),e.tuck=oe(e.tuck,t.brk>.3?.02:Vt(12,52,e.v)*.8+(t.boost?.2:0),3.5,Nt);{let at=z>0?(of*(U-k)-Kr*Zr*1.32*Math.cos(e.pitch))/go:0,$=q>0?(of*q-Kr*$r*1.36)/go:0;if(e.pitch>0||at>0&&e.pitch>=0){if(e.pitchV+=((z>0?at:-Kr*Zr*1.44/go)-e.pitchV*1.1)*Nt,e.pitch+=e.pitchV*Nt,e.pitch<=0){let rt=-e.pitchV;e.pitch=e.pitchV=0,rt>.5&&(e.cfV+=Math.min(2.4,rt*1.1),e.ev.push({type:"plant",u:rt}),f>.12&&e.shake(.25+rt*.08))}if(e.pitch>1.15){e.fall("loop",e.v*Pt,e.v*fe);return}}else if(e.pitch<0||$>0){if(e.pitchV-=((q>0?$:-Kr*$r*1.44/go)+e.pitchV*1.1)*Nt,e.pitch+=e.pitchV*Nt,e.pitch>=0){let rt=e.pitchV;e.pitch=e.pitchV=0,rt>.4&&(e.crV+=Math.min(2,rt))}if(e.pitch<-.95){e.fall("loop",e.v*Pt,e.v*fe);return}}}let R=Vt(3,40,e.v),G=e.side?2.2:1,tt=((po(e.s*1.7)-.5)*.2*R+(po(e.s*.31+9)-.5)*.22)*G,it=((po((e.s-1.44)*1.7)-.5)*.2*R+(po((e.s-1.44)*.31+9)-.5)*.22)*G,Q=(1/Math.cos(e.lean)-1)*.16,St=24,pt=e.pitch>.02?0:j(.038-e.tr*.092+Q,0,.112),Mt=e.pitch<-.02?0:j(.038+e.tr*.066+Q,0,.1);e.cfV+=((pt-e.cf)*St*St-e.cfV*St*.62+tt*26)*Nt,e.cf=j(e.cf+e.cfV*Nt,-.005,.12),e.crV+=((Mt-e.cr)*St*St-e.crV*St*.62+it*26)*Nt,e.cr=j(e.cr+e.crV*Nt,-.005,.11),e.spin+=e.v*(1+e.kap*.6)*Nt/.3175}bounce(t,e,n,s,r){let a=this,o=-t*n*e;a.v=Math.max(1,a.v-s*e),a.psi=Math.asin(j(o/Math.max(a.v,2),-.5,.5)),a.vx*=-.3,a.leanV+=t*r*e*.28,a.jolt=Math.max(a.jolt,j(e/4,0,1)),a.cfV+=e*.12}hit(){let t=this,e=Math.sin(t.psi),n=Math.cos(t.psi),s=(t.s%240+240)%240;if(Math.abs(t.s-t.nbS)>6){t.nbS=t.s;let r=t.near?t.near(t.s):t.obs||[];t.nb=r.filter(a=>{let o=Math.abs(a.s-s);return o>120&&(o=240-o),o<a.R+9})}for(let r of[t.nb,t.live])for(let a of r){let o=a.s-(a.live?t.s:s);if(a.live||(o>120?o-=240:o<-120&&(o+=240)),Math.abs(o)>a.R+1.6)continue;let c=a.x-t.y,l=a.live?1:a.c,h=a.live?0:a.n;if(!(Math.abs(c)>a.R+1.6))for(let[d,u]of[[.86,.2],[.1,.33],[-.8,.22]]){let p=d*e-c,g=d*n-o,x=p*l-g*h,m=p*h+g*l,f=j(x,-a.a,a.a),w=j(m,-a.b,a.b),b=x-f,M=m-w,T=Math.hypot(b,M);if(T>u)continue;let v;if(T<1e-4){let z=a.a-Math.abs(x),K=a.b-Math.abs(m);z<K?(b=Wn(x),M=0,v=z+u):(b=0,M=Wn(m),v=K+u)}else b/=T,M/=T,v=u-T;let y=b*l+M*h,S=-b*h+M*l;if(Math.abs(S)>.5){let z=Math.abs(a.a*l)+Math.abs(a.b*h)+u-Math.abs(p);z<(t.feel.edge>.5?.42:.26)&&(y=Wn(p),S=0,v=z,t.v*=d>0?.8:.97,t.leanV+=y*1.1)}let E=t.v*e+t.vx-(a.vx||0),_=t.v*n-(a.vs||0),A=-(E*y+_*S);if(t.y+=y*v,t.s+=S*v,A<=0)continue;if(A>(a.soft?7:4.2)){t.hitO=a,t.fall(a.k||"hit",t.v*e,t.v*n,[y,S],A);return}let P=E+y*A*1.2,D=_+S*A*1.2,N=Math.hypot(P,D),U=Math.max(0,1-.3*A/Math.max(N,.5)),k=P*U+(a.vx||0),q=D*U+(a.vs||0);t.v=Math.max(.2,Math.hypot(k,Math.max(q,0))),t.psi=j(Math.atan2(k,Math.max(q,.3)),-.6,.6),t.vx*=.3,t.shake(.3),t.leanV-=y*A*.3,t.jolt=Math.max(t.jolt,j(A/3,.2,1)),t.ev.push({type:"knock",u:A,k:a.k});return}}}};var dx=["body","steer","forkLow","wheelF","wheelR","swing","chain"],vo=`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; uniform mat4 uM; ${Oe} ${He} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM; void main(){ vO=pos.xyz*uSc; vec3 w=(uM*vec4(vO,1.)).xyz; vP=w; vN=mat3(uM)*nrm.xyz; vU=uv0/4096.; vC=col; vM=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,Ol="vec3 shirt(vec3 a,vec3 b,float st,vec3 o){ float t=dot(o-vec3(0.,.912,.205),vec3(0.,.90,-.44)),x=abs(o.x),w=max(fwidth(t),.002),k=0.; if(st>4.5) k=max(smoothstep(-w,w,t-.33),smoothstep(-w,w,x-.215)); else if(st>3.5) k=smoothstep(-w,w,o.x); else if(st>2.5) k=smoothstep(-w,w,x-.212); else if(st>1.5) k=smoothstep(-w,w,abs(fract(t/.15)-.5)*.15-.0375); else if(st>.5) k=smoothstep(-w,w,t-.20)*smoothstep(w,-w,t-.33); return mix(a,b,k); }",Qr=`varying vec3 vP,vN,vRel; ${$e}
 float hs3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hs3(i),hs3(i+vec3(1,0,0)),f.x),mix(hs3(i+vec3(0,1,0)),hs3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs3(i+vec3(0,0,1)),hs3(i+vec3(1,0,1)),f.x),mix(hs3(i+vec3(0,1,1)),hs3(i+vec3(1,1,1)),f.x),f.y),f.z); }
 vec3 tbn(vec3 N,vec2 uv,vec2 t){ t.y=-t.y; vec3 q0=dFdx(vRel),q1=dFdy(vRel); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 nv=N; if(uMir>.5) nv.y=-nv.y; vec3 a=cross(q1,nv),b=cross(nv,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-16)); vec3 n=normalize(T*iv*t.x+B*iv*t.y+nv*sqrt(max(1.-dot(t,t),.05))); if(uMir>.5) n.y=-n.y; return n; }
 vec3 eye(){ return -normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); }`,Hl=i=>{let t=i.length,e=n=>i.findIndex(s=>s.n===n);return`${ke} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; uniform vec4 uC[${t}],uQ[${t}]; uniform vec3 uE[${t}]; uniform sampler2D tHeat,tLea,tScr,tPla,tTyr; uniform float uPart;
   #ifndef GANG
   uniform float uBrk; const float vPl=0.;
   #else
   flat varying vec3 vPa,vPb; flat varying float vBr,vPl;
   #define uBrk vBr
   #endif
 ${Qr}
   uniform vec2 uFan; void main(){ if(uMir>.5&&vP.y<-.17) discard; float rr=length(vO.yz); 
   #ifndef GANG
   bool zone=uFan.x>.5&&rr>.07&&rr<.225; if(uFan.y>.5?!zone:zone) discard;
   #endif
    int m=int(vM+.5); vec3 N=normalize(vN),V=eye(); if(dot(N,V)<-.2&&!gl_FrontFacing) N=-N; vec4 c4=uC[m]; vec3 base=c4.rgb; float r=c4.a,me=uQ[m].x,cc=uQ[m].y; float ao=vC.r,gr=vC.g,ed=vC.b; vec2 uv=vU; vec3 em=uE[m];
   #ifdef GANG
   if(m==${e("paint")}) base=vPa; else if(m==${e("paint2")}) base=vPb;
   #endif
  
    float nz=n3(vO*34.)*.6+n3(vO*140.)*.4,nf=n3(vO*420.);
    if(m==${e("heat")}) base=texture2D(tHeat,uv).rgb; else if(m==${e("plate")}) base=texture2D(tPla,(clamp(fract(uv),.012,.988)+vec2(mod(vPl,4.),floor(vPl/4.)))*.25).rgb; else if(m==${e("screen")}){ base=vec3(.01); em=texture2D(tScr,uv).rgb*1.2; }
    if(m==${e("leather")}){ vec2 t=texture2D(tLea,uv).rg*2.-1.; N=tbn(N,uv,t); base*=.8+.6*nz; r+=.12*nz-.1*ed; } else if(m==${e("tyre")}){ vec2 t=texture2D(tTyr,uv).rg*2.-1.; N=tbn(N,uv,t); base=mix(vec3(.012),vec3(.045,.040,.036),.35*nz+.4*gr); r=.72+.2*nz; }
    if(m==${e("taillight")}) em*=.8+uBrk*7.; if(m==${e("headlight")}) em*=1.6;
    // dust, oil and rubbed edges
    float dirt=clamp(gr*(.45+.9*nz),0.,1.); bool pt=m==${e("paint")}||m==${e("paint2")}; if(pt){ base*=1.+(nf-.5)*mix(.14,.02,smoothstep(.15,.6,base.g)); r=mix(r,.34,dirt*.5); float wear=smoothstep(.72,1.,ed*(.55+.7*nz)); base=mix(base,vec3(.42,.38,.35),wear*.55); } else if(me>.5){ r=clamp(r+.16*nz*(.4+dirt)-.05,.04,1.); base*=.86+.24*nz; } else r=clamp(r+.1*(nz-.5),.05,1.);
    if(m==${e("black")}){ float w=smoothstep(.70,1.,ed*(.5+.7*nz)); base=mix(base,vec3(.32,.31,.30),w*.5); me=mix(me,1.,w*.5); base+=.006; }
    base=mix(base,vec3(.115,.082,.055),dirt*(pt?.30:.46)); me*=1.-.55*dirt; r=mix(r,.82,dirt*(pt?.35:.62)); float ccw=cc*(1.-.55*dirt);
    float nv=max(dot(N,V),.02); vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me); vec3 E=irr(vP,N)*ao*ao*1.05; float S=sunAt(vP)*shBike(vP+N*.006,.0022); float nl=max(dot(N,uSunD),0.); vec3 R=reflect(-V,N); vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.); 
    // the ground and the rider block part of what a low surface can see
    float gd=smoothstep(-.02,-.35,R.y)*.35; vec3 c=dc*(E+uSunE*S*nl+tailL(vP,N)*step(.5,1.)); c+=probe(vP,R,r)*(f0*eb.x+eb.y)*so*(1.-gd); c+=uSunE*3.14159*sunSpec(N,V,f0,max(r,.07),nl)*S;
    if(pt){ float fl=hs3(floor(vO*900.)),fk=smoothstep(2.2,.6,length(fwidth(vO))*900.)*(1.-.85*smoothstep(.12,.5,base.g)); vec3 H=normalize(V+uSunD); c+=base*uSunE*S*nl*pow(max(dot(N,H),0.),18.)*mix(1.8,fl>.72?5.:.6,fk)*mix(.8,.35,smoothstep(.12,.5,base.g)); }
    if(ccw>0.){ float F=.04+.96*pow(1.-nv,5.); vec3 nn=normalize(N+(vec3(n3(vO*9.),n3(vO*9.+4.),n3(vO*9.+8.))-.5)*.012); vec3 Rc=reflect(-V,nn); c*=1.-F*ccw; c+=probe(vP,Rc,.035)*F*ccw*so*(1.-gd); c+=uSunE*3.14159*sunSpec(N,V,vec3(.04),.085,nl)*S*ccw; }
    c+=em;
   #ifdef GANG
   gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); return;
   #endif
   if(uFan.y>.5){ gl_FragColor=vec4(c,.30); return; } gl_FragColor=vec4(c,uMir>.5?1.:0.); }`};function hf(i,t){let e=i.h.mat,n=new Me,s={},r=new Me,a={uC:{value:e.map(v=>new se(...v.c,v.r))},uQ:{value:e.map(v=>new se(v.m,v.cc,0,0))},uE:{value:e.map(v=>new V(...v.e))},tHeat:{value:t.heat},tLea:{value:t.leather},tScr:{value:t.screen},tPla:{value:t.plate},tTyr:{value:t.tyre},uBrk:{value:0},uSpin:{value:0}},o=Hl(e),c=`${ke} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; ${Qr} void main(){ vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; float F=.05+.95*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.02)*F+uSunE*3.14*sunSpec(N,V,vec3(.05),.06,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(c,F+.06); }`,l=new De({side:ee,uniforms:{},vertexShader:"attribute vec4 pos; uniform float uSc; uniform mat4 uM; void main(){ gl_Position=projectionMatrix*viewMatrix*uM*vec4(pos.xyz*uSc,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),h=[],d=0,u=v=>{let y=new Ge;for(let[S,E,_,A]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["col","col",4,!0],["uv0","uv",2,!1]])y.setAttribute(S,new qt(i.get(v[E]),_,A));return y.setAttribute("position",y.attributes.pos),y.setIndex(new qt(i.get(v.idx),1)),y},p={},g={id:""},x=["body","steer"];for(let v in i.h.kit||{}){let y=i.h.kit[v];p[v]=x.map(S=>{let E=y.part[S];if(!E)return null;let _=y.far[S],A=i.get(E.glass),P={near:u(E),far:u(_),sc:E.sc,fsc:_.sc};return A.length&&(P.glass=P.near.clone(),P.glass.setIndex(new qt(A,1))),P})}for(let v of dx){let y=i.h.part[v],S=u(y),E=i.h.far?.[v],_=E&&u(E),A=new kt,P={...a,uSc:{value:y.sc},uM:{value:A},uFan:{value:new Kt}},D=new jt(S,Te({uniforms:P,vertexShader:vo,fragmentShader:o,side:ee}));D.frustumCulled=!1,n.add(D),s[v]={m:A,at:bt(...y.at),mesh:D,near:S,far:_||S,sc:y.sc,fsc:E?E.sc:y.sc,u:P};let N=i.get(y.glass);if(N.length){let k=S.clone();k.setIndex(new qt(N,1));let q=new jt(k,Te({uniforms:P,vertexShader:vo,fragmentShader:c,transparent:!0,depthWrite:!1,side:ee,blending:Hn,blendSrc:gn,blendDst:Sn,blendSrcAlpha:er,blendDstAlpha:gn}));q.frustumCulled=!1,q.renderOrder=7,n.add(q)}if(v==="wheelF"||v==="wheelR")for(let k=0;k<9;k++){let q=new kt,z=new jt(S,Te({uniforms:{...P,uM:{value:q},uFan:{value:new Kt(1,1)}},vertexShader:vo,fragmentShader:o,side:ee,transparent:!0,depthWrite:!1,blending:Hn,blendSrc:Hr,blendDst:Sn,blendSrcAlpha:er,blendDstAlpha:gn}));z.frustumCulled=!1,z.renderOrder=5,z.visible=!1,n.add(z),h.push({z,m:q,i:k,p:v,u:P})}let U=new jt(_||S,l.clone());U.material.uniforms={uSc:{value:E?E.sc:y.sc},uM:P.uM},U.frustumCulled=!1,r.add(U)}let m=x.map(v=>{let y={...a,uSc:{value:1},uM:s[v].u.uM,uFan:{value:new Kt}},S=new Ge,E=(D,N={})=>{let U=new jt(S,Te({uniforms:y,vertexShader:vo,fragmentShader:D,side:ee,...N}));return U.frustumCulled=!1,U.visible=!1,n.add(U),U},_=E(o),A=E(c,{transparent:!0,depthWrite:!1,blending:Hn,blendSrc:gn,blendDst:Sn,blendSrcAlpha:er,blendDstAlpha:gn});A.renderOrder=7;let P=new jt(S,l.clone());return P.material.uniforms={uSc:{value:1},uM:y.uM},P.frustumCulled=!1,P.visible=!1,r.add(P),{m:_,z:A,s:P,u:y,q:null}}),f=v=>{p[v]||(v=Object.keys(p)[0]),!(g.id===v||!v)&&(g.id=v,m.forEach((y,S)=>{let E=y.q=p[v][S];y.m.visible=y.s.visible=!!E,y.z.visible=!!(E&&E.glass),E&&(y.m.geometry=E.near,y.u.uSc.value=E.sc,y.s.geometry=E.far,y.s.material.uniforms.uSc.value=E.fsc,E.glass&&(y.z.geometry=E.glass))}))};f(Object.keys(p)[0]);let w=e.findIndex(v=>v.n==="paint"),b=e.findIndex(v=>v.n==="paint2"),M=a.uC.value.map(v=>v.clone());return{g:n,sh:r,parts:s,uni:a,wear:(v,y,S={})=>{a.uC.value.forEach((A,P)=>A.copy(M[P]));let E=(A,P)=>{A>=0&&(_.set(...P),a.uC.value[A].x=_.x,a.uC.value[A].y=_.y,a.uC.value[A].z=_.z)},_=bt();v&&E(w,v),y&&E(b,y);for(let A in S)E(e.findIndex(P=>P.n===A),S[A])},kit:f,spin(v,y){d=v>.01?1:0;for(let S of h)S.u.uFan.value.x=d,S.m.copy(s[S.p].m).multiply(new kt().makeRotationX((S.i-4)*.105*v)),S.z.visible=!!d},fan(v){for(let y of h)y.z.visible=v&&!!d,y.u.uFan.value.x=v?d:0},lod(v){for(let y in s){let S=s[y];S.mesh.geometry=v?S.far:S.near,S.u.uSc.value=v?S.fsc:S.sc}for(let y of m)y.q&&(y.m.geometry=v?y.q.far:y.q.near,y.u.uSc.value=v?y.q.fsc:y.q.sc,y.z.visible=!v&&!!y.q.glass)}}}async function uf(i,t){let e=i.h,n=e.bones,s=n.length,r=Object.fromEntries(n.map((P,D)=>[P.n,D])),a=Array.from({length:s},()=>new kt),o=new Me,c=new Me,l=e.anim,h=512,d=Math.ceil(l.verts/h),u=d*l.frames,p=new Float32Array(h*u*4),g=new Uint8Array(h*u*4),x=i.get(l.p),m=i.get(l.n),f=new Int16Array(l.verts*3),w=new Int8Array(l.verts*3);for(let P=0;P<l.frames;P++)for(let D=0;D<l.verts;D++){let N=(P*d*h+D)*4;for(let U=0;U<3;U++){let k=D*3+U,q=(P*l.verts+D)*3+U;f[k]+=x[q],w[k]+=m[q],p[N+U]=l.offset[U]+l.scale[U]*f[k],g[N+U]=w[k]+128}}let b=new Tn(Yu(p.map((P,D)=>D%4===3?0:P)),h,u,be,Vn);b.needsUpdate=!0;let M=new Tn(g,h,u,be,Be);M.needsUpdate=!0;for(let P of[b,M])P.minFilter=P.magFilter=Fe;let T={uBn:{value:a},tAp:{value:b},tAnm:{value:M},uFr:{value:0},uWnd:{value:new Kt},uFit:{value:0},uTn:{value:0},uTA:{value:new se(0,0,0,1)},uTB:{value:bt()},uTS:{value:0},uTJ:{value:bt()},uTH:{value:bt()},uTX:{value:bt()}},v=P=>{T.uTn.value=P?1:0,P&&(T.uTA.value.set(...P.sd,P.k),T.uTB.value.set(...P.sl),T.uTS.value=P.st||0,T.uTJ.value.set(...P.j),T.uTH.value.set(...P.h),T.uTX.value.set(...P.x))},y=(P,D,N,U)=>`attribute vec4 pos,nrm,ji,wt; attribute vec2 uv0; ${D?"attribute vec3 fit; attribute vec4 fn; uniform float uFit;":""} ${U?fo:""} uniform float uSc,uFr; uniform vec2 uWnd; uniform mat4 uBn[${s}]; ${D?"uniform highp sampler2D tAp,tAnm;":""} ${P?"":Oe+He+"varying vec3 vP,vN,vRel,vO; varying vec2 vU;"}
   void main(){ vec3 p=pos.xyz*uSc,n=nrm.xyz; ${D?`int id=gl_VertexID; int f0=int(uFr)%${l.frames},f1=(f0+1)%${l.frames}; float fk=fract(uFr); ivec2 a=ivec2(id%${h},id/${h}); p=mix(texelFetch(tAp,a+ivec2(0,f0*${d}),0).xyz,texelFetch(tAp,a+ivec2(0,f1*${d}),0).xyz,fk); n=normalize(mix(texelFetch(tAnm,a+ivec2(0,f0*${d}),0).xyz,texelFetch(tAnm,a+ivec2(0,f1*${d}),0).xyz,fk)*2.-1.004); { float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z); float a1=p.y*24.+p.x*7.-uWnd.x,a2=p.x*21.-p.y*13.+uWnd.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*uWnd.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*uWnd.y); } { float k=uFit*max(fn.w,0.); p=mix(p,fit,k*.94); n=normalize(mix(n,fn.xyz,k*.8)+vec3(1e-4)); }`:""} ${U?"p=tuck(p,n);":""} ${N?"p-=n*.013*smoothstep(.93,1.0,p.y);":""} mat4 M=uBn[int(ji.x)]*wt.x+uBn[int(ji.y)]*wt.y+uBn[int(ji.z)]*wt.z+uBn[int(ji.w)]*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${P?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=p; vP=w; vN=mat3(M)*n; vU=uv0; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,S=()=>{let P=[],D=[],N=[r.upperarm_L,r.upperarm_R,r.forearm_L,r.forearm_R],U=(ot,_t)=>{let W=e.mesh[ot],nt=i.get(W.pos),wt=i.get(W.nrm);for(let lt=0;lt<nt.length;lt+=4){let Lt=nt[lt+1]*W.sc;_t(nt[lt]*W.sc,Lt)&&(P.push(nt[lt]*W.sc,Lt,nt[lt+2]*W.sc),D.push(wt[lt]/127,wt[lt+1]/127,wt[lt+2]/127))}};U("tank",()=>!0),U("jeans",(ot,_t)=>_t>.74),U("skin",(ot,_t)=>_t<1.44&&Math.abs(ot)<.3);let k=e.mesh.shirt,q=i.get(k.ji),z=i.get(k.wt),K=q.length/4,J=new Float32Array(K*3),ct=new Float32Array(K);for(let ot=0;ot<K;ot++){for(let _t=0;_t<3;_t++)J[ot*3+_t]=p[ot*4+_t];for(let _t=0;_t<4;_t++)N.includes(q[ot*4+_t])&&(ct[ot]+=z[ot*4+_t]/255)}return uo(Float32Array.from(P),Float32Array.from(D),J,i.get(k.idx),ct)},E={skin:1,shirt:2,tank:2,jeans:2,hair:3,visor:4},_=`${ke} varying vec3 vO; varying vec2 vU; uniform sampler2D tB,tNm,tO; uniform float uTn; uniform vec4 uTA; uniform float uTS; uniform vec3 uTB,uTJ,uTH,uTX; ${Ol} ${Qr} 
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
    gl_FragColor=vec4(c,uMir>.5?1.:0.); }`;for(let P in e.mesh){let D=e.mesh[P],N=new Ge;for(let[J,ct,ot,_t]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["uv0","uv",2,!0],["ji","ji",4,!1],["wt","wt",4,!0]])N.setAttribute(J,new qt(i.get(D[ct]),ot,_t));if(N.setAttribute("position",N.attributes.pos),N.setIndex(new qt(i.get(D.idx),1)),P==="shirt"){let J=S();N.setAttribute("fit",new qt(J.fit,3)),N.setAttribute("fn",new qt(J.fn,4,!0))}let U=P==="shirt",k=t[P],q={...T,uSc:{value:D.sc},tB:{value:k.b},tNm:{value:k.n},tO:{value:k.o}},z=E[P]||0,K=new jt(N,Te({uniforms:q,defines:{KIND:z,CLOTH:U?1:0,LAY:["boots","extras","gloves","hair","helmet","jeans","shirt","skin","tank","visor"].indexOf(P)},vertexShader:y(!1,U,P==="tank",P==="skin"),fragmentShader:_,side:ee,...P==="visor"?{transparent:!0,depthWrite:!1,blending:Hn,blendSrc:gn,blendDst:Sn,blendSrcAlpha:er,blendDstAlpha:gn}:{}}));if(K.frustumCulled=!1,K.renderOrder=P==="visor"?8:0,K.userData.small="hair extras tank visor gloves".includes(P),o.add(K),P!=="visor"){let J=new jt(N,new De({side:ee,uniforms:{...T,uSc:q.uSc},vertexShader:y(!0,U,!1,P==="skin"),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}));J.frustumCulled=!1,c.add(J)}}let A=n.map(P=>bt(...P.p));return{g:o,sh:c,pal:a,uni:T,idx:r,P0:A,anim:l,wear:v}}var w1=new he,S1=new he,cf=bt(),px=bt(),ps=bt(),E1=new kt,T1=bt(1,1,1),lr=(i,t,e,n)=>{let s=i.idx[t],r=i.P0[s];i.pal[s].makeRotationFromQuaternion(e),cf.copy(r).negate().applyQuaternion(e).add(n),i.pal[s].setPosition(cf)};function lf(i,t,e,n,s,r,a,o,c=0){let l=i.P0[i.idx[t]],h=i.P0[i.idx[e]],d=i.P0[i.idx[n]],u=l.distanceTo(h),p=h.distanceTo(d);ps.subVectors(r,s);let g=Math.min(ps.length(),(u+p)*.999);ps.normalize();let x=(u*u-p*p+g*g)/(2*g),m=Math.sqrt(Math.max(0,u*u-x*x)),f=px.copy(a).addScaledVector(ps,-a.dot(ps)).normalize(),w=bt().copy(s).addScaledVector(ps,x).addScaledVector(f,m),b=bt().copy(s).addScaledVector(ps,g),M=new he().setFromUnitVectors(bt().subVectors(h,l).normalize(),bt().subVectors(w,s).normalize()),T=new he().setFromUnitVectors(bt().subVectors(d,h).normalize(),bt().subVectors(b,w).normalize());lr(i,t,M,s),lr(i,e,T,w),lr(i,n,c>0?o.clone().slerp(T,c):o,b)}function ff(i,t){let e=_=>i.P0[i.idx[_]],n=new he,s=e("hips").clone().add(bt(t.hang*.55,t.bob*.6+Math.sin(t.t*1.7)*.0015,t.tuck*.02)),r=t.atk,a=r?r.side:0,o=t.ap||0,c=r&&r.type==="kick",l=r?Vt(0,.26,o):0,h=r?Vt(.27,.42,o):0,d=r?1-Vt(.56,.96,o):0,u=l*(1-h),p=h*d,g=(t.hit||0)*(t.dir||0),x=new he().setFromEuler(new nn(-t.tuck*.16+t.bob*1.2+(c?.1*p:.12*l*d)+(t.hit||0)*.12,-t.hang*.35+a*(c?.1:1)*(.42*u-.46*p)+g*.35,-t.hang*1-a*(c?-.3:.34)*p+a*.1*u-g*.55));lr(i,"hips",new he().slerp(x,.35),s);let m=s.clone(),f="hips",w=["spine","chest","neck"],b=new he().slerp(x,.35),M=[.62,1,.8];w.forEach((_,A)=>{m=m.clone().add(bt().subVectors(e(_),e(f)).applyQuaternion(b)),b=new he().slerp(x,1).multiply(n.clone()),A===0&&(b=new he().slerp(x,.7)),A===2&&(b=new he().slerp(x,.6)),lr(i,_,b,m),f=_});let T=m.clone().add(bt().subVectors(e("head"),e("neck")).applyQuaternion(b)),v=new he().setFromEuler(new nn(.02+t.tuck*.05+Math.sin(t.t*23)*t.shk+(t.hit||0)*.2,t.look-a*.85*l*d+g*.5,-t.lean*-.62-g*.7,"YXZ"));lr(i,"head",v,T);let y=new he().slerp(x,1),S=i.idx.chest,E=i.pal[S];for(let _ of["L","R"]){let A=_==="L"?-1:1,P=e("upperarm_"+_).clone().applyMatrix4(E),D=bt(0,.96,-.47),N=bt(0,.91,.4147).normalize(),U=e("hand_"+_).clone().sub(D).applyAxisAngle(N,-t.bar).add(D),k=new he().setFromAxisAngle(N,-t.bar),q=bt().subVectors(e("forearm_"+_),e("upperarm_"+_).clone().add(e("hand_"+_)).multiplyScalar(.5)),z=0;if(r&&!c&&A===a){let _t=r.type==="swing",W=P.clone().add(_t?bt(A*.16,.26,.3):bt(A*.12,-.1,.24)),nt=P.clone().add(_t?bt(A*.52,-.06,-.2):bt(A*.55,.03,-.12));U.lerp(W,l*d).lerp(nt,h*d),_t&&(U.y+=.22*Math.sin(Math.PI*h)*d),q.lerp(bt(A*.6,_t?.1:-.7,.5),l*d),z=l*d}else g&&U.add(bt(0,0,0));lf(i,"upperarm_"+_,"forearm_"+_,"hand_"+_,P,U,q,k,z);let K=e("thigh_"+_).clone().applyMatrix4(i.pal[i.idx.hips]),J=bt().subVectors(e("shin_"+_),e("thigh_"+_).clone().add(e("foot_"+_)).multiplyScalar(.5));J.x+=A*Math.max(0,t.hang*A)*1.4;let ct=e("foot_"+_).clone(),ot=n;t.stop>.01&&A<0&&(ct.lerp(t.gp,t.stop),J.lerp(bt(-.25,.1,-.6),t.stop)),c&&A===a&&(ct.lerp(K.clone().add(bt(A*.26,-.16,-.34)),l*d).lerp(K.clone().add(bt(A*.66,-.1,-.16)),h*d),J.lerp(bt(A*.5,.8,-.6),l*d),ot=new he().setFromEuler(new nn(.35*l*d,-A*.5*h*d,A*1.1*h*d))),lf(i,"thigh_"+_,"shin_"+_,"foot_"+_,K,ct,J,ot)}for(let _ of i.pal)_.premultiply(t.M)}var mx="varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",gx="precision highp float; varying vec2 v; ",xo=class{constructor(t){this.r=t,this.cam=new Js,this.sc=new Gi;let e=new Ge;e.setAttribute("position",new Le([-1,-1,0,3,-1,0,-1,3,0],3)),this.q=new jt(e),this.q.frustumCulled=!1,this.sc.add(this.q);let n=()=>({value:null}),s=()=>({value:new Kt}),r=(a,o)=>new De({vertexShader:mx,fragmentShader:gx+a,uniforms:o,depthTest:!1,depthWrite:!1});this.mb=r(`uniform sampler2D tC; uniform highp sampler2D tD; uniform mat4 uIV,uPV; uniform vec2 uPx; uniform float uK,uCap,uLane; uniform vec3 uCp; float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
     void main(){ vec4 c=texture2D(tC,v); float z=texture2D(tD,v).r; vec4 w=uIV*vec4(v*2.-1.,z*2.-1.,1.); w/=w.w; vec4 p=uPV*vec4(w.xyz,1.); float ln=smoothstep(9.2,7.4,abs(w.x))*smoothstep(7.,2.,w.y)*uLane; vec2 vel=(v-(p.xy/p.w*.5+.5))*uK*c.a*mix(1.,w.y<-.09?.30:.06,ln); float l=length(vel/uPx); if(l<.8){ gl_FragColor=vec4(c.rgb,c.a); return; } vel*=min(1.,uCap/l); l=min(l,uCap); int nn=int(clamp(l*.55,6.,22.)); float j=hs(gl_FragCoord.xy)-.5; vec3 s=c.rgb; float n=1.; for(int i=1;i<=nn;i++){ float t=(float(i)-.5+j)/float(nn)-.5; vec4 q=texture2D(tC,v+vel*t); float k=mix(.0,1.,smoothstep(.2,.8,q.a)); s+=min(q.rgb,vec3(30.))*k; n+=k; } gl_FragColor=vec4(s/n,c.a); }`,{tC:n(),tD:n(),uIV:{value:new kt},uPV:{value:new kt},uPx:s(),uK:{value:1},uCap:{value:30},uLane:{value:1},uCp:{value:new V}}),this.dn=r("uniform sampler2D tC; uniform vec2 uPx; uniform float uF; vec3 s(vec2 o){ vec3 c=texture2D(tC,v+o*uPx).rgb; if(uF>.5){ c=min(c,vec3(40.)); float l=max(c.r,max(c.g,c.b)); c*=1./(1.+l*.06); } return c; } void main(){ vec3 a=s(vec2(-2.,-2.)),b=s(vec2(0.,-2.)),c=s(vec2(2.,-2.)),d=s(vec2(-2.,0.)),e=s(vec2(0.)),f=s(vec2(2.,0.)),g=s(vec2(-2.,2.)),h=s(vec2(0.,2.)),i=s(vec2(2.,2.)),j=s(vec2(-1.,-1.)),k=s(vec2(1.,-1.)),l=s(vec2(-1.,1.)),m=s(vec2(1.,1.)); gl_FragColor=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }",{tC:n(),uPx:s(),uF:{value:0}}),this.up=r("uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uW; void main(){ vec3 s=vec3(0.); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) s+=texture2D(tC,v+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y))); gl_FragColor=vec4(mix(texture2D(tB,v).rgb,s/16.,uW),1.); }",{tC:n(),tB:n(),uPx:s(),uW:{value:.6}}),this.ray=r("uniform sampler2D tC; uniform highp sampler2D tD; uniform vec2 uS,uA; uniform float uOn; float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 d=(uS-v); float j=hs(gl_FragCoord.xy); vec3 s=vec3(0.); float w=1.; for(int i=0;i<28;i++){ vec2 p=v+d*(float(i)+j)/28.*.92; if(p.x>1.||p.y>1.||p.x<0.||p.y<0.) { vec2 e=clamp(p,vec2(.002),vec2(.998)); p=e; } float z=step(.99995,texture2D(tD,p).r); float f=smoothstep(.62,0.,length((p-uS)*uA)); s+=min(texture2D(tC,p).rgb,vec3(5.))*z*f*w; w*=.972; } gl_FragColor=vec4(s/18.*uOn,1.); }",{tC:n(),tD:n(),uS:s(),uA:s(),uOn:{value:1}}),this.co=r(`uniform sampler2D tC,tB,tR,tDirt; uniform highp sampler2D tD; uniform vec2 uPx; uniform float uT,uExp,uRz,uA,uLane,uDy; float hs(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
     vec3 agx(vec3 x){ const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); x=A*max(x,0.); x=clamp((log2(max(x,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=x*x,x4=x2*x2; x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; float l=dot(x,vec3(.2126,.7152,.0722)); x=pow(max(x,0.),vec3(1.27)); x=l+(x-l)*1.0+(x-l)*.18; const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return clamp(I*x,0.,1.); }
     void main(){ vec2 d=v-.5; float am=texture2D(tC,v).a*step(texture2D(tD,v).r,.99999); vec2 dr=d*uRz*smoothstep(.0,1.,am); vec3 c=vec3(0.); float ww=0.; if(uRz*am>.002){ for(int i=0;i<9;i++){ float t=(float(i)+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))/9.; vec4 q=texture2D(tC,v-dr*t*smoothstep(uLane>.5?.34:.12,uLane>.5?.8:.7,length((d-vec2(0.,.14*uLane))*vec2(1.,.8)))); float k=.02+q.a; c+=q.rgb*k; ww+=k; } c/=ww; } else c=texture2D(tC,v).rgb;
       vec3 b=texture2D(tB,v).rgb; c=mix(c,b,.05)+b*.006; c+=texture2D(tR,v).rgb*vec3(1.,.62,.40)*.034; c*=uExp; c*=1.-dot(d,d)*mix(.62,.34,uLane); c=agx(c);
      if(uDy>.5){ float q=dot(c,vec3(.25,.65,.10)); c=clamp(q+(c-q)*1.14,0.,1.)*1.09; c=c/(1.+max(c-.93,0.)); } c=mix(c,c*c*(3.-2.*c),.22); vec3 sh=mix(vec3(.90,.99,1.12),vec3(1.,1.,1.01),uDy),hl=vec3(1.015,1.,.985); float l=dot(c,vec3(.3,.6,.1)); c*=mix(sh,hl,smoothstep(.15,.75,l)); c+=(hs(vec3(gl_FragCoord.xy,fract(uT)*61.))-.5)*.011*(1.-l*.6); gl_FragColor=vec4(c,dot(c,vec3(.299,.587,.114))); }`,{tC:n(),tB:n(),tR:n(),tD:n(),uPx:s(),uT:{value:0},uExp:{value:1},uRz:{value:0},uLane:{value:1},uDy:{value:0},uA:{value:1}}),this.fx=r("uniform sampler2D tC; uniform vec2 uPx; void main(){ vec4 m=texture2D(tC,v); float n=texture2D(tC,v+vec2(0.,uPx.y)).a,s=texture2D(tC,v-vec2(0.,uPx.y)).a,e=texture2D(tC,v+vec2(uPx.x,0.)).a,w=texture2D(tC,v-vec2(uPx.x,0.)).a; float mx=max(max(n,s),max(e,w)),mn=min(min(n,s),min(e,w)); mx=max(mx,m.a); mn=min(mn,m.a); vec3 c=m.rgb; if(mx-mn>max(.045,mx*.13)){ vec2 d=vec2(-(n-s),(e-w)); float k=max((n+s+e+w)*.03,.008); float r=1./(min(abs(d.x),abs(d.y))+k); d=clamp(d*r,vec2(-6.),vec2(6.))*uPx; vec3 a=.5*(texture2D(tC,v+d*(1./3.-.5)).rgb+texture2D(tC,v+d*(2./3.-.5)).rgb); vec4 q=.5*vec4(a,0.)+.25*(texture2D(tC,v-d*.5)+texture2D(tC,v+d*.5)); float l=dot(q.rgb,vec3(.299,.587,.114)); c=l<mn||l>mx?a:q.rgb; } else { vec3 a=texture2D(tC,v+vec2(uPx.x,0.)).rgb+texture2D(tC,v-vec2(uPx.x,0.)).rgb+texture2D(tC,v+vec2(0.,uPx.y)).rgb+texture2D(tC,v-vec2(0.,uPx.y)).rgb; c=max(c+(c*4.-a)*.09,0.); } gl_FragColor=vec4(c,1.); }",{tC:n(),uPx:s()}),this.pv=new kt,this.cur=new kt,this.first=!0,this.lv=6}size(t,e,n){this.W=t,this.H=e;for(let c of this.all||[])c.dispose();this.all=[];let s={type:Vn,minFilter:Ie,magFilter:Ie,depthBuffer:!1},r=(c,l,h={})=>{let d=new En(Math.max(1,c|0),Math.max(1,l|0),{...s,...h});return this.all.push(d),d};this.main=r(t,e,{samples:n,depthBuffer:!0}),this.main.depthTexture=new Ci(t,e,On),this.ref=r(t*.5,e*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:dn,samples:0}),this.a=r(t,e),this.b=[],this.c=[];let a=t/2,o=e/2;for(let c=0;c<this.lv;c++,a/=2,o/=2)this.b.push(r(a,o)),this.c.push(r(a,o));this.s=r(t/4,e/4),this.l=r(t,e,{type:Be}),this.first=!0}run(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}finish(t,e,n=null){let s=this.mb.uniforms,r=(d,u)=>d.value.set(1/u.width,1/u.height);this.cur.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.uIV.value.copy(this.cur).invert(),this.first&&(this.pv.copy(this.cur),this.first=!1),s.uPV.value.copy(this.pv),e.prev&&s.uPV.value.multiply(e.prev),s.tC.value=this.main.texture,s.tD.value=this.main.depthTexture,r(s.uPx,this.main),s.uK.value=e.blur,s.uLane.value=this.co.uniforms.uLane.value=e.lane?1:0,s.uCap.value=this.W*.021,this.run(this.mb,this.a),this.pv.copy(this.cur);let a=this.dn.uniforms,o=this.a;for(let d=0;d<this.lv;d++)a.tC.value=o.texture,r(a.uPx,o),a.uF.value=d?0:1,this.run(this.dn,this.b[d]),o=this.b[d];let c=this.up.uniforms;for(let d=this.lv-2;d>=0;d--)c.tC.value=o.texture,c.tB.value=this.b[d].texture,r(c.uPx,o),c.uW.value=.64,this.run(this.up,this.c[d]),o=this.c[d];let l=this.ray.uniforms;l.tC.value=this.b[0].texture,l.tD.value=this.main.depthTexture,l.uS.value.copy(e.sun),l.uA.value.set(this.W/this.H,1),l.uOn.value=e.sunOn,this.run(this.ray,this.s);let h=this.co.uniforms;h.tC.value=this.a.texture,h.tB.value=o.texture,h.tR.value=this.s.texture,h.tD.value=this.main.depthTexture,h.uT.value=e.t%97,h.uExp.value=e.exp,h.uDy.value=e.day?1:0,h.uRz.value=e.rad,this.run(this.co,this.l),this.fx.uniforms.tC.value=this.l.texture,r(this.fx.uniforms.uPx,this.l),this.run(this.fx,n)}};var xe=(i=0,t=0,e=0)=>new V(i,t,e),Xe=1/120,Gl=i=>cr(i)-.15,ni={l:-9.75,r:8.26},df={PEL:0,NECK:1,HEAD:2,SL:3,SR:4,EL:5,ER:6,HL:7,HR:8,HPL:9,HPR:10,KL:11,KR:12,FL:13,FR:14},li=15,pf=["hips","neck","head","upperarm_L","upperarm_R","forearm_L","forearm_R","hand_L","hand_R","thigh_L","thigh_R","shin_L","shin_R","foot_L","foot_R"],hr=()=>Array.from({length:li},()=>xe()),Vl=xe(0,.13,-.01),jr=[.13,.11,.165,.08,.08,.055,.055,.05,.05,.11,.11,.075,.075,.07,.07],ea=[.34,.34,.8,.6,.6,1.5,1.5,2.2,2.2,.6,.6,1.1,1.1,1.7,1.7],ur=ea.map(i=>1/i),ta=ur.reduce((i,t)=>i+t,0),$i=xe(),Wl=xe(),an=xe(),ms=xe(),gs=xe(),Ii=xe(),mf=xe(),Zi=new he,vx=new kt,Yi=xe();function gf(i,t,e,n,s,r){an.subVectors(t,i);let a=an.length()||.001,o=(e+n)*.99;a>o&&(t.copy(i).addScaledVector(an,o/a),a=o,an.subVectors(t,i)),an.divideScalar(a);let c=j((e*e-n*n+a*a)/(2*a),-e,e),l=Math.sqrt(Math.max(0,e*e-c*c));return mf.copy(s).addScaledVector(an,-s.dot(an)).normalize(),r.copy(i).addScaledVector(an,c).addScaledVector(mf,l)}var yo=class{constructor(t){this.R=t;let e=o=>t.P0[t.idx[o]],n=this.rest=pf.map((o,c)=>c===2?e(o).clone().add(Vl):e(o).clone()),s=(o,c)=>n[o].distanceTo(n[c]);this.L={torso:s(0,1),head:s(1,2),shW:n[df.SR].x,hipW:n[df.HPR].x,ua:s(3,5),fa:s(5,7),th:s(9,11),sh:s(11,13)};let r=[[0,1],[1,2],[1,3],[1,4],[3,4],[0,9],[0,10],[9,10],[3,9],[4,10],[3,10],[4,9],[3,5],[5,7],[4,6],[6,8],[9,11],[11,13],[10,12],[12,14]];this.sticks=r.map(([o,c])=>[o,c,s(o,c)]),this.apart=[[0,2,.66],[3,7,.22],[4,8,.22],[9,13,.36],[10,14,.36],[11,12,.17],[13,14,.15],[1,11,.36],[1,12,.36],[7,0,.2],[8,0,.2],[5,0,.3],[6,0,.3]],this.p=hr(),this.q=hr(),this.w=hr(),this.o=hr(),this.e=hr();let a=(o,c,l,h)=>{let d=hr(),u=this.L;d[1].set(0,u.torso,0),d[2].set(0,u.torso+u.head*.96,-.06);for(let p of[-1,1]){let g=p<0?0:1,x=d[3+g].set(p*u.shW,u.torso-.06,0),m=d[9+g].set(p*u.hipW,-.02,-.02);gf(x,d[7+g].set(...o[g]),u.ua,u.fa,Wl.set(p*.7,h,.7),d[5+g]),gf(m,d[13+g].set(...c[g]),u.th,u.sh,Wl.set(p*.25,.2,l),d[11+g])}return d};this.TUCK=a([[-.12,.62,-.3],[.14,.58,-.28]],[[-.15,-.4,-.14],[.16,-.52,-.06]],-1,-.4),this.SPRD=a([[-.46,.72,-.1],[.5,.22,-.08]],[[-.24,-.8,-.05],[.2,-.68,-.16]],-1,.1),this.LIMP=a([[-.42,.3,-.05],[.36,.12,-.1]],[[-.2,-.85,.02],[.17,-.76,-.08]],-1,-.2),this.f0=this.frames(this.rest).map(o=>o.clone().invert())}start(t,e,n){let s=this.R,r=xe();pf.forEach((a,o)=>{let c=s.idx[a];this.p[o].copy(s.P0[c]),o===2&&this.p[o].add(Vl),this.p[o].applyMatrix4(s.pal[c]),r.addScaledVector(this.p[o],ur[o]/ta)});for(let a=0;a<li;a++)an.subVectors(this.p[a],r),$i.crossVectors(e,an).add(t),this.q[a].copy(this.p[a]).addScaledVector($i,-Xe);for(let a=0;a<li;a++)this.o[a].copy(this.p[a]),this.e[a].copy(this.p[a]);this.gT=0,this.air=0,this.flip=n,this.speed=t.length(),this.v0=0,this.still=0}step(){let t=this.p,e=this.q,n=15*Xe*Xe,s=0,r=0,a=0,o=0,c=0;for(let g=0;g<li;g++){let x=ur[g]/ta;a+=(t[g].x-e[g].x)*x,o+=(t[g].y-e[g].y)*x,c+=(t[g].z-e[g].z)*x}let l=this.gT>0&&this.air<.06,h=1-(l?3.4:.5)*Xe,d=Math.hypot(a,c),u=d/Xe;l&&!this.v0&&(this.v0=u);let p=l?Math.min(d,Math.max(9,this.v0/2.7)*Xe*Xe)/(d||1):0;for(let g=0;g<li;g++){let x=t[g],m=e[g],f=a+(x.x-m.x-a)*h-a*p,w=o+(x.y-m.y-o)*h,b=c+(x.z-m.z-c)*h-c*p;m.copy(x),x.x+=f,x.y+=w-n,x.z+=b}{gs.subVectors(t[1],t[0]).normalize(),ms.subVectors(t[10],t[9]).add($i.subVectors(t[4],t[3])),ms.addScaledVector(gs,-ms.dot(gs)).normalize(),Ii.crossVectors(ms,gs);let g=Vt(0,.22,this.gT),x=l?Vt(5,1.2,u):0,m=Ft(Ft(.075,.05,g),.012,x),f=this.flip,w=0,b=0,M=0;for(let T=2;T<li;T++){let v=f>0||T<3?T:T%2?T+1:T-1,y=this.TUCK[v],S=this.SPRD[v],E=this.LIMP[v],_=T<3?1:f,A=Ft(Ft(y.x,S.x,g),E.x,x)*_,P=Ft(Ft(y.y,S.y,g),E.y,x),D=Ft(Ft(y.z,S.z,g),E.z,x);Yi.copy(t[0]).addScaledVector(ms,A).addScaledVector(gs,P).addScaledVector(Ii,D).sub(t[T]).multiplyScalar(m);let N=Yi.length();N>.03&&Yi.multiplyScalar(.03/N),t[T].add(Yi),e[T].addScaledVector(Yi,.72),w+=Yi.x*.28*ur[T],b+=Yi.y*.28*ur[T],M+=Yi.z*.28*ur[T]}w/=ta,b/=ta,M/=ta;for(let T=0;T<li;T++)e[T].x+=w,e[T].y+=b,e[T].z+=M}for(let g=0;g<6;g++){let x=(m,f,w,b)=>{let M=t[m],T=t[f],v=T.x-M.x,y=T.y-M.y,S=T.z-M.z,E=Math.sqrt(v*v+y*y+S*S)||.001;if(b&&E>=w)return;let _=(E-w)/E/(ea[m]+ea[f]),A=_*ea[m],P=_*ea[f];M.x+=v*A,M.y+=y*A,M.z+=S*A,T.x-=v*P,T.y-=y*P,T.z-=S*P};for(let[m,f,w]of this.sticks)x(m,f,w);for(let[m,f,w]of this.apart)x(m,f,w,!0);if(g===2||g===5)for(let m=0;m<li;m++){let f=t[m],w=e[m];f.x>ni.r-jr[m]?(f.x=ni.r-jr[m],w.x<f.x&&(w.x=f.x+(f.x-w.x)*.2)):f.x<ni.l+jr[m]&&(f.x=ni.l+jr[m],w.x>f.x&&(w.x=f.x+(f.x-w.x)*.2));let b=f.y-Gl(f.x)-jr[m];if(b>=0||(b<-.1&&f.y-Gl(f.x)>-.12,f.y-=b,g<5))continue;r++;let M=f.x-w.x,T=f.z-w.z,v=Math.min(0,f.y-w.y+b);v<-.03&&m<3&&(s=Math.max(s,-v/Xe));let y=Math.hypot(M,T),S=y>0?Math.max(0,1-(3*Xe*Xe+Math.max(0,-v)*.25)/y):0,E=m<2?-v*.1:0;w.x=f.x-M*S,w.y=f.y-E,w.z=f.z-T*S}}gs.subVectors(t[1],t[0]),ms.subVectors(t[10],t[9]),Ii.crossVectors(gs,ms).normalize();for(let[g,x,m,f]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let w=t[g],b=t[x],M=t[m];an.addVectors(w,M).multiplyScalar(.5);let T=((b.x-an.x)*Ii.x+(b.y-an.y)*Ii.y+(b.z-an.z)*Ii.z)*f;if(T<.02){let v=(.02-T)*.5*f;b.addScaledVector(Ii,v),w.addScaledVector(Ii,-v*.5),M.addScaledVector(Ii,-v*.5)}}{let g=this.e,x=this.o,m=g[0].x,f=g[0].y,w=g[0].z;for(let b=li-1;b>=0;b--){x[b].copy(g[b]);let M=b?.3:1;g[b].set(t[0].x+Ft(g[b].x-m,t[b].x-t[0].x,M),t[0].y+Ft(g[b].y-f,t[b].y-t[0].y,M),t[0].z+Ft(g[b].z-w,t[b].z-t[0].z,M))}}return r>1?(this.gT+=Xe,this.air=0):this.air+=Xe,this.speed=u,this.still=u<1&&l?this.still+Xe:0,s}shove(t,e,n,s){this.p[s].x+=t*n,this.p[s].z+=e*n}frames(t){let e=[],n=(c,l)=>{let h=c.clone().normalize(),d=l.clone().addScaledVector(h,-l.dot(h)).normalize(),u=xe().crossVectors(d,h);return new he().setFromRotationMatrix(vx.makeBasis(d,h,u))},s=(c,l)=>xe().subVectors(t[l],t[c]),r=s(0,1),a=s(9,10).normalize(),o=s(3,4).normalize();e[0]=n(r,a),e[1]=n(r,o),e[2]=n(s(1,2),o);for(let[c,l,h,d,u]of[[3,5,7,o,3],[4,6,8,o,5],[9,11,13,a,7],[10,12,14,a,9]]){let p=s(c,l),g=s(l,h),x=xe().crossVectors(p,g).multiplyScalar((u>5,1)),m=p.length()*g.length();x.divideScalar(m||1),this.sg||(this.tmp=1);let f=(this.sgn||={})[u]||=x.dot(d)<0?-1:1,w=x.multiplyScalar(f).addScaledVector(d,.18);e[u]=n(p,w),e[u+1]=n(g,w)}return e}place(t=1){let e=this.R,n=this.w;for(let p=0;p<li;p++)n[p].lerpVectors(this.o[p],this.e[p],t);let s=this.frames(n),r=p=>Zi.copy(s[p]).multiply(this.f0[p]).clone(),a=(p,g,x)=>{let m=e.idx[p];e.pal[m].makeRotationFromQuaternion(g),$i.copy(e.P0[m]).negate().applyQuaternion(g).add(x),e.pal[m].setPosition($i)},o=p=>e.P0[e.idx[p]],c=r(0),l=r(1),h=c.clone().slerp(l,.5);a("hips",c,n[0]);let d=n[0].clone().add(xe().subVectors(o("spine"),o("hips")).applyQuaternion(c));a("spine",h,d),d.add(xe().subVectors(o("chest"),o("spine")).applyQuaternion(h)),a("chest",l,d),a("neck",l.clone().slerp(r(2),.5),n[1]);let u=r(2);a("head",u,n[2].clone().sub(Vl.clone().applyQuaternion(u))),[["L",3,5,7,3],["R",4,6,8,5]].forEach(([p,g,x,m,f])=>{a("upperarm_"+p,r(f),n[g]);let w=r(f+1);a("forearm_"+p,w,n[x]),a("hand_"+p,w,n[m])}),[["L",9,11,13,7],["R",10,12,14,9]].forEach(([p,g,x,m,f])=>{a("thigh_"+p,r(f),n[g]);let w=r(f+1);a("shin_"+p,w,n[x]),a("foot_"+p,w,n[m])})}},bo=[];for(let i of[-.74,.7])for(let t=0;t<8;t++){let e=t/8*Math.PI*2;bo.push([0,.318+Math.sin(e)*.316,i+Math.cos(e)*.316,.75])}for(let i of[-1,1])bo.push([i*.43,1.02,-.4,.5],[i*.3,.36,.12,.45],[i*.2,.86,-.2,.5],[i*.16,.8,.55,.5],[i*.27,.42,.75,.45],[i*.19,.55,-.6,.5]);bo.push([0,.9,.86,.5],[0,.92,-.74,.5],[0,1.18,-.4,.5]);var _o=class{constructor(){this.p=xe(),this.q=new he,this.v=xe(),this.w=xe(),this.op=xe(),this.oq=new he,this.C=xe(0,.52,0),this.I=xe(1/.3,1/.34,1/.13)}start(t,e,n){t.decompose(this.p,this.q,$i),this.p.add($i.copy(this.C).applyQuaternion(this.q)),this.v.copy(e),this.w.copy(n),this.spin=1,this.op.copy(this.p),this.oq.copy(this.q)}inv(t,e){return Zi.copy(this.q).invert(),e.copy(t).applyQuaternion(Zi).multiply(this.I).applyQuaternion(this.q)}step(){let t=xe(),e=xe(0,1,0),n=xe(),s=xe(),r=xe();this.op.copy(this.p),this.oq.copy(this.q),this.v.y-=15*Xe;let a=0,o=0;for(let h=0;h<3;h++)for(let[d,u,p,g]of bo){t.set(d,u,p).sub(this.C).applyQuaternion(this.q);let x=this.p.x+t.x,m=this.p.y+t.y,f=(b,M)=>{r.crossVectors(this.w,t).add(this.v);let T=r.dot(b);if(T>0&&M<.02)return;let v=(P,D)=>(n.crossVectors(t,P),this.inv(n,s),1+Wl.crossVectors(s,t).dot(P)),y=(P,D)=>{this.v.addScaledVector(P,D),n.crossVectors(t,P),this.inv(n,s),this.w.addScaledVector(s,D)},S=T<-1.2?.16:0,E=Math.max(0,(-(1+S)*T+Math.min(M,.05)*14)/v(b));h===0&&(a=Math.max(a,-T)),y(b,E),r.crossVectors(this.w,t).add(this.v);let _=r.addScaledVector(b,-r.dot(b)).clone(),A=_.length();if(A>.02){_.divideScalar(-A);let P=Math.min(g*E,A/v(_));y(_,P),o=Math.max(o,A)}},w=Gl(x);m<w&&f(e,w-m),x>ni.r?f(an.set(-1,0,0).clone(),x-ni.r):x<ni.l&&f(an.set(1,0,0).clone(),ni.l-x)}this.p.addScaledVector(this.v,Xe),this.w.multiplyScalar(1-.5*Xe);let c=this.w.length();c>14&&this.w.multiplyScalar(14/c);let l=this.w;return Zi.set(l.x*Xe/2,l.y*Xe/2,l.z*Xe/2,0).multiply(this.q),this.q.set(this.q.x+Zi.x,this.q.y+Zi.y,this.q.z+Zi.z,this.q.w+Zi.w).normalize(),this.rub=xx(this.rub||0,o,.12),a}mat(t,e=1){let n=this.iq||=new he,s=this.ip||=xe();return n.copy(this.oq).slerp(this.q,e),s.lerpVectors(this.op,this.p,e),t.makeRotationFromQuaternion(n).setPosition($i.copy(this.C).negate().applyQuaternion(n).add(s))}},xx=(i,t,e)=>i+(t-i)*e;var vf=24.5*Math.PI/180,ql=bt(0,Math.cos(vf),Math.sin(vf)),Xl=bt(0,.32,.7),xf=i=>i<0?-1:1,vs=1/120,na=class{constructor(t,e,n,s,r){this.w=t,this.b=e,this.R=n,this.P=s,this.at=r,this.M=new kt,this.B=new kt,this.Bi=new kt,this.gp=bt(),this.pos=bt(),this.com=bt(),this.who=bt(),this.wk=0,this.fa=0,this.fade=0,this.fx=null,this.look=0,this.lh=this.lg=-1,this.up=0}machine(t){let e=this.b,n=this.w,s=this.wk,r=_=>e.at(_,s?1:t),a=-(r("s")-n.Z),o=r("d"),c=s?0:1-Vt(.5,3,e.v),l=r("lean")-.075*c,h=this.M,d=this.P,u=this.at;if(s)this.wreck.mat(h,this.fa/vs),this.pos.set(h.elements[12],-.15,h.elements[14]);else{let _=Math.atan((r("hf")-r("hr"))/1.44),A=r("pitch")+_;h.makeRotationFromQuaternion(new he().setFromEuler(new nn(0,-r("yaw"),0)).multiply(new he().setFromEuler(new nn(A,0,-l,"ZXY"))));let P=r("pitch")<0,D=bt(0,0,P?-.74:.7).applyMatrix4(h);h.setPosition(o,-.158-D.y+r(P?"hf":"hr")+Math.abs(Math.sin(l))*.03,a),this.pos.set(o,-.15+r("hr"),a),this.com.set(r("y"),0,a)}let p=r("cf"),g=r("cr"),x=(g-p)/1.44,m=(_,A)=>_.multiply(new kt().makeTranslation(A.x,A.y,A.z)),f=this.B.multiplyMatrices(h,new kt().makeRotationX(x).setPosition(0,-(g+(p-g)*.486),0)),w=r("bar"),b=-r("spin");d[0].copy(f);let M=m(f.clone(),u[1]).multiply(new kt().makeRotationAxis(ql,-w));d[1].copy(M);let T=m(M.clone(),ql.clone().multiplyScalar(p/ql.y));d[2].copy(T),d[3].copy(m(T.clone(),u[3].clone().sub(u[1]))).multiply(new kt().makeRotationX(b));let v=Xl.clone();v.y+=g;let y=Math.atan2(v.y-u[5].y,v.z-u[5].z)-Math.atan2(Xl.y-u[5].y,Xl.z-u[5].z);d[5].copy(m(f.clone(),u[5])).multiply(new kt().makeRotationX(-y)),d[6].copy(d[5]).multiply(new kt().makeTranslation(-u[5].x,-u[5].y,-u[5].z)),d[4].copy(m(f.clone(),v)).multiply(new kt().makeRotationX(b*.99));let S=this.fx,E=S&&S.atk;ff(this.R,{M:f,hang:r("hang"),lean:l,bob:(e.cfV+e.crV)*-.018,tuck:E?r("tuck")*.5:r("tuck"),bar:w,look:j(-l*.34-e.r*.25,-.42,.42)+this.look,t:n.t+(S?S.i*3.1:0),shk:Vt(20,60,e.v)*.004+e.jolt*.05,atk:E,ap:E?j(E.p+(t-1)*vs/E.dur,0,1):0,hit:S?Math.exp(-S.hitT*5)*Vt(-.02,.05,S.hitT):0,dir:S?S.hitDir:0,wpn:S&&S.wpn,stop:c,gp:c>.01?this.gp.set(o-.37,-.15+r("hr")+.1,a+.1).applyMatrix4(this.Bi.copy(f).invert()):null}),s&&(this.body.place(this.fa/vs),this.who.copy(this.body.w[0])),this.x=o,this.z=a,this.lean=l,this.spin=b,this.hr=r("hr"),this.yaw=r("yaw"),this.psi=r("psi")}loose(){let t=this.b,e=t.down,n=this.M;this.wreck||=new _o,this.body||=new yo(this.R),this.wk=1,this.fa=0;let s=-e.vs,r=e.u,a=e.n[0],o=-e.n[1],c=Math.sign(t.lean)||Math.sign(a)||1,l=bt(e.vx,0,s);if(e.why==="slide"||e.why==="loop")this.wreck.start(n,l.clone(),bt(e.why==="loop"?xf(t.pitch)*3:0,-t.r-t.beta*4,-c*3.2)),this.body.start(bt(e.vx*.98-c*.4,.2,s*.97),bt(-.4,-t.r,-c*2.4),c);else if(e.why==="ko"){let h=xf(a);this.wreck.start(n,bt(e.vx+h*.5,.1,s*.99),bt(0,-h*.5,-h*1.7)),this.body.start(bt(e.vx+h*(1.4+r*.25),1.2,s*.955),bt(-.8,0,-h*2.6),h)}else{let h=Math.abs(o),d=bt(e.vx+a*r*1.13,j(r*.05,.3,2.2)*h,s+o*r*1.13);this.wreck.start(n,d,bt(-j(r*.2,.5,5)*h,-Math.sign(a||.5)*(1-h)*2.5-(this.w.t*7%1-.5)*2*h,-Math.sign(a||c)*-(1-h)*3-c*h)),this.body.start(bt(e.vx+a*r*.45*(1-h),.8+j(r*.09,0,2.8)*(.35+.65*h),s+o*r*.22),bt(-j(r*.22,.8,4.6)*h-.3,0,-Math.sign(a||c)*(1-h)*2.2),c)}}tumble(t){let e=this.b,n=e.down;this.wk||this.loose();{let s=ho(this.w.Z-this.wreck.p.z);ni.l=s[0]-.4,ni.r=s[1]+.3}for(this.fa+=Math.min(t,.1);this.fa>=vs;){this.fa-=vs;let s=this.wreck,r=s.step();this.block(s);let a=this.body.step();this.bump(this.body),r>2.2&&n.t-this.lh>.12&&(this.lh=n.t,e.ev.push({type:"clank",u:r})),a>2&&n.t-this.lg>.15&&(this.lg=n.t,e.ev.push({type:"thud",u:a}))}e.v=this.wreck.v.length(),e.rub=this.wreck.rub||0}get lying(){let t=this.b.down;return t&&t.t>1.6&&(this.b.v<.6&&this.body?.still>.7||t.t>5.6)}stand(t,e,n){let s=this.b,r=s.feel;this.wk=0,this.lh=this.lg=-1,s.reset(t,e,n),s.feel=r,s.ev.push({type:"up"})}rebase(t){if(this.wk)for(let e of[this.wreck.p,this.wreck.op,...this.body.p,...this.body.q,...this.body.o,...this.body.e])e.z+=t}near(t,e,n,s,r){let a=this.w.Z-e,o=(a%240+240)%240,c=(l,h)=>{let d=l.live?1:l.c,u=l.live?0:l.n,p=t-l.x;if(Math.abs(h)>l.R+s||Math.abs(p)>l.R+s||n>l.h)return;let g=p*d-h*u,x=p*u+h*d,m=g-j(g,-l.a,l.a),f=x-j(x,-l.b,l.b),w=Math.hypot(m,f),b;if(!(w>s)){if(w<1e-4){let M=l.a-Math.abs(g),T=l.b-Math.abs(x);M<T?(m=g<0?-1:1,f=0,b=M+s):(m=0,f=x<0?-1:1,b=T+s)}else m/=w,f/=w,b=s-w;r(m*d+f*u,-(-m*u+f*d),b,l,l.h-n)}};if(Math.abs(t)>5)for(let l of this.w.solids(a)){let h=o-l.s;h>120?h-=240:h<-120&&(h+=240),c(l,h)}for(let l of this.b.live)c(l,a-l.s)}block(t){let e=bt(0,0,1).applyQuaternion(t.q);for(let n of[-.65,0,.65]){let s=t.p.x+e.x*n,r=t.p.z+e.z*n;this.near(s,r,t.p.y+e.y*n-.2,.36,(a,o,c,l)=>{t.p.x+=a*c,t.p.z+=o*c;let h=t.v.x*a+(t.v.z+(l.vs||0))*o;h<0&&(t.v.x-=a*h*1.2,t.v.z-=o*h*1.2,t.v.multiplyScalar(.96),t.w.y+=(a*e.z-o*e.x)*n*-h*.8)})}}bump(t){for(let e=0;e<15;e++){let n=t.p[e],s=t.q[e];this.near(n.x,n.z,n.y,.09,(r,a,o,c,l)=>{let h=n.y-s.y;if(l<.3&&l<o+.12&&h<.02){let p=Math.min(l,.03);n.y+=p,s.y=n.y-Math.max(h,0);let g=.02;s.x+=(n.x-s.x)*g,s.z+=(n.z+(c.vs||0)*vs-s.z)*g;return}let d=Math.min(o,.035);n.x+=r*d,n.z+=a*d,s.x+=r*d,s.z+=a*d;let u=(n.x-s.x)*r+(n.z-s.z+(c.vs||0)*vs)*a;u<0&&(s.x+=r*u,s.z+=a*u)})}}};var Yl=80,ia=16,yx=["boots","extras","gloves","hair","helmet","jeans","shirt","skin","tank","visor"],xs=i=>{let t=new ie(i);return[t.r,t.g,t.b]},bf="uniform highp sampler2D tT; attribute float iR; vec4 tb(int c){ return texelFetch(tT,ivec2(c,int(iR+.5)),0); } mat4 m4(int k){ vec4 a=tb(k*3),b=tb(k*3+1),c=tb(k*3+2); return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.); }",Mf="vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);",yf=i=>`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; ${bf} ${i?"":Oe+He+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM,vBr,vPl; flat varying vec3 vPa,vPb;"} void main(){ int id=int(pos.w+.5); mat4 M=m4(id/32); vec3 o=pos.xyz*uSc; vec3 w=(M*vec4(o,1.)).xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":`vO=o; vP=w; vN=mat3(M)*nrm.xyz; vU=uv0/4096.; vC=col; vM=float(id%32); vPa=tb(77).rgb; vPl=tb(77).a; vPb=tb(78).rgb; vBr=tb(73).a; ${Mf}`} }`,_f=i=>`attribute vec4 pos,nrm,ji,wt,fn; attribute vec3 fit; ${fo} attribute vec2 uv0; uniform float uSc; ${bf} ${i?"":Oe+He+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; flat varying int vL; flat varying vec4 vA,vB; flat varying vec3 vJ,vH,vX; flat varying float vSt;"}
 void main(){ int l=int(pos.w+.5); vec3 p=pos.xyz*uSc,n=nrm.xyz; if(l==6){ vec4 q=tb(79); float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z),a1=p.y*24.+p.x*7.-q.x,a2=p.x*21.-p.y*13.+q.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*q.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*q.y); } if(l==6){ float k=tb(76).a*max(fn.w,0.); p=mix(p,fit,k*.94); n=normalize(mix(n,fn.xyz,k*.8)+vec3(1e-4)); } if(l==7) p=tuck(p,n); if(l==8) p-=n*.013*smoothstep(.93,1.0,p.y); { float bk=tb(75).a; if(l==6||l==8) p+=n*bk*(.45+.75*exp(-(p.y-1.06)*(p.y-1.06)*22.)); else if(l==5) p+=n*bk*.55*smoothstep(.45,.85,p.y); else if(l==7) p+=n*bk*.25; }
  mat4 M=m4(7+int(ji.x))*wt.x+m4(7+int(ji.y))*wt.y; if(wt.z>0.) M+=m4(7+int(ji.z))*wt.z; if(wt.w>0.) M+=m4(7+int(ji.w))*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${i?"gl_Position=l==9?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);":`vO=p; vP=w; vN=mat3(M)*n; vU=uv0/4096.; vL=l; vA=tb(72); vB=tb(73); vJ=tb(74).rgb; vSt=tb(74).a; vH=tb(75).rgb; vX=tb(76).rgb; ${Mf}`} }`,_x=`${ke} varying vec3 vO; varying vec2 vU; flat varying int vL; flat varying vec4 vA,vB; flat varying vec3 vJ,vH,vX; flat varying float vSt; uniform highp sampler2DArray tB,tNm,tO; ${Qr} ${Ol}
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int l=vL; vec3 q=vec3(vU,float(l)); vec4 b4=texture(tB,q); if(l==3&&b4.a<.42) discard; vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; vec3 Ng=N; N=tbn(N,vU,(texture(tNm,q).rg*2.-1.)*vec2(1.,1.)); vec3 o=texture(tO,q).rgb,base=b4.rgb; float r=clamp(o.g,.06,1.),me=o.b,ao=o.r,lm=dot(base,vec3(.35,.5,.15));
  if(l==6){ ao=.45+.55*ao; base=shirt(vA.rgb,vB.rgb,vSt,vO); }
  else if(l==5) base=vJ*clamp(lm*17.,.25,2.4);
  else if(l==4){ float sat=(base.r-base.b)/max(base.r,.02); float red=smoothstep(.62,.85,sat)*step(.03,base.r); float cr=smoothstep(.12,.30,lm)*(1.-red); base=mix(base,vH*(lm/.52),cr); base=mix(base,vX*(base.r/.22),red); }
  else if(l==7) base*=vA.a; else if(l==0) base*=mix(vec3(1.),vX*2.,.25);
  float nv=max(dot(N,V),.03); vec3 E=irr(vP,N)*ao; float vis=sunAt(vP),nl=dot(N,uSunD),S=vis*shBike(vP+Ng*.008,.0035); vec3 R=reflect(-V,N);
  if(l==9){ float F=.05+.95*pow(1.-nv,5.); vec3 c=vec3(.010,.009,.012)*(E*2.+.3)+probe(vP,R,.05)*F*1.15+uSunE*3.14159*sunSpec(N,V,vec3(.04),.10,max(nl,0.))*S; gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); return; }
  vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me),D; if(l==7){ vec3 wr=vec3(.42,.17,.09),sc=clamp((vec3(nl)+wr)/((1.+wr)*(1.+wr)),0.,1.); D=uSunE*vis*sc*mix(vec3(S/max(vis,.01)),vec3(1.),vec3(.18,.05,.02)); f0=vec3(.028); r=max(r*1.15,.44); } else if(l==5||l==6||l==8) D=uSunE*(S*max(nl,0.)+vis*max(-nl,0.)*.35*vec3(.9,.8,.6)*float(l==6)); else D=uSunE*S*max(nl,0.);
  vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.); vec3 c=dc*(E+D+tailL(vP,N)*.5)+probe(vP,R,r)*(f0*eb.x+eb.y)*so+uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),max(nl,0.))*S; if(l==5||l==6||l==8) c+=base*(E*.9+uSunE*vis*.5*max(dot(-V,uSunD),0.))*pow(1.-nv,3.5)*.9;
  gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); }`;async function wf(i,t,e,n,s=512){let r=Object.keys(i.h).filter(T=>T.startsWith("kit_")).map(T=>T.slice(4)),a=new Float32Array(Yl*ia*4),o=new Tn(a,Yl,ia,be,pn);o.minFilter=o.magFilter=Fe,o.needsUpdate=!0;let c=async T=>{let v=[];for(let y of yx)v.push(await rr(await n(`r_${y}_${T}.webp`),s,s));return v},l=Pi(await c("b"),{srgb:!0,an:4}),h=Pi(await c("n"),{an:4}),d=Pi(await c("o"),{an:2}),u=new Me,p=new Me,g=[],x={tT:{value:o},uC:{value:t.map(T=>new se(...T.c,T.r))},uQ:{value:t.map(T=>new se(T.m,T.cc,0,0))},uE:{value:t.map(T=>new V(...T.e))},tHeat:{value:e.heat},tLea:{value:e.leather},tScr:{value:e.screen},tPla:{value:e.plate},tTyr:{value:e.tyre}},m={tT:{value:o},tB:{value:l},tNm:{value:h},tO:{value:d}};u.matrixAutoUpdate=p.matrixAutoUpdate=!1;let f=T=>{let v=i.get(T.pos),y=i.get(T.nrm),S=i.get(T.ji),E=i.get(T.wt),_=i.get(T.idx),A=v.length/4,P=[],D=[],N=[],U=new Int32Array(A).fill(-1);for(let ot=0;ot<A;ot++){let _t=v[ot*4+3],W=v[ot*4]*T.sc,nt=v[ot*4+1]*T.sc,wt=v[ot*4+2]*T.sc;_t===6?(U[ot]=N.length,N.push(ot)):(_t===8||_t===5&&nt>.74||_t===7&&nt<1.44&&Math.abs(W)<.3)&&(P.push(W,nt,wt),D.push(y[ot*4]/127,y[ot*4+1]/127,y[ot*4+2]/127))}let k=new Float32Array(N.length*3),q=new Float32Array(N.length);N.forEach((ot,_t)=>{for(let W=0;W<3;W++)k[_t*3+W]=v[ot*4+W]*T.sc;for(let W=0;W<4;W++)[5,6,8,9].includes(S[ot*4+W])&&(q[_t]+=E[ot*4+W]/255)});let z=[];for(let ot=0;ot<_.length;ot+=3)U[_[ot]]>=0&&z.push(U[_[ot]],U[_[ot+1]],U[_[ot+2]]);let K=uo(Float32Array.from(P),Float32Array.from(D),k,z,q),J=new Float32Array(A*3),ct=new Int8Array(A*4);return N.forEach((ot,_t)=>{for(let W=0;W<3;W++)J[ot*3+W]=K.fit[_t*3+W];for(let W=0;W<4;W++)ct[ot*4+W]=K.fn[_t*4+W]}),{fit:J,fn:ct}};for(let T=0;T<3;T++){let v=new Ze(new Float32Array(ia),1);v.setUsage(vn);let y=[],S=[];for(let E of["bike","rider",...r.map(_=>"kit_"+_)]){let _=i.h[E].l[T],A=E[0]==="k",P=E!=="rider",D=A?new Ze(new Float32Array(ia),1):v;D.setUsage(vn);let N=new mn,U=[["pos",4,!1],["nrm",4,!0],["col",4,!0],["uv",2,!1]];if(_.ji&&U.push(["ji",4,!1],["wt",4,!0]),_.ji){let K=f(_,T);N.setAttribute("fit",new qt(K.fit,3)),N.setAttribute("fn",new qt(K.fn,4,!0))}for(let[K,J,ct]of U)N.setAttribute(K==="uv"?"uv0":K,new qt(i.get(_[K]),J,ct));N.setAttribute("position",N.attributes.pos),N.setAttribute("iR",D),N.setIndex(new qt(i.get(_.idx),1)),N.instanceCount=0;let k=[],q={...P?x:m,uSc:{value:_.sc}},z=(K,J)=>{let ct=new jt(N,K);ct.frustumCulled=!1,ct.matrixAutoUpdate=!1,J.add(ct),(A?k:y).push(ct)};z(Te({uniforms:q,defines:{GANG:1},vertexShader:(P?yf:_f)(0),fragmentShader:P?Hl(t):_x,side:ee}),u),T&&z(new De({side:ee,uniforms:{...Ot,...q},vertexShader:(P?yf:_f)(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),p),A&&S.push({iR:D,ms:k,n:0})}g.push({iR:v,ms:y,kt:S,n:0})}return{group:u,sh:p,look:T=>({sd:xs(T.shirt[0]),sl:xs(T.shirt[1]),st:T.shirt[2]||0,j:xs(T.jeans),h:xs(T.helmet),x:xs(T.accent),p:xs(T.paint),p2:xs(T.paint2),k:T.skin||1,kit:Math.max(0,r.indexOf(T.kit)),bk:T.bulk||0}),write:(T,v)=>{T.slice(0,ia).forEach((y,S)=>{y.row=S;let E=S*Yl*4,_=N=>{let U=N.elements;for(let k=0;k<3;k++)a[E++]=U[k],a[E++]=U[4+k],a[E++]=U[8+k],a[E++]=U[12+k]};for(let N of y.P)_(N);for(let N of y.R.pal)_(N);let A=y.col,P=bx(y.b.v/45),D=(N,U)=>{a[E++]=N[0],a[E++]=N[1],a[E++]=N[2],a[E++]=U};D(A.sd,A.k),D(A.sl,y.b.brk),D(A.j,A.st),D(A.h,A.bk||0),D(A.x,y.flat||0),D(A.p,A.pl||0),D(A.p2,0),a[E++]=(v+S*2.7)*(9+13*P),a[E++]=P}),o.needsUpdate=!0},fill:(T,v)=>{for(let y of g){y.n=0;for(let S of y.kt)S.n=0}for(let y of T){if(y.off||y.ds>420||y.row===void 0)continue;let S=v(y);if(S<0)continue;let E=g[S];E.iR.array[E.n++]=y.row;let _=E.kt[y.col.kit];_&&(_.iR.array[_.n++]=y.row)}for(let y of g){y.iR.needsUpdate=!0;for(let S of y.ms)S.geometry.instanceCount=y.n,S.visible=y.n>0;for(let S of y.kt){S.n&&(S.iR.needsUpdate=!0);for(let E of S.ms)E.geometry.instanceCount=S.n,E.visible=S.n>0}}}}}var bx=i=>i<0?0:i>1?1:i;var Sf=90,Zl=1152,$l=["ravi","mani","devi","anu","kiran"],Mo=i=>{let t=new ie(i);return[t.r,t.g,t.b]},Ef=(i,t,e)=>i<t?t:i>e?e:i,Tf=i=>`attribute vec4 iA,iB,iC,iD; attribute vec2 uv0; attribute vec4 mt; uniform highp sampler2D tV,tK; uniform float uUs,uTime; float hz(vec3 q){ return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453); } ${i?"":Oe+He+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec3 vT; flat varying vec4 vC,vD; flat varying float vSk; flat varying int vM;"}
 void main(){ int v=gl_VertexID; ivec2 b=ivec2((v%128)*9,v/128+int(iB.x+.5)); int f0=int(iB.y)%32,f1=(f0+1)%32,r=int(iB.z+.5); float u=fract(iB.y);
  vec4 a=mix(texelFetch(tK,ivec2(0,r+f0),0),texelFetch(tK,ivec2(0,r+f1),0),u),e=mix(texelFetch(tK,ivec2(1,r+f0),0),texelFetch(tK,ivec2(1,r+f1),0),u),c=mix(texelFetch(tK,ivec2(2,r+f0),0),texelFetch(tK,ivec2(2,r+f1),0),u);
  vec4 t0=texelFetch(tV,b,0),t1=texelFetch(tV,b+ivec2(1,0),0),t2=texelFetch(tV,b+ivec2(2,0),0),t3=texelFetch(tV,b+ivec2(3,0),0),t4=texelFetch(tV,b+ivec2(4,0),0),t5=texelFetch(tV,b+ivec2(5,0),0),t6=texelFetch(tV,b+ivec2(6,0),0),t7=texelFetch(tV,b+ivec2(7,0),0),t8=texelFetch(tV,b+ivec2(8,0),0);
  vec3 p=t0.xyz+t1.xyz*a.x+t2.xyz*a.y+t3.xyz*a.z+t4.xyz*a.w+t5.xyz*e.x+t6.xyz*e.y+t7.xyz*e.z+t8.xyz*e.w; p*=mod(iB.w,10.); { int hm=int(mt.x+.5); if((hm==9||hm==10)&&mod(iB.w,100.)<9.) p=vec3(0.,1.2,0.); if(hm==4){ vec3 q=floor(p*vec3(70.,45.,70.)); p+=normalize(p-vec3(0.,1.52,-.02)+1e-4)*(.004+.011*hz(q)); } } mat3 T=mat3(1.); if(iB.w>90.){ // nobody stands still: weight goes from foot to foot, shoulders turn, heads look round
   float ph=iC.w*61.,t=uTime*.24+ph,y=p.y,si=sin(t*1.7)+.5*sin(t*2.9+1.),an=.20*sin(t*1.3+2.)*smoothstep(.72,1.35,y)+.95*sin(t*2.1)*sin(t*1.37+.6)*smoothstep(1.36,1.46,y); float ca=cos(an),sa=sin(an); T=mat3(ca,0.,-sa,0.,1.,0.,sa,0.,ca); p=T*p; p.x+=.030*si*smoothstep(0.,1.,y); p.z+=.012*sin(t*2.3+ph)*smoothstep(.2,1.4,y); p.y-=.004*si*si*smoothstep(.3,.9,y); } float C=cos(iA.w),S=sin(iA.w),cr=cos(iD.w),sr=sin(iD.w); mat3 Y=mat3(C,0.,-S,0.,1.,0.,S,0.,C)*mat3(cr,sr,0.,-sr,cr,0.,0.,0.,1.); vec3 w=Y*p+iA.xyz;
  ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vec3 n=T*(vec3(t0.w,t1.w,t2.w)+vec3(t3.w,t4.w,t5.w)*c.x+vec3(t6.w,t7.w,t8.w)*c.y); vO=p; vP=w; vN=Y*n; vU=uv0*uUs; vT=mt.yzw/255.; vT*=vT; vM=int(mt.x+.5); vC=iC; vD=iD; vSk=fract(iC.w*7.13); vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,Mx=`${ke} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec3 vT; flat varying vec4 vC,vD; flat varying float vSk; flat varying int vM; ${$e}
 float h2(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); } float ln(float x,float w){ float f=max(fwidth(x),.0001); return smoothstep(w+f,w-f*.3,abs(fract(x)-.5))*clamp(1.4-f*2.,0.,1.); }
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int m=vM; vec3 N=normalize(vN),V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(dot(N,V)<-.12) N=-N; vec3 base; float r=.86,k=vC.w,sh=0.,wr=0.; vec2 q=vU;
  if(m==1){ base=vC.rgb; float t=k*5.; if(t<1.2) base*=.96+.04*sin(q.y*900.); else if(t<2.2){ base=mix(base,vD.rgb*.6+base*.15,max(ln(q.x*26.,.10),ln(q.y*26.,.10))*.75); } else if(t<3.) base=mix(base,vec3(.8),ln(q.x*34.,.14)*.7); else if(t<3.9){ vec2 g=q*24.,i=floor(g); g=fract(g)-.5+(vec2(h2(i),h2(i+7.))-.5)*.4; base=mix(base,mix(vD.rgb,vec3(.85,.78,.6),step(.5,h2(i+3.))),smoothstep(.20,.13,length(g))*step(.25,h2(i+9.))); } sh=.35; }
  else if(m==2){ base=vD.rgb; if(k>.5){ vec2 g=q*17.,i=floor(g); g=fract(g+vec2(mod(i.y,2.)*.5,0.))-.5; base=mix(base,vC.rgb*.5+vec3(.40,.24,.05),smoothstep(.16,.09,length(g))*.75); } sh=.35; }
  else if(m==3){ base=mix(vD.rgb,vec3(.78,.74,.66),.72); sh=.3; }
  else if(m==0){ base=mix(vec3(.46,.255,.155),vec3(.20,.095,.052),vSk); base*=.90+.2*n2(vO.xy*60.+vO.z*40.); r=.68; wr=1.; }
  else if(m==4){ float g=step(.88,fract(k*17.7)),a=atan(vO.x,vO.z+.09),st=n2(vec2(a*34.,vO.y*22.))*.55+n2(vec2(a*90.,vO.y*30.))*.45; if(st<.27&&N.y<.40&&n2(vec2(a*60.,vO.y*9.))>.60) discard; base=mix(vec3(.016,.012,.011)*(.45+1.2*st),mix(vec3(.03),vec3(.30,.29,.28),smoothstep(.34,.70,st)),g); N=normalize(N+(vec3(st-.5,0.,n2(vec2(a*70.,vO.y*14.))-.5))*.9); r=.60; }
  else if(m==7){ base=vec3(.78,.50,.16); r=.28; } else if(m==9){ base=vC.rgb*.8+.03; r=.22; } else if(m==10){ base=vec3(.02); r=.08; } else if(m==5){ base=vec3(1.); r=.12; } else base=vec3(1.);
  if(sh>.0){ float w=n2(vec2(vU.x*26.,vU.y*5.)+k*40.); base*=.90+.18*w; N=normalize(N+vec3(dFdx(w),0.,dFdy(w))*.6); } base*=vT; float ao=mix(.62,1.,smoothstep(-.1,.75,vP.y))*mix(.72,1.,smoothstep(-.9,.5,N.y+.35)),nv=max(dot(N,V),.03),nl=dot(N,uSunD),S=sunAt(vP+N*.05+uSunD*.10); vec3 E=irr(vP,N)*ao,D; if(wr>.5){ vec3 w=vec3(.42,.17,.09); D=uSunE*S*clamp((vec3(nl)+w)/((1.+w)*(1.+w)),0.,1.); } else D=uSunE*(S*max(nl,0.)+S*max(-nl,0.)*.22*sh);
  float me=m==7?1.:0.; vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me),R=reflect(-V,N); vec2 eb=envB(r,nv); vec3 c=dc*(E+D+tailL(vP,N)*.5)+probe(vP,R,r)*(f0*eb.x+eb.y)*ao+uSunE*3.14159*sunSpec(N,V,f0,max(r,.12),max(nl,0.))*S+dc*E*sh*pow(1.-nv,3.)*1.2;
  gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`,wo=["#f2efe6","#7fa6c9","#c9d6b8","#d9a441","#b5482f","#4f7a5a","#8c8fae","#e6c9a8","#2f4f73","#d8d2e6","#a83e52","#e2dcc8"],Af=["#2b2f38","#4a3f35","#6b6457","#28384a","#1d1f22","#5a5f66"],Kl=["#b3123f","#e0671a","#0c6b5e","#5a1f86","#d99a12","#124f8c","#a81a6b","#2f7a34","#c43a2c"],wx=["#e8b22a","#1f5c4a","#7a1236","#273a7a","#efe6d0","#c2410c"],Sx=["#f4f1e6","#efe8d2","#3b6ea8","#8a2d2d","#4c7a4c"];function Ex(i,t,e,n,s){let r=t*7177+Ht.k.length*131+17,a=()=>(r=r*16807%2147483647)/2147483647,o=w=>w[a()*w.length|0],c=[],l=i.Z5[n].obs,h=Ht.r.lim(e+1);for(let w=0;w<4;w++)a();let d=(w,b,M)=>{let T=(w%240+240)%240;for(let v of l){let y=Math.min(Math.abs(v.s-T),240-Math.abs(v.s-T));if(y<v.R+M&&Math.hypot(y,v.x-b)<Math.max(v.a,v.b)+M+.1)return!1}return!0},u=(w,b,M,T,v,y={})=>{let S=w==="devi"||w==="anu";c.push({who:w,clip:b,s:M,x:T,yaw:v,ph:a()*32,k:S?a():a()*.5,sz:.955+a()*.085,c1:Mo(o(w==="devi"?wx:w==="anu"?Kl.concat(wo):wo)),c2:Mo(o(w==="mani"?Sx:S?Kl:Af)),...y})},p=["ravi","mani","kiran"],g=["ravi","mani","devi","anu","kiran","ravi","devi"],x={ravi:["talk","hips"],mani:["back"],devi:["talk"],anu:["phone"],kiran:["phone"]},m=w=>w<0?-Math.PI/2:Math.PI/2,f={0:[30,15],1:[6,5],2:[1,2],3:[2,2],4:[34,30]}[n];for(let w of[-1,1]){let b=f[w<0?0:1],M=n===3||n===2?6.05:6.35,T=(w<0?-h[0]:h[1])-.42;if(!(T<M))for(let v=0;v<b;v++){let y=a();for(let S=0;S<40;S++){let E=e+(v+a())/b*240,_=w*(M+a()*(T-M));if(y<.5){let A=o(g),P=Math.max(4.5,8+a()*14-S*.4),D=1;for(let N=0;N<=P;N+=1)if(!d(E+N,_,.42)){D=0;break}if(!D)continue;if(u(A,"walk",E,_,0,{len:P}),a()<.35&&d(E,_+w*.62,.4)){let N=c[c.length-1];u(o(g),"walk",E,_+w*.62*(Math.abs(_)+.7<T?1:-1),0,{len:P,ph:N.ph+9,tw:N})}}else if(y<.78){if(!d(E,_,.5)||!d(E+.95,_,.5))continue;let A=a()*.5-.25;u(o(g),0,E,_,A),u(o(g),0,E+.92,_+.1,Math.PI+A),a()<.4&&d(E+.4,_-w*.8,.4)&&u(o(g),0,E+.45,_+(Math.abs(_)+1.1<T?w*.82:-w*.8),Math.abs(_)+1.1<T?m(-w)+Math.PI*0:m(w))}else{if(!d(E,_,.45))continue;u(o(g),0,E,_,m(w)+a()*1.2-.6,{w:1})}break}}}for(let w of l)if(/^(stall|cart)/.test(w.k)){let b=w.x<0?-1:1,M=Math.abs(w.a*w.c)+Math.abs(w.b*w.n),T=w.x+b*(M+.34),v=e+w.s;if(Math.abs(T)<9.75&&u(o(["ravi","mani","devi","mani"]),0,v+a()*.6-.3,T,m(b)),a()<.6){let y=w.x-b*(M+.38);Math.abs(y)>6.1&&u(o(g),0,v+a()-.5,y,m(-b))}}if(s)for(let[w,b]of s)for(let M of[-1,1])for(let T=Math.max(w,e);T<Math.min(b,e+240);T+=.85+a()*1.1)for(let v=0;v<2;v++){if(a()<(v?.55:.2))continue;let y=M*(6.45+v*.75+a()*.35);Math.abs(y)>(M<0?-h[0]:h[1])-.3||!d(T,y,.35)||u(o(g),0,T+v*.4,y,m(M)+a()*.7-.35,{w:1,cr:1})}for(let w of c)w.clip||(w.clip=o(x[w.who]));return c}function Rf(i){let t=i.h.f,e=32,n=new Me,s=new Me,r={};n.matrixAutoUpdate=s.matrixAutoUpdate=!1;let a=(d,u,p)=>{let g=new Tn(d,u,p,be,pn);return g.minFilter=g.magFilter=Fe,g.generateMipmaps=!1,g.needsUpdate=!0,g};for(let d of $l){let u=t[d],p=Math.ceil(u.n/128),g=new Float32Array(Zl*p*u.c.length*4),x=new Float32Array(3*e*u.c.length*4),m={};u.c.forEach((v,y)=>{m[v.n]={row:y*p,k:y*e,sp:v.sp};let S=(_,A,P,D)=>{for(let N=0;N<u.n;N++){let U=((y*p+(N>>7))*Zl+(N&127)*9)*4;if(D)for(let k=0;k<3;k++)g[U+(A+k)*4+3]=_[N*3+k]*P;else for(let k=0;k<3;k++)g[U+A*4+k]=_[N*3+k]*P}};S(i.get(v.m),0,v.ms/32767),v.s.forEach((_,A)=>{let P=i.get(_);S(P,A+1,1/(P instanceof Int16Array?32767:127))}),S(i.get(v.nm),0,1/127,1),v.ns.forEach((_,A)=>S(i.get(_),3+A*3,1/127,1));let E=i.get(v.co);for(let _=0;_<e;_++)for(let A=0;A<10;A++)x[(y*e+_)*12+A]=E[_*10+A]*v.cs[A]/32767});let f=new qt(i.get(u.uv),2),w=new qt(i.get(u.mt),4),b={tV:{value:a(g,Zl,p*u.c.length)},tK:{value:a(x,3,e*u.c.length)},uUs:{value:u.us}},M=Te({uniforms:b,vertexShader:Tf(0),fragmentShader:Mx,side:ee}),T=new De({uniforms:{...Ot,...b},vertexShader:Tf(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",side:ee});r[d]={clips:m,l:u.l.map((v,y)=>{let S=new mn,E={};S.setAttribute("uv0",f),S.setAttribute("mt",w),S.setAttribute("position",w);for(let P of["iA","iB","iC","iD"]){let D=E[P]=new Ze(new Float32Array(Sf*4),4);D.setUsage(vn),S.setAttribute(P,D)}S.setIndex(new qt(i.get(v.i),1)),S.instanceCount=0;let _=new jt(S,M),A=y?new jt(S,T):null;for(let P of[_,A])P&&(P.frustumCulled=!1,P.matrixAutoUpdate=!1);return n.add(_),A&&s.add(A),{g:S,ia:E,x:_,y:A,n:0}})}}let o=new Map,c="";return{group:n,sh:s,list:(d,u)=>{let p=Ht.r,g=Ht.k;g!==c&&(o.clear(),c=g);let x=d.cam.position.z,m=d.Z-x,f=[],w=Math.max(0,Math.floor((m-14)/240)),b=Math.min(p.cells-1,Math.floor((m+u)/240)),M=d.sim;for(let v=w;v<=b;v++){let y=o.get(v);y||o.set(v,y=Ex(d,v,v*240,p.zone(v*240+1),[[p.start-34,p.start+62],[p.end-72,p.end+34]])),o.size>8&&o.delete(o.keys().next().value);for(let S of y){if(S.s-m>u||S.s-m<-36||d.q<1&&S.cr&&S.ph<15)continue;let E=S.s,_=S.x,A=S.yaw,P=0,D=r[S.who].clips[S.clip];if(S.len){let U=D.sp*S.sz,k=(d.t+S.ph*3)*U/S.len,q=k%2,z=S.tw||S,K=z===S?q:(d.t+z.ph*3)*U/S.len%2,J=z===S?q:K;E+=S.len*(J<1?J:2-J),A=J<1?0:Math.PI;let ct=Math.min(J,Math.abs(J-1),2-J)*S.len;ct<.3&&(A+=(J<.5||J>1.5?1:-1)*(1-ct/.3)*1.55*(J<1&&J>.5||J>1.5?-1:1)),P=1}else if(S.w){let U=Math.atan2(_-M.y,M.s+3-E)-S.yaw;U-=Math.round(U/6.2832)*6.2832;let k=Ef(1.6-Math.abs(M.s-E)/40,0,1);S.hy=(S.hy||0)+(Ef(U,-.95,.95)*k-(S.hy||0))*.06,A+=S.hy}let N=E-M.s;if(Math.abs(M.y)>5.3&&Math.sign(M.y)===Math.sign(_)&&N>-3&&N<26?S.dg=Math.min(1,(S.dg||0)+.07):S.dg&&(S.dg=Math.max(0,S.dg-.01)),S.dg){let U=p.lim(E),k=_<0?U[0]-.1:U[1]+.15;_+=(k-_)*S.dg}f.push({p:S,who:S.who,cl:D,f:P?(d.t+S.ph)*32/1.08:d.t*32/4+S.ph,x:_,y:0,z:d.Z-E,yaw:A,sz:S.sz,roll:0,c1:S.c1,c2:S.c2,k:S.k,st:!P})}}for(let v of d.act){let y=Tx[v.k];if(!(!y||v.y===void 0))for(let[S,E,_,A,P,D]of y){if(D&&v.ph%1>D)continue;let N=v.rd||={},U=N[E]||={k:v.ph*13.7%1*(S==="devi"?1:.5),a:wo[(v.ph*97|0)%wo.length],b:(S==="devi"?Kl:Af)[(v.ph*61|0)%6]},k=Math.cos(v.yaw),q=Math.sin(v.yaw);U.c1||=Mo(U.a),U.c2||=Mo(U.b),f.push({who:S,cl:r[S].clips[E],f:d.t*8+v.ph*9,x:v.x+k*_+q*P,y:v.y+A+(v.heave||0),z:v.z-q*_+k*P,yaw:v.yaw,sz:E==="drive"?.94:1,roll:v.roll||0,c1:U.c1,c2:U.c2,k:U.k,hat:E==="scoot"})}}let T=d.cam.position;for(let v of f)v.d=Math.hypot(v.x-T.x,v.z-T.z);return f},fill:(d,u)=>{for(let p of $l)for(let g of r[p].l)g.n=0;for(let p of d){let g=u(p);if(g<0)continue;let x=r[p.who].l[g],m=x.n;m>=Sf||(x.n++,x.ia.iA.setXYZW(m,p.x,p.y,p.z,p.yaw),x.ia.iB.setXYZW(m,p.cl.row,(p.f%32+32)%32,p.cl.k,p.sz+(p.hat?10:0)+(p.st?100:0)),x.ia.iC.setXYZW(m,...p.c1,p.k),x.ia.iD.setXYZW(m,...p.c2,p.roll))}for(let p of $l)for(let g of r[p].l)if(g.g.instanceCount=g.n,g.x.visible=g.n>0,g.y&&(g.y.visible=g.n>0),g.n)for(let x in g.ia)g.ia[x].needsUpdate=!0},K:r}}var Tx={scoot:[["kiran","scoot",0,.82,.22],["devi","ride",0,.86,.62,.4]],auto:[["ravi","drive",0,.78,-.22]]};var Cf=420,Ax=0,sa=1,ra=2,Eo=3,te=Math.random,To=(i,t,e)=>i<t?t:i>e?e:i,Rx=`attribute vec2 q; attribute vec4 iA,iB,iC,iD; ${Oe} ${He} varying vec2 vQ; varying vec3 vP,vRel,vN; flat varying vec4 vC; flat varying float vK,vS;
 void main(){ vec3 w; vN=vec3(0.,1.,0.); if(iB.z<.5||iB.z>2.5){ vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),T=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float c=cos(iB.y),s=sin(iB.y); vec2 p=mat2(c,s,-s,c)*q*iA.w; w=iA.xyz+R*p.x+T*p.y; }
  else if(iB.z<1.5){ float a=iB.y,b=iD.x; vec3 X=vec3(cos(a),0.,sin(a)),Z=vec3(-sin(a),0.,cos(a)); vec3 Y=Z*cos(b)+vec3(0.,sin(b),0.); vN=normalize(cross(Y,X)); vec2 p=q*iA.w; w=iA.xyz+X*p.x*.42+Y*p.y+vec3(0.,p.x*p.x/iA.w*.5,0.); }
  else { vec3 d=iD.xyz; vec3 e=iA.xyz-cameraPosition; vec3 X=normalize(cross(d,e)+vec3(1e-4)); w=iA.xyz+d*q.y*.0085+X*q.x*iA.w; }
  vQ=q; vP=w; vC=iC; vK=iB.z; vS=iB.w; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,Cx=`${ke} varying vec2 vQ; varying vec3 vP,vRel,vN; flat varying vec4 vC; flat varying float vK,vS; ${$e}
 float h1(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
 void main(){ float a; vec3 c; if(vK>1.5&&vK<2.5){ float w=exp(-vQ.x*vQ.x*5.)*smoothstep(1.,.2,abs(vQ.y)); c=mix(vec3(1.,.36,.06),vec3(1.,.85,.55),vC.a)*9.*vC.a*w; gl_FragColor=vec4(c,0.); return; }
  if(vK>.5&&vK<1.5){ float w=sqrt(max(1.-vQ.y*vQ.y,0.))*(1.-.35*vQ.y); if(abs(vQ.x)>w) discard; vec3 V=-normalize(vRel),n=dot(vN,V)<0.?-vN:vN; float nl=dot(n,uSunD); vec3 b=vC.rgb*(1.-.35*smoothstep(.10,.0,abs(vQ.x)))*(.8+.4*ns(vQ*3.+vS*9.)); float S=sunAt(vP+vec3(0.,.04,0.)); c=b*(irr(vP,n)+uSunE*S*(max(nl,0.)+.35*max(-nl,0.))); gl_FragColor=vec4(fogged(c,vRel,vP.y)*vC.a,vC.a); return; }
  float r=length(vQ),n=ns(vQ*1.7+vS*31.)*.6+ns(vQ*3.9+vS*17.)*.4; a=smoothstep(1.,.15,r+(n-.5)*.75)*vC.a; if(a<.003) discard; a*=smoothstep(-.16,.02,vP.y)*.7+.3; float S=sunAt(vP); vec3 V=normalize(vRel); float ph=.6+1.6*pow(max(dot(V,uSunD),0.),6.); c=vC.rgb*(irr(vP,vec3(0.,1.,0.))*.85+uSunE*S*.55*ph)+vC.rgb*tailL(vP,-V)*.6; gl_FragColor=vec4(fogged(c,vRel,vP.y)*a,a); }`,Ao={0:["#c2247c","#8f7a1e","#5f6b22","#d9b54a","#ece6d4"],1:["#7a6a24","#5d6a20","#94803a"],2:["#8c5a24","#6f7a2a","#a4713a"],3:["#d8d2c0"],4:["#e8a01c","#d9541c","#c2247c","#ece6d4","#e8c81c"]},Px=i=>{let t=new ie(i);return[t.r,t.g,t.b]};for(let i in Ao)Ao[i]=Ao[i].map(Px);function Pf(){let i=new mn,t={};i.setAttribute("q",new Le([-1,-1,1,-1,1,1,-1,1],2)),i.setAttribute("position",i.attributes.q),i.setIndex([0,1,2,0,2,3]);for(let u of["iA","iB","iC","iD"])t[u]=new Ze(new Float32Array(Cf*4),4),t[u].setUsage(vn),i.setAttribute(u,t[u]);i.instanceCount=0,i.boundingSphere=new Ri(new V,1e6);let e=new jt(i,Te({vertexShader:Rx,fragmentShader:Cx,transparent:!0,depthWrite:!1,side:ee,blending:Hn,blendSrc:gn,blendDst:Sn}));e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.renderOrder=9;let n=[],s=new Map,r=0,a="",o=u=>{if(n.length>=Cf){let p=n.findIndex(g=>g.k!==sa);if(p<0)return;n.splice(p,1)}n.push({t:0,r:te()*6.28,vr:0,sd:te(),vx:0,vy:0,vs:0,gr:0,b:0,vb:0,...u})},c=(u,p,g,x,m,f,w,b,M)=>{for(let T=0;T<f;T++)o({k:Ax,s:u+(te()-.5)*.3,x:p+(te()-.5)*.25,y:g+te()*.1,vs:x*(.25+te()*.3),vx:(te()-.5)*1.2,vy:.3+te()*.8,z:w*(.7+te()*.6),gr:1.3,c:m,a:b,life:M*(.7+te()*.6),vr:(te()-.5)*1.5})},l=(u,p)=>{let g=u.sim,x=Ht.r;Ht.k!==a&&(a=Ht.k,n.length=0,r=0),p=Math.min(p,.05);let m=!!u.H.pre,f=u.Z-u.cam.position.z;(r<f||r>f+400)&&(r=f-5);let w=f+(u.q<1?45:80);for(;r<w;){r+=.7+te()*2.4;let v=x.zone(r),y=Ao[v];if(v===3&&te()<.7)continue;let S=te()<.55,E=S?(te()<.5?-1:1)*(4.4+te()*1.25):(te()-.5)*10;o({k:sa,s:r,x:E,y:-.137,z:.05+te()*.06,c:y[te()*y.length|0],a:1,life:1e9,rest:1,b:te()*.25})}let b=[];for(let v of[u.me,...u.gangL])!v.off&&v.b&&b.push(v);for(let v of b){let y=v.b,S=y.s-f;if(S>110||S<-8)continue;let E=h(S),_=s.get(v)||0;if(y.down){let z=v.who&&v.wk?1:0,K=y.down,J=Math.max(0,K.vs??20)*Math.exp(-K.t*1.4);if(z&&J>3&&K.t<2.2){_+=p*J*1.6*E;let ct=u.Z-v.pos.z;for(;_>1;)if(_--,te()<.45)for(let ot=0;ot<2;ot++)o({k:ra,s:ct+(te()-.5),x:v.pos.x+(te()-.5)*.5,y:-.1,vs:J*(.5+te()*.5),vx:(te()-.5)*5,vy:1+te()*3,z:.006,life:.25+te()*.35,a:1,c:[1,1,1]});else c(ct,v.pos.x,-.08,J*.4,m?[.42,.41,.39]:[.24,.22,.22],1,.16,.22,.9)}s.set(v,_);continue}let A=y.v,P=Math.abs(y.y)>5.6&&(x.zone(y.s)===1||x.zone(y.s)===2)?1:0,D=To((Math.abs(y.beta)-.07)*6,0,1)+To((y.lock||0)*(A>6?1:0),0,1),N=m?0:d(6,34,A)*.9,U=A<3||y.air?0:P*A*1.1+D*26+N*16+(Math.abs(y.y)>5.6?A*.25:0);_+=U*p*E;let k=y.s-.72,q=0;for(;_>1&&q++<6;)_--,P?c(k,y.y,-.1,A*.7,x.zone(y.s)===2?[.42,.23,.13]:[.44,.35,.24],1,.2,.34,1.1):D>.15&&te()<D?c(k,y.y,-.1,A*.5,m?[.55,.55,.57]:[.34,.34,.36],1,.15,.22,.9):N&&o({k:Eo,s:k,x:y.y+(te()-.5)*.12,y:-.1,vs:A*(.55+te()*.25),vx:(te()-.5)*1.3,vy:.8+te()*1.6,z:.07+te()*.07,gr:1.1,c:[.3,.31,.34],a:.1*N,life:.35+te()*.3});s.set(v,_>6?0:_)}let M=b.filter(v=>!v.b.down&&v.b.v>7).map(v=>[v.b.s,v.b.y,v.b.v]);for(let v of u.act)v.s!==void 0&&Math.abs(v.vs)>5&&M.push([v.s,v.x,v.vs,v.hw]);for(let v=n.length-1;v>=0;v--){let y=n[v];if(y.t+=p,y.t>y.life||y.s<f-4){n.splice(v,1);continue}if(y.k===sa){for(let[S,E,_,A]of M){let P=(S-y.s)*Math.sign(_),D=y.x-E;if(P>-.4&&P<2.4&&Math.abs(D)<1.5+(A||0)&&y.kt!==S){let N=(1-Math.abs(D)/(1.7+(A||0)))*Math.min(1,Math.abs(_)/40);N>.06&&(y.rest||y.y<.4)&&(y.rest=0,y.vy=N*(1.6+te()*3.2),y.vx+=Math.sign(D||te()-.5)*N*(1+te()*2.4),y.vs+=_*N*(.16+te()*.22),y.vb=(te()-.5)*26,y.vr=(te()-.5)*14)}}if(!y.rest){let S=Math.exp(-2.4*p);y.vx=y.vx*S+Math.sin(y.t*7+y.sd*20)*p*5,y.vs*=S,y.vy=y.vy*Math.exp(-1.6*p)-3.4*p,y.y+=y.vy*p,y.b+=y.vb*p,y.r+=y.vr*p,y.y<-.137&&(y.y=-.137,y.vy=0,y.vb=0,y.vr=0,y.b=y.sd*.25,y.vx*=.8,y.vs*=.8,Math.abs(y.vs)+Math.abs(y.vx)<.3&&(y.rest=1,y.vs=y.vx=0))}}else if(y.k===ra)y.vy-=9.8*p,y.y<-.14&&y.vy<0&&(y.vy*=-.4,y.vs*=.7),y.y+=y.vy*p;else{let S=Math.exp(-(y.k===Eo?2.6:1.9)*p);y.vs*=S,y.vx*=S,y.vy=y.vy*S-(y.k===Eo?2.2:0)*p,y.y+=y.vy*p,y.z+=y.gr*p*(y.k===Eo?.7:1),y.r+=y.vr*p}y.s+=y.vs*p,y.x+=y.vx*p}let T=0;for(let v of n){let y=v.t/v.life,S=v.k===sa?1:v.k===ra?1-y:v.a*Math.min(1,y*9)*(1-y)*(1-y);t.iA.setXYZW(T,v.x,v.y,u.Z-v.s,v.k===sa||v.k===ra?v.z:Math.min(v.z,2.2)),t.iB.setXYZW(T,0,v.r,v.k,v.sd),t.iC.setXYZW(T,...v.c,S),t.iD.setXYZW(T,v.k===ra?v.vx:v.b,v.vy,-v.vs,0),T++}i.instanceCount=T,e.visible=T>0;for(let v in t)t[v].needsUpdate=!0},h=u=>To(1.4-u/80,.15,1),d=(u,p,g)=>(g=To((g-u)/(p-u),0,1),g*g*(3-2*g));return{mesh:e,step:l,L:n}}var Ro=["paint","paint2","black","rubber","chrome","steel","glass","head","tail","ind","cloth","sign","canvas","dark","inside","cargo","lamp","rim"],If=24,Jl={paint:[1,1,1,.42,0,1],paint2:[1,1,1,.42,0,1],black:[.018,.018,.019,.55,0,0],rubber:[.013,.013,.013,.82,0,0],chrome:[.72,.71,.69,.16,1,0],steel:[.36,.35,.34,.42,1,0],glass:[.01,.012,.012,.04,0,0],head:[.9,.9,.88,.12,.6,1],tail:[.38,.012,.01,.16,0,1],ind:[.62,.2,.015,.18,0,1],cloth:[1,1,1,.88,0,0],sign:[1,1,1,.5,0,.5],canvas:[.03,.031,.034,.62,0,0],dark:[.008,.008,.008,.9,0,0],inside:[1,1,1,.7,0,0],cargo:[1,1,1,.8,0,0],lamp:[1,.85,.6,.4,0,0],rim:[.46,.46,.47,.34,1,0]},Ql=i=>`attribute vec4 pos,nrm,col,iA,iB,iC,iD; attribute vec2 uv0; uniform float uSc; uniform vec3 uW[8]; ${i?"":Oe+He+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2;"}
 void main(){ int id=int(pos.w+.5),m=id%32,g=id/32; vec3 p=pos.xyz*uSc,n=nrm.xyz; if(g>0&&g<9){ vec3 w=uW[g-1]; float a=-iB.y*.29/w.z,c=cos(a),s=sin(a); mat3 R=mat3(1.,0.,0.,0.,c,s,0.,-s,c); if(w.y>0.){ float q=-iB.x,cc=cos(q),ss=sin(q); R=mat3(cc,0.,-ss,0.,1.,0.,ss,0.,cc)*R; } p=R*p+vec3(w.x,w.z,-w.y); n=R*n; } else { vec3 o=vec3(0.,.42,0.); vec3 q=p-o; float cp=cos(iB.w),sp=sin(iB.w),cr=cos(iC.w),sr=sin(iC.w); mat3 R=mat3(1.,0.,0.,0.,cp,sp,0.,-sp,cp)*mat3(cr,sr,0.,-sr,cr,0.,0.,0.,1.); p=R*q+o; p.y+=iD.w; n=R*n; }
  float c=cos(iA.w),s=sin(iA.w); mat3 Y=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=Y*p+iA.xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=pos.xyz*uSc; vP=w; vN=Y*n; vU=uv0; vC=col; vI=iB; vT=iC; vT2=iD.xyz; vM=m; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,Lf=`${ke} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2; uniform vec4 uC[${Ro.length}]; uniform vec2 uQ[${Ro.length}]; uniform sampler2D tAt; ${$e}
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
  gl_FragColor=vec4(fogged(c+em,vRel,vP.y),1.); }`;function Df(i,t){let e={uC:{value:Ro.map(o=>new se(...Jl[o].slice(0,4)))},uQ:{value:Ro.map(o=>new Kt(Jl[o][4],Jl[o][5]))},tAt:{value:t}},n={},s=new Me,r=new Me;s.matrixAutoUpdate=r.matrixAutoUpdate=!1;for(let o in i.h.v){let c=i.h.v[o],l=Array.from({length:8},(d,u)=>new V(...c.w[u]||[0,0,1])),h=n[o]={l:[],w:c.w};c.l.forEach((d,u)=>{let p={};for(let T of["iA","iB","iC","iD"])p[T]=new Ze(new Float32Array(If*4),4),p[T].setUsage(vn);let g={pos:[d.pos,4,!1],nrm:[d.nrm,4,!0],uv0:[d.uv,2,!0],col:[d.col,4,!0]},x={};for(let T in g)x[T]=new qt(i.get(g[T][0]),g[T][1],g[T][2]);let m=T=>{let v=i.get(T);if(!v.length)return null;let y=new mn;for(let S in x)y.setAttribute(S,x[S]);y.setAttribute("position",x.pos);for(let S in p)y.setAttribute(S,p[S]);return y.setIndex(new qt(v,1)),y.instanceCount=0,y},f={...e,uSc:{value:d.sc},uW:{value:l}},w={ia:p,n:0,ms:[]},b=(T,v,y,S)=>{if(!T)return;let E=new jt(T,v);E.frustumCulled=!1,E.matrixAutoUpdate=!1,E.renderOrder=y,S.add(E),w.ms.push(E)},M=m(d.idx);b(M,Te({uniforms:f,vertexShader:Ql(0),fragmentShader:Lf,side:ee}),0,s),b(m(d.glass),Te({uniforms:f,defines:{GLASS:1},vertexShader:Ql(0),fragmentShader:Lf,side:ee,transparent:!0,depthWrite:!1,blending:Hn,blendSrc:gn,blendDst:Sn}),6,s),u>0&&b(M,new De({uniforms:{...Ot,...f},vertexShader:Ql(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",side:ee}),0,r),h.l.push(w)})}return{group:s,sh:r,kinds:n,fill:(o,c)=>{for(let l in n)for(let h of n[l].l)h.n=0;for(let l of o){let h=n[l.k];if(!h)continue;let d=c(l);if(d<0)continue;let u=h.l[Math.min(d,h.l.length-1)],p=u.n;if(p>=If)continue;u.n++;let g=u.ia;g.iA.setXYZW(p,l.x,l.y,l.z,l.yaw),g.iB.setXYZW(p,l.steer||0,l.spin||0,(l.lamp?2:0)+(l.brk?.999:0),l.pitch||0),g.iC.setXYZW(p,...l.c,l.roll||0),g.iD.setXYZW(p,...l.c2||l.c,l.heave||0)}for(let l in n)for(let h of n[l].l){for(let d of h.ms)d.geometry.instanceCount=h.n,d.visible=h.n>0;if(h.n)for(let d in h.ia)h.ia[d].needsUpdate=!0}}}}var dr=i=>(globalThis.__load||(async t=>new Uint8Array(await(await fetch(t)).arrayBuffer())))(i),Ki=[{px:.85,ms:0,pal:[0,26],near:20,far:260,cars:[7,24,220],sh:1024,bike:1,gang:[0,16],folk:[0,13,140],mir:.4},{px:1,ms:2,pal:[13,48],near:40,far:380,cars:[14,42,330],gang:[6,30],folk:[5,24,210],sh:1536,mir:.5},{px:1.25,ms:4,pal:[22,72],near:62,far:520,cars:[22,62,460],gang:[10,46],folk:[10,38,240],sh:2048,mir:.5},{px:1.75,ms:4,pal:[36,110],near:110,far:640,cars:[32,90,560],gang:[16,64],folk:[16,56,300],sh:2048,mir:.5}],pr=[{n:"Road view",roll:.07,lag:.012},{n:"Low view",roll:.24,lag:.02},{n:"Rider's eye",roll:.55,lag:0}];var Po=class{constructor(t,e){let n=this.r=new no({canvas:t,context:e,antialias:!1,powerPreference:"high-performance",stencil:!1});n.outputColorSpace=Wi,n.toneMapping=oi,n.autoClear=!1,n.sortObjects=!0,n.debug.checkShaderErrors=!!globalThis.__SHADERLOG,n.info.autoReset=!1,this.scene=new Gi,this.scene.matrixWorldAutoUpdate=!1,this.cam=new fn(60,1.7,.08,6e3),this.post=new xo(n),this.q=3,this.sim=new Xi,this.t=0,this.gangL=[],this.play=null,this.cs={d:.9,roll:0,fov:58,lag:0,y:0,ps:0,j:0},this.fade=0,this.Z=0,this.mode="ride",this.view=0}get pos(){return this.me.pos}get com(){return this.me.com}get who(){return this.me.who}get wk(){return this.me.wk}set look(t){this.me.look=t}async build(t=()=>{},e="day"){let n=async v=>new sr(await co(await dr(v+".gz"))),s=async v=>rr(await dr(v),0,0,this.half&&!/road_m|asphalt/.test(v)?.5:1);t(.02);let[r,a,o,c,l,h]=await Promise.all(["town","env","bike","rider","cast","folk"].map(n));t(.35);let d=["plaster","concrete","brick","tiles","wood","metalpaint","rust","fabric"];this.pe=a;let[u,p,g]=await Promise.all([Promise.all(d.map(v=>s(`t_${v}_c.webp`))),Promise.all(d.map(v=>s(`t_${v}_n.webp`))),Promise.all(["t_grime.webp","t_signs.webp","t_asphalt_c.webp","t_asphalt_n.webp","t_asphalt_h.webp","t_road_m.webp"].map(v=>s(v))),this.light(e)]),x=a.h;t(.6);let m=this.lit,f={c:Pi(u,{srgb:!0}),n:Pi(p),lm:m.lm,gr:Gn(g[0]),sg:Gn(g[1],{srgb:!0}),ac:Gn(g[2],{srgb:!0,an:16}),an:Gn(g[3],{an:16}),ah:Gn(g[4],{an:16}),rm:Gn(g[5],{an:16}),gl:m.gl,gs:m.gs};t(.7),this.tw=Qu(r,f),this.gr=tf(f),this.sea=nf(),this.en=ef(f),this.scene.add(this.en),this.sky=sf(),this.sky.material.uniforms.tSkyD.value=m.sd,this.pl=rf(a);for(let v of[this.tw.group,this.gr,this.sea,this.sky,this.pl.group])this.scene.add(v);t(.8),this.cars=Df(l,Gn(await s("v_atlas.webp"),{srgb:!0})),this.scene.add(this.cars.group),this.dy=new Gi,this.dy.matrixWorldAutoUpdate=!1,this.dy.add(this.cars.sh),this.fk=Rf(h),this.scene.add(this.fk.group),this.dy.add(this.fk.sh),this.fkL=[],this.air=Pf(),this.scene.add(this.air.mesh),this.dc=new js(...this.H.sh,1,200),this.act=[],this.wr=x.layout.map((v,y)=>{let S=v.inst.filter(N=>N.n==="pole").map(N=>N.p).sort((N,U)=>N[0]-U[0]);if(!S.length)return null;let E=[],_=(N,U,k,q)=>{let z=[];for(let K=0;K<=q;K++){let J=K/q;z.push([Ft(N[0],U[0],J),Ft(N[1],U[1],J)-k*4*J*(1-J),Ft(N[2],U[2],J)])}E.push(z)},A=5,P=()=>(A=A*16807%2147483647)/2147483647;S.forEach((N,U)=>{let k=S[(U+1)%S.length],q=k[0]+(U===S.length-1?240:0);for(let[z,K]of[[-.95,9.05],[-.35,9.05],[.45,9.05],[.95,9.05],[-.95,8.25],[.95,8.25]])_([-(N[1]+z*.3)-10,K,-N[0]],[-(k[1]+z*.3)-10,K,-q],1.1+P()*.4,18);if(y===0||y===4)for(let z=0;z<5;z++)_([-N[1]-10,7.2+.05*z,-N[0]],[-9.9,4.3+P()*3,-(N[0]+P()*18-9)],.35,10)});let D=af(E);return this.scene.add(D),D});let w=async(v,y)=>Gn(await rr(o.raw(v)),y),b=o.h.tex;this.bk=hf(o,{heat:await w(b.mk_heat_col,{srgb:!0}),leather:await w(b.mk_leather_nor),screen:await w(b.mk_screen_col,{srgb:!0}),plate:Gn(await s("plates.webp"),{srgb:!0,clamp:!0}),tyre:await w(b.mk_tyre_nor)}),t(.88);let M={};await Promise.all(Object.keys(c.h.mesh).map(async v=>{let[y,S,E]=await Promise.all(["b","n","o"].map(A=>s(`r_${v}_${A}.webp`))),_=(A,P)=>{let D=Gn(A,P);return D.flipY=!1,D};M[v]={b:_(y,{srgb:!0}),n:_(S),o:_(E)}})),this.rd=await uf(c,M),this.actor=new Me,this.actor.add(this.bk.g,this.rd.g),this.scene.add(this.actor),this.shs=new Gi,this.shs.add(this.bk.sh,this.rd.sh),this.shs.matrixWorldAutoUpdate=!1,this.sc=new js(-1.35,1.35,1.1,-1.1,.1,14),this.Z5=x.layout.map((v,y)=>({items:v.inst.map(S=>({n:S.n,x:-S.p[1]-10,y:S.p[2],z:-S.p[0],r:Math.PI/2+S.r,s:S.s,b:S.n[0]==="b"&&S.n.length===2,zone:y})),pals:v.palms.map(([S,E,_,A,P,D])=>({v:S%3,x:-_-10,y:A,z:-E,r:P,s:D}))})),this.solid(r),this.setRoute();let T=["body","steer","forkLow","wheelF","wheelR","swing","chain"];this.at=T.map(v=>this.bk.parts[v].at),this.me=new na(this,this.sim,this.rd,T.map(v=>this.bk.parts[v].m),this.at),this.gang=await wf(new sr(await co(await dr("gang.gz"))),o.h.mat,{heat:this.bk.uni.tHeat.value,leather:this.bk.uni.tLea.value,screen:this.bk.uni.tScr.value,plate:this.bk.uni.tPla.value,tyre:this.bk.uni.tTyr.value},v=>dr(v),this.half?256:512),this.scene.add(this.gang.group),this.dy.add(this.gang.sh),this.setQ(this.q),t(1)}async light(t){if(this.tod===t)return;let e=ar[t]||ar.day,n=e.pre,s=this.ask=t,r=async M=>rr(await dr(n+M),0,0,1),a=(M,T)=>Promise.all([...Array(T)].map((v,y)=>r(M+y+".webp"))),[o,c,l,h,d,u,p,g]=await Promise.all([n?dr(n+"env.gz").then(co).then(M=>new sr(M)):this.pe,a("lm",16),a("ls",16),a("lg",5),a("gs",5),a("zp",6),r("sky_d.webp"),r("zsun.webp")]);if(this.ask!==s)return;let x=o.h,m=(M,T,v,y,S,E)=>{let _=new Gr(M,T,v,y);return _.format=S,_.type=E,_.minFilter=_.magFilter=Ie,_.wrapS=ci,_.wrapT=_.wrapR=wn,_.unpackAlignment=1,_.needsUpdate=!0,_},f=(M,T)=>{M.value?.dispose?.(),M.value=T};c.forEach((M,T)=>{for(let v=0;v<M.data.length;v+=4)M.data[v+3]=l[T].data[v]});{let M=new Tn(o.get(x.sky.d),x.sky.w,x.sky.h,be,Vn);M.wrapS=ci,M.minFilter=M.magFilter=Ie,M.needsUpdate=!0,f(Ot.tSky,M)}{let T=100,v=u.map((S,E)=>{let _=128>>E,A=new Uint8Array(_*_*T*4),P=S.width*4;for(let D=0;D<T;D++){let N=D%20*_*4,U=(D/20|0)*_;for(let k=0;k<_;k++)A.set(S.data.subarray((U+k)*P+N,(U+k)*P+N+_*4),(D*_+k)*_*4)}return A}),y=new Ai(v[0],128,128,T);y.format=be,y.type=Be,y.minFilter=dn,y.magFilter=Ie,y.generateMipmaps=!0,y.needsUpdate=!0,y.onUpdate=()=>{let S=this.r.getContext();for(let E=1;E<6;E++)S.texSubImage3D(S.TEXTURE_2D_ARRAY,E,0,0,0,128>>E,128>>E,T,S.RGBA,S.UNSIGNED_BYTE,v[E]);S.texParameteri(S.TEXTURE_2D_ARRAY,S.TEXTURE_MAX_LEVEL,5)},f(Ot.tProbe,y)}["tShR","tShG","tShB"].forEach((M,T)=>f(Ot[M],m(o.get(x.sh[T]),40,4,10,be,Vn)));{let M=new Uint8Array(276480*5);for(let T=0;T<M.length;T++)M[T]=g.data[T*4];f(Ot.tSunV,m(M,960,72,20,nr,Be))}let w=this.lit,b=this.lit={lm:Pi(c,{clamp:!0,an:4}),gl:Pi(h,{an:4}),gs:Zu(d,{an:16}),sd:Gn(p,{an:1})};if(b.gl.wrapT=b.sd.wrapT=wn,this.H=e,this.tod=t,Ku(e),!!w){for(let M in w)w[M].dispose();this.tw.uni.tLm.value=b.lm,this.gr.material.uniforms.tGl.value=b.gl,this.gr.material.uniforms.tGs.value=b.gs,this.sky.material.uniforms.tSkyD.value=b.sd,[this.dc.left,this.dc.right,this.dc.top,this.dc.bottom]=e.sh,this.dc.updateProjectionMatrix(),this.setQ(this.q),this.post.first=!0}}solid(t){let e={cart:1,menu:1,chairs:1,bin:1,stall0:1,stall1:1,stall2:1},n={lamp:.13,pole:.16,roadsign:.07,bollard:.13},s=/^(kerb|wall|boat|manhole|drain|rk\d|guard|truss|can\d|grass|shrub)$/,r={};for(let a of this.Z5){let o=a.obs=[];for(let c of a.items){if(c.b||s.test(c.n)||Math.abs(c.x)>9.6)continue;let l=r[c.n]||=(()=>{let u=t.h.mesh[c.n],p=t.get(u.pos),g=9e9,x=-9e9,m=9e9,f=-9e9;for(let b=0;b<p.length;b+=4){let M=p[b]*u.sc+u.off[0],T=p[b+2]*u.sc+u.off[2];p[b+1]*u.sc+u.off[1]>1.6||(g=Math.min(g,M),x=Math.max(x,M),m=Math.min(m,T),f=Math.max(f,T))}let w=n[c.n];return w?[0,0,w,w]:[(g+x)/2,(m+f)/2,(x-g)/2*.94,(f-m)/2*.94]})(),h=Math.cos(c.r),d=Math.sin(c.r);o.push({k:c.n,x:c.x+h*l[0]+d*l[1],s:-(c.z-d*l[0]+h*l[1]),c:h,n:-d,a:l[2],b:l[3],R:Math.hypot(l[2],l[3])+.4,soft:e[c.n],h:n[c.n]?6:1.5})}for(let c of a.pals)Math.abs(c.x)<9.6&&c.y>-.5&&o.push({k:"palm",x:c.x,s:-c.z,c:1,n:0,a:.19*c.s,b:.19*c.s,R:.7,h:9});for(let c of o)c.s=(c.s%240+240)%240}}solids(t){return this.Z5[Ht.r.zone(t)].obs}setRoute(){let t=Ht.r,e=new Float32Array(2048*2*4);this.en.set(t);for(let c=0;c<2048;c++){let l=t.weights(c*8),h=c*4;e[h]=l[1],e[h+1]=l[2],e[h+2]=l[3],e[h+3]=l[4],e[8192+h]=t.height(c*8)}Ot.tRt.value?.dispose();let n=Ot.tRt.value=new Tn(e,2048,2,be,pn);n.minFilter=n.magFilter=Fe,n.needsUpdate=!0,this.one=[{n:"start",s:t.start,x:0,y:0,r:Math.PI/2},{n:"finish",s:t.end,x:0,y:0,r:Math.PI/2},{n:"tower",s:t.end+62,x:27,y:-1.2,r:Math.PI/2}];for(let c of t.S)c.z===3&&this.one.push({n:"bhead",s:c.a+1,x:0,y:0,r:Math.PI/2},{n:"bhead",s:c.b-1,x:0,y:0,r:Math.PI/2});this.sim.near=c=>this.solids(c);let s=[16,12,19,14,11,20,13,15];this.rows=[];let r=77,a=()=>(r=r*16807%2147483647)/2147483647,o=-1;for(let c=0;c<t.cells;c++){let l=[];if(t.zone(c*240+1)===0)for(let h=0;h<2;h++){let d=[0,1,2,3,4,5,6,7];for(let p=7;p>0;p--){let g=a()*(p+1)|0;[d[p],d[g]]=[d[g],d[p]]}d[0]===o&&d.push(d.shift()),o=d[7];let u=h*120;for(let p of d)l.push({n:"b"+p,x:-10,y:0,z:-u,r:Math.PI/2,s:1,b:1,zone:0,tint:a()*4|0}),u+=s[p]}this.rows.push(l)}for(let c of this.Z5[4].items)c.b&&(c.tint=a()*4|0)}setQ(t){this.q=t,this.sh&&(this.sh.dispose(),this.sh.depthTexture.dispose());let e=Ki[t].sh;this.sh=new En(e,e),this.sh.depthTexture=new Ci(e,e,On),Ot.tShadow.value=this.sh.depthTexture,this.ds&&(this.ds.dispose(),this.ds.depthTexture.dispose());let n=t<1?1024:2048,s=this.H.pre?n/2:n/4;this.ds=new En(n,s),this.ds.depthTexture=new Ci(n,s,On),Ot.tDyn.value=this.ds.depthTexture,this.w&&this.resize(this.w,this.h,this.dpr)}resize(t,e,n=1){this.w=t,this.h=e,this.dpr=n;let s=Math.min(n,Ki[this.q].px)*(this.sc_||1),r=Math.round(t*s),a=Math.round(e*s);this.r.setPixelRatio(1),this.r.setSize(r,a,!1),this.post.size(r,a,Ki[this.q].ms),this.cam.aspect=t/e,Ot.uRes.value.set(r,a)}addRider(t,e){let n={P0:this.rd.P0,idx:this.rd.idx,pal:this.rd.pal.map(()=>new kt)},s=new na(this,t,n,this.at.map(()=>new kt),this.at);return s.col=this.gang.look(e),this.gangL.push(s),s}machine(t){let e=this.sim,n=this.me;n.machine(t);let s=n.wk,r=n.B,a=n.x,o=n.z,c=n.lean;this.bk.uni.uBrk.value=e.brk;{let p=n.wk?1:0;n.flat=oe(n.flat||0,p,p?7:5,Math.min(.05,this.dtd||1/60)),this.rd.uni.uFit.value=n.flat;for(let g of this.gangL)g.flat=oe(g.flat||0,g.wk?1:0,7,Math.min(.05,this.dtd||1/60))}this.rd.uni.uFr.value=this.t*20*Ft(.35,1.15,j(e.v/45,0,1))%this.rd.anim.frames;let l=s?n.pos.clone().lerp(n.who,.5).setY(.3):bt(a+Math.sin(c)*.5,.42+n.hr,o),h=s?j(.8+n.pos.distanceTo(n.who)*.62,1.35,4):1.35;h!==this.sz&&(this.sz=h,this.sc.left=-h,this.sc.right=h,this.sc.top=h*.815,this.sc.bottom=-h*.815,this.sc.updateProjectionMatrix()),Ot.uBike.value.set(a,0,o,s||this.gone?0:1-j(n.hr*3,0,.3)),Ot.uBikeR.value.set(Math.cos(n.yaw),Math.sin(n.yaw),0,0);let d=bt(0,.8,.86).applyMatrix4(r);this.rd.uni.uWnd.value.set(this.t*Ft(9,24,j(e.v/50,0,1)),j(e.v/45,0,1)*(1-.8*(this.me.flat||0))),this.bk.spin(this.mode!=="ride"?j((e.v-5)/8,0,1):0,n.spin),Ot.uTail.value.set(d.x,d.y,d.z,this.gone?0:.16+e.brk*1.5);{let p=bt(0,.86,-.72).applyMatrix4(r);Ot.uLamp.value.set(p.x,p.y,p.z,s||this.gone?0:this.lamp??this.H.lamp),Ot.uLampD.value.set(Math.sin(n.psi),Math.cos(n.psi))}let u=this.sc;u.position.copy(l).addScaledVector(Ot.uSunD.value,6),u.up.set(0,1,0),u.lookAt(l),u.updateMatrixWorld(),Ot.uShM.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)}wear(t,e){this.rd.wear(t&&t.id!=="kili"?this.gang.look(t.look):null);let n=r=>{let a=new ie(r);return[a.r,a.g,a.b]},s={};for(let r in e.fin||{})s[r]=n(e.fin[r]);this.bk.wear(e.paint&&n(e.paint),e.paint2&&n(e.paint2),s),this.bk.kit(e.id)}show(t){this.actor.visible=!!t,this.rd.g.visible=this.rd.sh.visible=t==="all",this.bk.sh.visible=!!t,this.gone=!t}falling(t){let e=this.sim;if(!e.down){this.fade=Math.max(0,this.fade-t*2.6);return}if(this.me.wk||(this.cs.f=this.cs.w=null),this.me.tumble(t),(this.fade>0||(this.play?this.play.canStand:this.me.lying))&&(this.fade=Math.min(1,this.fade+t*3),this.fade>=1)){let s=this.Z-this.me.body.p[0].z+9;this.play?this.play.back(s):this.me.stand(s,.9,9),this.cs.f=this.cs.g=null,this.cs.d=e.y,this.cs.ps=0,this.cs.h=this.cs.sl=0,this.post.first=!0}}place(t){let e=Ki[this.q],n=t?{near:-9,far:170,pal:[0,16]}:e,s=this.cam.position.z,r=this.Z-s,a=this.tw.kinds,o={},c=Ht.r,l=this.mode==="ride"?34:270;for(let f in a)o[f]={near:0,far:0,glass:0};let h={kerb:n.far*.7,wall:n.far*.7,guard:n.far*.7,truss:n.far,lamp:n.far,pole:n.far,rk0:n.far,rk1:n.far,rk2:n.far,can0:n.far*.8,can1:n.far*.8,can2:n.far*.8,grass:t?0:Math.min(130,n.far*.3),shrub:n.far*.4,start:900,finish:900,tower:1500,bhead:900},d={truss:26,rk0:22,rk1:22,rk2:22,can0:12,can1:12,can2:12,tower:30},u=(f,w)=>{let b=a[f.n],M=o[f.n],T=s-w,v=f.b?20:d[f.n]||3,y=f.b?n.far:f.n==="boat"?Math.min(200,n.far):h[f.n]??n.far*.45;if(T>y||T<(this.mode==="ride"?-v-14:-270))return;let S=f.b?n.near:f.n==="boat"?200:f.n==="grass"?n.near*.4:d[f.n]?n.near*.8:n.near*.55,E=Math.abs(T)<S?"near":"far",_=b[E]||b.near,A=M[b[E]?E:"near"]++;if(A<256&&(_.geometry.attributes.iA.setXYZW(A,f.x,f.y,w,f.r),_.geometry.attributes.iB.setXY(A,f.b?+f.n[1]+(f.zone===4?8:0)+(f.tint||0)*.25:-1,f.s??1)),b.glass&&Math.abs(T)<S){let P=M.glass++;P<256&&(b.glass.geometry.attributes.iA.setXYZW(P,f.x,f.y,w,f.r),b.glass.geometry.attributes.iB.setXY(P,-1,f.s??1))}},p=[[0,0,0],[0,0,0],[0,0,0]],g=Math.max(0,Math.floor((r-l)/240)),x=Math.min(c.cells-1,Math.floor((r+n.far)/240)),m=[0,0,0,0,0];for(let f=g;f<=x;f++){let w=c.zone(f*240+1),b=this.Z5[w],M=this.Z-f*240;for(let T of this.rows[f])u(T,M+T.z);for(let T of b.items)T.b&&w===0||u(T,M+T.z);for(let T of b.pals){let v=M+T.z,y=s-v;if(y>n.far||y<(this.mode==="ride"?-16:-270))continue;let S=Math.hypot(y,T.x-this.cam.position.x),E=S<n.pal[0]?0:S<n.pal[1]?1:2,_=this.pl.L[T.v][E],A=p[T.v][E]++;A<200&&(_.geometry.attributes.iA.setXYZW(A,T.x,T.y,v,T.r),_.geometry.attributes.iB.setXY(A,T.s,0))}!t&&this.wr[w]&&m[w]<4&&this.wr[w].geometry.attributes.iz.setX(m[w]++,M)}for(let f of this.one)u({...f,s:1},this.Z-f.s);for(let f in a)for(let w of["near","far","glass"]){let b=a[f][w];b&&(b.geometry.instanceCount=Math.min(256,o[f][w]),b.visible=o[f][w]>0,b.visible&&(b.geometry.attributes.iA.needsUpdate=b.geometry.attributes.iB.needsUpdate=!0))}for(let f=0;f<3;f++)for(let w=0;w<3;w++){let b=this.pl.L[f][w];b.geometry.instanceCount=Math.min(200,p[f][w]),b.visible=p[f][w]>0,b.geometry.attributes.iA.needsUpdate=b.geometry.attributes.iB.needsUpdate=!0}t||(this.wr.forEach((f,w)=>{f&&(f.geometry.instanceCount=m[w],f.visible=m[w]>0,f.geometry.attributes.iz.needsUpdate=!0)}),this.gr.material.uniforms.uZ0.value=Math.round(s/16)*16)}camera(t,e){let n=this.sim,s=this.cs,r=d=>n.at(d,t),a=this.pos.z,o=this.pos.x,c=r("v"),l=r("lean"),h=this.cam;if(this.wk){let d=this.who,u=bt().lerpVectors(d,this.pos,j(1.6/(1+d.distanceTo(this.pos)),0,.4));s.f||=h.position.clone(),s.g||=u.clone(),(!s.w||s.w.distanceTo(d)>20)&&(s.w=d.clone(),s.vz=c*1),e>.001&&(s.vz=oe(s.vz,j((s.w.z-d.z)/e,-8,75),14,e),s.w.copy(d),s.f.z-=s.vz*e,s.g.z-=s.vz*e),s.g.lerp(u,1-Math.exp(-9*e));let p=j(this.pos.z-d.z,0,5),g=Math.max(u.z+4.2,d.z+p*.5+3.6),x=0;for(let f of this.act){let w=f.z-d.z;Math.abs(f.x-(d.x+s.f.x)*.5)<2.1&&w>.5-(f.hl||2)&&w<g-d.z+1.2+(f.hl||2)&&(x=1)}s.up=oe(s.up||0,x,5,e);let m=bt(j(u.x*.72+.5,-5.5,5.5),1.75+p*.1+s.up*2.3,g+s.up*.8);s.f.lerp(m,1-Math.exp(-(3.6+s.f.distanceTo(m)*.2)*e)),h.position.copy(s.f),h.up.set(0,1,0),h.lookAt(s.g.x,Math.max(s.g.y,.1)+.1,s.g.z),s.roll=oe(s.roll,0,4,e),h.rotateZ(s.roll),s.fov=oe(s.fov,52+j((1.1-h.aspect)/.6,0,1)*16,4,e),h.fov=s.fov}else if(this.mode==="ride"){let d=n.feel,u=pr[this.view],p=this.view===0,g=this.view===2;s.f=s.g=null;{let S=c*Math.sin(n.psi)+n.vx;s.d+=S*e*.55,s.d=oe(s.d,this.com.x,5,e);let E=s.d-this.com.x;Math.abs(E)>4?s.d=this.com.x:s.d=this.com.x+j(E,-.9,.9)}s.ps=oe(s.ps,r("psi")*(p?.5:.62),6,e),s.lag=oe(s.lag,j(n.aL*u.lag,-.45,.5),3.5,e),s.y=oe(s.y,(n.cf+n.cr)*.5,9,e),s.h=oe(s.h||0,r("hr"),7,e),s.j=Math.max(n.jolt,oe(s.j,0,7,e));let x=j((1.1-h.aspect)/.6,0,1),m=Math.sin(s.ps),f=Math.cos(s.ps),w=this.t,b=Vt(8,54,c),M=(p?0:Vt(25,60,c)*.004)+s.j*(p?.01:.022),T=-l*u.roll*Vt(4,20,c),v=Math.sin(w*61)*M,y=Math.sin(w*73+1)*M;if(p){let S=Ft(4.6,5.55,b)+s.lag+x*1.2,E=Ft(2.62,3.12,b)+x*.35,_=.34,A=j(s.d+_*f-m*S*.6,-7.6,7.4);s.fov=oe(s.fov,Ft(49,52,b)+(n.boost?4:0)+x*9,4,e),h.position.set(A+v,-.15+s.h*.7+E+y,a+S*f+_*m);let P=Math.tan(s.fov*Math.PI/360),D=Math.atan(P*Ft(.36,.3,x)),N=30+c*.5,U=xn(n.s+N*.5),k=s.ps+j(U*N*.55,-.05,.05);h.up.set(0,1,0);let q=this.Z-h.position.z,z=(zl(q+34)-zl(q))/34;s.sl=oe(s.sl||0,z,7,e),h.lookAt(h.position.x+Math.sin(k),h.position.y-Math.tan(D)+s.sl*.9,h.position.z-Math.cos(k))}else if(g){let S=bt(0,1.62,-.06).applyMatrix4(this.rd.pal[4]);s.fov=oe(s.fov,70+b*6+x*10,4,e),h.position.set(S.x+v*.5,S.y+y*.5,S.z),h.up.set(0,1,0),h.lookAt(S.x+m*10,S.y-2.6+Yr(n.s+8)*10,S.z-f*10)}else{let S=2.95+c*.006+s.lag+x*.9,E=1.36-Vt(15,60,c)*.16,_=.26,A=j(s.d+_*f-m*S,-9.1,8),P=10+c*.05;h.position.set(A+v,-.15+s.h+E-(s.y-.04)*.35+y,a+S*f+_*m),s.fov=oe(s.fov,52+Vt(10,60,c)*14+(n.boost?5:0)+x*12,4,e),h.up.set(0,1,0),h.lookAt(s.d+_*.3+m*P,-.15+s.h*.6+.98+x*.1+Yr(n.s+6)*P,a-f*P)}s.roll=oe(s.roll,T,9,e),h.rotateZ(s.roll),h.fov=s.fov}else this.shot&&this.shot(h,this.pos,this);h.near=this.mode==="ride"&&this.view===2&&!this.wk?.31:.08,h.updateProjectionMatrix(),h.updateMatrixWorld()}bends(){let t=this.cam.position.z,e=this.Z-t,n=Ot.uBd.value,s=Ht.r,r=2,a=s.height(e),o=[],c=[],l=0,h=0;for(let x=0,m=e;x<372;x++,m+=r)x%7===0&&o.push([h,l,s.height(m)-a,s.slope(m)]),l+=xn(m)*r,h+=l*r;let d=0,u=0;for(let x=0,m=e;x<=24;x++,m-=r)c.push([u,d,s.height(m)-a,s.slope(m)]),d-=xn(m)*r,u-=d*r;for(let x=0;x<52;x++){let m=x*14-40;if(m<0)n[x].fromArray(c[Math.min(24,Math.round(-m/r))]);else{let f=m/14,w=Math.floor(f),b=f-w,M=o[w],T=o[w+1]||M;n[x].set(Ft(M[0],T[0],b),Ft(M[1],T[1],b),Ft(M[2],T[2],b),Ft(M[3],T[3],b))}}Ot.uCamZ.value=t,Ot.uHead.value=-(this.head||0),Ot.uS0.value=this.Z,Ot.uElev.value=a;let p=null;for(let x of s.S)x.a&&(!p||Math.abs(x.a-e-170)<Math.abs(p.a-e-170))&&(p=x);let g=s.S[s.S.indexOf(p)-1];Ot.uZn.value.set(this.Z-p.a,g.z,p.z,0)}bent(t){let e=Ot.uBd.value,n=j((Ot.uCamZ.value-t.z+40)/14,0,50),s=n|0;n-=s;let r=e[s],a=e[s+1],o=n*n*(3-2*n),c=n*n*n-2*n*n+n,l=n*n*n-n*n;return t.x+=Ft(r.x,a.x,o)+14*(r.y*c+a.y*l),t.y+=Ft(r.z,a.z,o)+14*(r.w*c+a.w*l),t}advance(t,e){if(this.dtd=t,this.falling(t),this.t+=t,Ot.uTime.value=this.t%3600,Math.abs(this.sim.s-this.Z)>2400){let n=Math.floor((this.sim.s-this.Z)/240)*240;this.Z+=n,this.post.shift=-n;for(let s of this.act)s.z+=n;for(let s of[this.me,...this.gangL])s.rebase(n)}this.machine(e);for(let n of this.gangL)n.off||(n.ds=Math.abs(n.b.s-this.sim.s),n.ds<420&&n.machine(e));this.camera(e,t),this.head=(this.head||0)+xn(this.sim.s)*this.sim.v*t,this.head=j(this.head,-.35,.35)}draw(t,e){let n=this.r;n.info.reset(),this.advance(t,e),this.bends(),this.scene.updateMatrixWorld(),this.shs.updateMatrixWorld(),this.movers(),n.setRenderTarget(this.sh),n.clear(),n.render(this.shs,this.sc);let s=this.post;if(!this.H.pre){Ot.uMir.value=1,this.gr.visible=this.sea.visible=!1;for(let h of this.wr)h&&(h.visible=!1);this.bk.fan(!1),this.place(!0),this.cars.fill(this.act,this.pickM),this.fk.fill(this.fkL,this.fpickM),this.air.mesh.visible=!1,this.gang.fill(this.gangL,this.gpickM),this.bk.lod(!0);for(let h of this.rd.g.children)h.userData.small&&(h.visible=!1);this.q<1&&(this.pl.group.visible=!1),n.setRenderTarget(s.ref),n.setClearColor(0,1),n.clear(),this.swap(!0),n.render(this.scene,this.cam),this.swap(!1),Ot.uMir.value=0,this.gr.visible=this.sea.visible=this.pl.group.visible=!0;for(let h of this.rd.g.children)h.visible=!0;this.bk.lod(!!Ki[this.q].bike),this.bk.fan(!0)}this.place(),this.cars.fill(this.act,this.pick),this.fk.fill(this.fkL,this.fpick),this.air.step(this,t),this.gang.fill(this.gangL,this.gpick),this.gr.material.uniforms.tRef.value=s.ref.texture,this.gr.material.uniforms.uSmear.value=Math.max(.002,this.mode==="ride"?this.sim.v*.0085:this.sim.v*.0085),n.setRenderTarget(s.main),n.setClearColor(0,1),n.clear(),n.render(this.scene,this.cam);let r=Ot.uSunD.value.clone(),a=Math.sin(Ot.uHead.value),o=this.cam.position.clone().addScaledVector(r,1e3).project(this.cam),c=r.clone().applyQuaternion(this.cam.quaternion.clone().conjugate()).z<0,l=new kt;s.shift&&(s.first=!0,s.shift=0),s.finish(this.cam,{lane:this.mode==="ride"&&this.view!==1,t:this.t,exp:this.exp||this.H.exp,day:!!this.H.pre,blur:j(.0062/Math.max(t,.004),.12,.6),rad:Vt(34,62,this.sim.v)*.035+(this.sim.boost?.06:0),sun:new Kt(o.x*.5+.5,o.y*.5+.5),sunOn:c?Vt(2.2,1,Math.max(Math.abs(o.x),Math.abs(o.y))):0,prev:l},this.out||null)}movers(){let t=this.act,e=this.cam.position,n=this.r,s=m=>Math.hypot(m.x-e.x,m.z-e.z),r=new V(0,0,-1).applyQuaternion(this.cam.quaternion),a=this.dc,o=e.x+r.x*30,c=Math.round((e.z+r.z*34)*4)/4,l=Ki[this.q].cars;Ot.uDynK.value=0;for(let m of t)m.ds=s(m);for(let m of this.gangL){let f=m.wk?m.body.p[0]:m.pos,w=m.wk?m.wreck.p:m.pos,b=T=>r.x*(T.x-e.x)+r.z*(T.z-e.z),M=T=>Math.hypot(T.x-e.x,T.z-e.z);m.fd=Math.max(b(f),b(w)),m.dc=m.ds=Math.min(M(f),M(w))}let h=this.gangL.filter(m=>!m.off&&m.ds<420);this.gang.write(h,this.t);let d=Ki[this.q].folk,u=this.fkL=this.fk.list(this,d[2]);(t.length||h.length||u.length)&&(a.position.set(o*.3,0,c).addScaledVector(Ot.uSunD.value,100),a.up.set(0,1,0),a.lookAt(o*.3,0,c),a.updateMatrixWorld(),Ot.uDynM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this.cars.fill(t,m=>m.ds>130?-1:m.ds<30?1:2),this.gang.fill(this.gangL,m=>m.dc>130?-1:m.dc<24?1:2),this.fk.fill(u,m=>m.d>75?-1:m.d<16?1:2),n.setRenderTarget(this.ds),n.clear(),n.render(this.dy,a),Ot.uDynK.value=1);let p=Ot.uOc.value,g=t.concat(h.map(m=>({x:m.pos.x,z:m.pos.z,hw:m.wk?.5:.16,hl:.82,ds:m.dc})),u.filter(m=>m.y===0&&m.d<40).map(m=>({x:m.x,z:m.z,hw:.15,hl:.15,ds:m.d+14}))).filter(m=>m.ds<95&&r.x*(m.x-e.x)+r.z*(m.z-e.z)>-6).sort((m,f)=>m.ds-f.ds);for(let m=0;m<20;m++){let f=g[m];f?p[m].set(f.x,f.z,f.hw,f.hl):p[m].w=0}this.pick=m=>r.x*(m.x-e.x)+r.z*(m.z-e.z)<-8||m.ds>l[2]?-1:m.ds<l[0]?0:m.ds<l[1]?1:2,this.fpick=m=>r.x*(m.x-e.x)+r.z*(m.z-e.z)<-2?-1:m.d<d[0]?0:m.d<d[1]?1:2,this.fpickM=m=>m.d>60?-1:2,this.pickM=m=>m.ds>110?-1:m.ds<26?1:2;let x=Ki[this.q].gang;this.gpick=m=>m.fd<-4?-1:m.dc<x[0]?0:m.dc<x[1]?1:2,this.gpickM=m=>m.dc>90?-1:m.dc<14?1:2}swap(t){let e=this.tw.kinds;for(let n in e)for(let s of["near"]){let r=e[n][s];r&&r.material.side===(t?Dn:Je)&&(r.material.side=t?Je:Dn)}}};var Ve=Math.PI*2,Ne=(i,t,e)=>i<t?t:i>e?e:i,Nf=(i,t,e)=>i+(t-i)*e,Ix=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),jl=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Lx=jl,we=32e3,L={buf:i=>new Float32Array(Math.round(i*we)),noise(i,t,e=1){for(let n=0;n<i.length;n++)i[n]+=(t()*2-1)*e;return i},lp(i,t,e=t){let n=0;for(let s=0;s<i.length;s++){let r=1-Math.exp(-Ve*Nf(t,e,s/i.length)/we);n+=(i[s]-n)*r,i[s]=n}return i},hp(i,t){let e=0,n=1-Math.exp(-Ve*t/we);for(let s=0;s<i.length;s++)e+=(i[s]-e)*n,i[s]-=e;return i},env(i,t,e){for(let n=0;n<i.length;n++){let s=n/we;i[n]*=Math.min(1,s/t)*Math.exp(-s/e)*Math.min(1,(i.length-n)/200)}return i},sine(i,t,e,n,s=1){let r=0;for(let a=0;a<i.length;a++){let o=a/we;r+=Ve*(e+(t-e)*Math.exp(-o/n))/we,i[a]+=Math.sin(r)*s}return i},drive(i,t){for(let e=0;e<i.length;e++)i[e]=Math.tanh(i[e]*t);return i},norm(i,t=.9){let e=1e-6;for(let n of i)e=Math.max(e,Math.abs(n));for(let n=0;n<i.length;n++)i[n]*=t/e;return i},mix(i,t,e=1,n=0){n=Math.round(n*we);for(let s=0;s<t.length&&s+n<i.length;s++)i[s+n]+=t[s]*e;return i},loop(i,t=.05){let e=Math.round(t*we),n=i.length-e,s=i.slice(0,n);for(let r=0;r<e;r++){let a=r/e;s[r]=i[r]*Math.sqrt(a)+i[n+r]*Math.sqrt(1-a)}return s},pluck(i,t,e,n,s){let r=L.buf(t),a=we/i-(1-n)/n,o=Math.floor(a),c=a-o,l=new Float32Array(o+1),h=0;for(let p=0;p<l.length;p++)h+=(s()*2-1-h)*e,l[p]=h;let d=0,u=0;for(let p=0;p<r.length;p++){let g=(d+1)%l.length,x=l[d]*c+l[g]*(1-c);u=x*n+u*(1-n),r[p]=x,l[d]=u*.9965,d=g}return r}},mr={hit(i){let e=L.noise(L.buf(.42),i,1);L.lp(e,7800,700),L.env(e,6e-4,.022);let n=L.noise(L.buf(.42),i,.8);L.lp(n,1500,300),L.env(n,.002,.06);let s=L.sine(L.buf(.42),230,46,.032);return L.env(s,.001,.12),L.mix(e,n,1.1),L.mix(e,s,1.7),L.norm(L.drive(L.norm(e,1),3.4))},smash(i){let e=L.noise(L.buf(1.9),i,1);L.lp(e,5200,180),L.env(e,.001,.22);let n=L.sine(L.buf(1.9),150,32,.06);L.env(n,.001,.26),L.mix(e,n,2.1);for(let s=0;s<10;s++){let r=180+i()*900,a=L.sine(L.buf(.6),r*1.06,r,.03);for(let o=0;o<a.length;o++)a[o]*=1+.5*Math.sin(o*.09*(1+i()*.01));L.env(a,.001,.05+i()*.12),L.mix(e,a,.34,i()*.16)}L.drive(L.norm(e,1),3);for(let s=0;s<46;s++){let r=2600+i()*5600,a=L.sine(L.buf(.16),r,r,1);L.env(a,5e-4,.012+i()*.03),L.mix(e,a,.1*(.4+i()),.05+Math.pow(i(),1.7)*1.1)}return L.norm(e)},pop(i){let t=L.noise(L.buf(.16),i);L.lp(t,2600,400),L.env(t,8e-4,.02);let e=L.sine(L.buf(.16),210,84,.02);return L.env(e,.001,.035),L.norm(L.drive(L.mix(t,e,1.2),2.4),.8)},skid(i){let t=Math.round(we*1.6),e=new Float32Array(t),n=0,s=0,r=0;for(let a=0;a<t;a++)r+=(i()*2-1-r)*.004,n+=(1040+r*5200)/we,s+=(1570+r*6900)/we,e[a]=Math.sin(Ve*n)*.5+Math.sin(Ve*s)*.28+Math.sin(Ve*n*2)*.2+(i()*2-1)*.5;return L.hp(e,500),L.lp(e,4200),L.norm(L.loop(e,.2),.6)},grind(i){let t=L.noise(L.buf(1.4),i);L.hp(t,900),L.lp(t,6500);let e=1;for(let n=0;n<t.length;n++){n%260===0&&(e=.35+i()*.65);let s=n/we;t[n]=t[n]*e+.16*Math.sin(Ve*1730*s+3*Math.sin(Ve*31*s))*e+.1*Math.sin(Ve*2870*s)}return L.norm(L.loop(t,.15),.55)},hiss(i){let t=L.noise(L.buf(2),i);return L.hp(t,2600),L.lp(t,9e3),L.norm(L.loop(t,.3),.5)},clang(i){let t=L.buf(.8);for(let[e,n,s]of[[523,1,.22],[1187,.8,.3],[1931,.6,.18],[2874,.5,.12],[4127,.3,.07]]){let r=L.sine(L.buf(.8),e*1.01,e,.02,n);L.env(r,.001,s),L.mix(t,r)}return L.mix(t,mr.hit(i),.9),L.norm(t,.8)},swing(i){let t=L.noise(L.buf(.22),i);L.lp(t,900,3600),L.hp(t,500);for(let e=0;e<t.length;e++)t[e]*=Math.sin(e/t.length*Math.PI)**2;return L.norm(t,.5)},crash(i){let t=L.noise(L.buf(1.5),i);L.lp(t,6500,260),L.env(t,.001,.3);for(let n=0;n<7;n++){let s=300+i()*2600,r=L.sine(L.buf(.5),s,s*.97,.1);L.env(r,.001,.05+i()*.09),L.mix(t,r,.28,n*.09+i()*.07)}let e=L.sine(L.buf(.6),130,38,.07);return L.env(e,.001,.16),L.mix(t,e,1.5),L.norm(L.drive(t,2))},thud(i){let t=L.sine(L.buf(.25),120,48,.03);L.env(t,.001,.07);let e=L.lp(L.noise(L.buf(.25),i),900);return L.env(e,.001,.04),L.norm(L.mix(t,e,1.4),.8)},scrape(i){let t=L.noise(L.buf(.5),i);L.hp(t,1800);for(let n=0;n<t.length;n++)t[n]*=.5+.5*Math.sin(n/we*Ve*61);let e=L.sine(L.buf(.5),2300,1700,.3,.3);return L.mix(t,e),L.env(t,.004,.16),L.norm(t,.55)},whoosh(i){let t=L.noise(L.buf(.55),i);L.lp(t,2600,350);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=Math.sin(Math.pow(n,.6)*Math.PI)**2}return L.norm(t,.8)},land(i){let t=L.sine(L.buf(.3),90,44,.05);L.env(t,.001,.08);let e=L.lp(L.noise(L.buf(.3),i),2400,500);return L.env(e,.001,.06),L.norm(L.mix(t,e,.8),.8)},cash(){let i=L.buf(.4);for(let[t,e]of[[1318,0],[1760,.06],[2637,.12]]){let n=L.sine(L.buf(.28),t,t,1);L.mix(n,L.sine(L.buf(.28),t*2,t*2,1),.25),L.env(n,.002,.07),L.mix(i,n,.6,e)}return L.norm(i,.5)},beep(){let i=L.sine(L.buf(.22),523,523,1);return L.drive(i,3),L.lp(i,2400),L.env(i,.004,.08),L.norm(i,.5)},go(){let i=L.buf(.7);for(let t of[523,784,1046])L.mix(i,L.sine(L.buf(.7),t,t,1),.5);return L.drive(i,2.4),L.lp(i,3400,1200),L.env(i,.004,.22),L.norm(i,.6)},horn(){let i=L.buf(.62);for(let t of[349,440])for(let e=1;e<7;e++)L.mix(i,L.sine(L.buf(.62),t*e,t*e,1),.5/e);L.drive(i,1.6);for(let t=0;t<i.length;t++){let e=t/i.length;i[t]*=Math.min(1,e*30,(1-e)*12)*(e>.42&&e<.5?.1:1)}return L.norm(i,.6)},thunder(i){let t=L.noise(L.buf(3.4),i);L.lp(t,420,60),L.lp(t,500,90);let e=0;for(let n=0;n<t.length;n++){n%900===0&&(e=.35+i()*.65);let s=n/we;t[n]*=e*Math.min(1,s*9)*Math.exp(-s/1.1)}return L.lp(t,900),L.norm(t,.9)},siren(){let i=L.buf(1.6),t=0;for(let e=0;e<i.length;e++){let n=e/i.length,s=720+420*Math.sin(n*Ve);t+=Ve*s/we,i[e]=Math.tanh(Math.sin(t)*2.5)*.6+Math.sin(t*2)*.15}return L.lp(i,2600),L.norm(i,.6)},whine(i){let e=Math.round(we/160)*60,n=new Float32Array(e);for(let s=0;s<e;s++){let r=s/we;n[s]=Math.sin(Ve*160*r)*.5+Math.sin(Ve*160*2*r)*.35+Math.sin(Ve*160*3*r+.6)*.3+Math.sin(Ve*160*5*r)*.13}return L.drive(n,2),L.norm(n,.5)},wind(i){let t=L.noise(L.buf(2.4),i);return L.lp(t,900),L.hp(t,160),L.norm(L.loop(t,.3),.7)},rainl(i){let t=L.noise(L.buf(2.2),i);return L.hp(t,1500),L.lp(t,7e3),L.norm(L.loop(t,.3),.5)},kick(i){let t=L.sine(L.buf(.32),165,46,.035);return L.env(t,.001,.12),L.mix(t,L.env(L.noise(L.buf(.02),i),.001,.004),.4),L.norm(L.drive(t,1.8))},snare(i){let t=L.noise(L.buf(.26),i);L.hp(t,900),L.env(t,.001,.065);let e=L.sine(L.buf(.26),240,178,.02);return L.env(e,.001,.05),L.norm(L.mix(t,e,.9),.8)},hat(i){let t=L.noise(L.buf(.09),i);return L.hp(t,6500),L.env(t,.001,.02),L.norm(t,.5)},skinLo(i){let t=L.sine(L.buf(.3),128,92,.02);return L.mix(t,L.sine(L.buf(.3),214,196,.03),.4),L.env(t,.001,.085),L.mix(t,L.env(L.lp(L.noise(L.buf(.05),i),3e3),.001,.01),.7),L.norm(t,.8)},skinHi(i){let t=L.sine(L.buf(.16),520,392,.012);return L.mix(t,L.sine(L.buf(.16),940,860,.02),.5),L.env(t,.001,.032),L.mix(t,L.env(L.hp(L.noise(L.buf(.04),i),1500),.001,.008),.6),L.norm(t,.7)},bass(i){let t=L.pluck(55,.9,.35,.55,i);return L.mix(t,L.sine(L.buf(.9),55,55,1),.35),L.drive(t,2.4),L.lp(t,1500,500),L.env(t,.002,.4),L.norm(t,.8)},chug(i){let t=L.pluck(110,.5,.8,.5,i);return L.mix(t,L.pluck(164.81,.5,.8,.5,i),.8),L.drive(L.norm(t,1),7),L.lp(t,2100),L.lp(t,3800),L.hp(t,90),L.env(t,.002,.07),L.norm(t,.6)},power(i){let t=L.pluck(110,1.9,.9,.62,i);return L.mix(t,L.pluck(164.81,1.9,.9,.62,i),.85),L.mix(t,L.pluck(220,1.9,.9,.62,i),.6),L.drive(L.norm(t,1),9),L.lp(t,2600),L.lp(t,4200),L.hp(t,90),L.env(t,.003,1.1),L.norm(t,.6)},lead(i){let t=L.buf(1.1),e=440,n=0,s=0;for(let r=0;r<t.length;r++){let a=r/we,o=1+.006*Math.sin(Ve*5.6*a)*Math.min(1,a*5);n+=e*o/we,s+=e*o*1.004/we,t[r]=n%1-.5+(s%1-.5)*.8+(n*.5%1<.5?.25:-.25)}return L.lp(t,3400,1500),L.drive(t,1.7),L.env(t,.006,.42),L.norm(t,.5)}},Uf={A:{f:[0],g:[1],rng:[1300,6200],res:[74,168,410],q:[70,120,210],k:1.25},B:{f:[0,.375],g:[1,.86],rng:[1300,8600],res:[92,236,560],q:[95,170,260],k:1.05},C:{f:[0,.25,.5,.75],g:[1,.9,.97,.88],rng:[1500,12400],res:[128,330,880],q:[150,240,340],k:.85}},th=[2100,5e3,9200];function Dx(i,t,e){let n=Uf[i],s=we/(th[t]/120),r=Math.max(8,Math.round(1.1*we/s)),a=Math.round(s*r),o=new Float32Array(a),c=t*.22;for(let l=0;l<r;l++)n.f.forEach((h,d)=>{let u=Math.floor((l+h+(e()-.5)*.006)*s+a)%a,p=n.g[d]*(.86+e()*.28),g=Math.min(a,Math.round(we*.06)),x=0;for(let m=0;m<g;m++){let f=m/we;x+=(e()*2-1-x)*.5,o[(u+m)%a]+=p*(Math.sin(Ve*n.res[0]*f)*Math.exp(-f*n.q[0])*(1-c)+(.62+c)*Math.sin(Ve*n.res[1]*f+.5)*Math.exp(-f*n.q[1])+(.22+c*1.3)*Math.sin(Ve*n.res[2]*f+1)*Math.exp(-f*n.q[2])+.34*x*Math.exp(-f*230))}});return L.norm(o,1),L.drive(o,1.7+t*.5),L.norm(o,.75)}for(let i of["A","B","C"])for(let t=0;t<3;t++)mr["eng"+i+t]=e=>Dx(i,t,e);var kf={flats:{bpm:148,key:2,sc:[0,2,4,5,7,9,10],ch:[0,0,5,3],seed:11},ridge:{bpm:154,key:7,sc:[0,2,4,6,7,9,11],ch:[0,4,1,5],seed:23},bazaar:{bpm:142,key:9,sc:[0,2,3,5,7,8,11],ch:[0,0,3,4],seed:37},causeway:{bpm:160,key:4,sc:[0,2,3,5,7,8,10],ch:[0,5,2,6],seed:41},pass:{bpm:156,key:4,sc:[0,1,4,5,7,8,10],ch:[0,1,0,6],seed:53},menu:{bpm:112,key:9,sc:[0,2,3,5,7,9,10],ch:[0,3,5,4],seed:5,soft:1}};function Nx(i){let t=Lx(i.seed),e=()=>{let u=4+(t()*4|0),p=[];for(let g=0;g<16;g++)(g%4===0?t()<.8:g%2===0?t()<.62:t()<.16)?(u=Ne(u+[-2,-1,-1,0,1,1,2,3][t()*8|0],1,11),p.push(u)):p.push(null);return p},n=e(),s=e(),r=e(),a=n.slice();for(let u=10;u<16;u++)a[u]=u===12?7:null;let o=[n,s,n,a],c=[r,s,r,a],l=u=>i.sc[(u%7+7)%7]+12*Math.floor(u/7),h=Array.from({length:16},(u,p)=>p%4===0?1:p%2===0?t()<.6?1:0:t()<.3?1:0),d=Array.from({length:16},(u,p)=>t()<(p%2?.35:.55)?t()<.6?"skinHi":"skinLo":null);return(u,p)=>{let g=(u>>3)%4,x=u%8,m=i.ch[u%4],f=i.key+l(m),w=[],b=i.soft,M=x===7&&p>=8,T=(y,S,E)=>w.push([y,S,E]);b?p%8===0&&T("kick",0,.5):((p%8===0||p===10&&g!==2||M&&p%4===2)&&T("kick",0,.95),(p%8===4||M&&p>11)&&T("snare",0,.6),p%2===0&&T("hat",0,p%4===2?.3:.18)),d[p]&&T(d[p],0,b?.38:.5),g===2&&!b&&p%3===0&&T("skinLo",0,.4),h[p]&&T("bass",f-(f>7?12:0),.62),b?p%4===2&&T("chug",f+12,.1):g===1||g===3?(p===0&&T("power",f,.3),p===8&&T("power",i.key+l(m+(u%2?4:0))-(m>3?12:0),.22)):(h[p]||p%2===0)&&T("chug",f,p%4===0?.3:.19);let v=(g===3?c:o)[u%4][p];return v!==null&&(g!==0||x>=4||b)&&T("lead",i.key+l(v+(m%2?1:0))-12-(i.key>6?12:0),b?.16:.24),w}}mr.surf=i=>{let t=L.noise(L.buf(7),i);L.lp(t,1500),L.hp(t,90);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=.25+.75*Math.pow(Math.sin(n*Math.PI),2)}return L.norm(L.loop(t,.5),.6)};Object.assign(kf,{sunset:{bpm:150,key:2,sc:[0,2,4,5,7,9,10],ch:[0,5,3,4],seed:71},cliffs:{bpm:156,key:7,sc:[0,2,3,5,7,9,10],ch:[0,6,3,4],seed:88},lamps:{bpm:144,key:9,sc:[0,1,4,5,7,8,10],ch:[0,1,6,0],seed:19}});var Io=class{constructor(){this.data={},this.sfx=1,this.mus=.7,this.L=Object.keys(mr).filter(t=>!/^(rainl|siren|thunder)$/.test(t))}gen(){for(let t of this.L)this.data[t]||=mr[t](jl(77+t.length*31+t.charCodeAt(0)))}genSoon(){let t=[...this.L],e=()=>{let n=t.shift();n&&(this.data[n]||=mr[n](jl(77+n.length*31+n.charCodeAt(0))),setTimeout(e,30))};setTimeout(e,300)}start(){if(this.x){this.x.state!=="running"&&this.x.resume?.()?.catch?.(()=>{});return}let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(t)try{let e=this.x=new t({latencyHint:"interactive"});this.gen(),this.b={};for(let c of this.L){let l=e.createBuffer(1,this.data[c].length,we);l.getChannelData(0).set(this.data[c]),this.b[c]=l,this.data[c]=null}let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(e.destination),this.gS=e.createGain(),this.gM=e.createGain(),this.gS.connect(n),this.gM.connect(n),this.duck=e.createGain(),this.duck.connect(this.gM),this.vol();let s=this.cv=e.createConvolver(),r=Math.round(e.sampleRate*1.3),a=e.createBuffer(2,r,e.sampleRate);for(let c=0;c<2;c++){let l=a.getChannelData(c),h=0;for(let d=0;d<r;d++){let u=d/r;h+=(Math.random()*2-1-h)*(.7-.55*u),l[d]=h*Math.pow(1-u,3)*Math.min(1,d/300)}}s.buffer=a,this.wet=e.createGain(),this.wet.gain.value=.3,s.connect(this.wet),this.wet.connect(this.gS);let o=(c,l=this.gS,h)=>{let d=e.createBufferSource(),u=e.createGain();d.buffer=this.b[c],d.loop=!0,u.gain.value=0,d.connect(u);let p={s:d,g:u};return h&&e.createStereoPanner?(p.p=e.createStereoPanner(),u.connect(p.p),p.p.connect(l)):u.connect(l),d.start(),p};this.muf=e.createBiquadFilter(),this.muf.type="lowpass",this.muf.Q.value=.8,this.eg=e.createGain(),this.muf.connect(this.eg),this.eg.connect(this.gS),this.eg.connect(s),this.eng={};for(let c of["A","B","C"])this.eng[c]=[0,1,2].map(l=>o("eng"+c+l,this.muf));this.hs=o("hiss"),this.wn=o("wind"),this.wh=o("whine"),this.sf=o("surf"),this.sk=o("skid"),this.gd=o("grind"),this.riv=[o("engB1",this.gS,1),o("engC1",this.gS,1),o("engA1",this.gS,1)],this.timer=setInterval(()=>this.tick(),40)}catch{this.x=null}}vol(){this.x&&(this.set(this.gS.gain,this.sfx*.8,.03),this.set(this.gM.gain,this.mus*.5,.03))}hush(t){this.x&&(t?this.x.suspend():this.x.resume())?.catch?.(()=>{})}set(t,e,n=.05){t.setTargetAtTime(e,this.x.currentTime,n)}tune(t){this.tk!==t&&(this.tk=t,this.T=kf[t],this.comp=this.T&&Nx(this.T),this.bar=this.st=this.nx=0)}tick(){if(!this.x||!this.comp||this.x.state!=="running")return;let t=this.x,e=60/this.T.bpm/4;for(this.nx<t.currentTime&&(this.nx=t.currentTime+.06);this.nx<t.currentTime+.22;){if(this.mus>0)for(let[n,s,r]of this.comp(this.bar,this.st))this.play(n,r,Math.pow(2,s/12)*(n==="hat"?.96+Math.random()*.08:1),n==="lead"?.18:n==="chug"||n==="power"?-.2:n==="skinHi"?.3:0,this.nx,this.duck);this.nx+=e,++this.st===16&&(this.st=0,this.bar++)}}play(t,e=1,n=1,s=0,r=0,a){let o=this.x;if(!o||!this.b[t]||e<.01)return;let c=o.createBufferSource(),l=o.createGain();if(c.buffer=this.b[t],c.playbackRate.value=n,l.gain.value=e,c.connect(l),s&&o.createStereoPanner){let h=o.createStereoPanner();h.pan.value=Ne(s,-1,1),l.connect(h),h.connect(a||this.gS)}else l.connect(a||this.gS);!a&&"hit smash crash thud clang pop horn land".includes(t)&&l.connect(this.cv),c.start(r)}ride(t,e,n,s={}){if(!this.x)return;let r=this.x,a=t.v,o=a/82,c=s.eng||"B",l=Uf[c],h=!!t.down,d=n&&!h,u=t.air?.25:Ne(.35+t.aL*.05,.12,1),p=t.cut>0?.25:1,g=Ne(t.rpm+(t.boost?.06:0)+(t.air?.15:0),0,1.15),x=Nf(l.rng[0],l.rng[1],g),m=this.ld=Ix(this.ld??.4,u,10,e);if(this.rpm=g,d&&this.pl>.5&&u<.25&&g>.55)for(let b=0;b<3;b++)this.play("pop",.2,.8+Math.random()*.5,0,r.currentTime+.05+b*.07+Math.random()*.04);this.pl=u;for(let b in this.eng)this.eng[b].forEach((M,T)=>{let v=0;if(b===c){let y=Math.log2(x/th[T]);v=Math.max(0,1-Math.abs(y)/1.25),(T===0&&y<0||T===2&&y>0)&&(v=1),v=Math.sqrt(v),this.set(M.s.playbackRate,Ne(x/th[T],.3,3),.03)}this.set(M.g.gain,v,.03)});this.set(this.muf.frequency,(500+2600*g)*(.55+1.5*m)*(t.boost?1.6:1),.04),this.set(this.eg.gain,d?(.2+.26*m+.07*g)*p*l.k*.92:h&&n?.08:0,.025),this.set(this.wh.s.playbackRate,.35+g*1.9+o,.04),this.set(this.wh.g.gain,d?.015+.04*o*(c==="C"?1.5:.8):0),this.set(this.wn.g.gain,n?Math.pow(o,1.8)*.62*(t.air?1.5:1):0,.12),this.set(this.wn.s.playbackRate,.7+o*.8),this.set(this.hs.g.gain,d&&!t.air?.12*Math.min(1,a/40)*(s.wet??.8):0,.08),this.set(this.hs.s.playbackRate,.6+o),this.set(this.sf.g.gain,s.sea??.3,.3);let f=d&&!t.air?Ne(Math.max((Math.abs(t.beta)-.09)*1.4,t.kap*.3-.06,t.lock>.6&&t.brk>.5&&Math.abs(t.beta)>.04?.16:0),0,.28):0;this.set(this.sk.g.gain,f*Math.min(1,a/10),.04),this.set(this.sk.s.playbackRate,.74+o*.5,.05),this.set(this.gd.g.gain,n?h?Ne(a/14,0,1)*.34:t.rub*.22:0,.04),this.set(this.gd.s.playbackRate,.7+o*.6),this.set(this.wet.gain,s.town?.42:.2,.3),this.set(this.duck.gain,n?h?.4:.75:1,.2);let w=(s.others||[]).map(b=>[Math.abs(b.s-t.s)+Math.abs(b.y-t.y),b]).filter(b=>b[0]<38).sort((b,M)=>b[0]-M[0]);this.riv.forEach((b,M)=>{let T=w[M],v=T?.[1];if(this.set(b.g.gain,n&&T?.24*Math.pow(1-T[0]/38,1.5):0,.08),v){let y=1+Ne((v.s>t.s?a-v.v:v.v-a)/340,-.12,.12);this.set(b.s.playbackRate,(.7+v.b.rpm*.8)*y,.08),b.p&&this.set(b.p.pan,Ne((v.y-t.y)*.3,-.85,.85),.08)}})}quiet(){if(this.x)for(let t of[...Object.values(this.eng).flat(),this.hs,this.wn,this.wh,this.sk,this.gd,...this.riv])this.set(t.g.gain,0,.08)}event(t,e){if(!this.x)return;let n=.92+Math.random()*.16,s=t.u||0,r=t.r,a=!r||r.isP,o=h=>!h||!e?1:Ne(1-Math.abs(h.s-e.s)/70,0,1),c=o(r),l=h=>h&&e?Ne((h.y-e.y)*.25,-.8,.8):0;switch(t.type){case"fall":t.why==="slide"?this.play("scrape",.7*c,.8*n,l(r)):t.why==="ko"?this.play("crash",.5*c,n,l(r)):this.play("smash",(a?.95:.7)*c,n,l(r)),this.play("thud",.5*c,.8,l(r),this.x.currentTime+.12);break;case"clank":this.play("scrape",Ne(s/9,.1,.6)*c,.7*n),this.play("thud",Ne(s/9,.1,.5)*c,1.3*n);break;case"thud":this.play("thud",Ne(s/7,.2,.8)*c,.75*n);break;case"knock":this.play("thud",Ne(s/5,.2,.8)*c,1.1*n),this.play("scrape",Ne(s/6,.15,.6)*c,n);break;case"kerb":case"drop":this.play("thud",(t.type==="kerb"?Ne(s/6,.3,.7):.3)*c,.7*n);break;case"scrape":this.play("scrape",Ne(s/5,.15,.6)*c,n);break;case"scuff":this.play("scrape",Ne(s/7,.08,.4)*c,.6*n);break;case"land":a&&t.w&&this.play("land",Ne(s/6,.2,.8),n);break;case"plant":a&&this.play("thud",Ne(s/4,.15,.5),.9*n);break;case"shift":a&&t.up&&Math.random()<.5&&this.play("pop",.2,.9+Math.random()*.3);break;case"swing":this.play("swing",.45*c,n,l(r));break;case"hit":{let h=o(t.T)*(r.isP||t.T.isP?1:.4);this.play("hit",h,t.kind==="kick"?.78*n:n,l(t.T)),t.cnt&&this.play("clang",.5,1.5),h>.6&&this.duck.gain.setTargetAtTime(.45,this.x.currentTime,.01);break}case"bump":this.play("scrape",Ne(s/8,.1,.4),1.1*n,(t.side||0)*.4),this.play("thud",Ne(s/7,.1,.5),1.2*n);break;case"near":this.play("whoosh",.9,n,t.side*.7);break;case"honk":this.play("horn",.4,t.c.k==="bus"||t.c.k==="truck"?.7:t.c.k==="auto"||t.c.k==="scoot"?1.45:1.05,l({s:0,y:t.c.x}));break;case"cash":t.big&&this.play("cash",.8);break;case"ko":this.play("cash",.8);break;case"count":this.play("beep",.7);break;case"go":this.play("go",.8);break;case"finish":this.play("go",.8,.75);break;case"boost":a&&this.play("whoosh",.5,.7);break;case"ui":this.play(t.k||"hat",t.g||.5,t.p||1);break}}};var kn=(i,t,e,n,s,r,a,o,c)=>({shirt:i,jeans:t,helmet:e,accent:n,paint:s,paint2:r,skin:a,kit:o,bulk:c}),Ff=[{id:"thatha",name:"Thatha Thunder",trait:"brawler",skill:.985,aggro:.8,line:"Have you eaten? Have some steel.",look:kn(["#a81224","#f2b51d",1],"#23262e","#f2b51d","#a81224","#a81224","#f2b51d",.9,"kaapi",.024)},{id:"colonel",name:"Colonel Kudai",trait:"blocker",skill:.995,aggro:.5,line:"This lane is reserved. So is the next one.",look:kn(["#3d5226","#e2d6ac",5],"#5a5034","#3d5226","#e2d6ac","#3f5a2a","#e2d6ac",.8,"idi",.042)},{id:"idli",name:"Idli",trait:"pair",skill:.99,aggro:.7,line:"I go left.",look:kn(["#f3f1ea","#1f7a48",0],"#39424f","#f3f1ea","#1f9a58","#f0ede4","#1f7a48",.7,"puyal",.012)},{id:"vada",name:"Vada",trait:"pair",skill:.985,aggro:.7,line:"I go right.",look:kn(["#e8641a","#fff0d8",2],"#39302a","#e8641a","#fff0d8","#e8641a","#4a2413",.7,"puyal",.012)},{id:"decibel",name:"DJ Decibel",trait:"wild",skill:1.005,aggro:.45,line:"Can you hear this? You will.",look:kn(["#4a1f9e","#2ce0e0",3],"#1c1535","#2ce0e0","#4a1f9e","#2ce0e0","#2b1a5e",.85,"minnal",0)},{id:"filter",name:"Captain Filter",trait:"wild",skill:1.01,aggro:.6,line:"Four cups in. I can see sounds.",look:kn(["#f4c81a","#17181b",2],"#2a2522","#17181b","#f4c81a","#f4c81a","#17181b",.8,"murukku",.004)},{id:"goli",name:"Goli Soda",trait:"brawler",skill:1,aggro:.85,line:"Small bottle. Big pop.",look:kn(["#0fa08e","#e9fff8",4],"#18323a","#0fa08e","#e9fff8","#12b09a","#115a4a",.75,"idi",.03)},{id:"hairpin",name:"Hairpin Hari",trait:"runner",skill:1.03,aggro:.25,line:"Fight whoever you like. I will be at the finish.",look:kn(["#121217","#f0266f",3],"#14131a","#f0266f","#121217","#f0266f","#14131a",.85,"minnal",0)}],yn=[{id:"kili",name:"Kili",note:"Good at everything, scared of nothing.",fist:1,tough:1,light:1,nerve:1,look:kn(["#2f5f5c","#f1e4c4"],"#2b4470","#efe6d2","#a02430","#7d1016","#cdb48a",1)},{id:"surya",name:"Surya Sambar",note:"Hits like a temple bell.",fist:1.35,tough:1.05,light:.9,nerve:.95,look:kn(["#d9480f","#ffd27a",1],"#3a2430","#ffd27a","#d9480f","#b8501a","#f4e4c0",.9)},{id:"bala",name:"Bala Bulldozer",note:"Falls rarely. Apologises never.",fist:1.12,tough:1.4,light:.84,nerve:.9,look:kn(["#1d2c44","#d8b24a",5],"#26241f","#1d2c44","#d8a020","#2a3a48","#d8a020",.75)},{id:"mani",name:"Mani Minnal",note:"Gone before the mirror shows it.",fist:.85,tough:.9,light:1.18,nerve:1.1,look:kn(["#c22a86","#ffffff",0],"#241c3a","#f2f0f4","#e0409a","#7a1a6a","#f2c0e0",.85)},{id:"tea",name:"Tea Kadai Raja",note:"Runs on boost and hot tea.",fist:.95,tough:.95,light:1.02,nerve:1.4,look:kn(["#5f8a1e","#f7ecc4",2],"#4a3a26","#5f8a1e","#f7ecc4","#3c5a1e","#efe0b0",.8)}],_n=[{id:"kaapi",eng:"A",name:"Kaapi 350",note:"Smells of coffee. Steers like a dream.",top:54,acc:1,han:1.05,tough:1,price:0},{id:"murukku",eng:"B",paint:"#b8450f",paint2:"#17181b",fin:{gold:"#2a2a2c"},name:"Murukku 400",note:"Crunchy, twisty, first off the line.",top:53.3,acc:1.24,han:1.02,tough:1,price:4e3},{id:"puyal",eng:"B",paint:"#0a4d58",paint2:"#e6d6b4",fin:{leather:"#6a3a1c"},name:"Puyal 500",note:"A small cyclone with a seat.",top:55.2,acc:1.04,han:1.1,tough:1.05,price:9e3},{id:"idi",eng:"A",paint:"#0e0f12",paint2:"#b57a12",fin:{chrome:"#26262a",alu:"#2c2d31"},name:"Idi 650",note:"Heavy as thunder. Shrugs off punches.",top:56,acc:1.04,han:.88,tough:.68,price:16e3},{id:"minnal",eng:"C",paint:"#d9d6cb",paint2:"#c8102e",fin:{gold:"#c8102e"},name:"Minnal 750",note:"You will arrive before the sound does.",top:57,acc:1.12,han:.96,tough:1.22,price:28e3}],gr=[{id:"easy",name:"Easy",note:"The pack stays with you but tires at the end. Fall three times and you can still win.",pace:44.6,dash:.87,dashV:46,keep:51.5,wait:.84,spread:1.15,block:.1,slip:.9,hurt:.6,aggro:.6,hunters:1,traffic:.7,wreck:7,purse:.7},{id:"normal",name:"Normal",note:"They ride well, stay close and fight for every place. A fall or two can be won back.",pace:47,dash:.84,dashV:50,keep:52.2,wait:.91,spread:1,block:.3,slip:.4,hurt:.9,aggro:.9,hunters:2,traffic:.9,wreck:10,purse:1},{id:"hard",name:"Hard",note:"They hardly ever get it wrong, block you, hit back and remember.",pace:48.6,dash:.8,dashV:50.9,keep:53,wait:.92,spread:.85,block:.55,slip:.15,hurt:1.35,aggro:1.45,hunters:3,traffic:1.05,wreck:13,purse:1.6}],vr={hatch:{hw:.9,hl:1.88,h:1.6,v:17,w:3},auto:{hw:.72,hl:1.4,h:1.75,v:11.5,w:3},bus:{hw:1.28,hl:4.28,h:3.4,v:14,w:1.1},van:{hw:.86,hl:1.67,h:2,v:15.5,w:1.6},truck:{hw:.9,hl:1.92,h:1.8,v:14.5,w:1.6},scoot:{hw:.34,hl:.92,h:1.3,v:12,w:2}};var Gt=1/120,Fn=i=>i<0?-1:1,eh=Object.keys(vr),Ux=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},kx={...rn[0],n:"Pack",help:.95,edge:1,on:.2,up:5,slide:.3},zf=[["#8c1c1a",.1],["#d8d4c8",0],["#22405c",0],["#c89a2a",0],["#2c5c46",0],["#59585c",0],["#e8e4d8",0],["#7a3a1c",0],["#1c1d22",0],["#5b7f94",0]].map(([i])=>[1,3,5].map(t=>{let e=parseInt(i.slice(t,t+2),16)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4})),Lo=class{constructor(t,e,n,s,r){Object.assign(this,{R:t,i:e,def:n,spec:s,isP:!!r}),this.b=new Xi,this.b.feel=r?this.b.feel:{...kx},this.act=null,this.reset(0,0,0)}reset(t,e,n){this.b.reset(t,e,n),Object.assign(this,{grip:100,atk:null,cd:0,hitT:9,hitDir:0,ghost:0,nerve:.35,fin:0,place:0,ko:0,falls:0,tele:0,lastBy:null,lastT:-9,combo:0,push:0,wpn:null,downT:0,draft:0,wh:0})}get riding(){return!this.b.down}get s(){return this.b.s}get y(){return this.b.y}get v(){return this.b.v}},xr=class{constructor(t){this.o=t,this.w=t.world||null,this.w&&(t.solids||=l=>this.w.solids(l)),this.L=gr[t.level??1];let e=this.L,n=this.rnd=Ux((t.seed||1)*7919+13);this.route=Ht.r,this.ev=[],this.t=0,this.clock=0,this.phase="grid",this.count=3.6,this.cash=0,this.cond=100,this.kos=0,this.near=0,this.combo=0,this.comboT=0,this.acc=0,this.live=[],this.grudge=t.grudge||{},this.log={rivalFalls:0,by:{}};let s=t.rider||yn[0],r=t.bike||_n[0],a=this.P=new Lo(this,0,{id:"you",name:"You",trait:"you"},{top:r.top,pull:r.acc,han:r.han*s.light,tough:r.tough/s.tough,fist:s.fist,nerve:s.nerve},!0);t.ride&&(a.b=t.ride),a.reset(0,0,0),a.b.top=a.spec.top,a.b.pull=a.spec.pull,a.b.han=a.spec.han,this.all=[a],Ff.forEach((l,h)=>{let d=.985+n()*.03,u=new Lo(this,h+1,l,{top:e.pace*(1+(r.top-54)/54*.55)*l.skill*d,pull:1.02,han:1.05,tough:1,fist:1,nerve:1});u.b.pull=1.02,u.b.han=1.05,u.gr=Math.min(1,(this.grudge[l.id]||0)*.34),this.all.push(u)});let o=this.route.start,c=[1,4,2,0,5,3,8,7];[a,...this.all.slice(1)].forEach((l,h)=>{let d=l===a?6:c[h-1],u=[-3.6,-.6,2.4][d%3];l.reset(o-5-(d/3|0)*6.2-d%3*1.5,u,0),l.b.near=t.ride?.near||l.b.near,l.b.live=this.live,t.solids&&(l.b.near=t.solids),l.ai={tgt:u,plan:n()*.1,cd:2+n()*3,side:1,mood:3+n()*7,hunt:null,pref:-4.2+n()*4.4,wob:n()*9,slipT:14+n()*30,slip:0,blind:0},l.ai&&h&&(l.form=(n()-.5)*.016)}),this.all.slice(1).map(h=>[h.def.skill+(h.form||0)*2,h]).sort((h,d)=>d[0]-h[0]).forEach(([,h],d)=>{h.ai.spot=[24,10,40,-3,58,84,-16,30][d]*e.spread,h.ai.sway=[22,18,24,20,26,30,26,24][d]*e.spread}),a.b.ghost=0,this.cars=Array.from({length:34},()=>({on:!1,x:1e6,s:1e6,R:0,c:1,n:0,a:1,b:1,h:1.6,vx:0,vs:0,live:1})),this.nextA=60,this.nextB=40,this.hunters=0;for(let l=0;l<9;l++)this.put(l%3?1:-1,o+150+l*62+n()*30);this.w&&this.bind()}bind(){let t=this.w;for(let n of t.gangL)n.off=!0;let e=0;for(let n of this.all)if(!n.isP){let s=t.gangL[e]||t.addRider(n.b,n.def.look);s.b=n.b,s.off=!1,s.wk=0,s.fx=n,s.col=t.gang.look(n.def.look),s.col.pl=n.i,n.act=s,e++}t.me.fx=this.P,t.me.wk=0,t.me.lh=t.me.lg=-1,t.fade=0,t.cs.f=t.cs.g=null,this.P.act=t.me,t.play=this,t.act=this.live}parked(t){let e=Math.floor(t/240),n=this.pk||=new Map;if(!n.has(e)){let s=[];if(this.o.solids)for(let r of this.o.solids(e*240+1)){let a=Math.abs(r.a*r.c)+Math.abs(r.b*r.n),o=Math.abs(r.a*r.n)+Math.abs(r.b*r.c);Math.abs(r.x)-a<5.5&&s.push({s:e*240+r.s,x:r.x,a,b:o,vs:0,dir:0,still:1})}n.set(e,s),n.size>60&&n.delete(n.keys().next().value)}return n.get(e)}ahead(t){let e=this.parked(t);return t%240>60&&t>0?this.live.concat(e,this.parked(t+240)):this.live.concat(e)}emit(t,e){this.ev.push({type:t,...e})}order(){return this.all.filter(t=>!t.cop).sort((t,e)=>t.fin&&e.fin?t.fin-e.fin:t.fin?-1:e.fin?1:e.s-t.s)}addCash(t,e,n){this.phase==="race"&&(this.cash+=t,this.emit("cash",{n:t,why:e,big:n}))}addNerve(t,e){t.nerve=j(t.nerve+e*t.spec.nerve,0,1)}update(t,e){for(this.c=t,this.acc+=Math.min(e,.1);this.acc>=Gt;)this.acc-=Gt,this.step(t);if(this.w)for(let n of this.all)!n.isP&&n.b.down&&(n.act.ds<420||n.act.wk?n.act.tumble(e):n.b.v=0);return this.sync(this.acc),this.acc/Gt}sync(t){let e=this.w;if(e)for(let n of this.live)n.z=e.Z-(n.s+n.vs*t)+0,n.y=-.15}step(t){this.t+=Gt;let e=this.P;this.pace=oe(this.pace??this.L.pace,e.riding?Math.max(e.v,this.L.pace*.93):this.L.pace*.97,.5,Gt);for(let n of this.all)n.b.save();if(this.phase==="grid"){let n=Math.ceil(this.count);this.count-=Gt;let s=Math.ceil(this.count);s!==n&&s<=3&&s>0&&this.emit("count",{n:s}),this.traffic();for(let r of this.all){let a={steer:0,thr:0,brk:1};r.b.t+=Gt,r.b.rpm=oe(r.b.rpm,r.isP?t.thr?.75:.12:.35+.3*Math.sin(this.t*5+r.i*2),9,Gt)}this.count<=0&&(this.phase="race",this.clock=0,this.emit("go",{}));return}this.clock+=Gt,this.spawn(),this.traffic(),this.hunters=0;for(let n of this.all)n.ai&&n.ai.hunt===e&&n.riding&&Math.abs(n.s-e.s)<40&&this.hunters++;for(let n of this.all){if(n.hitT+=Gt,n.cd-=Gt,n.tele=Math.max(0,n.tele-Gt),n.ghost>0&&(n.ghost-=Gt),n.b.ghost=n.ghost,n.b.live=n.ghost>0?Fx:this.live,n.b.down){this.fallen(n),n.b.step(t);continue}let s=n.isP&&this.phase!=="done"&&!this.auto?t:this.think(n);this.ride(n,s)}this.contacts(),this.comboT>0&&(this.comboT-=Gt)<=0&&(this.combo=0);for(let n of this.all)!n.fin&&n.s>=this.route.end&&!n.cop&&(n.fin=this.clock,n.isP&&(n.place=this.order().indexOf(n)+1,this.phase="done",this.emit("finish",{place:n.place})))}ride(t,e){let n=t.b,s=this.q||={},r=e.boost&&t.nerve>.02&&!n.side;t.isP?r&&(t.nerve=Math.max(0,t.nerve-Gt*.3)):r=e.boost;let a=t.atk?.tgt;Object.assign(s,{steer:a&&t.atk.p<.5&&t.atk.steer!==void 0&&Math.abs(a.s-n.s)<5&&(!t.isP||Math.abs(e.steer)<.05||e.steer*(a.y-n.y)>0)?t.atk.steer:e.steer,thr:e.thr,brk:e.brk,boost:r}),t.push>0?(t.push-=Gt,n.pull=t.spec.pull*1.55):n.pull=t.spec.pull,n.top=t.isP?t.spec.top*(t.draft>.5?1.05:1):t.vT||t.spec.top,r&&!t.bst&&this.emit("boost",{r:t}),t.bst=r,n.step(s);for(let o of n.ev)o.r=t,o.type==="fall"?this.fell(t,o):o.type==="land"&&t.isP&&o.w&&n.airT0>.45?(this.addCash(Math.round(n.airT0*8)*10,"Air"),this.addNerve(t,.14)):o.type==="knock"&&(this.hurt(t,j(o.u*2.2,3,12),null,0),o.k&&vr[o.k]&&this.emit("scrape",{r:t})),this.ev.push(o);n.ev.length=0,n.air&&(n.airT0=n.airT),t.isP&&(n.pitch>.16&&this.phase==="race"?(t.wh+=Gt,t.wh>.35&&this.addNerve(t,Gt*.06)):(t.wh>1&&this.addCash(Math.round(t.wh*4)*10,"Wheelie"),t.wh=0),n.d>.5&&n.v>28&&this.addNerve(t,Gt*.035)),t.hitT>2.4&&(t.grip=Math.min(100,t.grip+Gt*(t.isP?9:5))),this.fight(t,e)}fight(t,e){let n=t.atk,s=t.b;if(n){n.t+=Gt,n.p=n.t/n.dur;let r=n.tgt;if(r&&r.riding&&n.p<.5){let a=r.y-s.y,o=r.s-s.s,c=1.02;Math.abs(o)<5&&Math.abs(a)<3.4&&(s.vx+=j((a-Fn(a)*c)*2,-1,1)*Gt*6,n.steer=j(((a-Fn(a)*c)*5-(s.v*Math.sin(s.psi)-r.b.v*Math.sin(r.b.psi))*2.4)/(s.feel.turn*s.han),-1,1),s.v=Math.max(0,s.v+j(r.v-s.v+o*1.6,-9,9)*Gt*4.5))}!n.done&&n.p>=.42&&(n.done=!0,this.strike(t,n)),n.p>=1&&(t.atk=null)}else if(e.atk&&t.cd<=0){let r=this.pick(t),a=e.atk==="kick"?"kick":"punch",o=r?Fn(r.y-s.y):Math.abs(s.inp)>.2?Fn(s.inp):t.side||1,c=a==="punch"?.4:.5;t.isP||(c=Math.max(.6,c*1.5)/(1+(this.L.aggro-1)*.3)),t.side=o,t.atk={type:a,side:o,t:0,p:0,dur:c,tgt:r,done:!1},t.cd=c+(t.isP?.05:.2),t.isP||(t.tele=c*.42),this.emit("swing",{r:t,kind:a})}}pick(t){let e=null,n=1e9;for(let s of this.all)if(s!==t&&s.riding&&!(s.ghost>.4)){let r=Math.abs(s.s-t.s),a=Math.abs(s.y-t.y);r<5&&a<3.4&&r+a*.8<n&&(n=r+a*.8,e=s)}return e}strike(t,e){let n=e.type==="kick"?1.75:1.6,s=null,r=9;for(let c of this.all)if(c!==t&&c.riding&&c.ghost<=0){let l=Math.abs(c.s-t.s),h=(c.y-t.y)*e.side;l<1.7&&h>.1&&h<n&&l+h<r&&(r=l+h,s=c)}if(!s)return;let a=s.atk&&s.atk.p<.42&&!s.atk.done,o=(e.type==="punch"?21:14)*t.spec.fist;t.isP||(o*=s.isP?.62*this.L.hurt:.34),a&&(o*=1.6,s.atk=null,s.cd=.7),o*=s.spec.tough,s.b.shove(e.side*(e.type==="kick"?7.2:2.6)*(s.isP?.8:1),(t.s-s.s)*.3,e.type==="kick"?.55:1.3),t.b.vx-=e.side*(e.type==="kick"?1.3:.5),s.hitDir=e.side,s.b.v*=.985,this.hurt(s,o,t,e.side),this.emit("hit",{r:t,T:s,kind:e.type,cnt:a,side:e.side,dmg:o}),t.isP&&(this.combo++,this.comboT=3.5,this.addNerve(t,a?.16:.08),a&&this.addCash(60,"Counter"),s.ai&&(s.ai.hunt=this.rnd()<.7*this.L.aggro&&s.def.trait!=="runner"?t:s.ai.hunt,s.ai.mood=5))}hurt(t,e,n,s){if(!t.b.down&&(t.grip-=e,t.hitT=0,n&&(t.lastBy=n,t.lastT=this.t),t.grip<=0)){let r=t.b;r.ev.push(),r.fall(n?"ko":"spill",r.v*Math.sin(r.psi)+r.vx,r.v*Math.cos(r.psi),[s||Fn(r.lean),0],4),this.fell(t,{type:"fall",why:n?"ko":"spill"}),this.ev.push({type:"fall",why:"ko",r:t}),r.ev.length=0}}fell(t,e){let n=t.lastBy&&this.t-t.lastT<2.4?t.lastBy:null;t.falls++,t.atk=null,t.grip=0,t.fallV=t.b.v,t.downS=t.s,this.log.by[e.why]=(this.log.by[e.why]||0)+(t.isP?0:1),t.isP||this.log.rivalFalls++;let s=t.b.hitO;s&&s.live&&(s.stop=2.2,s.rollV=(s.rollV||0)+Fn(s.x-t.y)*.5,s.pitV=(s.pitV||0)-.5),t.b.hitO=null,t.isP&&(this.combo=0,this.cond-=this.L.wreck*(.6+.4*j(t.fallV/50,0,1))*j(t.spec.tough,.7,1.1),this.cond<=0&&(this.cond=0,this.phase==="race"&&(this.phase="lost",this.lost="wreck",this.emit("lost",{kind:"wreck"})))),n&&n.isP&&n!==t&&(this.kos++,n.ko++,this.addNerve(n,.35),this.addCash(250+(this.combo>2?100:0),t.def.name+" down",1),this.emit("ko",{T:t})),t.lastBy=null}fallen(t){let e=t.b.down;if(t.downT=e.t,t.isP){!this.w&&e.t>(this.c?.thr?2.3:3.2)&&this.back(t.downS+t.fallV*1.15);return}t.act?.wk||(t.b.s=Math.min(t.b.s,t.downS+t.fallV*1.2*(1-Math.exp(-e.t*1.6))));let n=this.P,s=t.s>n.s-6&&t.s<n.s+130&&this.w,r=t.need||=3.2+this.rnd()*2.4;if(e.t>r&&(!s||e.t>r+5)){let a=t.act?.wk?this.w.Z-t.act.body.p[0].z:t.downS+t.fallV*1.1;t.need=0,this.up(t,a,13)}}get canStand(){let t=this.P.b.down,e=this.w?.me;return this.phase!=="lost"&&t&&t.t>1.3&&(this.c?.thr&&t.t>1.5||e?.lying)}back(t){this.up(this.P,t+2,15),this.emit("up",{r:this.P})}up(t,e,n){let s=j(t.act?.wk?t.act.body.p[0].x:t.b.y,-4.6,4.6),r=1e9;if(this.phase==="grid")return;for(let o of[s,-3.6,-.9,1.2,3.8]){let c=Math.abs(o-s)*.4+(o>0?1.5:0);for(let l of this.ahead(e))l.s>e-14&&l.s<e+60&&Math.abs(l.x-o)<l.a+.8&&(c+=20);c<r&&(r=c,t.upY=o)}t.act&&(t.act.wk=0,t.act.lh=t.act.lg=-1);let a=t.b.feel;t.b.reset(Math.max(e,this.route.start-30),t.upY,n),t.b.feel=a,t.grip=t.isP?100:78,t.ghost=t.isP?2.2:1.6,t.push=t.isP?3.2:2,t.hitT=9,t.atk=null,t.ai&&(t.ai.tgt=t.upY,t.ai.hunt=null,t.ai.blind=0)}lane(t,e,n,s){let r=this.route.zone(t);return-e*(n?r===4||r===0&&e>0?3.82-s:3.75:1.55)}put(t,e){let n=this.cars.find(u=>!u.on),s=this.route.zone(e);if(!n||e>this.route.total-80)return;let r=this.rnd()*eh.reduce((u,p)=>u+vr[p].w,0),a=eh[0];for(let u of eh)if(r-=vr[u].w,r<=0){a=u;break}s===4&&a==="bus"&&(a="auto");let o=vr[a],c=this.rnd()<(a==="bus"||a==="auto"||a==="scoot"?.85:t<0?.72:.58),l=this.lane(e,t,c,o.hw);for(let u of this.live)if(Math.abs(u.s-e)<(u.dir===t?24:16)&&Fn(u.x)===Fn(l))return;let h=zf[this.rnd()*zf.length|0],d=o.v*(.88+this.rnd()*.26)*(s===4?.75:1);Object.assign(n,{on:!0,k:a,dir:t,s:e,x:l,x0:l,out:c,a:o.hw,b:o.hl,hw:o.hw,hl:o.hl,h:o.h,R:Math.hypot(o.hw,o.hl)+.4,vs:d*t,vx:0,v0:d,soft:a==="scoot"?1:0,yaw:t>0?0:Math.PI,spin:0,brk:0,lamp:1,pitch:0,roll:0,heave:0,pitV:0,rollV:0,steer:0,c:a==="auto"?[.8,.52,.02]:h,c2:a==="auto"?[.01,.15,.04]:a==="bus"?[.75,.68,.5]:h,stop:0,honk:0,close:0,ph:this.rnd()*9}),this.live.push(n)}spawn(){let t=this.P,e=this.L.traffic,n=this.route.zone(t.s+480);this.nextA-=Math.max(0,t.v-14)*Gt,this.nextB-=(t.v+14)*Gt;let s=t.s+500+this.rnd()*60,r=n===3?1.25:1;this.nextA<=0&&(this.put(1,s),this.nextA=Ft(75,200,this.rnd())/e*r),this.nextB<=0&&(this.put(-1,s),this.nextB=Ft(130,340,this.rnd())/e*r)}traffic(){let t=this.P,e=this.live;for(let n=e.length-1;n>=0;n--){let s=e[n];if(s.s<t.s-110||s.s>t.s+720){s.on=!1,e.splice(n,1);continue}let r=s.v0;s.stop>0&&(s.stop-=Gt,r=Math.min(r,3));for(let u of e)if(u!==s&&u.dir===s.dir&&Math.abs(u.x-s.x)<1.5){let p=(u.s-s.s)*s.dir-s.b-u.b;p>0&&p<16&&(r=Math.min(r,Math.abs(u.vs)*p/16))}for(let u of this.all){let p=(u.s-s.s)*s.dir-s.b;if(p>-1&&p<32&&Math.abs(u.y-s.x)<s.a+.7){let g=u.b.down?0:u.v*s.dir;g<r&&(r=Math.min(r,Math.max(0,g)+(p<5?0:p*.45)))}}let a=Math.abs(s.vs),o=a+j(r-a,-20*Gt,4*Gt),c=(o-a)/Gt;s.vs=o*s.dir,s.s+=s.vs*Gt,s.spin+=o*Gt/.29,s.brk=oe(s.brk,c<-3?1:0,12,Gt),s.pitV+=((j(-c*.0022,-.02,.045)-s.pitch)*90-s.pitV*5)*Gt,s.pitch+=s.pitV*Gt,s.rollV+=((j(xn(s.s)*o*o*.012*s.dir,-.05,.05)+Math.sin(s.s*.13+s.ph)*.004-s.roll)*70-s.rollV*3.6)*Gt,s.roll+=s.rollV*Gt;let l=s.s-t.s;s.out&&(s.x0=this.lane(s.s+s.dir*12,s.dir,1,s.a));let h=s.x0+(s.k==="auto"?Math.sin(this.t*.7+s.ph)*.14:0);s.dir<0&&l>0&&l<70&&Math.abs(t.y-s.x)<1.7&&(h=Math.min(4.6,s.x0+.8),s.honk||(s.honk=1,this.emit("honk",{c:s})));let d=j((h-s.x)*1.4,-1.1,1.1);s.vx=oe(s.vx,d,4,Gt),s.x+=s.vx*Gt,s.steer=j(s.vx/Math.max(o,4)*1.5*s.dir,-.4,.4),s.yaw=(s.dir>0?0:Math.PI)-s.vx/Math.max(o,6)*s.dir}}contacts(){let t=this.P,e=t.b;if(t.riding&&this.phase==="race"){let n=0;for(let s of this.live){let r=Math.abs(s.s-e.s),a=Math.abs(s.x-e.y);!s.close&&r<s.b+.8&&a<s.a+1.15&&Math.abs(e.v-s.vs)>17&&t.ghost<=0&&(s.close=1,this.near++,this.combo++,this.comboT=3.5,this.addNerve(t,s.dir<0?.15:.1),this.addCash(s.dir<0?40:25,"Close"),this.emit("near",{c:s,side:Fn(s.x-e.y)})),s.dir>0&&s.s-e.s>2&&s.s-e.s<20&&a<1.3&&(n=1)}for(let s of this.all)s!==t&&s.riding&&s.s-e.s>1.5&&s.s-e.s<13&&Math.abs(s.y-e.y)<1&&(n=1);t.draft=oe(t.draft,n,2.5,Gt),n&&this.addNerve(t,Gt*.03)}for(let n=0;n<this.all.length;n++){let s=this.all[n];if(!(!s.riding||s.ghost>0))for(let r=n+1;r<this.all.length;r++){let a=this.all[r];if(!a.riding||a.ghost>0)continue;let o=a.s-s.s,c=a.y-s.y;if(Math.abs(o)>1.95||Math.abs(c)>.64)continue;let l=s.b,h=a.b;if(Math.abs(s.b.pr.s-a.b.pr.s)>=1.9){let[d,u]=o>0?[s,a]:[a,s],p=d.b.v-u.b.v;if(p>0){if(d.b.v-=p*.7,u.b.v+=p*.25,p>5&&(d.b.shake(.3),u.b.shake(.35),u.b.cfV+=.6),p>14){let g=d.isP||u.isP?1:.3;this.hurt(u,12*g,d,Fn(u.y-d.y)),this.hurt(d,9*g,null,0)}d.b.s=u.b.s-1.96,(d.isP||u.isP)&&this.emit("bump",{u:p})}}else{let d=Fn(c||1),u=(.65-Math.abs(c))/2,p=s.isP?.7:1,g=a.isP?.7:1,x=l.v*Math.sin(l.psi)+l.vx,m=h.v*Math.sin(h.psi)+h.vx,f=(x-m)*d;if(l.y-=u*d*p,h.y+=u*d*g,f>0&&(l.vx-=f*d*.62*p,h.vx+=f*d*.62*g,l.leanV-=f*d*.22,h.leanV+=f*d*.22,f>1.6&&(l.shake(f*.07),h.shake(f*.07),(s.isP||a.isP)&&this.emit("bump",{u:f,side:s.isP?d:-d}),f>3))){let w=s.isP||a.isP?1:.3;this.hurt(a,f*1.6*(s.isP?1:.6)*w,s,d),this.hurt(s,f*.8*w,null,-d)}}}}}think(t){let e=t.ai,n=this.P,s=t.b,r=this.L,a=e.c||={steer:0,thr:1,brk:0,atk:null,boost:!1};a.atk=null,a.boost=!1;let o=t.def.trait,c=n.s-s.s,l=t.isP;e.cd-=Gt,e.mood-=Gt;let h=t.spec.top,d=this.route.zone(s.s);if(!l&&this.phase==="race"){let f=(s.s-this.route.start)/this.route.len,w=Vt(r.dash-.04,r.dash+.04,f),b=n.spec.top*1.075,M=r.dashV*(.965+.035*t.def.skill+(t.form||0))*(1+(n.spec.top-54)/54*.6),T=e.spot+e.sway*Math.sin(this.clock*(.1+t.i*.008)+t.i*1.9),v=T+c,y=j(this.pace+j(v*.14,-8,8),r.pace*(r.wait-(e.spot<35?j((-c-70)*9e-4,0,.11):0)),Math.min(b,r.keep*(1+(n.spec.top-54)/54*.6)+j((c-8)*.12,0,7.5)));h=Ft(y,M+j((c-12)*.07,0,4.5)-j((-c-70)*.03,0,3.5),w),this.clock<8&&(h=Math.min(h,t.spec.top*(.9+this.clock*.0125))),h=Math.min(h,b)}if((this.phase==="done"||s.s>this.route.end)&&(h=s.s>this.route.end+90?0:Math.min(h,27)),!l&&this.phase==="race"&&(e.slip>0?e.slip-=Gt:(e.slipT-=Gt*r.slip*(o==="wild"?1.5:o==="runner"?.7:1))<=0&&(e.slipT=20+this.rnd()*40,e.slip=1.1+this.rnd()*1.3,e.kind=this.rnd()<.55?"blind":"wide",e.dir=Math.abs(xn(s.s+40))>.0012?-Fn(xn(s.s+40)):this.rnd()<.5?-1:1)),!l&&e.mood<=0){e.mood=3.5+this.rnd()*6;let f=t.def.aggro*r.aggro+(t.gr||0)*.5;if(e.hunt=o!=="runner"&&this.hunters<r.hunters+(o==="pair"?1:0)&&Math.abs(c)<60&&n.riding&&n.ghost<=0&&this.clock>9&&this.rnd()<f?n:null,!e.hunt&&this.rnd()<.22*t.def.aggro){let w=this.all.find(b=>b!==t&&!b.isP&&b.riding&&Math.abs(b.s-s.s)<22);w&&(e.hunt=w)}e.side=this.rnd()<.5?1:-1,t.def.id==="idli"&&(e.side=1),t.def.id==="vada"&&(e.side=-1),e.pref=o==="wild"?-4.4+this.rnd()*8.2:-4.6+this.rnd()*5,e.block=this.rnd()<r.block*(o==="blocker"?1.6:1)}let u=e.pref,p=e.hunt;if(!l&&!p&&e.block&&c<-3&&c>-26&&n.riding&&this.clock>9&&(u=n.y),p&&(!p.riding||p.ghost>0||Math.abs(p.s-s.s)>80))e.hunt=null;else if(p){let f=p.s-s.s,w=p.y-s.y;Math.abs(f)<9&&Math.abs(w)>.5&&(e.side=w>0?1:-1),u=p.y-e.side*1.12,(u<(e.near?-3.2:-5.2)||u>(e.nearR?3.2:5.2))&&(e.side*=-1,u=p.y-e.side*1.12),Math.abs(f)<60&&(h=Math.min(n.spec.top*1.06,p.v+j(f*1.1,-12,12))),o==="blocker"&&f<4&&f>-26&&(u=p.y,h=p.v+j((-6+f*-1)*.8-1,-9,6),Math.abs(f)<3&&(u=p.y-e.side*1.15)),Math.abs(f)<1.6&&Math.abs(w)<1.6&&Math.abs(w)>.5&&e.cd<=0&&(a.atk=this.rnd()<.3||Math.abs(p.y)>4&&w*p.y>0&&this.rnd()<.5?"kick":"hit",e.cd=(Ft(2,.95,j(t.def.aggro+(t.gr||0)*.3,0,1))+this.rnd()*.9)/r.aggro*(p.isP?1.5:1.25))}if(l&&this.auto?.fight&&this.pick(t)&&t.cd<=0&&this.rnd()<.04&&(a.atk=this.rnd()<.3?"kick":"hit"),(e.plan-=Gt)<=0){e.plan=.1+t.i%4*.012;let f=e.slip>0&&e.kind==="blind",w=d===4?4.7:5,b=this.ahead(s.s),M=s.v*Math.sin(s.psi)+s.vx,T=1e9,v=s.y,y=0;for(let S=0;S<13;S++){let E=-w+S*w/6,_=Math.abs(E-u)*(p?1.5:.5)+Math.abs(E-s.y)*.5+Math.abs(E-e.tgt)*.5+(E>0&&!p?1.2:0),A=0;for(let P of b){if(f&&!P.still)continue;let D=s.v-P.vs,N=P.s-s.s;if(N<-P.b-2||N>260||D<-2)continue;let U=Math.max(0,N-P.b-1)/Math.max(D,3);if(U>5.6)continue;let k=Math.max(0,U-.32),q=s.y+M*Math.min(U,.32),z=E-q,K=Fn(z),J=K*M*k+1.8*k*k,ct=q+K*Math.min(Math.abs(z),J,3.6*k),ot=P.a+.88,_t=Math.abs(P.x+(P.vx||0)*Math.min(U,1.5)-ct);_t<ot?(_+=90/(U+.25),U<1.9&&(A=1)):_t<ot+.5&&(_+=7/(U+.3)),(E-P.x)*(s.y-P.x)<0&&U<.85&&(_+=60)}for(let P of this.all)if(P!==t&&P!==p&&P.riding){let D=P.s-s.s;D>-2&&D<16&&Math.abs(P.y-E)<1?_+=s.v>P.v?6:2:D>0&&D<60&&P.b.down&&Math.abs(P.y-E)<1.3&&(_+=25)}_<T&&(T=_,v=E,y=A)}e.near=b.some(S=>S.still&&S.x<0&&S.s>s.s-4&&S.s<s.s+70),e.nearR=b.some(S=>S.still&&S.x>0&&S.s>s.s-4&&S.s<s.s+70),e.tgt=e.slip>0&&e.kind==="wide"?j(e.dir*(Math.abs(xn(s.s))>.002?6.4:5.3),e.near?-3:-9,e.nearR?3:9):v,e.brk=y}let g=s.feel,x=g.turn*s.han,m=(e.tgt-s.y)*1.5-(s.v*Math.sin(s.psi)+s.vx+(9.81*Math.tan(s.lean)-xn(s.s)*s.v*s.v)*.16)*2.1+(1-g.bend)*xn(s.s)*s.v*s.v;return t.vT=Math.max(h,6),a.steer=Math.abs(m)<.15?0:j(m/x,-1,1),a.thr=s.v<h&&!(e.brk&&s.v>7)?1:0,a.brk=e.brk&&s.v>9?.9:s.v>h+5?j((s.v-h)*.06,0,.8):0,h<=0&&(a.thr=0,a.brk=.5),a.brk&&(a.thr=0),a}},Fx=[];var Et=i=>document.querySelector(i),ji=i=>[...document.querySelectorAll(i)],Ji=globalThis.__FILES,Pr=document.body,Pe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},si=Object.keys(ar),Wf=/^(d_|(zp|lg|gs|lm|ls)\d|zsun|sky_d)/,zx=i=>new Set(Object.keys(Ji).filter(t=>!Wf.test(t)||t.startsWith("d_")===(si[i]==="day")).map(t=>Ji[t])),uh=1,Bf=0,Of=new Set,Hf={},qf=i=>{Et("#bar i").style.transform=`scaleX(${i})`};globalThis.__load=async i=>{let t=Ji[i];Hf[t]||=globalThis.__imp(t).then(s=>(Bf++,qf(.8*Math.min(1,Bf/uh)),s.default));let e=await Hf[t],n=Xu(e[i]);return!Wf.test(i)&&(!/^r_/.test(i)||Of.has(i))&&(e[i]=null),Of.add(i),n};var la=Et("#c"),ui=matchMedia("(pointer:coarse)").matches,Mr=new URLSearchParams(location.search),Ae=new Io,qn=Object.keys(qi),st={map:0,hour:0,bike:0,rider:0,level:1,cash:0,races:0,wins:0,best:{},grudge:{},feel:0,view:0,sfx:1,mus:.7,q:-1};try{Object.assign(st,JSON.parse(localStorage.getItem("mk_save")||"{}"))}catch{}var fi=()=>{try{localStorage.setItem("mk_save",JSON.stringify(st))}catch{}};for(let[i,t]of[["map",qn.length],["hour",si.length],["bike",_n.length],["rider",yn.length],["level",3],["feel",rn.length],["view",pr.length]])st[i]=j(st[i]|0,0,t-1);var ut,Dt=null,de="open",ma=[],ha=0,hi={},bs={},Ms=!1,di=0,Rn=!0,_r=0,Vf=0,Xf=i=>i+(i===1?"st":i===2?"nd":i===3?"rd":"th");var rh=i=>`${i/60|0}:${(i%60).toFixed(1).padStart(4,"0")}`,ws=(i,t,e)=>Ae.event({type:"ui",k:i,g:t,p:e}),Uo=()=>{let i=innerWidth,t=innerHeight;la.style.width=i+"px",la.style.height=t+"px",ut.resize(i,t,devicePixelRatio||1)},fa=i=>{clearTimeout(Vf);let t=Et("#fade");t.style.transition="opacity .16s",t.style.opacity=1,Vf=setTimeout(()=>{i(),ut.post.first=!0,t.style.transition="opacity .5s",t.style.opacity=0},170)},Li=(i,t,e,n,s,r,a,o)=>{i.up.set(0,1,0),i.position.set(t,e,n),i.lookAt(s,r,a),i.fov=o*(i.aspect<1?1.45:1)},ii=()=>performance.now()/1e3;var ah=[(i,t,e)=>Li(i,t.x+2.4-e*.25,.62,t.z-5.4+e*.55,t.x-.3,.95,t.z+1.5,44),(i,t,e)=>Li(i,j(t.x-3.4,-6.5,5),1+e*.1,t.z+3.4-e*.7,t.x+.4,.8,t.z-2,52),(i,t,e)=>Li(i,j(t.x*.4+2,-5,5),3.4+e*.5,t.z+9+e*.4,t.x*.6,.9,t.z-12,46),(i,t,e)=>Li(i,t.x+1.7,.46,t.z+1.9-e*.32,t.x-.15,.74,t.z-.5,48)],Do=0,da=0,wr=i=>{ut.mode="x",ut.shot=i,da=ii(),ut.post.first=!0},Yf=()=>{ut.mode="ride",ut.view=st.view,ut.post.first=!0,ut.cs.roll=0,ut.cs.f=ut.cs.g=null},Zf=i=>wr((t,e)=>{i(t,e,ii()-da),t.aspect>1.2&&t.rotateY(.15)}),pa=()=>{Rn=!0,Xr(qn[st.map]),ut.setRoute(),ut.show("all"),ut.wear(yn[st.rider],_n[st.bike]);let i=Ht.r.len;Dt=new xr({ride:ut.sim,world:ut,level:1,seed:Math.random()*1e6|0,rider:yn[st.rider],bike:_n[st.bike]}),Dt.auto={fight:1};let t=i*[.03,.16,.3,.62,.72][Math.random()*5|0];Dt.all.forEach((e,n)=>{e.reset(Ht.r.start+t-n*3.4+8,-3.2+n%3*2.3,40),e.ai&&(e.ai.mood=1+n*.4)}),Dt.phase="race",Dt.clock=12,Dt.cars.forEach(e=>{e.on=!1}),Dt.live.length=0;for(let e=0;e<5;e++)Dt.put(e%2?1:-1,ut.sim.s+120+e*70);ut.sim.feel=rn[0],Do=0,Zf(ah[0]),Ae.quiet()},nh=i=>{Rn=!1,Dt=null,ut.play=null,ut.act=[];for(let t of ut.gangL)t.off=!0;ut.me.fx=null,Xr(qn[st.map]),ut.setRoute(),ut.sim.reset(Ht.r.start-1.5,-1.3,0),ut.sim.v=0,ut.show(i),ut.wear(yn[st.rider],_n[st.bike])},Bx={race:()=>"",how:()=>"",set:()=>"",resume:()=>"",again:()=>"",quit:()=>""},cn=(i,t)=>{!t&&de!==i&&ma.push(de),de=i;for(let n of ji(".scr"))n.classList.toggle("on",n.id===i);if(Pr.classList.toggle("race",!i),!i){document.activeElement?.blur();return}let e=Et("#"+i);Ox(e)},Ox=i=>{let t=i.querySelector("[data-a].sel")||i.querySelector(".list button, .btn");t?.closest(".list")?Ar(t):i.querySelector(".btn")?.focus({preventScroll:!0}),i.querySelector(".sheet")&&(i.querySelector(".sheet").scrollTop=0)},Ar=i=>{i.closest(".list").querySelectorAll("button").forEach(e=>e.classList.toggle("sel",e===i));let t=i.closest(".scr").querySelector(".say");t&&(t.textContent=Bx[i.dataset.a]?.()||"")},pi=[{k:"map",t:"Road",n:qn.length,v:()=>qi[qn[st.map]].name,note:()=>{let i=qi[qn[st.map]],t=st.best[qn[st.map]+st.level];return`${(i.len/1e3).toFixed(1)} km. ${i.note}`+(t?` Your best is ${rh(t.t)}.`:"")}},{k:"hour",t:"Time of day",n:si.length,v:()=>ar[si[st.hour]].n,note:()=>si[st.hour]==="day"?"Clear sky and a dry road.":"Low sun, wet road, lamps on."},{k:"level",t:"Rivals",n:3,v:()=>gr[st.level].name,note:()=>gr[st.level].note},{k:"bike",t:"Bike",n:_n.length,v:()=>_n[st.bike].name,note:()=>_n[st.bike].note},{k:"rider",t:"Rider",n:yn.length,v:()=>yn[st.rider].name,note:()=>yn[st.rider].note}],Cn=0,oh="",$f=i=>{let t=st.hour;if(ut.tod===si[t])return i?.();uh=1e9,Et("#nt").textContent="Changing the light",ut.light(si[t]).then(()=>{st.hour===t&&(ut.post.first=!0,de==="ready"&&Rr(),i?.())}).catch(()=>{st.hour=si.indexOf(ut.tod),fi(),de==="ready"&&(Rr(),Et("#nt").textContent="That light could not be loaded. Try again.")})},fh=()=>{let i=pi[Cn].k,t=i==="map"||i==="hour"||i==="level"?"road":i;oh!==t+(t==="road"?st.map:"")&&(oh=t+(t==="road"?st.map:""),fa(()=>{t==="road"?(nh(""),_r=Ht.r.start+260,ut.sim.s=_r,wr((e,n)=>{let s=Math.sin(ii()*.17)*3.2;Li(e,s,7.4+Math.sin(ii()*.23)*1.6,n.z,s*.4,2.6,n.z-34,56)})):t==="bike"?(nh("bike"),wr((e,n)=>{let s=2.25+(ii()-da)*.16,r=e.aspect<1?3.4:2.9;Li(e,n.x+Math.sin(s)*r,.86,n.z+Math.cos(s)*r,n.x,.34,n.z,40)})):(nh("all"),wr((e,n)=>{let s=2.62+Math.sin((ii()-da)*.22)*.42,r=2.5;Li(e,n.x+Math.sin(s)*r,1.25,n.z+Math.cos(s)*r,n.x,.72,n.z,42)}))}))},Rr=()=>{ji(".opt").forEach((i,t)=>{i.classList.toggle("sel",t===Cn),i.querySelector("b").textContent=pi[t].v()}),Et("#nt").textContent=pi[Cn].note(),Et("#plan").classList.toggle("on",Cn===0),Cn===0&&Vx(qi[qn[st.map]])},Kf=i=>{Cn=(i+pi.length)%pi.length,Rr(),fh()},Jf=i=>{let t=pi[Cn];st[t.k]=(st[t.k]+i+t.n)%t.n,fi(),ws("swing",.4,1+i*.1),Rr(),t.k==="hour"?$f():(t.k==="bike"||t.k==="rider")&&ut.wear(yn[st.rider],_n[st.bike]),fh()},Hx=()=>{oh="",cn("ready",!0),Cn=0,Rr(),fh()};pi.forEach((i,t)=>{let e=Pe("div","opt"),n=Pe("span");e.append(Pe("small","",i.t),Pe("b"));for(let[s,r,a]of[["\u2039",-1,"Previous "],["\u203A",1,"Next "]]){let o=Pe("button","arr",s);o.setAttribute("aria-label",a+i.t.toLowerCase()),o.onclick=c=>{c.stopPropagation(),Cn!==t&&(Cn=t),Jf(r)},n.append(o)}e.append(n),e.onclick=()=>Kf(t),Et("#opts").append(e)});{let i=Pe("button","btn","Race");i.id="go",i.append(Pe("kbd","","Enter")),i.onclick=()=>Er(),Et("#opts").append(i)}var Vx=i=>{let t=Ht.k===qn[st.map]?Ht.r:Xr(qn[st.map]),e=[],n=[],s=0,r=0,a=0;for(let m=t.start;m<=t.end;m+=20)a+=t.curv(m)*20*2.2,s+=Math.cos(a)*20,r+=Math.sin(a)*20,e.push([s,r,m]),n.push(t.height(m));let o=(m,f,w)=>{let b=Math.min(...m.map(S=>S[0])),M=Math.max(...m.map(S=>S[0])),T=Math.min(...m.map(S=>S[1])),v=Math.max(...m.map(S=>S[1])),y=Math.min(f/(M-b),w/Math.max(v-T,1));return S=>[(S[0]-b)*y+(f-(M-b)*y)/2,(S[1]-T)*y+(w-(v-T)*y)/2]},c=o(e,410,96),l=e.map(m=>{let[f,w]=c(m);return[f+10,w+22]}),h=m=>m.map((f,w)=>(w?"L":"M")+f[0].toFixed(1)+" "+f[1].toFixed(1)).join(""),d=Math.max(...n,8),u=`<path d="${h(l)}" fill="none" stroke="#11151a" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="${h(l)}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;for(let m of t.S)if(m.a>t.start){let f=j(Math.round((m.a-t.start)/20),0,l.length-1);u+=`<circle cx="${l[f][0].toFixed(1)}" cy="${l[f][1].toFixed(1)}" r="5.5" fill="#11151a" stroke="#fff" stroke-width="3"/>`}let p=l[0],g=l[l.length-1];u+=`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#ffd12b" stroke="#11151a" stroke-width="3"/><circle cx="${g[0]}" cy="${g[1]}" r="9" fill="#ff4530" stroke="#11151a" stroke-width="3"/>`;let x=n.map((m,f)=>[10+f/(n.length-1)*410,180-(m+1)/(d+1)*30]);u+=`<path d="${h(x)}L420 184L10 184Z" fill="#fff" opacity=".38"/>`,Et("#plan").innerHTML=u},dh=(i,t,e,n)=>t.map((s,r)=>{let a=Pe("button","",s);return a.onclick=()=>{n(r),fi(),Fo()},Et(i).append(a),a}),Gx=["Automatic","Low","Medium","High","Best"],Wx=dh("#fb",rn.map(i=>i.n),0,i=>Qf(i)),qx=dh("#vb",pr.map(i=>i.n),0,i=>ph(i)),Xx=dh("#qb",Gx,0,i=>{st.q=i-1,ut.sc_=1,i||(st.aq=0),ut.setQ(i?i-1:ui?0:2),fi()}),Fo=()=>{Wx.forEach((i,t)=>i.setAttribute("aria-pressed",t===st.feel)),qx.forEach((i,t)=>i.setAttribute("aria-pressed",t===st.view)),Xx.forEach((i,t)=>i.setAttribute("aria-pressed",t===st.q+1)),Et("#ft").textContent=rn[st.feel].t,Et("#sx").value=st.sfx,Et("#mx").value=st.mus},Qf=i=>{st.feel=(i+rn.length)%rn.length,Dt&&!Rn&&(ut.sim.feel=rn[st.feel])},ph=i=>{st.view=(i+pr.length)%pr.length,ut.mode==="ride"&&Yf()};for(let[i,t]of[["#sx","sfx"],["#mx","mus"]])Et(i).oninput=e=>{st[t]=Ae[t]=+e.target.value,Ae.vol(),fi(),t==="sfx"&&ws("thud",.6)};Ae.sfx=st.sfx;Ae.mus=st.mus;var Yx={keys:[[["\u2190","\u2192"],"Steer",["ArrowLeft","ArrowRight"]],[["\u2191"],"Gas",["ArrowUp"]],[["\u2193"],"Brake",["ArrowDown"]],[["Space"],"Boost",["Space"]],[["X"],"Punch",["KeyX"]],[["C"],"Kick",["KeyC"]],[["V"],"Change the camera",["KeyV"]],[["F"],"Change the handling",["KeyF"]],[["P"],"Pause",["KeyP"]],[["W","A","S","D"],"Ride with these instead",["KeyW","KeyA","KeyS","KeyD"]]],pads:[[["Stick"],"Steer",[]],[["RT"],"Gas",[]],[["LT"],"Brake",[]],[["A"],"Boost",[]],[["X"],"Punch",[]],[["B"],"Kick",[]],[["Y"],"Change the camera",[]],[["Menu"],"Pause",[]]]},mh=i=>{ji("#hw button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.h===i)),Et("#hand").style.display=i==="hand"?"":"none";let t=Et("#keys");t.hidden=i==="hand",t.replaceChildren();for(let[e,n,s]of Yx[i]||[]){let r=Pe("div"),a=Pe("span");e.forEach((o,c)=>{let l=Pe("b","cap",o);l.dataset.c=s[c]||"",a.append(l)}),r.append(a,n),t.append(r)}};ji("#hw button").forEach(i=>{i.onclick=()=>mh(i.dataset.h)});var Qe={pos:Et("#pos b"),sp:Et("#sp"),bo:Et(".bo"),dn:Et("#dn"),big:Et("#big"),log:Et("#log"),tags:Et("#tags"),way:Et("#way")},Sr=[],ih=[],ua="",ch={},ys=(i,t,e)=>{ch[i]!==t&&(ch[i]=t,e(t))},br=(i,t)=>{let e=Qe.big;e.className=t?"name":"",e.textContent=i,e.offsetWidth,e.classList.add("see")},ko=(i,t)=>{let e=Pe("div","",i+" ");for(t&&e.append(Pe("b","","+"+t)),Qe.log.append(e);Qe.log.children.length>2;)Qe.log.firstChild.remove();setTimeout(()=>e.remove(),2400)},Er=()=>{if(ut.tod!==si[st.hour])return $f(Er);de===""&&!di&&Dt&&!Rn&&!Ms&&Dt.clock<.1||(fi(),window.dispatchEvent(new window.Event("mk:race")),ws("go",.4,.8),hi={},bs={},ma=[],cn("",!0),fa(()=>{Rn=!1,Ms=!1,di=0,Xr(qn[st.map]),ut.setRoute(),ut.show("all"),ut.wear(yn[st.rider],_n[st.bike]),ut.fade=0,ut.sim.feel=rn[st.feel],Dt=new xr({ride:ut.sim,world:ut,level:st.level,seed:st.races*7+st.map+1+(Math.random()*1e3|0),rider:yn[st.rider],bike:_n[st.bike],grudge:st.grudge}),ut.sim.feel=rn[st.feel],Ae.tune(Ht.r.tune),ua="",ch={},Qe.log.replaceChildren(),Qe.way.querySelectorAll("em").forEach(e=>e.remove()),Sr=Dt.all.map((e,n)=>Pe("em",n?"":"me")),Sr.slice(1).forEach(e=>Qe.way.append(e)),Qe.way.append(Sr[0]);let i=ut.sim,t=ii();wr((e,n)=>{let s=j((ii()-t)/2.5,0,1),r=s*s*(3-2*s),a=Ft(2.55,Math.PI*2,r),o=Ft(6.4,4.9,r),c=Ft(.7,2.5,r);Li(e,j(n.x*(1-r*.1)+Math.sin(a)*o*.8,-7,7.4),c,n.z+Math.cos(a)*o-Ft(3,0,r),n.x*.7,Ft(.9,.8,r),n.z-Ft(1.5,7,r),Ft(38,50,r))}),!ui&&st.races<2?Cr("Arrow keys to ride, X to punch, C to kick, Space to boost",9):ui&&st.races<2&&Cr("Slide your left thumb to steer",6)}))},Cr=(i,t)=>{let e=Et("#hint");e.textContent=i,e.classList.add("see"),clearTimeout(Cr.t),Cr.t=setTimeout(()=>e.classList.remove("see"),t*1e3)},Qi=i=>{Rn||!Dt||di&&i||(Ms=i,hi={},i?(ma=[],cn("pause",!0),Ae.quiet()):(cn("",!0),ha=0))},jf=()=>{di=2;let i=Dt.order(),t=Dt.P,e=Dt.phase==="lost",n=e?9:t.place,s=i.map(u=>({r:u,t:u.fin||Dt.clock+Math.max(0,Ht.r.end-u.s)/45,est:!u.fin}));if(e){let u=s.findIndex(p=>p.r===t);s.push(...s.splice(u,1))}else s.sort((u,p)=>u.t-p.t);let r=e?0:Math.round([6e3,4e3,2800,1800,1200,800,500,300,150][n-1]*gr[st.level].purse),a=Dt.cash+r;st.cash+=a,st.races++,n===1&&st.wins++;for(let u of Dt.all)if(u.def.id!=="you"){let p=u.def.id;st.grudge[p]=j((st.grudge[p]||0)*.6+(u.byYou||0),0,3)}let o=qn[st.map]+st.level,c=st.best[o],l=!e&&(!c||t.fin<c.t);e||(st.best[o]={t:Math.min(t.fin,c?.t??1e9),p:Math.min(n,c?.p??9)}),fi(),Et("#end h2").textContent=e?"Wrecked":n===1?"You won":Xf(n),Et("#etx").textContent=e?`The bike gave up at ${Ht.r.at(t.s).name}, ${Math.round((t.s-Ht.r.start)/Ht.r.len*100)}% of the way. Fewer falls, or Easy, and it will make it.`:n===1?t.falls?`${t.falls===1?"One fall":t.falls+" falls"} on the way and still first over the line.`:"First over the line, and not one fall.":`${i[0].def.name} took it by ${t.fin-i[0].fin<.1?"a wheel":t.fin-i[0].fin<.95?"less than a second":(t.fin-i[0].fin).toFixed(1)+" seconds"}.${l&&c?" Your best time on this road, though.":""}`;let h=Et("#sum");h.replaceChildren();for(let[u,p]of[["Time",e?"\u2013":rh(t.fin)],["Falls",t.falls],["Knocked off",Dt.kos],["Close passes",Dt.near],["Earned","\u20B9"+a.toLocaleString("en-IN")]]){let g=Pe("div");g.append(Pe("dd","",p),u),h.append(g)}let d=Et("#tab");d.replaceChildren(),s.forEach((u,p)=>{let g=Pe("li",u.r===t?"me":"");g.append(Pe("span","",p+1),Pe("span","",u.r===t?yn[st.rider].name+" (you)":u.r.def.name),Pe("span","",u.r===t&&e?"Out":p?"+"+(u.t-s[0].t).toFixed(1):rh(u.t))),d.append(g)}),ma=[],cn("end",!0),Ae.tune("menu")},td=i=>{let t=Dt.P,e=ut.sim,n=Dt.order(),s=n.indexOf(t);ys("pos",s+1,l=>{Qe.pos.textContent=l}),ys("sp",Math.round(e.v*3.6),l=>{Qe.sp.textContent=l}),Et(".bo b").style.transform=`scaleX(${t.nerve})`,ys("fb",t.nerve>.97,l=>Qe.bo.classList.toggle("full",l)),ys("gs",t.grip<96,l=>Et(".gp").classList.toggle("see",l)),ys("bs",Dt.cond<60,l=>Et(".bk").classList.toggle("see",l)),Et(".gp b").style.transform=`scaleX(${j(t.grip/100,0,1)})`,Et(".bk b").style.transform=`scaleX(${Dt.cond/100})`,ys("bc",Dt.cond<30,l=>{Et(".bk b").style.background=l?"var(--hot)":""});let r=l=>j((l-Ht.r.start)/Ht.r.len,0,1);Qe.way.querySelector(".ln i").style.transform=`scaleX(${r(t.s)})`,Sr.forEach((l,h)=>{l.style.left=r(Dt.all[h].s)*100+"%"});let a=Ht.r.at(e.s).name;a!==ua&&Dt.phase==="race"&&(ua||Dt.clock>1.5)&&(ua=a,br(a,!0));let o=e.down;ys("dn",o&&Dt.phase==="race"&&o.t>.7?ui?"Getting up":"Hold the gas to get back on":"",l=>{l&&(Qe.dn.textContent=l),Qe.dn.classList.toggle("see",!!l)});let c=ut.mode!=="ride"?[]:Dt.all.filter(l=>!l.isP&&l.riding&&l.s>t.s-1&&l.s<t.s+48&&l.act&&!l.act.off).sort((l,h)=>l.s-h.s).slice(0,3);for(;ih.length<3;){let l=Pe("div","tag");l.append("",Pe("i")),l.lastChild.append(Pe("b")),Qe.tags.append(l),ih.push(l)}ih.forEach((l,h)=>{let d=c[h];if(!d){l.style.opacity=0;return}let u=ut.bent(bt(d.act.pos.x,1.95+(d.act.hr||0),d.act.pos.z)).project(ut.cam);if(u.z>1||Math.abs(u.x)>1.05){l.style.opacity=0;return}let p=d.s-t.s;l.n!==d&&(l.n=d,l.firstChild.textContent=d.def.name),l.classList.toggle("hunt",d.ai?.hunt===t),l.style.opacity=d.ai?.hunt===t?j((48-p)/14,0,1):j((20-p)/6,0,1),l.lastChild.style.opacity=p<14||d.grip<99?1:0,l.lastChild.firstChild.style.transform=`scaleX(${j(d.grip/100,0,1)})`,l.style.transform=`translate(${((u.x+1)/2*innerWidth).toFixed(1)}px,${((1-u.y)/2*innerHeight).toFixed(1)}px) scale(${j(1.15-p*.012,.7,1.1).toFixed(2)}) translate(-50%,-100%)`})},Zx=i=>{for(let t of Dt.ev)if((i||de==="end")&&Ae.event(t,Dt.P),!!i){if(t.type==="count")br(t.n);else if(t.type==="go")br("Go"),Yf(),ua=Ht.r.at(ut.sim.s).name;else if(t.type==="cash")ko(t.why,t.n);else if(t.type==="ko")t.T.byYou=(t.T.byYou||0)+1;else if(t.type==="finish"){di=1,lh=2.4,br(t.place===1?"First":Xf(t.place));let e=ii();wr((n,s)=>{let r=ii()-e;Li(n,j(s.x+3+r*.2,-7,7),1+r*.12,s.z-5.5+r*1.6,s.x,.85,s.z,44)})}else t.type==="lost"&&(di=1,lh=3.4,br("Wrecked"));ui&&t.r?.isP&&(t.type==="fall"||t.type==="hit"||t.type==="knock")&&navigator.vibrate?.(t.type==="fall"?60:20),t.type==="fall"&&!t.r.isP&&Math.abs(t.r.s-Dt.P.s)<160&&t.why!=="ko"&&ko(t.r.def.name+" is down")}Dt.ev.length=0},lh=0,hh={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",Space:"b",ShiftLeft:"b",ShiftRight:"b",KeyX:"hit",KeyJ:"hit",KeyC:"kick",KeyK:"kick"},ed=()=>{if(ws("hat",.5,.8),de==="pause")return Qi(!1);if(de==="how"||de==="set"){let i=ma.pop()||"menu";cn(i,!0);return}if(de==="ready"){cn("menu",!0),fa(pa);return}de==="end"&&(cn("menu",!0),fa(pa))},nd=i=>{ws("skinLo",.7),i==="race"?Hx():i==="how"?(mh(ui?"hand":"keys"),cn("how")):i==="set"?(Fo(),cn("set")):i==="back"?ed():i==="resume"?Qi(!1):i==="again"?Er():i==="quit"&&(Ae.tune("menu"),Ms=!1,cn("menu",!0),fa(pa))};ji("[data-a]").forEach(i=>{i.addEventListener("click",()=>nd(i.dataset.a)),i.addEventListener("pointerenter",()=>{i.closest(".list")&&Ar(i)}),i.addEventListener("focus",()=>{i.closest(".list")&&Ar(i)})});var id=()=>{de!=="open"||Et("#tap").hidden||(Ae.start(),Ae.tune("menu"),ws("go",.5,.75),cn("menu",!0),Et("#menu [data-a=race]")&&Ar(Et("#menu [data-a=race]")))};Et("#open").addEventListener("pointerup",id);var $x=i=>{let t=Et("#"+de),e=[...t.querySelectorAll(".list button")];if(!e.length)return;let n=e.findIndex(s=>s.classList.contains("sel"));Ar(e[(n+i+e.length)%e.length]),ws("hat",.5)};addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey)return;let t=hh[i.code];if(de===""){if(t){i.repeat||(t==="hit"||t==="kick")&&(bs.atk=t),hi[t]=1,i.preventDefault();return}if(i.repeat)return;i.code==="KeyV"?(ph(st.view+1),fi()):i.code==="KeyF"?(Qf(st.feel+1),fi(),Cr(`${rn[st.feel].n}. ${rn[st.feel].t}`,3.5)):i.code==="KeyP"||i.code==="Escape"?Qi(!0):i.code==="KeyM"?(Ae.mus=Ae.sfx=Ae.sfx?0:1,Ae.sfx&&(Ae.sfx=st.sfx||1,Ae.mus=st.mus),Ae.vol()):i.code==="KeyR"&&di===0?Er():i.code==="KeyH"&&Pr.classList.toggle("clean");return}if(de==="open"){i.repeat||id();return}if(de==="how"&&(ji(".cap").forEach(e=>{e.dataset.c===i.code&&e.classList.add("hit")}),i.code==="Space")){i.preventDefault();return}if(i.code==="Escape"||i.code==="Backspace"){i.preventDefault(),ed();return}if(de==="ready"){if(t==="l"||t==="r"){i.preventDefault(),Kf(Cn+(t==="l"?-1:1));return}if(t==="u"||t==="d"){i.preventDefault(),Jf(t==="u"?1:-1);return}if(i.repeat)return;if(i.code==="Enter"||i.code==="Space"){i.preventDefault(),Er();return}}if(de==="menu"||de==="pause"){if(t==="u"||t==="d"){i.preventDefault(),$x(t==="d"?1:-1);return}if((i.code==="Enter"||i.code==="Space")&&!i.repeat){i.preventDefault();let e=Et(`#${de} .sel`);e&&nd(e.dataset.a);return}i.code==="KeyP"&&de==="pause"&&Qi(!1)}de==="end"&&i.code==="Enter"&&!i.repeat&&document.activeElement?.tagName!=="BUTTON"&&Er()});addEventListener("keyup",i=>{hh[i.code]&&(hi[hh[i.code]]=0),ji(".cap.hit").forEach(t=>{t.dataset.c===i.code&&t.classList.remove("hit")})});addEventListener("blur",()=>{hi={},de===""&&!Rn&&!di&&Dt?.phase==="race"&&Qi(!0)});var Tr={steer:0},aa=new Map;{let i=Et("#ts"),t=Et("#nub"),e=()=>{let n=0;for(let s of aa.values()){let r=j((s.x-s.x0)/58,-1,1);n=Math.sign(r)*Math.pow(Math.abs(r),1.25)}Tr.steer=n};i.addEventListener("pointerdown",n=>{n.preventDefault();try{i.setPointerCapture(n.pointerId)}catch{}aa.clear(),aa.set(n.pointerId,{x:n.clientX,x0:n.clientX}),t.hidden=!1,t.style.left=n.clientX+"px",t.style.top=n.clientY+"px",e()}),i.addEventListener("pointermove",n=>{let s=aa.get(n.pointerId);s&&(s.x=n.clientX,e(),Et("#nub i").style.transform=`translateX(${j((s.x-s.x0)/58,-1,1)*34}px)`)});for(let n of["pointerup","pointercancel"])i.addEventListener(n,s=>{aa.delete(s.pointerId),t.hidden=!0,Et("#nub i").style.transform="",e()});for(let n of ji(".tb")){let s=n.dataset.t;n.addEventListener("pointerdown",r=>{r.preventDefault();try{n.setPointerCapture(r.pointerId)}catch{}n.classList.add("d"),s==="hit"||s==="kick"?bs.atk=s:Tr[s]=1});for(let r of["pointerup","pointercancel"])n.addEventListener(r,()=>{n.classList.remove("d"),s!=="hit"&&s!=="kick"&&(Tr[s]=0)})}}Et("#pz").onclick=()=>Qi(!0);document.addEventListener("visibilitychange",()=>{document.hidden?(de===""&&Qi(!0),Ae.hush(!0)):(Ae.hush(!1),ha=0)});ui&&Pr.classList.add("touch");var oa={},Kx=()=>{let i={steer:j((hi.r?1:0)-(hi.l?1:0)+Tr.steer,-1,1),brk:hi.d||Tr.brk?1:0,thr:hi.u||ui?1:0,boost:!!(hi.b||Tr.boost),atk:bs.atk||null},t=navigator.getGamepads?.()?.[0];if(t?.connected){let e=t.axes[0],n=t.buttons,s=r=>n[r]?.pressed;Math.abs(e)>.12&&(i.steer=j(e,-1,1)),i.thr=Math.max(i.thr,n[7]?.value||0),i.brk=Math.max(i.brk,n[6]?.value||0),s(0)&&(i.boost=!0),s(2)&&!oa[2]&&(bs.atk=i.atk="hit"),s(1)&&!oa[1]&&(bs.atk=i.atk="kick"),s(3)&&!oa[3]&&ph(st.view+1),s(9)&&!oa[9]&&Qi(!0),oa={1:s(1),2:s(2),3:s(3),9:s(9)}}return i.brk>.1?i.thr=0:i.boost&&(i.thr=1),i},_s=16,Gf=0,yr=0,sh=0,sd={steer:0,thr:0,brk:1};function rd(i){if(ad||(requestAnimationFrame(rd),document.hidden))return;let t=ha?i-ha:16;ha=i;let e=Math.min(t/1e3,.05),n=1,s=!Rn&&Dt&&!Ms&&!(di===2&&!1);if(Dt&&!Ms){let r=Rn?sd:Kx();n=Dt.update(r,e),(Dt.P.atk||r.atk&&Dt.P.cd>.25)&&(bs.atk=null),Zx(!Rn&&de===""),Rn&&ii()-da>5.5&&(Do=(Do+1)%ah.length,Zf(ah[Do])),Rn&&(Dt.P.fin||ut.sim.s>Ht.r.end-200)&&pa(),di===1&&(lh-=e)<=0&&jf()}else!Dt&&de==="ready"&&pi[Cn].k!=="bike"&&pi[Cn].k!=="rider"&&(ut.sim.save(),_r+=e*46,_r>Ht.r.end&&(_r=Ht.r.start+100),ut.sim.s=_r,ut.sim.y=ut.sim.d=0,ut.sim.save());if(ut.draw(Ms?1e-4:Math.max(e,.001),n),s&&de===""&&td(e),ut.fade!==sh&&!Rn&&(sh=ut.fade,Et("#fade").style.transition="none",Et("#fade").style.opacity=sh),Ae.x&&Ae.ride(ut.sim,e,s&&(de===""||de==="end"),{eng:_n[st.bike].eng,others:s?Dt.all.filter(r=>!r.isP&&r.riding):[],town:[0,4].includes(Ht.r.zone(ut.sim.s)),sea:.3*(1-j(ut.sim.v/45,0,.85))}),ca=t<200?0:ca+1,(!ca||ca>2)&&(_s+=(Math.min(t,250)-_s)*(ca?.3:.05)),(yr+=t)>1600&&st.q<0&&!Mr.has("q")){let r=ut.sc_||1;_s>21?ut.q>0&&(_s>34||r<=.72)?(ut.sc_=1,ut.setQ(ut.q-1),st.aq=[ut.q,Date.now()],fi(),yr=0,_s=16):r>.6?(ut.sc_=r*.86,Uo(),yr=0,_s=16):yr=900:_s<17.4&&r<1&&(Gf+=1)>8?(ut.sc_=Math.min(1,r*1.08),Uo(),Gf=0,yr=0):yr=900}}var Jx=i=>{let t=new Xi;ut={sim:t,mode:"x",me:{},cs:{},post:{},fade:0,wear(){},show(){},setRoute(){},setQ(){},draw(){},async light(e){ut.tod=e}},Pr.classList.add("ready"),Rn=!1,Dt=new xr({ride:t,level:st.level,seed:4,rider:yn[st.rider],bike:_n[st.bike]}),Dt.auto={};for(let e=0;e<(i==="end"?60*400:2400)&&Dt.phase!=="done";e++)Dt.update(sd,1/60);Dt.ev.length=0,Sr=Dt.all.map((e,n)=>Pe("em",n?"":"me")),Qe.way.append(...Sr),i==="end"?jf():i==="race"?(cn("",!0),td(1),ko("Close",25),ko("Goli Soda down",250),Cr("Arrow keys to ride, X to punch, C to kick, Space to boost",99),Qe.big.style.animationDuration="99s",br("Palm Mile",!0)):((i==="how"||i==="hand")&&mh(i==="how"?"keys":"hand"),i==="set"&&Fo(),["map","hour","level","bike","rider"].includes(i)?(ut.tod=si[st.hour],cn("ready",!0),Cn=pi.findIndex(e=>e.k===i),Rr()):cn(i==="hand"?"how":i,!0),i==="menu"&&Ar(Et("#menu [data-a=race]")))},ca=0,ad=!1,Qx=i=>{if(ui)return 0;if(st.aq&&Date.now()-st.aq[1]<3*864e5)return j(st.aq[0]|0,0,2);let t="";try{let e=i.getExtension("WEBGL_debug_renderer_info");t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER))}catch{}return/swiftshader|llvmpipe|software|basic render/i.test(t)?0:/intel.*(hd|uhd)|mali|adreno|powervr/i.test(t)?1:2},jx=()=>{ad=!0,Pr.classList.remove("ready"),cn("open",!0),No("The graphics stopped. Reload the page to carry on, your picks are saved."),Et("#msg").hidden=!1},t1=async()=>{let i=[...new Set(Object.values(Ji))],t=[],e=0;for(let n of i)try{let s=(await globalThis.__imp(n)).default;for(let r in s)e+=s[r].length*.75,Ji[r]!==n&&t.push(r);for(let r in Ji)Ji[r]===n&&!s[r]&&t.push(r)}catch{t.push(n)}Et("#msg").textContent=`${Object.keys(Ji).length} files in ${i.length} parts, ${(e/1e6).toFixed(1)} MB, missing: ${t.join(", ")||"none"}`},No=i=>{if(Mr.get("screen")==="files")return t1();if(Mr.has("screen"))return Jx(Mr.get("screen"));Et("#tap").hidden=!0,Et("#bar").hidden=!0,Et("#msg").textContent=i};(async()=>{try{let i=la.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",alpha:!1});if(!i)return No("This browser has 3D graphics turned off, so the game cannot run.");if(!i.getExtension("EXT_color_buffer_float")&&!i.getExtension("EXT_color_buffer_half_float"))return No("This device cannot draw this game yet.");i.getExtension("OES_texture_float_linear"),ut=new Po(la,i),ut.q=Mr.has("q")?j(+Mr.get("q"),0,3):st.q>=0?st.q:Qx(i),la.addEventListener("webglcontextlost",t=>{t.preventDefault(),jx()}),ut.half=ut.q<1,uh=zx(st.hour).size,await ut.build(t=>qf(.8+t*.2),si[st.hour]),Uo(),addEventListener("resize",Uo),pa(),ut.draw(.016,1),Et("#bar").hidden=!0,Et("#msg").hidden=!0,Et("#tap").textContent=ui?"Tap to start":"Press any key",Et("#tap").hidden=!1,Pr.classList.add("ready"),globalThis.__w=ut,globalThis.__g={S:st,get R(){return Dt},get scr(){return de}},Ae.genSoon(),Fo(),requestAnimationFrame(rd)}catch(i){console.error(i),No("The game could not be loaded. Reload the page to try again.")}})();
