var Bd=(i,t,e)=>i<t?t:i>e?e:i,jo=[.8,.86,.86,.86],tc=.07,Hd=(i,t)=>i>15?16.67:i>12.4?13.33:i>10.6&&i<11.7&&t-i<.7?11.11:i>7.4?8.33:Bd(i,4,7.4),Ta=class{constructor(t,e={}){this.w=t,this.lock=e.lock||!1,this.top=e.top??3,this.min=e.min??0,this.best=null,this.held=0,this.slide=null,this.deaf=0,this.vain=0,this.gl=e.gl||null,this.ext=e.time&&e.gl?.getExtension?.("EXT_disjoint_timer_query_webgl2")||null,this.Q=[],this.gpu=0,this.cpu=0,this.raw=[],this.per=8.33,this.sure=0,this.free=!1,this.tried=!1,this.beat=0,this.drawn=0,this.t=0,this.wait=4e3,this.ms=16.7,this.fail={},this.since=0,this.new_(),this.bad=this.good=0,this.on_=null,this.trial=0}new_(){this.n=this.late=this.sum=this.top_=0}begin(){let t=this.gl,e=this.ext;if(this.c0=performance.now(),!e||this.on||this.Q.length>6)return;let n=t.createQuery();t.beginQuery(e.TIME_ELAPSED_EXT,n),this.on=n}end(){let t=this.gl,e=this.ext;if(this.js=performance.now()-this.c0,this.cpu+=(this.js-this.cpu)*.06,!!this.on)for(t.endQuery(e.TIME_ELAPSED_EXT),this.Q.push(this.on),this.on=null;this.Q.length&&t.getQueryParameter(this.Q[0],t.QUERY_RESULT_AVAILABLE);){let n=this.Q.shift(),s=t.getQueryParameter(n,t.QUERY_RESULT)/1e6;t.deleteQuery(n),!t.getParameter(e.GPU_DISJOINT_EXT)&&s>.2&&s<400&&(this.gpu=this.gpu?this.gpu+(s-this.gpu)*.08:s)}}get k(){return this.free?1:Math.max(1,Math.floor(16.67/this.per+.35))}get want(){return this.k*this.per}tick(t){let e=t-this.beat;if(this.beat=t,e>3&&e<60&&(this.raw.push(e),this.raw.length>90&&this.raw.shift(),this.raw.length>=12&&!((this.m=(this.m||0)+1)&7))){let n=[...this.raw].sort((r,a)=>r-a),s=Hd(n[n.length>>3],n[n.length>>1]);!this.sure||s<this.per?(this.per=s,this.sure=1,this.slow=0):s>this.per*1.6&&(this.slow=(this.slow||0)+1)>40&&(this.per=s,this.slow=0)}return t-this.drawn<(this.k-.4)*this.per?!1:(this.drawn=t,!0)}hold(t){this.wait=Math.max(this.wait,t),this.new_(),this.bad=this.good=0}get key(){return this.w.q+"/"+(this.w.sc_||1).toFixed(2)}to(t,e){let n=this.w;t!==n.q&&n.setQ(t),n.sc_=e,this.since=this.t,this.hold(t!==n.q?500:250)}up(){let{q:t,sc_:e=1}=this.w;return e<.995?[t,Math.min(1,+(e+tc).toFixed(2))]:t<this.top?[t+1,jo[t+1]]:null}can(t,e){let n=this.fail[t+"/"+e.toFixed(2)];return!n||n.n<3&&this.t-n.t>3e4*3**(n.n-1)}down(t,e){let{q:n,sc_:s=1}=this.w,r=this.slide;if(!(this.best&&this.held>5&&this.key===this.best[0]+"/"+this.best[1].toFixed(2))||this.trial){let o=this.fail[this.key]??={n:0,t:0};o.n++,o.t=this.t}if(this.held=0,this.trial){let[o,c]=this.trial;return this.trial=0,this.to(o,c)}if(!r)this.slide={q:n,sc:s,ms:e};else if(r.q-n>1&&e>r.ms*.8)return this.slide=null,this.deaf=15e3*2**Math.min(3,this.vain++),this.fail={},this.to(r.q,r.sc);let a=n===this.min?jo[0]:jo[n];if(t<1.4&&s>a+.005)return this.to(n,Math.max(a,+(s-tc).toFixed(2)));if(n>this.min)return this.on_&&t<1.25&&this.bad<5?void 0:this.to(n-1,1);s>a+.005&&this.to(n,Math.max(a,+(s-tc).toFixed(2)))}step(t,e){if(this.t+=t,e!==this.on_&&(this.on_=e,this.hold(2500)),t>90)return this.hold(t>180?1200:300);if(this.ms+=(t-this.ms)*.06,this.wait>0){this.wait-=t;return}if(this.lock)return;let n=this.want;if(this.n++,this.sum+=t,t>n*1.3&&this.late++,t>this.top_&&(this.top_=t),this.sum<1e3||this.n<12)return;let s=this.top_>n*1.9?1:0,r=(this.sum-s*this.top_)/(this.n-s),a=(this.late-s)/this.n;if(this.new_(),this.free){(r>n*1.08||a>.05)&&(this.free=!1,this.hold(300));return}let o=Math.max(16.7,n)*1.1,c=r>o||a>.08;if(this.deaf>0&&(this.deaf-=1e3,c))return;let l=this.key;if(c){this.good=0;let f=this.held>5&&!this.trial;++this.bad>=(this.trial?1:f?4:r>o*1.3?1:2)&&this.down(r/Math.max(16.7,n),r);return}if(this.bad=0,a>.035)return;this.good++,this.good>2&&(this.slide=null),this.trial&&this.good>=4&&(this.trial=0);let u=f=>f[0]+f[1]/10,d=[this.w.q,this.w.sc_||1];if(!this.trial&&this.good>=5&&(!this.best||u(d)>=u(this.best))&&((!this.best||u(d)>u(this.best))&&(this.held=0),this.best=d,this.held++),this.best&&u(this.best)>u(d)&&this.good>=3&&this.can(...this.best)){let f=this.best;this.to(...f),this.trial=d;return}let h=this.up();if(!h){!this.tried&&!e&&this.k>1&&this.good>=3&&(this.tried=this.free=!0,this.hold(250));return}this.good<(e?6:3)||!this.can(...h)||(this.to(...h),this.trial=d)}get proven(){return!this.lock&&this.on_&&!this.trial&&this.good>=5&&this.t-this.since>2e4}},Aa=(i,t)=>/swiftshader|llvmpipe|software|basic render/i.test(i)?0:t?/apple/i.test(i)?1:0:/apple m\d|apple gpu|nvidia|geforce|rtx|radeon (rx|pro)|arc\b/i.test(i)?3:/intel.*(hd|uhd)|mali|adreno|powervr/i.test(i)?1:2;var Vd=0,Wh=1,Gd=2;var Wu=1,Wd=2,Ci=3,Yn=0,on=1,Qt=2,$i=0,js=1,qh=2,Xh=3,Yh=4,$n=5,gs=100,qd=101,Xd=102,Yd=103,Zd=104,pr=200,bn=201,$d=202,Kd=203,$r=204,Rn=205,Jd=206,Qd=207,jd=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,Ic=0,Lc=1,Dc=2,ir=3,Nc=4,kc=5,Uc=6,Fc=7,qu=0,ap=1,op=2,pi=0,cp=1,lp=2,hp=3,up=4,fp=5,dp=6,pp=7;var Xu=300,sr=301,rr=302,zc=303,Oc=304,go=306,mi=1e3,An=1001,Bc=1002,Fe=1003,mp=1004;var Ra=1005;var De=1006,ec=1007;var xn=1008;var Oe=1009,Yu=1010,Zu=1011,Kr=1012,Hl=1013,Zn=1014,yn=1015,Kn=1016,Vl=1017,Gl=1018,ar=1020,$u=35902,Ku=1021,Ju=1022,we=1023,Qu=1024,ju=1025,tr=1026,or=1027,mr=1028,Wl=1029,tf=1030,ql=1031;var Xl=1033,Ka=33776,Ja=33777,Qa=33778,ja=33779,Hc=35840,Vc=35841,Gc=35842,Wc=35843,qc=36196,Xc=37492,Yc=37496,Zc=37808,$c=37809,Kc=37810,Jc=37811,Qc=37812,jc=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,to=36492,cl=36494,ll=36495,ef=36283,hl=36284,ul=36285,fl=36286;var eo=2300,dl=2301,nc=2302,Zh=2400,$h=2401,Kh=2402;var gp=3200,vp=3201;var xp=0,yp=1,ri="",mn="srgb",Qi="srgb-linear",vo="linear",ye="srgb";var zs=7680;var Jh=519,_p=512,bp=513,Mp=514,nf=515,wp=516,Sp=517,Ep=518,Tp=519,Qh=35044,Mn=35048;var jh="300 es",Li=2e3,no=2001,Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,pl=180/Math.PI;function jr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function gn(i,t,e){return Math.max(t,Math.min(e,i))}function Ap(i,t){return(i%t+t)%t}function sc(i,t,e){return(1-e)*i+e*t}function Hr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],E=s[1],x=s[4],b=s[7],T=s[2],S=s[5],_=s[8];return r[0]=a*y+o*E+c*T,r[3]=a*m+o*x+c*S,r[6]=a*p+o*b+c*_,r[1]=l*y+u*E+d*T,r[4]=l*m+u*x+d*S,r[7]=l*p+u*b+d*_,r[2]=h*y+f*E+g*T,r[5]=h*m+f*x+g*S,r[8]=h*p+f*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=e*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*l-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(rc.makeScale(t,e)),this}rotate(t){return this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Jt;function sf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rp(){let i=io("canvas");return i.style.display="block",i}var tu={};function Xr(i){i in tu||(tu[i]=!0,console.warn(i))}function Cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Pp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ip(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ue={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(i.r=er(i.r),i.g=er(i.g),i.b=er(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?vo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var eu=[.64,.33,.3,.6,.15,.06],nu=[.2126,.7152,.0722],iu=[.3127,.329],su=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[Qi]:{primaries:eu,whitePoint:iu,transfer:vo,toXYZ:su,fromXYZ:ru,luminanceCoefficients:nu,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:eu,whitePoint:iu,transfer:ye,toXYZ:su,fromXYZ:ru,luminanceCoefficients:nu,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}});var Os,ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Os===void 0&&(Os=io("canvas")),Os.width=t.width,Os.height=t.height;let n=Os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,so=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=jr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ac(s[a].image)):r.push(ac(s[a]))}else r=ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dp=0,On=class i extends Ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=An,s=An,r=De,a=xn,o=we,c=Oe,l=i.DEFAULT_ANISOTROPY,u=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=jr(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Xu;On.DEFAULT_ANISOTROPY=1;var te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,b=(f+1)/2,T=(p+1)/2,S=(u+h)/4,_=(d+y)/4,M=(g+m)/4;return x>b&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=_/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=M/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-y)/E,this.z=(h-u)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new On(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new so(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ni=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(d!==y||c!==h||l!==f||u!==g){let m=1-o,p=c*h+l*f+u*g+d*y,E=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let T=Math.sqrt(x),S=Math.atan2(T,p*E);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T}let b=o*E;if(c=c*m+h*b,l=l*m+f*b,u=u*m+g*b,d=d*m+y*b,m===1-o){let T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*d+c*f-l*h,t[e+1]=c*g+u*h+l*d-o*f,t[e+2]=l*g+u*f+o*h-c*d,t[e+3]=u*g-o*d-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new V,au=new fe,ys=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),Pa.subVectors(this.max,Vr),Bs.subVectors(t.a,Vr),Hs.subVectors(t.b,Vr),Vs.subVectors(t.c,Vr),Gi.subVectors(Hs,Bs),Wi.subVectors(Vs,Hs),ls.subVectors(Bs,Vs);let e=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-ls.z,ls.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,ls.z,0,-ls.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-ls.y,ls.x,0];return!cc(e,Bs,Hs,Vs,Pa)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Bs,Hs,Vs,Pa))?!1:(Ia.crossVectors(Gi,Wi),e=[Ia.x,Ia.y,Ia.z],cc(e,Bs,Hs,Vs,Pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Si=[new V,new V,new V,new V,new V,new V,new V,new V],ni=new V,Ca=new ys,Bs=new V,Hs=new V,Vs=new V,Gi=new V,Wi=new V,ls=new V,Vr=new V,Pa=new V,Ia=new V,hs=new V;function cc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=t.dot(hs),l=e.dot(hs),u=n.dot(hs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Np=new ys,Gr=new V,lc=new V,ki=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(lc)),this.expandByPoint(Gr.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new V,hc=new V,La=new V,qi=new V,uc=new V,Da=new V,fc=new V,vl=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hc.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(La),o=qi.dot(this.direction),c=-qi.dot(La),l=qi.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hc).addScaledVector(La,h),f}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){uc.subVectors(e,t),Da.subVectors(n,t),fc.crossVectors(uc,Da);let a=this.direction.dot(fc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qi.subVectors(this.origin,t);let c=o*this.direction.dot(Da.crossVectors(qi,Da));if(c<0)return null;let l=o*this.direction.dot(uc.cross(qi));if(l<0||c+l>a)return null;let u=-o*qi.dot(fc);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class i{constructor(t,e,n,s,r,a,o,c,l,u,d,h,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,h,f,g,y,m)}set(t,e,n,s,r,a,o,c,l,u,d,h,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,g=o*u,y=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=h-y*l,e[9]=-o*c,e[2]=y-h*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,f=c*d,g=l*u,y=l*d;e[0]=h+y*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=y+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,f=c*d,g=l*u,y=l*d;e[0]=h-y*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,f=a*d,g=o*u,y=o*d;e[0]=c*u,e[4]=g*l-f,e[8]=h*l+y,e[1]=c*d,e[5]=y*l+h,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,f=a*l,g=o*c,y=o*l;e[0]=c*u,e[4]=y-h*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*d+g,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*c,f=a*l,g=o*c,y=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+y,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,Up)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Xi.crossVectors(n,Fn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Xi.crossVectors(n,Fn)),Xi.normalize(),Na.crossVectors(Fn,Xi),s[0]=Xi.x,s[4]=Na.x,s[8]=Fn.x,s[1]=Xi.y,s[5]=Na.y,s[9]=Fn.y,s[2]=Xi.z,s[6]=Na.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],E=n[3],x=n[7],b=n[11],T=n[15],S=s[0],_=s[4],M=s[8],w=s[12],v=s[1],A=s[5],C=s[9],D=s[13],U=s[2],N=s[6],k=s[10],G=s[14],F=s[3],X=s[7],K=s[11],at=s[15];return r[0]=a*S+o*v+c*U+l*F,r[4]=a*_+o*A+c*N+l*X,r[8]=a*M+o*C+c*k+l*K,r[12]=a*w+o*D+c*G+l*at,r[1]=u*S+d*v+h*U+f*F,r[5]=u*_+d*A+h*N+f*X,r[9]=u*M+d*C+h*k+f*K,r[13]=u*w+d*D+h*G+f*at,r[2]=g*S+y*v+m*U+p*F,r[6]=g*_+y*A+m*N+p*X,r[10]=g*M+y*C+m*k+p*K,r[14]=g*w+y*D+m*G+p*at,r[3]=E*S+x*v+b*U+T*F,r[7]=E*_+x*A+b*N+T*X,r[11]=E*M+x*C+b*k+T*K,r[15]=E*w+x*D+b*G+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*o*h+n*l*h+s*o*f-n*c*f)+y*(+e*c*f-e*l*h+r*a*h-s*a*f+s*l*u-r*c*u)+m*(+e*l*d-e*o*f-r*a*d+n*a*f+r*o*u-n*l*u)+p*(-s*o*u-e*c*d+e*o*h+s*a*d-n*a*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],E=d*m*l-y*h*l+y*c*f-o*m*f-d*c*p+o*h*p,x=g*h*l-u*m*l-g*c*f+a*m*f+u*c*p-a*h*p,b=u*y*l-g*d*l+g*o*f-a*y*f-u*o*p+a*d*p,T=g*d*c-u*y*c-g*o*h+a*y*h+u*o*m-a*d*m,S=e*E+n*x+s*b+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/S;return t[0]=E*_,t[1]=(y*h*r-d*m*r-y*s*f+n*m*f+d*s*p-n*h*p)*_,t[2]=(o*m*r-y*c*r+y*s*l-n*m*l-o*s*p+n*c*p)*_,t[3]=(d*c*r-o*h*r-d*s*l+n*h*l+o*s*f-n*c*f)*_,t[4]=x*_,t[5]=(u*m*r-g*h*r+g*s*f-e*m*f-u*s*p+e*h*p)*_,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*_,t[7]=(a*h*r-u*c*r+u*s*l-e*h*l-a*s*f+e*c*f)*_,t[8]=b*_,t[9]=(g*d*r-u*y*r-g*n*f+e*y*f+u*n*p-e*d*p)*_,t[10]=(a*y*r-g*o*r+g*n*l-e*y*l-a*n*p+e*o*p)*_,t[11]=(u*o*r-a*d*r-u*n*l+e*d*l+a*n*f-e*o*f)*_,t[12]=T*_,t[13]=(u*y*s-g*d*s+g*n*h-e*y*h-u*n*m+e*d*m)*_,t[14]=(g*o*s-a*y*s-g*n*c+e*y*c+a*n*m-e*o*m)*_,t[15]=(a*d*s-u*o*s+u*n*c-e*d*c-a*n*h+e*o*h)*_,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,y=a*u,m=a*d,p=o*d,E=c*l,x=c*u,b=c*d,T=n.x,S=n.y,_=n.z;return s[0]=(1-(y+p))*T,s[1]=(f+b)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(h+p))*S,s[6]=(m+E)*S,s[7]=0,s[8]=(g+x)*_,s[9]=(m-E)*_,s[10]=(1-(h+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),o=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);let l=1/r,u=1/a,d=1/o;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,e.setFromRotationMatrix(ii),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Li){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),f,g;if(o===Li)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===no)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Li){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(a-r),h=(e+t)*l,f=(n+s)*u,g,y;if(o===Li)g=(a+r)*d,y=-2*d;else if(o===no)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gs=new V,ii=new Ot,kp=new V(0,0,0),Up=new V(1,1,1),Xi=new V,Na=new V,Fn=new V,ou=new Ot,cu=new fe,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(gn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-gn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(gn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fp=0,lu=new V,Ws=new fe,Ti=new Ot,ka=new V,Wr=new V,zp=new V,Op=new fe,hu=new V(1,0,0),uu=new V(0,1,0),fu=new V(0,0,1),du={type:"added"},Bp={type:"removed"},qs={type:"childadded",child:null},dc={type:"childremoved",child:null},ai=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new cn,n=new fe,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Jt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Wr,ka,this.up):Ti.lookAt(ka,Wr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ai.DEFAULT_UP=new V(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new V,Ai=new V,pc=new V,Ri=new V,Xs=new V,Ys=new V,pu=new V,mc=new V,gc=new V,vc=new V,xc=new te,yc=new te,_c=new te,vs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Ai.subVectors(n,e),pc.subVectors(t,e);let a=si.dot(si),o=si.dot(Ai),c=si.dot(pc),l=Ai.dot(Ai),u=Ai.dot(pc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return xc.setScalar(0),yc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),_c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Ai.subVectors(t,e),si.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),si.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),Ys.subVectors(r,n),mc.subVectors(t,n);let c=Xs.dot(mc),l=Ys.dot(mc);if(c<=0&&l<=0)return e.copy(n);gc.subVectors(t,s);let u=Xs.dot(gc),d=Ys.dot(gc);if(u>=0&&d<=u)return e.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Xs,a);vc.subVectors(t,r);let f=Xs.dot(vc),g=Ys.dot(vc);if(g>=0&&f<=g)return e.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ys,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return pu.subVectors(r,s),o=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(pu,o);let p=1/(m+y+h);return a=y*p,o=h*p,e.copy(n).addScaledVector(Xs,a).addScaledVector(Ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Ap(t,1),e=gn(e,0,1),n=gn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bc(a,r,t+1/3),this.g=bc(a,r,t),this.b=bc(a,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ue.fromWorkingColorSpace(an.copy(this),t),Math.round(gn(an.r*255,0,255))*65536+Math.round(gn(an.g*255,0,255))*256+Math.round(gn(an.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=mn){ue.fromWorkingColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Ua);let n=sc(Yi.h,Ua.h,e),s=sc(Yi.s,Ua.s,e),r=sc(Yi.l,Ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new se;se.NAMES=rf;var Hp=0,cr=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=jr(),this.name="",this.blending=js,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$r,this.blendDst=Rn,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$r&&(n.blendSrc=this.blendSrc),this.blendDst!==Rn&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ao=class extends cr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ii=Vp();function Vp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Gp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=gn(i,-65504,65504),Ii.floatView[0]=i;let t=Ii.uint32View[0],e=t>>23&511;return Ii.baseTable[e]+((t&8388607)>>Ii.shiftTable[e])}function Wp(i){let t=i>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[t]+(i&1023)]+Ii.exponentTable[t],Ii.floatView[0]}var af={toHalfFloat:Gp,fromHalfFloat:Wp},ze=new V,Fa=new Xt,Yt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array),r=Tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qh&&(t.usage=this.usage),t}};var oo=class extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var co=class extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}},qp=0,Xn=new Ot,Mc=new ai,Zs=new V,zn=new ys,qr=new ys,Ze=new V,Be=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sf(t)?co:oo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(zn.min,qr.min),zn.expandByPoint(Ze),Ze.addVectors(zn.max,qr.max),zn.expandByPoint(Ze)):(zn.expandByPoint(qr.min),zn.expandByPoint(qr.max))}zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ze.fromBufferAttribute(o,l),c&&(Zs.fromBufferAttribute(t,l),Ze.add(Zs)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let M=0;M<n.count;M++)o[M]=new V,c[M]=new V;let l=new V,u=new V,d=new V,h=new Xt,f=new Xt,g=new Xt,y=new V,m=new V;function p(M,w,v){l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,v),h.fromBufferAttribute(r,M),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,v),u.sub(l),d.sub(l),f.sub(h),g.sub(h);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(A),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(A),o[M].add(y),o[w].add(y),o[v].add(y),c[M].add(m),c[w].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let M=0,w=E.length;M<w;++M){let v=E[M],A=v.start,C=v.count;for(let D=A,U=A+C;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new V,b=new V,T=new V,S=new V;function _(M){T.fromBufferAttribute(s,M),S.copy(T);let w=o[M];x.copy(w),x.sub(T.multiplyScalar(T.dot(w))).normalize(),b.crossVectors(S,w);let A=b.dot(c[M])<0?-1:1;a.setXYZW(M,x.x,x.y,x.z,A)}for(let M=0,w=E.length;M<w;++M){let v=E[M],A=v.start,C=v.count;for(let D=A,U=A+C;D<U;D+=3)_(t.getX(D+0)),_(t.getX(D+1)),_(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,u=new V,d=new V;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new Yt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=t(h,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new Ot,us=new vl,za=new ki,gu=new V,Oa=new V,Ba=new V,Ha=new V,wc=new V,Va=new V,vu=new V,Ga=new V,ee=class extends ai{constructor(t=new Be,e=new ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(wc.fromBufferAttribute(d,t),a?Va.addScaledVector(wc,u):Va.addScaledVector(wc.sub(e),u))}e.add(Va)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(za.containsPoint(us.origin)===!1&&(us.intersectSphere(za,gu)===null||us.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),us.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,T=x;b<T;b+=3){let S=o.getX(b),_=o.getX(b+1),M=o.getX(b+2);s=Wa(this,p,t,n,l,u,d,S,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let E=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);s=Wa(this,a,t,n,l,u,d,E,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,T=x;b<T;b+=3){let S=b,_=b+1,M=b+2;s=Wa(this,p,t,n,l,u,d,S,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let E=m,x=m+1,b=m+2;s=Wa(this,a,t,n,l,u,d,E,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Xp(i,t,e,n,s,r,a,o){let c;if(t.side===on?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Yn,o),c===null)return null;Ga.copy(o),Ga.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ga);return l<e.near||l>e.far?null:{distance:l,point:Ga.clone(),object:i}}function Wa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Oa),i.getVertexPosition(c,Ba),i.getVertexPosition(l,Ha);let u=Xp(i,t,e,n,Oa,Ba,Ha,vu);if(u){let d=new V;vs.getBarycoord(vu,Oa,Ba,Ha,d),s&&(u.uv=vs.getInterpolatedAttribute(s,o,c,l,d,new Xt)),r&&(u.uv1=vs.getInterpolatedAttribute(r,o,c,l,d,new Xt)),a&&(u.normal=vs.getInterpolatedAttribute(a,o,c,l,d,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new V,materialIndex:0};vs.getNormal(Oa,Ba,Ha,h.normal),u.face=h,u.barycoord=d}return u}var Qr=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2));function g(y,m,p,E,x,b,T,S,_,M,w){let v=b/_,A=T/M,C=b/2,D=T/2,U=S/2,N=_+1,k=M+1,G=0,F=0,X=new V;for(let K=0;K<k;K++){let at=K*A-D;for(let At=0;At<N;At++){let Nt=At*v-C;X[y]=Nt*E,X[m]=at*x,X[p]=U,l.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[p]=S>0?1:-1,u.push(X.x,X.y,X.z),d.push(At/_),d.push(1-K/M),G+=1}}for(let K=0;K<M;K++)for(let at=0;at<_;at++){let At=h+at+N*K,Nt=h+at+N*(K+1),Z=h+(at+1)+N*(K+1),et=h+(at+1)+N*K;c.push(At,Nt,et),c.push(Nt,Z,et),F+=6}o.addGroup(f,F,w),f+=F,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function Yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function of(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Zp={clone:lr,merge:pn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends cr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},hr=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new V,xu=new Xt,yu=new Xt,vn=class extends hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,xu,yu),e.subVectors(yu,xu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$s=-90,Ks=1,xl=class extends ai{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn($s,Ks,t,e);s.layers=this.layers,this.add(s);let r=new vn($s,Ks,t,e);r.layers=this.layers,this.add(r);let a=new vn($s,Ks,t,e);a.layers=this.layers,this.add(a);let o=new vn($s,Ks,t,e);o.layers=this.layers,this.add(o);let c=new vn($s,Ks,t,e);c.layers=this.layers,this.add(c);let l=new vn($s,Ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lo=class extends On{constructor(t,e,n,s,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:sr,super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yl=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:De}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qr(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:$i});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===xn&&(e.minFilter=De),new xl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Sc=new V,Jp=new V,Qp=new Jt,Pi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new ki,qa=new V,ho=class{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],E=s[13],x=s[14],b=s[15];if(n[0].setComponents(c-r,h-l,m-f,b-p).normalize(),n[1].setComponents(c+r,h+l,m+f,b+p).normalize(),n[2].setComponents(c+a,h+u,m+g,b+E).normalize(),n[3].setComponents(c-a,h-u,m-g,b-E).normalize(),n[4].setComponents(c-o,h-d,m-y,b-x).normalize(),e===Li)n[5].setComponents(c+o,h+d,m+y,b+x).normalize();else if(e===no)n[5].setComponents(o,d,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qa.x=s.normal.x>0?t.max.x:t.min.x,qa.y=s.normal.y>0?t.max.y:t.min.y,qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jp(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ur=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,h=e/c,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let E=p*h-a;for(let x=0;x<l;x++){let b=x*d-r;g.push(b,-E,0),y.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<o;E++){let x=E+l*p,b=E+l*(p+1),T=E+1+l*(p+1),S=E+1+l*p;f.push(x,b,S),f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,jm=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:tm,alphahash_pars_fragment:em,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:cm,batching_vertex:lm,begin_vertex:hm,beginnormal_vertex:um,bsdfs:fm,iridescence_fragment:dm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:vm,clipping_planes_vertex:xm,color_fragment:ym,color_pars_fragment:_m,color_pars_vertex:bm,color_vertex:Mm,common:wm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Pm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Nm,envmap_pars_vertex:km,envmap_physical_pars_fragment:Xm,envmap_vertex:Um,fog_vertex:Fm,fog_pars_vertex:zm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Wm,lights_pars_begin:qm,lights_toon_fragment:Ym,lights_toon_pars_fragment:Zm,lights_phong_fragment:$m,lights_phong_pars_fragment:Km,lights_physical_fragment:Jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:jm,lights_fragment_maps:t0,lights_fragment_end:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:c0,map_particle_pars_fragment:l0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:f0,morphcolor_vertex:d0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:v0,normal_fragment_maps:x0,normal_pars_fragment:y0,normal_pars_vertex:_0,normal_vertex:b0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:T0,opaque_fragment:A0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:P0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:U0,shadowmap_vertex:F0,shadowmask_pars_fragment:z0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:H0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:W0,tonemapping_fragment:q0,tonemapping_pars_fragment:X0,transmission_fragment:Y0,transmission_pars_fragment:Z0,uv_pars_fragment:$0,uv_pars_vertex:K0,uv_vertex:J0,worldpos_vertex:Q0,background_vert:j0,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:ag,distanceRGBA_vert:og,distanceRGBA_frag:cg,equirect_vert:lg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:fg,meshbasic_vert:dg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:vg,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:_g,meshphong_vert:bg,meshphong_frag:Mg,meshphysical_vert:wg,meshphysical_frag:Sg,meshtoon_vert:Eg,meshtoon_frag:Tg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Pg,sprite_vert:Ig,sprite_frag:Lg},dt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},di={basic:{uniforms:pn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:pn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new se(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:pn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:pn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:pn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new se(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:pn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:pn([dt.points,dt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:pn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:pn([dt.common,dt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:pn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:pn([dt.sprite,dt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:pn([dt.common,dt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:pn([dt.lights,dt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};di.physical={uniforms:pn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Xa={r:0,b:0,g:0},ds=new cn,Dg=new Ot;function Ng(i,t,e,n,s,r,a){let o=new se(0),c=r===!0?0:1,l,u,d=null,h=0,f=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?e:t).get(x)),x}function y(E){let x=!1,b=g(E);b===null?p(o,c):b&&b.isColor&&(p(b,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===go)?(u===void 0&&(u=new ee(new Qr(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:lr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ds.copy(x.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(ds)),u.material.toneMapped=ue.getTransfer(b.colorSpace)!==ye,(d!==b||h!==b.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=b,h=b.version,f=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ee(new ur(2,2),new ke({name:"BackgroundMaterial",uniforms:lr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,h=b.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,x){E.getRGB(Xa,of(i)),n.buffers.color.setClear(Xa.r,Xa.g,Xa.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(E,x=1){o.set(E),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(o,c)},render:y,addToRenderList:m}}function kg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(v,A,C,D,U){let N=!1,k=d(D,C,A);r!==k&&(r=k,l(r.object)),N=f(v,D,C,U),N&&g(v,D,C,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,b(v,A,C,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function d(v,A,C){let D=C.wireframe===!0,U=n[v.id];U===void 0&&(U={},n[v.id]=U);let N=U[A.id];N===void 0&&(N={},U[A.id]=N);let k=N[D];return k===void 0&&(k=h(c()),N[D]=k),k}function h(v){let A=[],C=[],D=[];for(let U=0;U<e;U++)A[U]=0,C[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,A,C,D){let U=r.attributes,N=A.attributes,k=0,G=C.getAttributes();for(let F in G)if(G[F].location>=0){let K=U[F],at=N[F];if(at===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),K===void 0||K.attribute!==at||at&&K.data!==at.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(v,A,C,D){let U={},N=A.attributes,k=0,G=C.getAttributes();for(let F in G)if(G[F].location>=0){let K=N[F];K===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(K=v.instanceColor));let at={};at.attribute=K,K&&K.data&&(at.data=K.data),U[F]=at,k++}r.attributes=U,r.attributesNum=k,r.index=D}function y(){let v=r.newAttributes;for(let A=0,C=v.length;A<C;A++)v[A]=0}function m(v){p(v,0)}function p(v,A){let C=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;C[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),U[v]!==A&&(i.vertexAttribDivisor(v,A),U[v]=A)}function E(){let v=r.newAttributes,A=r.enabledAttributes;for(let C=0,D=A.length;C<D;C++)A[C]!==v[C]&&(i.disableVertexAttribArray(C),A[C]=0)}function x(v,A,C,D,U,N,k){k===!0?i.vertexAttribIPointer(v,A,C,U,N):i.vertexAttribPointer(v,A,C,D,U,N)}function b(v,A,C,D){y();let U=D.attributes,N=C.getAttributes(),k=A.defaultAttributeValues;for(let G in N){let F=N[G];if(F.location>=0){let X=U[G];if(X===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),X!==void 0){let K=X.normalized,at=X.itemSize,At=t.get(X);if(At===void 0)continue;let Nt=At.buffer,Z=At.type,et=At.bytesPerElement,ut=Z===i.INT||Z===i.UNSIGNED_INT||X.gpuType===Hl;if(X.isInterleavedBufferAttribute){let nt=X.data,wt=nt.stride,gt=X.offset;if(nt.isInstancedInterleavedBuffer){for(let kt=0;kt<F.locationSize;kt++)p(F.location+kt,nt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let kt=0;kt<F.locationSize;kt++)m(F.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let kt=0;kt<F.locationSize;kt++)x(F.location+kt,at/F.locationSize,Z,K,wt*et,(gt+at/F.locationSize*kt)*et,ut)}else{if(X.isInstancedBufferAttribute){for(let nt=0;nt<F.locationSize;nt++)p(F.location+nt,X.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let nt=0;nt<F.locationSize;nt++)m(F.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let nt=0;nt<F.locationSize;nt++)x(F.location+nt,at/F.locationSize,Z,K,at*et,at/F.locationSize*nt*et,ut)}}else if(k!==void 0){let K=k[G];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(F.location,K);break;case 3:i.vertexAttrib3fv(F.location,K);break;case 4:i.vertexAttrib4fv(F.location,K);break;default:i.vertexAttrib1fv(F.location,K)}}}}E()}function T(){M();for(let v in n){let A=n[v];for(let C in A){let D=A[C];for(let U in D)u(D[U].object),delete D[U];delete A[C]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let C in A){let D=A[C];for(let U in D)u(D[U].object),delete D[U];delete A[C]}delete n[v.id]}function _(v){for(let A in n){let C=n[A];if(C[v.id]===void 0)continue;let D=C[v.id];for(let U in D)u(D[U].object),delete D[U];delete C[v.id]}}function M(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function Ug(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];e.update(f,n,1)}function c(l,u,d,h){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*h[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Fg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==we&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Oe&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==yn&&!M)}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:T,maxSamples:S}}function zg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Pi,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let E=r?0:n,x=E*4,b=p.clippingState||null;c.value=b,b=u(g,h,x,f);for(let T=0;T!==x;++T)b[T]=e[T];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=f;x!==y;++x,b+=4)a.copy(d[x]).applyMatrix4(E,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Og(i){let t=new WeakMap;function e(a,o){return o===zc?a.mapping=sr:o===Oc&&(a.mapping=rr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===zc||o===Oc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new yl(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var fr=class extends hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qs=4,_u=[.125,.215,.35,.446,.526,.582],xs=20,Ec=new fr,bu=new se,Tc=null,Ac=0,Rc=0,Cc=!1,ms=(1+Math.sqrt(5))/2,Js=1/ms,Mu=[new V(-ms,Js,0),new V(ms,Js,0),new V(-Js,0,ms),new V(Js,0,ms),new V(0,ms,-Js),new V(0,ms,Js),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],uo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tc,Ac,Rc),this._renderer.xr.enabled=Cc,t.scissorTest=!1,Ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:De,minFilter:De,generateMipmaps:!1,type:Kn,format:we,colorSpace:Qi,depthBuffer:!1},s=wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(r)),this._blurMaterial=Hg(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Ec)}_sceneToCubeUV(t,e,n,s){let o=new vn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(bu),u.toneMapping=pi,u.autoClear=!1;let f=new ao({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new ee(new Qr,f),y=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(bu),y=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):E===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let x=this._cubeSize;Ya(s,E*x,p>2?x:0,x,x),u.setRenderTarget(s),y&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===sr||t.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Ya(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ec)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mu[(s-r-1)%Mu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ee(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xs-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):xs;m>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);let p=[],E=0;for(let _=0;_<xs;++_){let M=_/y,w=Math.exp(-M*M/2);p.push(w),_===0?E+=w:_<m&&(E+=2*w)}for(let _=0;_<p.length;_++)p[_]=p[_]/E;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-n;let b=this._sizeLods[s],T=3*b*(s>x-Qs?s-x+Qs:0),S=4*(this._cubeSize-b);Ya(e,T,S,3*b,2*b),c.setRenderTarget(e),c.render(d,Ec)}};function Bg(i){let t=[],e=[],n=[],s=i,r=i-Qs+1+_u.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Qs?c=_u[a-i+Qs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,y=3,m=2,p=1,E=new Float32Array(y*g*f),x=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let S=0;S<f;S++){let _=S%3*2/3-1,M=S>2?0:-1,w=[_,M,0,_+2/3,M,0,_+2/3,M+1,0,_,M,0,_+2/3,M+1,0,_,M+1,0];E.set(w,y*g*S),x.set(h,m*g*S);let v=[S,S,S,S,S,S];b.set(v,p*g*S)}let T=new Be;T.setAttribute("position",new Yt(E,y)),T.setAttribute("uv",new Yt(x,m)),T.setAttribute("faceIndex",new Yt(b,p)),t.push(T),s>Qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wu(i,t,e){let n=new Cn(i,t,e);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ya(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hg(i,t,e){let n=new Float32Array(xs),s=new V(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Su(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Eu(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function Vg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===zc||c===Oc,u=c===sr||c===rr;if(l||u){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new uo(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new uo(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Gg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);for(let g in h.morphAttributes){let y=h.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let g in h)t.update(h[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(d){let h=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let E=f.array;y=f.version;for(let x=0,b=E.length;x<b;x+=3){let T=E[x+0],S=E[x+1],_=E[x+2];h.push(T,S,S,_,_,T)}}else if(g!==void 0){let E=g.array;y=g.version;for(let x=0,b=E.length/3-1;x<b;x+=3){let T=x+0,S=x+1,_=x+2;h.push(T,S,S,_,_,T)}}else return;let m=new(sf(h)?co:oo)(h,1);m.version=y;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function qg(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function l(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*a,g),e.update(f,n,g))}function u(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(h,f,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,y,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*y[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Xg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,t,e){let n=new WeakMap,s=new te;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let w=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let b=o.attributes.position.count*x,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*d),_=new Ni(S,b,T,d);_.type=yn,_.needsUpdate=!0;let M=x*4;for(let v=0;v<d;v++){let A=m[v],C=p[v],D=E[v],U=b*T*4*v;for(let N=0;N<A.count;N++){let k=N*M;f===!0&&(s.fromBufferAttribute(A,N),S[U+k+0]=s.x,S[U+k+1]=s.y,S[U+k+2]=s.z,S[U+k+3]=0),g===!0&&(s.fromBufferAttribute(C,N),S[U+k+4]=s.x,S[U+k+5]=s.y,S[U+k+6]=s.z,S[U+k+7]=0),y===!0&&(s.fromBufferAttribute(D,N),S[U+k+8]=s.x,S[U+k+9]=s.y,S[U+k+10]=s.z,S[U+k+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new Xt(b,T)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Zg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Ui=class extends On{constructor(t,e,n,s,r,a,o,c,l,u=tr){if(u!==tr&&u!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===tr&&(n=Zn),n===void 0&&u===or&&(n=ar),super(null,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=c!==void 0?c:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lf=new On,Tu=new Ui(1,1),hf=new Ni,uf=new Jr,ff=new lo,Au=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),Iu=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Au[s];if(r===void 0&&(r=new Float32Array(s),Au[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xo(i,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;Iu.set(n),i.uniformMatrix2fv(this.addr,!1,Iu),qe(e,n)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;Pu.set(n),i.uniformMatrix3fv(this.addr,!1,Pu),qe(e,n)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;Cu.set(n),i.uniformMatrix4fv(this.addr,!1,Cu),qe(e,n)}}function nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function av(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tu.compareFunction=nf,r=Tu):r=lf,e.setTexture2D(t||r,s)}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uf,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ff,s)}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hf,s)}function pv(i){switch(i){case 5126:return $g;case 35664:return Kg;case 35665:return Jg;case 35666:return Qg;case 35674:return jg;case 35675:return tv;case 35676:return ev;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return av;case 36294:return ov;case 36295:return cv;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return dv}}function mv(i,t){i.uniform1fv(this.addr,t)}function gv(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function vv(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function xv(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function yv(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _v(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bv(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mv(i,t){i.uniform1iv(this.addr,t)}function wv(i,t){i.uniform2iv(this.addr,t)}function Sv(i,t){i.uniform3iv(this.addr,t)}function Ev(i,t){i.uniform4iv(this.addr,t)}function Tv(i,t){i.uniform1uiv(this.addr,t)}function Av(i,t){i.uniform2uiv(this.addr,t)}function Rv(i,t){i.uniform3uiv(this.addr,t)}function Cv(i,t){i.uniform4uiv(this.addr,t)}function Pv(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||lf,r[a])}function Iv(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uf,r[a])}function Lv(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ff,r[a])}function Dv(i,t,e){let n=this.cache,s=t.length,r=xo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hf,r[a])}function Nv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return vv;case 35666:return xv;case 35674:return yv;case 35675:return _v;case 35676:return bv;case 5124:case 35670:return Mv;case 35667:case 35671:return wv;case 35668:case 35672:return Sv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return Av;case 36295:return Rv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}var _l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pv(e.type)}},bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nv(e.type)}},Ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function Lu(i,t){i.seq.push(t),i.map[t.id]=t}function kv(i,t,e){let n=i.name,s=n.length;for(Pc.lastIndex=0;;){let r=Pc.exec(n),a=Pc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Lu(e,l===void 0?new _l(o,i,t):new bl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Ml(o),Lu(e,d)),e=d}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);kv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Du(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Uv=37297,Fv=0;function zv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nu=new Jt;function Ov(i){ue._getMatrix(Nu,ue.workingColorSpace,i);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case vo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ku(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zv(i.getShaderSource(t),a)}else return s}function Bv(i,t){let e=Ov(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hv(i,t){let e;switch(t){case cp:e="Linear";break;case lp:e="Reinhard";break;case hp:e="Cineon";break;case up:e="ACESFilmic";break;case dp:e="AgX";break;case pp:e="Neutral";break;case fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Za=new V;function Vv(){ue.getLuminanceCoefficients(Za);let i=Za.x.toFixed(4),t=Za.y.toFixed(4),e=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Wv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Yr(i){return i!==""}function Uu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(Xv,Zv)}var Yv=new Map;function Zv(i,t){let e=jt[t];if(e===void 0){let n=Yv.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wl(e)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(i){return i.replace($v,Kv)}function Kv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ou(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function Qv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===rr&&(t="ENVMAP_MODE_REFRACTION"),t}function tx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qu:t="ENVMAP_BLENDING_MULTIPLY";break;case ap:t="ENVMAP_BLENDING_MIX";break;case op:t="ENVMAP_BLENDING_ADD";break}return t}function ex(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function nx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Jv(e),l=Qv(e),u=jv(e),d=tx(e),h=ex(e),f=Gv(e),g=Wv(r),y=s.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?jt.tonemapping_pars_fragment:"",e.toneMapping!==pi?Hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Bv("linearToOutputTexel",e.outputColorSpace),Vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),a=wl(a),a=Uu(a,e),a=Fu(a,e),o=wl(o),o=Uu(o,e),o=Fu(o,e),a=zu(a),o=zu(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=E+m+a,b=E+p+o,T=Du(s,s.VERTEX_SHADER,x),S=Du(s,s.FRAGMENT_SHADER,b);s.attachShader(y,T),s.attachShader(y,S),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function _(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(y).trim(),D=s.getShaderInfoLog(T).trim(),U=s.getShaderInfoLog(S).trim(),N=!0,k=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,S);else{let G=ku(s,T,"vertex"),F=ku(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+G+`
`+F)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(D===""||U==="")&&(k=!1);k&&(A.diagnostics={runnable:N,programLog:C,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(T),s.deleteShader(S),M=new nr(s,y),w=qv(s,y)}let M;this.getUniforms=function(){return M===void 0&&_(this),M};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Uv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=S,this}var ix=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new El(t),e.set(t,n)),n}},El=class{constructor(t){this.id=ix++,this.code=t,this.usedTimes=0}};function sx(i,t,e,n,s,r,a){let o=new ro,c=new Sl,l=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,v,A,C,D){let U=C.fog,N=D.geometry,k=w.isMeshStandardMaterial?C.environment:null,G=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),F=G&&G.mapping===go?G.image.height:null,X=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,at=K!==void 0?K.length:0,At=0;N.morphAttributes.position!==void 0&&(At=1),N.morphAttributes.normal!==void 0&&(At=2),N.morphAttributes.color!==void 0&&(At=3);let Nt,Z,et,ut;if(X){let xe=di[X];Nt=xe.vertexShader,Z=xe.fragmentShader}else Nt=w.vertexShader,Z=w.fragmentShader,c.update(w),et=c.getVertexShaderID(w),ut=c.getFragmentShaderID(w);let nt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),gt=D.isInstancedMesh===!0,kt=D.isBatchedMesh===!0,pe=!!w.map,ce=!!w.matcap,Ie=!!G,B=!!w.aoMap,je=!!w.lightMap,re=!!w.bumpMap,ie=!!w.normalMap,zt=!!w.displacementMap,me=!!w.emissiveMap,Lt=!!w.metalnessMap,I=!!w.roughnessMap,R=w.anisotropy>0,W=w.clearcoat>0,it=w.dispersion>0,rt=w.iridescence>0,tt=w.sheen>0,Tt=w.transmission>0,pt=R&&!!w.anisotropyMap,Et=W&&!!w.clearcoatMap,lt=W&&!!w.clearcoatNormalMap,Q=W&&!!w.clearcoatRoughnessMap,ot=rt&&!!w.iridescenceMap,mt=rt&&!!w.iridescenceThicknessMap,Rt=tt&&!!w.sheenColorMap,_t=tt&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Vt=!!w.specularColorMap,he=!!w.specularIntensityMap,z=Tt&&!!w.transmissionMap,ft=Tt&&!!w.thicknessMap,J=!!w.gradientMap,st=!!w.alphaMap,bt=w.alphaTest>0,vt=!!w.alphaHash,$t=!!w.extensions,Ue=pi;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let sn={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:Nt,fragmentShader:Z,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:ut,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:kt,batchingColor:kt&&D._colorsTexture!==null,instancing:gt,instancingColor:gt&&D.instanceColor!==null,instancingMorph:gt&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Qi,alphaToCoverage:!!w.alphaToCoverage,map:pe,matcap:ce,envMap:Ie,envMapMode:Ie&&G.mapping,envMapCubeUVHeight:F,aoMap:B,lightMap:je,bumpMap:re,normalMap:ie,displacementMap:h&&zt,emissiveMap:me,normalMapObjectSpace:ie&&w.normalMapType===yp,normalMapTangentSpace:ie&&w.normalMapType===xp,metalnessMap:Lt,roughnessMap:I,anisotropy:R,anisotropyMap:pt,clearcoat:W,clearcoatMap:Et,clearcoatNormalMap:lt,clearcoatRoughnessMap:Q,dispersion:it,iridescence:rt,iridescenceMap:ot,iridescenceThicknessMap:mt,sheen:tt,sheenColorMap:Rt,sheenRoughnessMap:_t,specularMap:Zt,specularColorMap:Vt,specularIntensityMap:he,transmission:Tt,transmissionMap:z,thicknessMap:ft,gradientMap:J,opaque:w.transparent===!1&&w.blending===js&&w.alphaToCoverage===!1,alphaMap:st,alphaTest:bt,alphaHash:vt,combine:w.combine,mapUv:pe&&y(w.map.channel),aoMapUv:B&&y(w.aoMap.channel),lightMapUv:je&&y(w.lightMap.channel),bumpMapUv:re&&y(w.bumpMap.channel),normalMapUv:ie&&y(w.normalMap.channel),displacementMapUv:zt&&y(w.displacementMap.channel),emissiveMapUv:me&&y(w.emissiveMap.channel),metalnessMapUv:Lt&&y(w.metalnessMap.channel),roughnessMapUv:I&&y(w.roughnessMap.channel),anisotropyMapUv:pt&&y(w.anisotropyMap.channel),clearcoatMapUv:Et&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:lt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:_t&&y(w.sheenRoughnessMap.channel),specularMapUv:Zt&&y(w.specularMap.channel),specularColorMapUv:Vt&&y(w.specularColorMap.channel),specularIntensityMapUv:he&&y(w.specularIntensityMap.channel),transmissionMapUv:z&&y(w.transmissionMap.channel),thicknessMapUv:ft&&y(w.thicknessMap.channel),alphaMapUv:st&&y(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ie||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(pe||st),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:wt,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:At,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:pe&&w.map.isVideoTexture===!0&&ue.getTransfer(w.map.colorSpace)===ye,decodeVideoTextureEmissive:me&&w.emissiveMap.isVideoTexture===!0&&ue.getTransfer(w.emissiveMap.colorSpace)===ye,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Qt,flipSided:w.side===on,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:$t&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&w.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return sn.vertexUv1s=l.has(1),sn.vertexUv2s=l.has(2),sn.vertexUv3s=l.has(3),l.clear(),sn}function p(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)v.push(A),v.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(E(v,w),x(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function E(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function x(w,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),w.push(o.mask)}function b(w){let v=g[w.type],A;if(v){let C=di[v];A=Zp.clone(C.uniforms)}else A=w.uniforms;return A}function T(w,v){let A;for(let C=0,D=u.length;C<D;C++){let U=u[C];if(U.cacheKey===v){A=U,++A.usedTimes;break}}return A===void 0&&(A=new nx(i,v,w,r),u.push(A)),A}function S(w){if(--w.usedTimes===0){let v=u.indexOf(w);u[v]=u[u.length-1],u.pop(),w.destroy()}}function _(w){c.remove(w)}function M(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:T,releaseProgram:S,releaseShaderCache:_,programs:u,dispose:M}}function rx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ax(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,h,f,g,y,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),t++,p}function o(d,h,f,g,y,m){let p=a(d,h,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,h,f,g,y,m){let p=a(d,h,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,h){e.length>1&&e.sort(d||ax),n.length>1&&n.sort(h||Bu),s.length>1&&s.sort(h||Bu)}function u(){for(let d=t,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function ox(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hu,i.set(n,[a])):s>=r.length?(a=new Hu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new se};break;case"SpotLight":e={position:new V,direction:new V,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hx=0;function ux(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fx(i){let t=new cx,e=lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new Ot,a=new Ot;function o(l){let u=0,d=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,E=0,x=0,b=0,T=0,S=0,_=0;l.sort(ux);for(let w=0,v=l.length;w<v;w++){let A=l[w],C=A.color,D=A.intensity,U=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=C.r*D,d+=C.g*D,h+=C.b*D;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],D);_++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,F=e.get(A);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=A.shadow.matrix,E++}n.directional[f]=k,f++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(C).multiplyScalar(D),k.distance=U,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[y]=k;let G=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,G.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[y]=G.matrix,A.castShadow){let F=e.get(A);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=N,b++}y++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(C).multiplyScalar(D),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=k,m++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let G=A.shadow,F=e.get(A);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=A.shadow.matrix,x++}n.point[g]=k,g++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(D),k.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let M=n.hash;(M.directionalLength!==f||M.pointLength!==g||M.spotLength!==y||M.rectAreaLength!==m||M.hemiLength!==p||M.numDirectionalShadows!==E||M.numPointShadows!==x||M.numSpotShadows!==b||M.numSpotMaps!==T||M.numLightProbes!==_)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=_,M.directionalLength=f,M.pointLength=g,M.spotLength=y,M.rectAreaLength=m,M.hemiLength=p,M.numDirectionalShadows=E,M.numPointShadows=x,M.numSpotShadows=b,M.numSpotMaps=T,M.numLightProbes=_,n.version=hx++)}function c(l,u){let d=0,h=0,f=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let x=l[p];if(x.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(x.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function Vu(i){let t=new fx(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function dx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vu(i),t.set(s,[o])):r>=a.length?(o=new Vu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tl=class extends cr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends cr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`;function gx(i,t,e){let n=new ho,s=new Xt,r=new Xt,a=new te,o=new Tl({depthPacking:vp}),c=new Al,l={},u=e.maxTextureSize,d={[Yn]:on,[on]:Yn,[Qt]:Qt},h=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:px,fragmentShader:mx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ee(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wu;let p=this.type;this.render=function(S,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending($i),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let D=p!==Ci&&this.type===Ci,U=p===Ci&&this.type!==Ci;for(let N=0,k=S.length;N<k;N++){let G=S[N],F=G.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();if(s.multiply(X),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||D===!0||U===!0){let at=this.type!==Ci?{minFilter:Fe,magFilter:Fe}:{};F.map!==null&&F.map.dispose(),F.map=new Cn(s.x,s.y,at),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let K=F.getViewportCount();for(let at=0;at<K;at++){let At=F.getViewport(at);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),C.viewport(a),F.updateMatrices(G,at),n=F.getFrustum(),b(_,M,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===Ci&&E(F,M),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,v,A)};function E(S,_){let M=t.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Cn(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,M,h,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,M,f,y,null)}function x(S,_,M,w){let v=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)v=A;else if(v=M.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let C=v.uuid,D=_.uuid,U=l[C];U===void 0&&(U={},l[C]=U);let N=U[D];N===void 0&&(N=v.clone(),U[D]=N,_.addEventListener("dispose",T)),v=N}if(v.visible=_.visible,v.wireframe=_.wireframe,w===Ci?v.side=_.shadowSide!==null?_.shadowSide:_.side:v.side=_.shadowSide!==null?_.shadowSide:d[_.side],v.alphaMap=_.alphaMap,v.alphaTest=_.alphaTest,v.map=_.map,v.clipShadows=_.clipShadows,v.clippingPlanes=_.clippingPlanes,v.clipIntersection=_.clipIntersection,v.displacementMap=_.displacementMap,v.displacementScale=_.displacementScale,v.displacementBias=_.displacementBias,v.wireframeLinewidth=_.wireframeLinewidth,v.linewidth=_.linewidth,M.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let C=i.properties.get(v);C.light=M}return v}function b(S,_,M,w,v){if(S.visible===!1)return;if(S.layers.test(_.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Ci)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let D=t.update(S),U=S.material;if(Array.isArray(U)){let N=D.groups;for(let k=0,G=N.length;k<G;k++){let F=N[k],X=U[F.materialIndex];if(X&&X.visible){let K=x(S,X,w,v);S.onBeforeShadow(i,S,_,M,D,K,F),i.renderBufferDirect(M,null,D,K,S,F),S.onAfterShadow(i,S,_,M,D,K,F)}}}else if(U.visible){let N=x(S,U,w,v);S.onBeforeShadow(i,S,_,M,D,N,null),i.renderBufferDirect(M,null,D,N,S,null),S.onAfterShadow(i,S,_,M,D,N,null)}}let C=S.children;for(let D=0,U=C.length;D<U;D++)b(C[D],_,M,w,v)}function T(S){S.target.removeEventListener("dispose",T);for(let M in l){let w=l[M],v=S.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var vx={[Ic]:Lc,[Dc]:Uc,[Nc]:Fc,[ir]:kc,[Lc]:Ic,[Uc]:Dc,[Fc]:Nc,[kc]:ir};function xx(i,t){function e(){let z=!1,ft=new te,J=null,st=new te(0,0,0,0);return{setMask:function(bt){J!==bt&&!z&&(i.colorMask(bt,bt,bt,bt),J=bt)},setLocked:function(bt){z=bt},setClear:function(bt,vt,$t,Ue,sn){sn===!0&&(bt*=Ue,vt*=Ue,$t*=Ue),ft.set(bt,vt,$t,Ue),st.equals(ft)===!1&&(i.clearColor(bt,vt,$t,Ue),st.copy(ft))},reset:function(){z=!1,J=null,st.set(-1,0,0,0)}}}function n(){let z=!1,ft=!1,J=null,st=null,bt=null;return{setReversed:function(vt){if(ft!==vt){let $t=t.get("EXT_clip_control");ft?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Ue=bt;bt=null,this.setClear(Ue)}ft=vt},getReversed:function(){return ft},setTest:function(vt){vt?nt(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(vt){J!==vt&&!z&&(i.depthMask(vt),J=vt)},setFunc:function(vt){if(ft&&(vt=vx[vt]),st!==vt){switch(vt){case Ic:i.depthFunc(i.NEVER);break;case Lc:i.depthFunc(i.ALWAYS);break;case Dc:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case kc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=vt}},setLocked:function(vt){z=vt},setClear:function(vt){bt!==vt&&(ft&&(vt=1-vt),i.clearDepth(vt),bt=vt)},reset:function(){z=!1,J=null,st=null,bt=null,ft=!1}}}function s(){let z=!1,ft=null,J=null,st=null,bt=null,vt=null,$t=null,Ue=null,sn=null;return{setTest:function(xe){z||(xe?nt(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(xe){ft!==xe&&!z&&(i.stencilMask(xe),ft=xe)},setFunc:function(xe,ti,Mi){(J!==xe||st!==ti||bt!==Mi)&&(i.stencilFunc(xe,ti,Mi),J=xe,st=ti,bt=Mi)},setOp:function(xe,ti,Mi){(vt!==xe||$t!==ti||Ue!==Mi)&&(i.stencilOp(xe,ti,Mi),vt=xe,$t=ti,Ue=Mi)},setLocked:function(xe){z=xe},setClear:function(xe){sn!==xe&&(i.clearStencil(xe),sn=xe)},reset:function(){z=!1,ft=null,J=null,st=null,bt=null,vt=null,$t=null,Ue=null,sn=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,y=!1,m=null,p=null,E=null,x=null,b=null,T=null,S=null,_=new se(0,0,0),M=0,w=!1,v=null,A=null,C=null,D=null,U=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,G=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=G>=2);let X=null,K={},at=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Nt=new te().fromArray(at),Z=new te().fromArray(At);function et(z,ft,J,st){let bt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(z,vt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<J;$t++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(ft+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return vt}let ut={};ut[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(ir),re(!1),ie(Wh),nt(i.CULL_FACE),B($i);function nt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function wt(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function gt(z,ft){return d[z]!==ft?(i.bindFramebuffer(z,ft),d[z]=ft,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ft),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function kt(z,ft){let J=f,st=!1;if(z){J=h.get(ft),J===void 0&&(J=[],h.set(ft,J));let bt=z.textures;if(J.length!==bt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,$t=bt.length;vt<$t;vt++)J[vt]=i.COLOR_ATTACHMENT0+vt;J.length=bt.length,st=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,st=!0);st&&i.drawBuffers(J)}function pe(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let ce={[gs]:i.FUNC_ADD,[qd]:i.FUNC_SUBTRACT,[Xd]:i.FUNC_REVERSE_SUBTRACT};ce[Yd]=i.MIN,ce[Zd]=i.MAX;let Ie={[pr]:i.ZERO,[bn]:i.ONE,[$d]:i.SRC_COLOR,[$r]:i.SRC_ALPHA,[ep]:i.SRC_ALPHA_SATURATE,[jd]:i.DST_COLOR,[Jd]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[Rn]:i.ONE_MINUS_SRC_ALPHA,[tp]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[np]:i.CONSTANT_COLOR,[ip]:i.ONE_MINUS_CONSTANT_COLOR,[sp]:i.CONSTANT_ALPHA,[rp]:i.ONE_MINUS_CONSTANT_ALPHA};function B(z,ft,J,st,bt,vt,$t,Ue,sn,xe){if(z===$i){y===!0&&(wt(i.BLEND),y=!1);return}if(y===!1&&(nt(i.BLEND),y=!0),z!==$n){if(z!==m||xe!==w){if((p!==gs||b!==gs)&&(i.blendEquation(i.FUNC_ADD),p=gs,b=gs),xe)switch(z){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qh:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}E=null,x=null,T=null,S=null,_.set(0,0,0),M=0,m=z,w=xe}return}bt=bt||ft,vt=vt||J,$t=$t||st,(ft!==p||bt!==b)&&(i.blendEquationSeparate(ce[ft],ce[bt]),p=ft,b=bt),(J!==E||st!==x||vt!==T||$t!==S)&&(i.blendFuncSeparate(Ie[J],Ie[st],Ie[vt],Ie[$t]),E=J,x=st,T=vt,S=$t),(Ue.equals(_)===!1||sn!==M)&&(i.blendColor(Ue.r,Ue.g,Ue.b,sn),_.copy(Ue),M=sn),m=z,w=!1}function je(z,ft){z.side===Qt?wt(i.CULL_FACE):nt(i.CULL_FACE);let J=z.side===on;ft&&(J=!J),re(J),z.blending===js&&z.transparent===!1?B($i):B(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let st=z.stencilWrite;o.setTest(st),st&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),me(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function ie(z){z!==Vd?(nt(i.CULL_FACE),z!==A&&(z===Wh?i.cullFace(i.BACK):z===Gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),A=z}function zt(z){z!==C&&(k&&i.lineWidth(z),C=z)}function me(z,ft,J){z?(nt(i.POLYGON_OFFSET_FILL),(D!==ft||U!==J)&&(i.polygonOffset(ft,J),D=ft,U=J)):wt(i.POLYGON_OFFSET_FILL)}function Lt(z){z?nt(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function I(z){z===void 0&&(z=i.TEXTURE0+N-1),X!==z&&(i.activeTexture(z),X=z)}function R(z,ft,J){J===void 0&&(X===null?J=i.TEXTURE0+N-1:J=X);let st=K[J];st===void 0&&(st={type:void 0,texture:void 0},K[J]=st),(st.type!==z||st.texture!==ft)&&(X!==J&&(i.activeTexture(J),X=J),i.bindTexture(z,ft||ut[z]),st.type=z,st.texture=ft)}function W(){let z=K[X];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(z){Nt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Nt.copy(z))}function _t(z){Z.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function Zt(z,ft){let J=l.get(ft);J===void 0&&(J=new WeakMap,l.set(ft,J));let st=J.get(z);st===void 0&&(st=i.getUniformBlockIndex(ft,z.name),J.set(z,st))}function Vt(z,ft){let st=l.get(ft).get(z);c.get(ft)!==st&&(i.uniformBlockBinding(ft,st,z.__bindingPointIndex),c.set(ft,st))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},X=null,K={},d={},h=new WeakMap,f=[],g=null,y=!1,m=null,p=null,E=null,x=null,b=null,T=null,S=null,_=new se(0,0,0),M=0,w=!1,v=null,A=null,C=null,D=null,U=null,Nt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:wt,bindFramebuffer:gt,drawBuffers:kt,useProgram:pe,setBlending:B,setMaterial:je,setFlipSided:re,setCullFace:ie,setLineWidth:zt,setPolygonOffset:me,setScissorTest:Lt,activeTexture:I,bindTexture:R,unbindTexture:W,compressedTexImage2D:it,compressedTexImage3D:rt,texImage2D:ot,texImage3D:mt,updateUBOMapping:Zt,uniformBlockBinding:Vt,texStorage2D:lt,texStorage3D:Q,texSubImage2D:tt,texSubImage3D:Tt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Et,scissor:Rt,viewport:_t,reset:he}}function Gu(i,t,e,n){let s=yx(n);switch(e){case Ku:return i*t;case Qu:return i*t;case ju:return i*t*2;case mr:return i*t/s.components*s.byteLength;case Wl:return i*t/s.components*s.byteLength;case tf:return i*t*2/s.components*s.byteLength;case ql:return i*t*2/s.components*s.byteLength;case Ju:return i*t*3/s.components*s.byteLength;case we:return i*t*4/s.components*s.byteLength;case Xl:return i*t*4/s.components*s.byteLength;case Ka:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Hc:case Gc:return Math.max(i,8)*Math.max(t,8)/2;case qc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case to:case cl:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ef:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yx(i){switch(i){case Oe:case Yu:return{byteLength:1,components:1};case Kr:case Zu:case Kn:return{byteLength:2,components:1};case Vl:case Gl:return{byteLength:2,components:4};case Zn:case Hl:case yn:return{byteLength:4,components:1};case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _x(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return f?new OffscreenCanvas(I,R):io("canvas")}function y(I,R,W){let it=1,rt=Lt(I);if((rt.width>W||rt.height>W)&&(it=W/Math.max(rt.width,rt.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let tt=Math.floor(it*rt.width),Tt=Math.floor(it*rt.height);d===void 0&&(d=g(tt,Tt));let pt=R?g(tt,Tt):d;return pt.width=tt,pt.height=Tt,pt.getContext("2d").drawImage(I,0,0,tt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Tt+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,R,W,it,rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let tt=R;if(R===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8)),R===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),R===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8)),R===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),R===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),R===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),R===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),R===i.RGBA){let Tt=rt?vo:ue.getTransfer(it);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=Tt===ye?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function b(I,R){let W;return I?R===null||R===Zn||R===ar?W=i.DEPTH24_STENCIL8:R===yn?W=i.DEPTH32F_STENCIL8:R===Kr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Zn||R===ar?W=i.DEPTH_COMPONENT24:R===yn?W=i.DEPTH_COMPONENT32F:R===Kr&&(W=i.DEPTH_COMPONENT16),W}function T(I,R){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Fe&&I.minFilter!==De?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function S(I){let R=I.target;R.removeEventListener("dispose",S),M(R),R.isVideoTexture&&u.delete(R)}function _(I){let R=I.target;R.removeEventListener("dispose",_),v(R)}function M(I){let R=n.get(I);if(R.__webglInit===void 0)return;let W=I.source,it=h.get(W);if(it){let rt=it[R.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(I),Object.keys(it).length===0&&h.delete(W)}n.remove(I)}function w(I){let R=n.get(I);i.deleteTexture(R.__webglTexture);let W=I.source,it=h.get(W);delete it[R.__cacheKey],a.memory.textures--}function v(I){let R=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(R.__webglFramebuffer[it]))for(let rt=0;rt<R.__webglFramebuffer[it].length;rt++)i.deleteFramebuffer(R.__webglFramebuffer[it][rt]);else i.deleteFramebuffer(R.__webglFramebuffer[it]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[it])}else{if(Array.isArray(R.__webglFramebuffer))for(let it=0;it<R.__webglFramebuffer.length;it++)i.deleteFramebuffer(R.__webglFramebuffer[it]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let it=0;it<R.__webglColorRenderbuffer.length;it++)R.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[it]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let W=I.textures;for(let it=0,rt=W.length;it<rt;it++){let tt=n.get(W[it]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(W[it])}n.remove(I)}let A=0;function C(){A=0}function D(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function U(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function N(I,R){let W=n.get(I);if(I.isVideoTexture&&zt(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let it=I.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,I,R);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+R)}function k(I,R){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Z(W,I,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+R)}function G(I,R){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Z(W,I,R);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+R)}function F(I,R){let W=n.get(I);if(I.version>0&&W.__version!==I.version){et(W,I,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+R)}let X={[mi]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Bc]:i.MIRRORED_REPEAT},K={[Fe]:i.NEAREST,[mp]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[ec]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},at={[_p]:i.NEVER,[Tp]:i.ALWAYS,[bp]:i.LESS,[nf]:i.LEQUAL,[Mp]:i.EQUAL,[Ep]:i.GEQUAL,[wp]:i.GREATER,[Sp]:i.NOTEQUAL};function At(I,R){if(R.type===yn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===De||R.magFilter===ec||R.magFilter===Ra||R.magFilter===xn||R.minFilter===De||R.minFilter===ec||R.minFilter===Ra||R.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,X[R.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,X[R.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,X[R.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,K[R.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,K[R.minFilter]),R.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,at[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Fe||R.minFilter!==Ra&&R.minFilter!==xn||R.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Nt(I,R){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",S));let it=R.source,rt=h.get(it);rt===void 0&&(rt={},h.set(it,rt));let tt=U(R);if(tt!==I.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),rt[tt].usedTimes++;let Tt=rt[I.__cacheKey];Tt!==void 0&&(rt[I.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(R)),I.__cacheKey=tt,I.__webglTexture=rt[tt].texture}return W}function Z(I,R,W){let it=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(it=i.TEXTURE_3D);let rt=Nt(I,R),tt=R.source;e.bindTexture(it,I.__webglTexture,i.TEXTURE0+W);let Tt=n.get(tt);if(tt.version!==Tt.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let pt=ue.getPrimaries(ue.workingColorSpace),Et=R.colorSpace===ri?null:ue.getPrimaries(R.colorSpace),lt=R.colorSpace===ri||pt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Q=y(R.image,!1,s.maxTextureSize);Q=me(R,Q);let ot=r.convert(R.format,R.colorSpace),mt=r.convert(R.type),Rt=x(R.internalFormat,ot,mt,R.colorSpace,R.isVideoTexture);At(it,R);let _t,Zt=R.mipmaps,Vt=R.isVideoTexture!==!0,he=Tt.__version===void 0||rt===!0,z=tt.dataReady,ft=T(R,Q);if(R.isDepthTexture)Rt=b(R.format===or,R.type),he&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Rt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Rt,Q.width,Q.height,0,ot,mt,null));else if(R.isDataTexture)if(Zt.length>0){Vt&&he&&e.texStorage2D(i.TEXTURE_2D,ft,Rt,Zt[0].width,Zt[0].height);for(let J=0,st=Zt.length;J<st;J++)_t=Zt[J],Vt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,_t.width,_t.height,ot,mt,_t.data):e.texImage2D(i.TEXTURE_2D,J,Rt,_t.width,_t.height,0,ot,mt,_t.data);R.generateMipmaps=!1}else Vt?(he&&e.texStorage2D(i.TEXTURE_2D,ft,Rt,Q.width,Q.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,ot,mt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,Rt,Q.width,Q.height,0,ot,mt,Q.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Vt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Rt,Zt[0].width,Zt[0].height,Q.depth);for(let J=0,st=Zt.length;J<st;J++)if(_t=Zt[J],R.format!==we)if(ot!==null)if(Vt){if(z)if(R.layerUpdates.size>0){let bt=Gu(_t.width,_t.height,R.format,R.type);for(let vt of R.layerUpdates){let $t=_t.data.subarray(vt*bt/_t.data.BYTES_PER_ELEMENT,(vt+1)*bt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,vt,_t.width,_t.height,1,ot,$t)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,_t.width,_t.height,Q.depth,ot,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Rt,_t.width,_t.height,Q.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,_t.width,_t.height,Q.depth,ot,mt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Rt,_t.width,_t.height,Q.depth,0,ot,mt,_t.data)}else{Vt&&he&&e.texStorage2D(i.TEXTURE_2D,ft,Rt,Zt[0].width,Zt[0].height);for(let J=0,st=Zt.length;J<st;J++)_t=Zt[J],R.format!==we?ot!==null?Vt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,_t.width,_t.height,ot,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Rt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,_t.width,_t.height,ot,mt,_t.data):e.texImage2D(i.TEXTURE_2D,J,Rt,_t.width,_t.height,0,ot,mt,_t.data)}else if(R.isDataArrayTexture)if(Vt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Rt,Q.width,Q.height,Q.depth),z)if(R.layerUpdates.size>0){let J=Gu(Q.width,Q.height,R.format,R.type);for(let st of R.layerUpdates){let bt=Q.data.subarray(st*J/Q.data.BYTES_PER_ELEMENT,(st+1)*J/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,Q.width,Q.height,1,ot,mt,bt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ot,mt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,Q.width,Q.height,Q.depth,0,ot,mt,Q.data);else if(R.isData3DTexture)Vt?(he&&e.texStorage3D(i.TEXTURE_3D,ft,Rt,Q.width,Q.height,Q.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ot,mt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,Q.width,Q.height,Q.depth,0,ot,mt,Q.data);else if(R.isFramebufferTexture){if(he)if(Vt)e.texStorage2D(i.TEXTURE_2D,ft,Rt,Q.width,Q.height);else{let J=Q.width,st=Q.height;for(let bt=0;bt<ft;bt++)e.texImage2D(i.TEXTURE_2D,bt,Rt,J,st,0,ot,mt,null),J>>=1,st>>=1}}else if(Zt.length>0){if(Vt&&he){let J=Lt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,ft,Rt,J.width,J.height)}for(let J=0,st=Zt.length;J<st;J++)_t=Zt[J],Vt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,ot,mt,_t):e.texImage2D(i.TEXTURE_2D,J,Rt,ot,mt,_t);R.generateMipmaps=!1}else if(Vt){if(he){let J=Lt(Q);e.texStorage2D(i.TEXTURE_2D,ft,Rt,J.width,J.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,mt,Q)}else e.texImage2D(i.TEXTURE_2D,0,Rt,ot,mt,Q);m(R)&&p(it),Tt.__version=tt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function et(I,R,W){if(R.image.length!==6)return;let it=Nt(I,R),rt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let tt=n.get(rt);if(rt.version!==tt.__version||it===!0){e.activeTexture(i.TEXTURE0+W);let Tt=ue.getPrimaries(ue.workingColorSpace),pt=R.colorSpace===ri?null:ue.getPrimaries(R.colorSpace),Et=R.colorSpace===ri||Tt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let lt=R.isCompressedTexture||R.image[0].isCompressedTexture,Q=R.image[0]&&R.image[0].isDataTexture,ot=[];for(let st=0;st<6;st++)!lt&&!Q?ot[st]=y(R.image[st],!0,s.maxCubemapSize):ot[st]=Q?R.image[st].image:R.image[st],ot[st]=me(R,ot[st]);let mt=ot[0],Rt=r.convert(R.format,R.colorSpace),_t=r.convert(R.type),Zt=x(R.internalFormat,Rt,_t,R.colorSpace),Vt=R.isVideoTexture!==!0,he=tt.__version===void 0||it===!0,z=rt.dataReady,ft=T(R,mt);At(i.TEXTURE_CUBE_MAP,R);let J;if(lt){Vt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Zt,mt.width,mt.height);for(let st=0;st<6;st++){J=ot[st].mipmaps;for(let bt=0;bt<J.length;bt++){let vt=J[bt];R.format!==we?Rt!==null?Vt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,vt.width,vt.height,Rt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,Zt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,vt.width,vt.height,Rt,_t,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,Zt,vt.width,vt.height,0,Rt,_t,vt.data)}}}else{if(J=R.mipmaps,Vt&&he){J.length>0&&ft++;let st=Lt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Zt,st.width,st.height)}for(let st=0;st<6;st++)if(Q){Vt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,ot[st].width,ot[st].height,Rt,_t,ot[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,ot[st].width,ot[st].height,0,Rt,_t,ot[st].data);for(let bt=0;bt<J.length;bt++){let $t=J[bt].image[st].image;Vt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,$t.width,$t.height,Rt,_t,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,Zt,$t.width,$t.height,0,Rt,_t,$t.data)}}else{Vt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Rt,_t,ot[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,Rt,_t,ot[st]);for(let bt=0;bt<J.length;bt++){let vt=J[bt];Vt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,Rt,_t,vt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,Zt,Rt,_t,vt.image[st])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),tt.__version=rt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ut(I,R,W,it,rt,tt){let Tt=r.convert(W.format,W.colorSpace),pt=r.convert(W.type),Et=x(W.internalFormat,Tt,pt,W.colorSpace),lt=n.get(R),Q=n.get(W);if(Q.__renderTarget=R,!lt.__hasExternalTextures){let ot=Math.max(1,R.width>>tt),mt=Math.max(1,R.height>>tt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,Et,ot,mt,R.depth,0,Tt,pt,null):e.texImage2D(rt,tt,Et,ot,mt,0,Tt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ie(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,rt,Q.__webglTexture,0,re(R)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,rt,Q.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(I,R,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),R.depthBuffer){let it=R.depthTexture,rt=it&&it.isDepthTexture?it.type:null,tt=b(R.stencilBuffer,rt),Tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=re(R);ie(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,tt,R.width,R.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,tt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,I)}else{let it=R.textures;for(let rt=0;rt<it.length;rt++){let tt=it[rt],Tt=r.convert(tt.format,tt.colorSpace),pt=r.convert(tt.type),Et=x(tt.internalFormat,Tt,pt,tt.colorSpace),lt=re(R);W&&ie(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Et,R.width,R.height):ie(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Et,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Et,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(R.depthTexture);it.__renderTarget=R,(!it.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);let rt=it.__webglTexture,tt=re(R);if(R.depthTexture.format===tr)ie(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(R.depthTexture.format===or)ie(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function gt(I){let R=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),it){let rt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,it.removeEventListener("dispose",rt)};it.addEventListener("dispose",rt),R.__depthDisposeCallback=rt}R.__boundDepthTexture=it}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");wt(R.__webglFramebuffer,I)}else if(W){R.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[it]),R.__webglDepthbuffer[it]===void 0)R.__webglDepthbuffer[it]=i.createRenderbuffer(),nt(R.__webglDepthbuffer[it],I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=R.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),nt(R.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(I,R,W){let it=n.get(I);R!==void 0&&ut(it.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&gt(I)}function pe(I){let R=I.texture,W=n.get(I),it=n.get(R);I.addEventListener("dispose",_);let rt=I.textures,tt=I.isWebGLCubeRenderTarget===!0,Tt=rt.length>1;if(Tt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=R.version,a.memory.textures++),tt){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let Et=0;Et<R.mipmaps.length;Et++)W.__webglFramebuffer[pt][Et]=i.createFramebuffer()}else W.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<R.mipmaps.length;pt++)W.__webglFramebuffer[pt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let pt=0,Et=rt.length;pt<Et;pt++){let lt=n.get(rt[pt]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ie(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){let Et=rt[pt];W.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);let lt=r.convert(Et.format,Et.colorSpace),Q=r.convert(Et.type),ot=x(Et.internalFormat,lt,Q,Et.colorSpace,I.isXRRenderTarget===!0),mt=re(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,ot,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),At(i.TEXTURE_CUBE_MAP,R);for(let pt=0;pt<6;pt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Et=0;Et<R.mipmaps.length;Et++)ut(W.__webglFramebuffer[pt][Et],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Et);else ut(W.__webglFramebuffer[pt],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(R)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let pt=0,Et=rt.length;pt<Et;pt++){let lt=rt[pt],Q=n.get(lt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),At(i.TEXTURE_2D,lt),ut(W.__webglFramebuffer,I,lt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(lt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,it.__webglTexture),At(pt,R),R.mipmaps&&R.mipmaps.length>0)for(let Et=0;Et<R.mipmaps.length;Et++)ut(W.__webglFramebuffer[Et],I,R,i.COLOR_ATTACHMENT0,pt,Et);else ut(W.__webglFramebuffer,I,R,i.COLOR_ATTACHMENT0,pt,0);m(R)&&p(pt),e.unbindTexture()}I.depthBuffer&&gt(I)}function ce(I){let R=I.textures;for(let W=0,it=R.length;W<it;W++){let rt=R[W];if(m(rt)){let tt=E(I),Tt=n.get(rt).__webglTexture;e.bindTexture(tt,Tt),p(tt),e.unbindTexture()}}}let Ie=[],B=[];function je(I){if(I.samples>0){if(ie(I)===!1){let R=I.textures,W=I.width,it=I.height,rt=i.COLOR_BUFFER_BIT,tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(I),pt=R.length>1;if(pt)for(let Et=0;Et<R.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Et=0;Et<R.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let lt=n.get(R[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,rt,i.NEAREST),c===!0&&(Ie.length=0,B.length=0,Ie.push(i.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ie.push(tt),B.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Et=0;Et<R.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let lt=n.get(R[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let R=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function re(I){return Math.min(s.maxSamples,I.samples)}function ie(I){let R=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function zt(I){let R=a.render.frame;u.get(I)!==R&&(u.set(I,R),I.update())}function me(I,R){let W=I.colorSpace,it=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Qi&&W!==ri&&(ue.getTransfer(W)===ye?(it!==we||rt!==Oe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}function Lt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=C,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=kt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=ie}function bx(i,t){function e(n,s=ri){let r,a=ue.getTransfer(s);if(n===Oe)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return i.BYTE;if(n===Zu)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Ku)return i.ALPHA;if(n===Ju)return i.RGB;if(n===we)return i.RGBA;if(n===Qu)return i.LUMINANCE;if(n===ju)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===mr)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===tf)return i.RG;if(n===ql)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===Ka||n===Ja||n===Qa||n===ja)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Xc||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Xc)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===$c||n===Kc||n===Jc||n===Qc||n===jc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===to||n===cl||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===to)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ef||n===hl||n===ul||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===to)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Se=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new On,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:wx,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends Ki{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,y=new Cl,m=e.getContextAttributes(),p=null,E=null,x=[],b=[],T=new Xt,S=null,_=new vn;_.viewport=new te;let M=new vn;M.viewport=new te;let w=[_,M],v=new Rl,A=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=x[Z];return et===void 0&&(et=new Zr,x[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=x[Z];return et===void 0&&(et=new Zr,x[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=x[Z];return et===void 0&&(et=new Zr,x[Z]=et),et.getHandSpace()};function D(Z){let et=b.indexOf(Z.inputSource);if(et===-1)return;let ut=x[et];ut!==void 0&&(ut.update(Z.inputSource,Z.frame,l||a),ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",N);for(let Z=0;Z<x.length;Z++){let et=b[Z];et!==null&&(b[Z]=null,x[Z].disconnect(et))}A=null,C=null,y.reset(),t.setRenderTarget(p),f=null,h=null,d=null,s=null,E=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Cn(f.framebufferWidth,f.framebufferHeight,{format:we,type:Oe,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,ut=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?or:tr,ut=m.stencil?ar:Zn);let wt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(wt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new Cn(h.textureWidth,h.textureHeight,{format:we,type:Oe,depthTexture:new Ui(h.textureWidth,h.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function N(Z){for(let et=0;et<Z.removed.length;et++){let ut=Z.removed[et],nt=b.indexOf(ut);nt>=0&&(b[nt]=null,x[nt].disconnect(ut))}for(let et=0;et<Z.added.length;et++){let ut=Z.added[et],nt=b.indexOf(ut);if(nt===-1){for(let gt=0;gt<x.length;gt++)if(gt>=b.length){b.push(ut),nt=gt;break}else if(b[gt]===null){b[gt]=ut,nt=gt;break}if(nt===-1)break}let wt=x[nt];wt&&wt.connect(ut)}}let k=new V,G=new V;function F(Z,et,ut){k.setFromMatrixPosition(et.matrixWorld),G.setFromMatrixPosition(ut.matrixWorld);let nt=k.distanceTo(G),wt=et.projectionMatrix.elements,gt=ut.projectionMatrix.elements,kt=wt[14]/(wt[10]-1),pe=wt[14]/(wt[10]+1),ce=(wt[9]+1)/wt[5],Ie=(wt[9]-1)/wt[5],B=(wt[8]-1)/wt[0],je=(gt[8]+1)/gt[0],re=kt*B,ie=kt*je,zt=nt/(-B+je),me=zt*-B;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(me),Z.translateZ(zt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),wt[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Lt=kt+zt,I=pe+zt,R=re-me,W=ie+(nt-me),it=ce*pe/I*Lt,rt=Ie*pe/I*Lt;Z.projectionMatrix.makePerspective(R,W,it,rt,Lt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function X(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let et=Z.near,ut=Z.far;y.texture!==null&&(y.depthNear>0&&(et=y.depthNear),y.depthFar>0&&(ut=y.depthFar)),v.near=M.near=_.near=et,v.far=M.far=_.far=ut,(A!==v.near||C!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,C=v.far),_.layers.mask=Z.layers.mask|2,M.layers.mask=Z.layers.mask|4,v.layers.mask=_.layers.mask|M.layers.mask;let nt=Z.parent,wt=v.cameras;X(v,nt);for(let gt=0;gt<wt.length;gt++)X(wt[gt],nt);wt.length===2?F(v,_,M):v.projectionMatrix.copy(_.projectionMatrix),K(Z,v,nt)};function K(Z,et,ut){ut===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=pl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let at=null;function At(Z,et){if(u=et.getViewerPose(l||a),g=et,u!==null){let ut=u.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let nt=!1;ut.length!==v.cameras.length&&(v.cameras.length=0,nt=!0);for(let gt=0;gt<ut.length;gt++){let kt=ut[gt],pe=null;if(f!==null)pe=f.getViewport(kt);else{let Ie=d.getViewSubImage(h,kt);pe=Ie.viewport,gt===0&&(t.setRenderTargetTextures(E,Ie.colorTexture,h.ignoreDepthValues?void 0:Ie.depthStencilTexture),t.setRenderTarget(E))}let ce=w[gt];ce===void 0&&(ce=new vn,ce.layers.enable(gt),ce.viewport=new te,w[gt]=ce),ce.matrix.fromArray(kt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(kt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(pe.x,pe.y,pe.width,pe.height),gt===0&&(v.matrix.copy(ce.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),nt===!0&&v.cameras.push(ce)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let gt=d.getDepthInformation(ut[0]);gt&&gt.isValid&&gt.texture&&y.init(t,gt,s.renderState)}}for(let ut=0;ut<x.length;ut++){let nt=b[ut],wt=x[ut];nt!==null&&wt!==void 0&&wt.update(nt,et,l||a)}at&&at(Z,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let Nt=new cf;Nt.setAnimationLoop(At),this.setAnimationLoop=function(Z){at=Z},this.dispose=function(){}}},ps=new cn,Ex=new Ot;function Tx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,of(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,E,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),x=E.envMap,b=E.envMapRotation;x&&(m.envMap.value=x,ps.copy(b),ps.x*=-1,ps.y*=-1,ps.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(ps)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ax(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,x){let b=x.program;n.uniformBlockBinding(E,b)}function l(E,x){let b=s[E.id];b===void 0&&(g(E),b=u(E),s[E.id]=b,E.addEventListener("dispose",m));let T=x.program;n.updateUBOMapping(E,T);let S=t.render.frame;r[E.id]!==S&&(h(E),r[E.id]=S)}function u(E){let x=d();E.__bindingPointIndex=x;let b=i.createBuffer(),T=E.__size,S=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){let x=s[E.id],b=E.uniforms,T=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,_=b.length;S<_;S++){let M=Array.isArray(b[S])?b[S]:[b[S]];for(let w=0,v=M.length;w<v;w++){let A=M[w];if(f(A,S,w,T)===!0){let C=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],U=0;for(let N=0;N<D.length;N++){let k=D[N],G=y(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,C+U,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,U),U+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,x,b,T){let S=E.value,_=x+"_"+b;if(T[_]===void 0)return typeof S=="number"||typeof S=="boolean"?T[_]=S:T[_]=S.clone(),!0;{let M=T[_];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return T[_]=S,!0}else if(M.equals(S)===!1)return M.copy(S),!0}return!1}function g(E){let x=E.uniforms,b=0,T=16;for(let _=0,M=x.length;_<M;_++){let w=Array.isArray(x[_])?x[_]:[x[_]];for(let v=0,A=w.length;v<A;v++){let C=w[v],D=Array.isArray(C.value)?C.value:[C.value];for(let U=0,N=D.length;U<N;U++){let k=D[U],G=y(k),F=b%T,X=F%G.boundary,K=F+X;b+=X,K!==0&&T-K<G.storage&&(b+=T-K),C.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=b,b+=G.storage}}}let S=b%T;return S>0&&(b+=T-S),E.__size=b,E.__cache={},this}function y(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function m(E){let x=E.target;x.removeEventListener("dispose",m);let b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var fo=class{constructor(t={}){let{canvas:e=Rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,E=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=pi,this.toneMappingExposure=1;let b=this,T=!1,S=0,_=0,M=null,w=-1,v=null,A=new te,C=new te,D=null,U=new se(0),N=0,k=e.width,G=e.height,F=1,X=null,K=null,at=new te(0,0,k,G),At=new te(0,0,k,G),Nt=!1,Z=new ho,et=!1,ut=!1,nt=new Ot,wt=new Ot,gt=new V,kt=new te,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function Ie(){return M===null?F:1}let B=n;function je(P,O){return e.getContext(P,O)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),B===null){let O="webgl2";if(B=je(O,P),B===null)throw je(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let re,ie,zt,me,Lt,I,R,W,it,rt,tt,Tt,pt,Et,lt,Q,ot,mt,Rt,_t,Zt,Vt,he,z;function ft(){re=new Gg(B),re.init(),Vt=new bx(B,re),ie=new Fg(B,re,t,Vt),zt=new xx(B,re),ie.reverseDepthBuffer&&h&&zt.buffers.depth.setReversed(!0),me=new Xg(B),Lt=new rx,I=new _x(B,re,zt,Lt,ie,Vt,me),R=new Og(b),W=new Vg(b),it=new jp(B),he=new kg(B,it),rt=new Wg(B,it,me,he),tt=new Zg(B,rt,it,me),Rt=new Yg(B,ie,I),Q=new zg(Lt),Tt=new sx(b,R,W,re,ie,he,Q),pt=new Tx(b,Lt),Et=new ox,lt=new dx(re),mt=new Ng(b,R,W,zt,tt,f,c),ot=new gx(b,tt,ie),z=new Ax(B,me,ie,zt),_t=new Ug(B,re,me),Zt=new qg(B,re,me),me.programs=Tt.programs,b.capabilities=ie,b.extensions=re,b.properties=Lt,b.renderLists=Et,b.shadowMap=ot,b.state=zt,b.info=me}ft();let J=new Pl(b,B);this.xr=J,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=re.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=re.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(k,G,!1))},this.getSize=function(P){return P.set(k,G)},this.setSize=function(P,O,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,G=O,e.width=Math.floor(P*F),e.height=Math.floor(O*F),q===!0&&(e.style.width=P+"px",e.style.height=O+"px"),this.setViewport(0,0,P,O)},this.getDrawingBufferSize=function(P){return P.set(k*F,G*F).floor()},this.setDrawingBufferSize=function(P,O,q){k=P,G=O,F=q,e.width=Math.floor(P*q),e.height=Math.floor(O*q),this.setViewport(0,0,P,O)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(at)},this.setViewport=function(P,O,q,Y){P.isVector4?at.set(P.x,P.y,P.z,P.w):at.set(P,O,q,Y),zt.viewport(A.copy(at).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(At)},this.setScissor=function(P,O,q,Y){P.isVector4?At.set(P.x,P.y,P.z,P.w):At.set(P,O,q,Y),zt.scissor(C.copy(At).multiplyScalar(F).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(P){zt.setScissorTest(Nt=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){K=P},this.getClearColor=function(P){return P.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(P=!0,O=!0,q=!0){let Y=0;if(P){let H=!1;if(M!==null){let ht=M.texture.format;H=ht===Xl||ht===ql||ht===Wl}if(H){let ht=M.texture.type,xt=ht===Oe||ht===Zn||ht===Kr||ht===ar||ht===Vl||ht===Gl,Ct=mt.getClearColor(),Pt=mt.getClearAlpha(),qt=Ct.r,Kt=Ct.g,It=Ct.b;xt?(g[0]=qt,g[1]=Kt,g[2]=It,g[3]=Pt,B.clearBufferuiv(B.COLOR,0,g)):(y[0]=qt,y[1]=Kt,y[2]=It,y[3]=Pt,B.clearBufferiv(B.COLOR,0,y))}else Y|=B.COLOR_BUFFER_BIT}O&&(Y|=B.DEPTH_BUFFER_BIT),q&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Et.dispose(),lt.dispose(),Lt.dispose(),R.dispose(),W.dispose(),tt.dispose(),he.dispose(),z.dispose(),Tt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Uh),J.removeEventListener("sessionend",Fh),cs.stop()};function st(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=me.autoReset,O=ot.enabled,q=ot.autoUpdate,Y=ot.needsUpdate,H=ot.type;ft(),me.autoReset=P,ot.enabled=O,ot.autoUpdate=q,ot.needsUpdate=Y,ot.type=H}function vt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function $t(P){let O=P.target;O.removeEventListener("dispose",$t),Ue(O)}function Ue(P){sn(P),Lt.remove(P)}function sn(P){let O=Lt.get(P).programs;O!==void 0&&(O.forEach(function(q){Tt.releaseProgram(q)}),P.isShaderMaterial&&Tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,O,q,Y,H,ht){O===null&&(O=pe);let xt=H.isMesh&&H.matrixWorld.determinant()<0,Ct=Fd(P,O,q,Y,H);zt.setMaterial(Y,xt);let Pt=q.index,qt=1;if(Y.wireframe===!0){if(Pt=rt.getWireframeAttribute(q),Pt===void 0)return;qt=2}let Kt=q.drawRange,It=q.attributes.position,de=Kt.start*qt,Me=(Kt.start+Kt.count)*qt;ht!==null&&(de=Math.max(de,ht.start*qt),Me=Math.min(Me,(ht.start+ht.count)*qt)),Pt!==null?(de=Math.max(de,0),Me=Math.min(Me,Pt.count)):It!=null&&(de=Math.max(de,0),Me=Math.min(Me,It.count));let Ae=Me-de;if(Ae<0||Ae===1/0)return;he.setup(H,Y,Ct,q,Pt);let En,ge=_t;if(Pt!==null&&(En=it.get(Pt),ge=Zt,ge.setIndex(En)),H.isMesh)Y.wireframe===!0?(zt.setLineWidth(Y.wireframeLinewidth*Ie()),ge.setMode(B.LINES)):ge.setMode(B.TRIANGLES);else if(H.isLine){let Dt=Y.linewidth;Dt===void 0&&(Dt=1),zt.setLineWidth(Dt*Ie()),H.isLineSegments?ge.setMode(B.LINES):H.isLineLoop?ge.setMode(B.LINE_LOOP):ge.setMode(B.LINE_STRIP)}else H.isPoints?ge.setMode(B.POINTS):H.isSprite&&ge.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ge.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))ge.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Dt=H._multiDrawStarts,wi=H._multiDrawCounts,ve=H._multiDrawCount,ei=Pt?it.get(Pt).bytesPerElement:1,Fs=Lt.get(Y).currentProgram.getUniforms();for(let Un=0;Un<ve;Un++)Fs.setValue(B,"_gl_DrawID",Un),ge.render(Dt[Un]/ei,wi[Un])}else if(H.isInstancedMesh)ge.renderInstances(de,Ae,H.count);else if(q.isInstancedBufferGeometry){let Dt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,wi=Math.min(q.instanceCount,Dt);ge.renderInstances(de,Ae,wi)}else ge.render(de,Ae)};function xe(P,O,q){P.transparent===!0&&P.side===Qt&&P.forceSinglePass===!1?(P.side=on,P.needsUpdate=!0,Ea(P,O,q),P.side=Yn,P.needsUpdate=!0,Ea(P,O,q),P.side=Qt):Ea(P,O,q)}this.compile=function(P,O,q=null){q===null&&(q=P),p=lt.get(q),p.init(O),x.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),P!==q&&P.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Y=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let xt=0;xt<ht.length;xt++){let Ct=ht[xt];xe(Ct,q,H),Y.add(Ct)}else xe(ht,q,H),Y.add(ht)}),x.pop(),p=null,Y},this.compileAsync=function(P,O,q=null){let Y=this.compile(P,O,q);return new Promise(H=>{function ht(){if(Y.forEach(function(xt){Lt.get(xt).currentProgram.isReady()&&Y.delete(xt)}),Y.size===0){H(P);return}setTimeout(ht,10)}re.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ti=null;function Mi(P){ti&&ti(P)}function Uh(){cs.stop()}function Fh(){cs.start()}let cs=new cf;cs.setAnimationLoop(Mi),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(P){ti=P,J.setAnimationLoop(P),P===null?cs.stop():cs.start()},J.addEventListener("sessionstart",Uh),J.addEventListener("sessionend",Fh),this.render=function(P,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,O,M),p=lt.get(P,x.length),p.init(O),x.push(p),wt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Z.setFromProjectionMatrix(wt),ut=this.localClippingEnabled,et=Q.init(this.clippingPlanes,ut),m=Et.get(P,E.length),m.init(),E.push(m),J.enabled===!0&&J.isPresenting===!0){let ht=b.xr.getDepthSensingMesh();ht!==null&&Qo(ht,O,-1/0,b.sortObjects)}Qo(P,O,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(X,K),ce=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ce&&mt.addToRenderList(m,P),this.info.render.frame++,et===!0&&Q.beginShadows();let q=p.state.shadowsArray;ot.render(q,P,O),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,H=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ht=O.cameras;if(H.length>0)for(let xt=0,Ct=ht.length;xt<Ct;xt++){let Pt=ht[xt];Oh(Y,H,P,Pt)}ce&&mt.render(P);for(let xt=0,Ct=ht.length;xt<Ct;xt++){let Pt=ht[xt];zh(m,P,Pt,Pt.viewport)}}else H.length>0&&Oh(Y,H,P,O),ce&&mt.render(P),zh(m,P,O);M!==null&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),P.isScene===!0&&P.onAfterRender(b,P,O),he.resetDefaultState(),w=-1,v=null,x.pop(),x.length>0?(p=x[x.length-1],et===!0&&Q.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Qo(P,O,q,Y){if(P.visible===!1)return;if(P.layers.test(O.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(O);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){Y&&kt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(wt);let xt=tt.update(P),Ct=P.material;Ct.visible&&m.push(P,xt,Ct,q,kt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){let xt=tt.update(P),Ct=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),kt.copy(P.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),kt.copy(xt.boundingSphere.center)),kt.applyMatrix4(P.matrixWorld).applyMatrix4(wt)),Array.isArray(Ct)){let Pt=xt.groups;for(let qt=0,Kt=Pt.length;qt<Kt;qt++){let It=Pt[qt],de=Ct[It.materialIndex];de&&de.visible&&m.push(P,xt,de,q,kt.z,It)}}else Ct.visible&&m.push(P,xt,Ct,q,kt.z,null)}}let ht=P.children;for(let xt=0,Ct=ht.length;xt<Ct;xt++)Qo(ht[xt],O,q,Y)}function zh(P,O,q,Y){let H=P.opaque,ht=P.transmissive,xt=P.transparent;p.setupLightsView(q),et===!0&&Q.setGlobalState(b.clippingPlanes,q),Y&&zt.viewport(A.copy(Y)),H.length>0&&Sa(H,O,q),ht.length>0&&Sa(ht,O,q),xt.length>0&&Sa(xt,O,q),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Oh(P,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Cn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Kn:Oe,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let ht=p.state.transmissionRenderTarget[Y.id],xt=Y.viewport||A;ht.setSize(xt.z,xt.w);let Ct=b.getRenderTarget();b.setRenderTarget(ht),b.getClearColor(U),N=b.getClearAlpha(),N<1&&b.setClearColor(16777215,.5),b.clear(),ce&&mt.render(q);let Pt=b.toneMapping;b.toneMapping=pi;let qt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),et===!0&&Q.setGlobalState(b.clippingPlanes,Y),Sa(P,q,Y),I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht),re.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let It=0,de=O.length;It<de;It++){let Me=O[It],Ae=Me.object,En=Me.geometry,ge=Me.material,Dt=Me.group;if(ge.side===Qt&&Ae.layers.test(Y.layers)){let wi=ge.side;ge.side=on,ge.needsUpdate=!0,Bh(Ae,q,Y,En,ge,Dt),ge.side=wi,ge.needsUpdate=!0,Kt=!0}}Kt===!0&&(I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht))}b.setRenderTarget(Ct),b.setClearColor(U,N),qt!==void 0&&(Y.viewport=qt),b.toneMapping=Pt}function Sa(P,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let H=0,ht=P.length;H<ht;H++){let xt=P[H],Ct=xt.object,Pt=xt.geometry,qt=Y===null?xt.material:Y,Kt=xt.group;Ct.layers.test(q.layers)&&Bh(Ct,O,q,Pt,qt,Kt)}}function Bh(P,O,q,Y,H,ht){P.onBeforeRender(b,O,q,Y,H,ht),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(b,O,q,Y,P,ht),H.transparent===!0&&H.side===Qt&&H.forceSinglePass===!1?(H.side=on,H.needsUpdate=!0,b.renderBufferDirect(q,O,Y,H,P,ht),H.side=Yn,H.needsUpdate=!0,b.renderBufferDirect(q,O,Y,H,P,ht),H.side=Qt):b.renderBufferDirect(q,O,Y,H,P,ht),P.onAfterRender(b,O,q,Y,H,ht)}function Ea(P,O,q){O.isScene!==!0&&(O=pe);let Y=Lt.get(P),H=p.state.lights,ht=p.state.shadowsArray,xt=H.state.version,Ct=Tt.getParameters(P,H.state,ht,O,q),Pt=Tt.getProgramCacheKey(Ct),qt=Y.programs;Y.environment=P.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(P.isMeshStandardMaterial?W:R).get(P.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&P.envMap===null?O.environmentRotation:P.envMapRotation,qt===void 0&&(P.addEventListener("dispose",$t),qt=new Map,Y.programs=qt);let Kt=qt.get(Pt);if(Kt!==void 0){if(Y.currentProgram===Kt&&Y.lightsStateVersion===xt)return Vh(P,Ct),Kt}else Ct.uniforms=Tt.getUniforms(P),P.onBeforeCompile(Ct,b),Kt=Tt.acquireProgram(Ct,Pt),qt.set(Pt,Kt),Y.uniforms=Ct.uniforms;let It=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(It.clippingPlanes=Q.uniform),Vh(P,Ct),Y.needsLights=Od(P),Y.lightsStateVersion=xt,Y.needsLights&&(It.ambientLightColor.value=H.state.ambient,It.lightProbe.value=H.state.probe,It.directionalLights.value=H.state.directional,It.directionalLightShadows.value=H.state.directionalShadow,It.spotLights.value=H.state.spot,It.spotLightShadows.value=H.state.spotShadow,It.rectAreaLights.value=H.state.rectArea,It.ltc_1.value=H.state.rectAreaLTC1,It.ltc_2.value=H.state.rectAreaLTC2,It.pointLights.value=H.state.point,It.pointLightShadows.value=H.state.pointShadow,It.hemisphereLights.value=H.state.hemi,It.directionalShadowMap.value=H.state.directionalShadowMap,It.directionalShadowMatrix.value=H.state.directionalShadowMatrix,It.spotShadowMap.value=H.state.spotShadowMap,It.spotLightMatrix.value=H.state.spotLightMatrix,It.spotLightMap.value=H.state.spotLightMap,It.pointShadowMap.value=H.state.pointShadowMap,It.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Kt,Y.uniformsList=null,Kt}function Hh(P){if(P.uniformsList===null){let O=P.currentProgram.getUniforms();P.uniformsList=nr.seqWithValue(O.seq,P.uniforms)}return P.uniformsList}function Vh(P,O){let q=Lt.get(P);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Fd(P,O,q,Y,H){O.isScene!==!0&&(O=pe),I.resetTextureUnits();let ht=O.fog,xt=Y.isMeshStandardMaterial?O.environment:null,Ct=M===null?b.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Qi,Pt=(Y.isMeshStandardMaterial?W:R).get(Y.envMap||xt),qt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Kt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!q.morphAttributes.position,de=!!q.morphAttributes.normal,Me=!!q.morphAttributes.color,Ae=pi;Y.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Ae=b.toneMapping);let En=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ge=En!==void 0?En.length:0,Dt=Lt.get(Y),wi=p.state.lights;if(et===!0&&(ut===!0||P!==v)){let qn=P===v&&Y.id===w;Q.setState(Y,P,qn)}let ve=!1;Y.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==wi.state.version||Dt.outputColorSpace!==Ct||H.isBatchedMesh&&Dt.batching===!1||!H.isBatchedMesh&&Dt.batching===!0||H.isBatchedMesh&&Dt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Dt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Dt.instancing===!1||!H.isInstancedMesh&&Dt.instancing===!0||H.isSkinnedMesh&&Dt.skinning===!1||!H.isSkinnedMesh&&Dt.skinning===!0||H.isInstancedMesh&&Dt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Dt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Dt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Dt.instancingMorph===!1&&H.morphTexture!==null||Dt.envMap!==Pt||Y.fog===!0&&Dt.fog!==ht||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Q.numPlanes||Dt.numIntersection!==Q.numIntersection)||Dt.vertexAlphas!==qt||Dt.vertexTangents!==Kt||Dt.morphTargets!==It||Dt.morphNormals!==de||Dt.morphColors!==Me||Dt.toneMapping!==Ae||Dt.morphTargetsCount!==ge)&&(ve=!0):(ve=!0,Dt.__version=Y.version);let ei=Dt.currentProgram;ve===!0&&(ei=Ea(Y,O,H));let Fs=!1,Un=!1,Or=!1,Re=ei.getUniforms(),fi=Dt.uniforms;if(zt.useProgram(ei.program)&&(Fs=!0,Un=!0,Or=!0),Y.id!==w&&(w=Y.id,Un=!0),Fs||v!==P){zt.buffers.depth.getReversed()?(nt.copy(P.projectionMatrix),Pp(nt),Ip(nt),Re.setValue(B,"projectionMatrix",nt)):Re.setValue(B,"projectionMatrix",P.projectionMatrix),Re.setValue(B,"viewMatrix",P.matrixWorldInverse);let Hi=Re.map.cameraPosition;Hi!==void 0&&Hi.setValue(B,gt.setFromMatrixPosition(P.matrixWorld)),ie.logarithmicDepthBuffer&&Re.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Re.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,Un=!0,Or=!0)}if(H.isSkinnedMesh){Re.setOptional(B,H,"bindMatrix"),Re.setOptional(B,H,"bindMatrixInverse");let qn=H.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Re.setValue(B,"boneTexture",qn.boneTexture,I))}H.isBatchedMesh&&(Re.setOptional(B,H,"batchingTexture"),Re.setValue(B,"batchingTexture",H._matricesTexture,I),Re.setOptional(B,H,"batchingIdTexture"),Re.setValue(B,"batchingIdTexture",H._indirectTexture,I),Re.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&Re.setValue(B,"batchingColorTexture",H._colorsTexture,I));let Br=q.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Rt.update(H,q,ei),(Un||Dt.receiveShadow!==H.receiveShadow)&&(Dt.receiveShadow=H.receiveShadow,Re.setValue(B,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(fi.envMap.value=Pt,fi.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(fi.envMapIntensity.value=O.environmentIntensity),Un&&(Re.setValue(B,"toneMappingExposure",b.toneMappingExposure),Dt.needsLights&&zd(fi,Or),ht&&Y.fog===!0&&pt.refreshFogUniforms(fi,ht),pt.refreshMaterialUniforms(fi,Y,F,G,p.state.transmissionRenderTarget[P.id]),nr.upload(B,Hh(Dt),fi,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(nr.upload(B,Hh(Dt),fi,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Re.setValue(B,"center",H.center),Re.setValue(B,"modelViewMatrix",H.modelViewMatrix),Re.setValue(B,"normalMatrix",H.normalMatrix),Re.setValue(B,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let qn=Y.uniformsGroups;for(let Hi=0,Vi=qn.length;Hi<Vi;Hi++){let Gh=qn[Hi];z.update(Gh,ei),z.bind(Gh,ei)}}return ei}function zd(P,O){P.ambientLightColor.needsUpdate=O,P.lightProbe.needsUpdate=O,P.directionalLights.needsUpdate=O,P.directionalLightShadows.needsUpdate=O,P.pointLights.needsUpdate=O,P.pointLightShadows.needsUpdate=O,P.spotLights.needsUpdate=O,P.spotLightShadows.needsUpdate=O,P.rectAreaLights.needsUpdate=O,P.hemisphereLights.needsUpdate=O}function Od(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(P,O,q){Lt.get(P.texture).__webglTexture=O,Lt.get(P.depthTexture).__webglTexture=q;let Y=Lt.get(P);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,O){let q=Lt.get(P);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(P,O=0,q=0){M=P,S=O,_=q;let Y=!0,H=null,ht=!1,xt=!1;if(P){let Pt=Lt.get(P);if(Pt.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(B.FRAMEBUFFER,null),Y=!1;else if(Pt.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(Pt.__hasExternalTextures)I.rebindTextures(P,Lt.get(P.texture).__webglTexture,Lt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let It=P.depthTexture;if(Pt.__boundDepthTexture!==It){if(It!==null&&Lt.has(It)&&(P.width!==It.image.width||P.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}let qt=P.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(xt=!0);let Kt=Lt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Kt[O])?H=Kt[O][q]:H=Kt[O],ht=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?H=Lt.get(P).__webglMultisampledFramebuffer:Array.isArray(Kt)?H=Kt[q]:H=Kt,A.copy(P.viewport),C.copy(P.scissor),D=P.scissorTest}else A.copy(at).multiplyScalar(F).floor(),C.copy(At).multiplyScalar(F).floor(),D=Nt;if(zt.bindFramebuffer(B.FRAMEBUFFER,H)&&Y&&zt.drawBuffers(P,H),zt.viewport(A),zt.scissor(C),zt.setScissorTest(D),ht){let Pt=Lt.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,q)}else if(xt){let Pt=Lt.get(P.texture),qt=O||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.__webglTexture,q||0,qt)}w=-1},this.readRenderTargetPixels=function(P,O,q,Y,H,ht,xt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){zt.bindFramebuffer(B.FRAMEBUFFER,Ct);try{let Pt=P.texture,qt=Pt.format,Kt=Pt.type;if(!ie.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=P.width-Y&&q>=0&&q<=P.height-H&&B.readPixels(O,q,Y,H,Vt.convert(qt),Vt.convert(Kt),ht)}finally{let Pt=M!==null?Lt.get(M).__webglFramebuffer:null;zt.bindFramebuffer(B.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(P,O,q,Y,H,ht,xt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){let Pt=P.texture,qt=Pt.format,Kt=Pt.type;if(!ie.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=P.width-Y&&q>=0&&q<=P.height-H){zt.bindFramebuffer(B.FRAMEBUFFER,Ct);let It=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(O,q,Y,H,Vt.convert(qt),Vt.convert(Kt),0);let de=M!==null?Lt.get(M).__webglFramebuffer:null;zt.bindFramebuffer(B.FRAMEBUFFER,de);let Me=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cp(B,Me,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.deleteBuffer(It),B.deleteSync(Me),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,O=null,q=0){P.isTexture!==!0&&(Xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,P=arguments[1]);let Y=Math.pow(2,-q),H=Math.floor(P.image.width*Y),ht=Math.floor(P.image.height*Y),xt=O!==null?O.x:0,Ct=O!==null?O.y:0;I.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,xt,Ct,H,ht),zt.unbindTexture()},this.copyTextureToTexture=function(P,O,q=null,Y=null,H=0){P.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1],O=arguments[2],H=arguments[3]||0,q=null);let ht,xt,Ct,Pt,qt,Kt,It,de,Me,Ae=P.isCompressedTexture?P.mipmaps[H]:P.image;q!==null?(ht=q.max.x-q.min.x,xt=q.max.y-q.min.y,Ct=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,qt=q.min.y,Kt=q.isBox3?q.min.z:0):(ht=Ae.width,xt=Ae.height,Ct=Ae.depth||1,Pt=0,qt=0,Kt=0),Y!==null?(It=Y.x,de=Y.y,Me=Y.z):(It=0,de=0,Me=0);let En=Vt.convert(O.format),ge=Vt.convert(O.type),Dt;O.isData3DTexture?(I.setTexture3D(O,0),Dt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Dt=B.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Dt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let wi=B.getParameter(B.UNPACK_ROW_LENGTH),ve=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ei=B.getParameter(B.UNPACK_SKIP_PIXELS),Fs=B.getParameter(B.UNPACK_SKIP_ROWS),Un=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ae.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Pt),B.pixelStorei(B.UNPACK_SKIP_ROWS,qt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Kt);let Or=P.isDataArrayTexture||P.isData3DTexture,Re=O.isDataArrayTexture||O.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let fi=Lt.get(P),Br=Lt.get(O),qn=Lt.get(fi.__renderTarget),Hi=Lt.get(Br.__renderTarget);zt.bindFramebuffer(B.READ_FRAMEBUFFER,qn.__webglFramebuffer),zt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Vi=0;Vi<Ct;Vi++)Or&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,H,Kt+Vi),P.isDepthTexture?(Re&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(O).__webglTexture,H,Me+Vi),B.blitFramebuffer(Pt,qt,ht,xt,It,de,ht,xt,B.DEPTH_BUFFER_BIT,B.NEAREST)):Re?B.copyTexSubImage3D(Dt,H,It,de,Me+Vi,Pt,qt,ht,xt):B.copyTexSubImage2D(Dt,H,It,de,Me+Vi,Pt,qt,ht,xt);zt.bindFramebuffer(B.READ_FRAMEBUFFER,null),zt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Re?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Dt,H,It,de,Me,ht,xt,Ct,En,ge,Ae.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Dt,H,It,de,Me,ht,xt,Ct,En,Ae.data):B.texSubImage3D(Dt,H,It,de,Me,ht,xt,Ct,En,ge,Ae):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,H,It,de,ht,xt,En,ge,Ae.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,H,It,de,Ae.width,Ae.height,En,Ae.data):B.texSubImage2D(B.TEXTURE_2D,H,It,de,ht,xt,En,ge,Ae);B.pixelStorei(B.UNPACK_ROW_LENGTH,wi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ei),B.pixelStorei(B.UNPACK_SKIP_ROWS,Fs),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Un),H===0&&O.generateMipmaps&&B.generateMipmap(Dt),zt.unbindTexture()},this.copyTextureToTexture3D=function(P,O,q=null,Y=null,H=0){return P.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,P=arguments[2],O=arguments[3],H=arguments[4]||0),Xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,O,q,Y,H)},this.initRenderTarget=function(P){Lt.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),zt.unbindTexture()},this.resetState=function(){S=0,_=0,M=null,zt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Ji=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Pn=class extends On{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Fe,u=Fe,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class extends Yt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var po=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new V,h=new V,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let E=[],x=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let T=0;T<=e;T++){let S=T/e;d.x=-t*Math.cos(s+S*r)*Math.sin(a+x*o),d.y=t*Math.cos(a+x*o),d.z=t*Math.sin(s+S*r)*Math.sin(a+x*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(S+b,1-x),E.push(l++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let x=u[p][E+1],b=u[p][E],T=u[p+1][E],S=u[p+1][E+1];(p!==0||a>0)&&f.push(x,b,S),(p!==n-1||c<Math.PI)&&f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function $a(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var dr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Il=class extends dr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=t,o=2*e-n;break;case Kh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,c=2*n-e;break;case Kh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-h*m+2*h*y-h*g,E=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,x=(-1-f)*m+(1.5+f)*y+.5*g,b=f*m-f*y;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+E*a[l+T]+x*a[c+T]+b*a[d+T];return r}},Ll=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Dl=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$a(e,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$a(t.times,Array),values:$a(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case dl:e=this.InterpolantFactoryMethodLinear;break;case nc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Rx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[h+g]||y!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=dl;var _s=class extends oi{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=eo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends oi{};Nl.prototype.ValueTypeName="color";var kl=class extends oi{};kl.prototype.ValueTypeName="number";var Ul=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)fe.slerpFlat(r,0,a,l-o,a,l,c);return r}},mo=class extends oi{InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends oi{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=eo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends oi{};Fl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Cx=new zl,Ol=class{constructor(t){this.manager=t!==void 0?t:Cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var _n=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zl="\\[\\]\\.:\\/",Px=new RegExp("["+Zl+"]","g"),$l="[^"+Zl+"]",Ix="[^"+Zl.replace("\\.","")+"]",Lx=/((?:WC+[\/:])*)/.source.replace("WC",$l),Dx=/(WCOD+)?/.source.replace("WCOD",Ix),Nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),Ux=new RegExp("^"+Lx+Dx+Nx+kx+"$"),Fx=["material","materials","bones","map"],Bl=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Px,"")}static parseTrackName(t){let e=Ux.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Bl;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var zx={Int8Array,Uint8Array,Int16Array,Uint16Array,Uint32Array,Float32Array};async function yo(i){let t=new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")));return new Uint8Array(await t.arrayBuffer())}var df=i=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<e.length;n++)e[n]=t.charCodeAt(n);return e},vr=class{constructor(t){this.dv=t;let e=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0);this.h=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),this.o=4+e}raw(t){return this.dv.subarray(this.o+t[0],this.o+t[0]+t[1])}get(t){let[e,n,s,r]=t,a=zx[r],o=new a(n),c=a.BYTES_PER_ELEMENT,l=n/s,u=this.dv,d=this.o+e;for(let h=0;h<s;h++){let f=0;if(c===1)for(let g=0;g<l;g++)f=f+u[d++]&255,o[g*s+h]=f;else{let g=d+l,y=d+2*l,m=d+3*l;for(let p=0;p<l;p++){let E=u[d+p]|u[g+p]<<8;c===4&&(E|=u[y+p]<<16|u[m+p]<<24),f=f+(E>>>1^-(E&1))|0,o[p*s+h]=f}d+=l*c}}return o}};async function xr(i,t,e,n=1){let s=await globalThis.__decode(i),r=t||Math.max(1,s.width*n|0),a=e||Math.max(1,s.height*n|0),o=globalThis.__canvas(r,a),c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0,r,a),s.close?.();let l=c.getImageData(0,0,r,a);return o.width=o.height=0,{data:new Uint8Array(l.data.buffer,l.data.byteOffset,r*a*4),width:r,height:a}}globalThis.__decode||=async i=>{let t=i instanceof Uint8Array?new Blob([i]):await(await fetch(i)).blob();try{return await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{return new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=n,s.src=URL.createObjectURL(t)})}};globalThis.__canvas||=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};function Jn(i,t={}){let e=new Pn(i.data,i.width,i.height,t.format||we,t.type||Oe);return e.internalFormat=null,e.colorSpace=t.srgb?mn:ri,e.wrapS=e.wrapT=t.clamp?An:mi,e.magFilter=De,e.minFilter=t.nomip?De:xn,e.generateMipmaps=!t.nomip,e.anisotropy=t.an??8,e.needsUpdate=!0,e}function Fi(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*4*i.length);i.forEach((a,o)=>s.set(a.data,o*e*n*4));let r=new Ni(s,e,n,i.length);return r.format=we,r.type=Oe,r.colorSpace=t.srgb?mn:ri,r.wrapS=r.wrapT=t.clamp?An:mi,r.magFilter=De,r.minFilter=t.nomip?De:xn,r.generateMipmaps=!t.nomip,r.anisotropy=t.an??8,r.needsUpdate=!0,r}function pf(i){let t=new Uint16Array(i.length);for(let e=0;e<i.length;e++)t[e]=af.toHalfFloat(Math.min(65e3,i[e]));return t}function mf(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*i.length);i.forEach((a,o)=>{for(let c=0,l=o*e*n,u=e*n;c<u;c++)s[l+c]=a.data[c*4]});let r=new Ni(s,e,n,i.length);return r.format=mr,r.type=Oe,r.unpackAlignment=1,r.wrapS=mi,r.wrapT=An,r.magFilter=De,r.minFilter=xn,r.generateMipmaps=!0,r.anisotropy=t.an??8,r.needsUpdate=!0,r}var gf=38*Math.PI/180,Kl=5.5*Math.PI/180,St=(i=0,t=0,e=0)=>new V(i,t,e),Bt={uSunD:{value:St(Math.sin(gf)*Math.cos(Kl),Math.sin(Kl),-Math.cos(gf)*Math.cos(Kl))},uSunE:{value:St(7.2,3.15,1.35).multiplyScalar(.86/Math.PI)},tSky:{value:null},tSkyD:{value:null},tProbe:{value:null},tShR:{value:null},tShG:{value:null},tShB:{value:null},tSunV:{value:null},uBd:{value:Array.from({length:52},()=>new te)},uZn:{value:new te(1e6,0,0,0)},tRt:{value:null},uS0:{value:0},uElev:{value:0},uCamZ:{value:0},uMir:{value:0},uDay:{value:0},uTime:{value:0},uHead:{value:0},uFog:{value:1},uBike:{value:new te},uBikeR:{value:new te},tShadow:{value:null},uShM:{value:new Ot},uRes:{value:new Xt(1,1)},uTail:{value:new te},uLamp:{value:new te(0,0,0,0)},uLampD:{value:new Xt(0,1)},tDyn:{value:null},uDynM:{value:new Ot},uDynK:{value:0},uOc:{value:Array.from({length:20},()=>new te(0,9e3,0,0))}};var yr={day:{n:"Day",az:122,el:50,e:[10.6,10,9],exp:.9,lamp:0,pre:"d_",sh:[-36,36,20,-20]},sunset:{n:"Sunset",az:38,el:5.5,e:[7.2,3.15,1.35],exp:.94,lamp:1.5,pre:"",sh:[-36,36,6.5,-6.5]}};function vf(i){let t=i.az*Math.PI/180,e=i.el*Math.PI/180;Bt.uSunD.value.set(Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)),Bt.uSunE.value.set(...i.e).multiplyScalar(.86/Math.PI),Bt.uDay.value=i.pre?1:0}var He=`uniform vec4 uBd[52]; uniform float uCamZ; 
 vec3 bend(vec3 p){ float f=clamp((uCamZ-p.z+40.)/14.,0.,50.); int i=int(f); f-=float(i); vec4 a=uBd[i],b=uBd[i+1]; float h=f*f*(3.-2.*f); vec2 o=mix(a.xz,b.xz,h)+14.*(a.yw*(f*f*f-2.*f*f+f)+b.yw*(f*f*f-f*f)); return vec3(p.x+o.x,p.y+o.y,p.z); }`,Ql="uniform highp sampler2D tRt; uniform float uS0; vec4 zw(float z,out float h){ float f=clamp((uS0-z)/8.,0.,2046.); int i=int(f); f-=float(i); h=mix(texelFetch(tRt,ivec2(i,1),0).r,texelFetch(tRt,ivec2(i+1,1),0).r,f); return mix(texelFetch(tRt,ivec2(i,0),0),texelFetch(tRt,ivec2(i+1,0),0),f); }",Ve="vec4 place(vec3 w){ if(uMir>.5) w.y=-.30-w.y; return projectionMatrix*viewMatrix*vec4(bend(w),1.); }",Ke=`
 uniform vec3 uSunD,uSunE; uniform sampler2D tSky; uniform highp sampler2DArray tProbe; uniform highp sampler3D tShR,tShG,tShB,tSunV; uniform float uTime,uHead,uFog; uniform vec4 uBike,uBikeR,uTail; uniform highp sampler2D tShadow; uniform mat4 uShM; uniform vec4 uLamp; uniform vec2 uLampD; uniform highp sampler2D tDyn; uniform mat4 uDynM; uniform float uDynK;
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
 vec3 lampL(vec3 P,vec3 N){ if(uDay>.5||uLamp.w<.01) return vec3(0.); vec3 d=P-uLamp.xyz; float f=d.x*uLampD.x-d.z*uLampD.y; if(f<.5) return vec3(0.); float s=(d.x*uLampD.y+d.z*uLampD.x)/f,h=d.y/f; float a=smoothstep(.62,.05,abs(s))*(.35+.65*exp(-s*s*22.))*smoothstep(.075,-.004,h)*smoothstep(-.62,-.13,h); float nl=max(dot(N,-normalize(d)),0.); return vec3(1.,.86,.66)*uLamp.w*a*(nl*.75+.25*smoothstep(0.,.06,nl))/(1.+f*f/240.); }
 vec3 tailL(vec3 P,vec3 N){ vec3 d=uTail.xyz-P; float l=length(d); return vec3(1.,.03,.015)*uTail.w*max(dot(N,d/l)*.6+.4,0.)/(1.+l*l*3.5)*smoothstep(9.,0.,l)+lampL(P,N); }
`,Ce="precision highp float; precision highp sampler2DArray; precision highp sampler3D;",Jl=`
#ifdef DAY
#define uMir 0.
#define uDay 1.
#else
uniform float uMir,uDay;
#endif
`;function Pe(i){let t=new ke({glslVersion:null,...i,vertexShader:"precision highp float;"+Jl+i.vertexShader.replace(/uniform float uMir; ?/,""),fragmentShader:i.fragmentShader.startsWith(Ce)?Ce+Jl+i.fragmentShader.slice(Ce.length):Jl+i.fragmentShader,uniforms:{...Bt,...i.uniforms}}),e=()=>Bt.uDay.value>.5?"day":"dusk";return t.customProgramCacheKey=e,t.onBeforeCompile=n=>{e()==="day"&&(n.vertexShader=`#define DAY
`+n.vertexShader,n.fragmentShader=`#define DAY
`+n.fragmentShader)},t}var xf=`attribute vec4 pos; attribute vec4 nrm; attribute vec2 uv0,luv; attribute vec4 col; attribute vec4 iA; attribute vec2 iB; uniform float uSc; uniform vec3 uOff; ${He} ${Ve} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB;
 void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.y; vM=pos.w; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s, 0.,1.,0., s,0.,c); vec3 w=R*p+iA.xyz; w=vec3(w.x,w.y,w.z); vP=w; vN=R*nrm.xyz; vU=uv0; vL=luv; vC=col; vB=iB; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,Ox=`${Ce} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; uniform sampler2DArray tC,tN,tLm; uniform sampler2D tGr,tSg; ${Ke}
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
  gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`,Bx=`${Ce} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; ${Ke} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN),V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(dot(N,V)<0.) N=-N; N=normalize(N+.012*vec3(sin(vP.y*5.+vP.z*2.),sin(vP.z*4.1),0.)); float f=.04+.96*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.03)*f*1.1+uSunE*3.14*sunSpec(N,V,vec3(.04),.09,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(fogged(c,vRel,vP.y)*1.,min(f+.10,1.)); }`,yf=256;function _f(i,t){let e={tC:{value:t.c},tN:{value:t.n},tLm:{value:t.lm},tGr:{value:t.gr},tSg:{value:t.sg}},n={},s=new Se;s.matrixAutoUpdate=!1;for(let r in i.h.mesh){let a=i.h.mesh[r],o=(m,p,E,x=Yt)=>new x(i.get(m),p,E),c={pos:o(a.pos,4,!1),nrm:o(a.nrm,4,!0),uv0:o(a.uv,2,!1),luv:o(a.luv,2,!0),col:o(a.col,4,!0)},l=m=>{let p=new _n;for(let T in c)p.setAttribute(T,c[T]);p.setAttribute("position",c.pos);let E=i.get(m);if(!E.length)return null;p.setIndex(new Yt(E,1));let x=new $e(new Float32Array(yf*4),4),b=new $e(new Float32Array(yf*2),2);return x.setUsage(Mn),b.setUsage(Mn),p.setAttribute("iA",x),p.setAttribute("iB",b),p.instanceCount=0,p},u={...e,uSc:{value:a.sc},uOff:{value:new V(...a.off)}},d=Pe({vertexShader:xf,fragmentShader:Ox,uniforms:u,side:r[0]==="b"&&r.length===2?Yn:Qt}),h=Pe({vertexShader:xf,fragmentShader:Bx,uniforms:u,transparent:!0,depthWrite:!1,side:Qt,blending:$n,blendSrc:bn,blendDst:Rn}),f=n[r]={h:a,set:[]};f.L=[],f.e=[];let g=(m,p,E)=>{let x=new ee(m,p);return x.frustumCulled=!1,x.matrixAutoUpdate=!1,x.renderOrder=E,s.add(x),{q:x,a:m.attributes.iA,b:m.attributes.iB,n:0}},y=-1;a.lo.forEach((m,p)=>{if(!m||m[0]===y)return;y=m[0];let E=l(m);E&&(f.L.push(g(E,d,1)),f.e.push(i.h.err[p]))});{let m=l(a.glass);f.glass=m&&g(m,h,6)}}return{group:s,kinds:n,uni:e}}var bf=(i,t,e)=>i<t?t:i>e?e:i,jl=(i,t,e)=>i+(t-i)*e,In=(i,t,e)=>(e=bf((e-i)/(t-i),0,1),e*e*(3-2*e));var Hx=[[-9.35,7.96],[-9.6,8.7],[-6.95,7.02],[-6.32,6.32],[-9.35,9.35]],ji={sunset:{name:"Monsoon Coast",seg:[[0,6,"Seafront"],[1,9,"Palm Mile"],[2,10,"Red Cliffs"],[3,4,"Estuary Bridge"],[4,5,"Lamp Bazaar"],[1,8,"Long Beach"],[0,9,"Lighthouse Point"]],start:52,len:11400,seed:5,tune:"sunset",note:"Seafront to lighthouse, a bit of everything.",hard:2},cliffs:{name:"Red Cliff Run",seg:[[1,4,"Fishing Beach"],[2,13,"Red Cliffs"],[3,3,"Gorge Bridge"],[2,12,"Old Quarry Pass"],[1,6,"Shell Beach"]],start:52,len:8760,seed:23,tune:"cliffs",note:"Two long climbs, blind crests and bends.",hard:3},lamps:{name:"Harbour Dash",seg:[[0,7,"Harbour Street"],[4,9,"Lamp Bazaar"],[3,3,"Ferry Bridge"],[0,6,"Customs Road"],[4,8,"Spice Market"],[1,6,"Lighthouse Beach"]],start:52,len:9e3,seed:41,tune:"lamps",note:"Narrow and busy. Watch the autos.",hard:2}},_o=class{constructor(t){Object.assign(this,t),this.S=[];let e=0;for(let[f,g,y]of t.seg)this.S.push({z:f,a:e*240,b:(e+g)*240,name:y}),e+=g;this.cells=e,this.total=e*240,this.end=this.start+this.len;let n=this.n=this.total/2+2,s=this.K=new Float32Array(n),r=this.H=new Float32Array(n),a=t.seed*7919,o=()=>(a=a*16807%2147483647)/2147483647,c=(f,g,y)=>{for(let m=Math.floor(f/2);m*2<f+g&&m<n;m++)if(m>=0){let p=(m*2-f)/g;s[m]+=y*In(0,.3,p)*(1-In(.7,1,p))}},l=1,u=0,d=(f,g,y)=>{let m=Math.abs(u)>.16?-Math.sign(u):l;c(f,g,m*y),u+=m*y*g*.7,l=-m};for(let f of this.S){let g=f.a+(f.a?60:330),y=f.b-40;for(;g<y;){let[m,p,E,x,b,T]={0:[110,230,130,210,.0012,.0022],1:[260,470,200,320,.0013,.0024],2:[30,100,140,230,.0022,.0036],3:[900,900,1,1,0,0],4:[90,170,90,150,.0016,.0028]}[f.z],S=jl(E,x,o());if(g+S>y)break;d(g,S,jl(b,T,o())),g+=S+jl(m,p,o())}}for(let f=0;f<n;f++){let g=f*2;r[f]=0;for(let y of this.S){let m=g-y.a,p=y.b-y.a;y.z===1&&(r[f]+=1.1*(Math.sin(g*.021)*.5+Math.sin(g*.0092+1))*In(0,160,m)*(1-In(p-160,p,m))),y.z===2&&(r[f]+=25*In(-40,p*.42,m)*(1-In(p*.55,p+40,m))+1.3*Math.sin(m*.034)*In(60,260,m)*(1-In(p-260,p-60,m))),y.z===3&&(r[f]+=4.2*In(-90,p*.5,m)*(1-In(p*.5,p+90,m))+3.5*In(-200,20,m)*(1-In(p-20,p+190,m)))}}let h=(f,g,y)=>{for(let m=Math.floor(f/2);m*2<f+g;m++)m>=0&&m<n&&(r[m]+=y*.5*(1-Math.cos(Math.PI*2*(m*2-f)/g)))};this.humps=[];for(let f of this.S){let g=f.z===1?[.34,.72]:f.z===2?[.5]:[];for(let y of g){let m=f.a+(f.b-f.a)*y;h(m,52,1.45),this.humps.push(m+26)}}for(let f=0;f<3;f++){let g=r[0];for(let y=1;y<n-1;y++){let m=r[y];r[y]=g*.25+m*.5+r[y+1]*.25,g=m}}}g(t,e){let n=bf(e/2,0,this.n-1.001),s=n|0;return t[s]+(t[s+1]-t[s])*(n-s)}curv(t){return this.g(this.K,t)}height(t){return this.g(this.H,t)}slope(t){return(this.g(this.H,t+2)-this.g(this.H,t-2))/4}conv(t){return(this.g(this.H,t+3)+this.g(this.H,t-3)-2*this.g(this.H,t))/9}at(t){for(let e of this.S)if(t<e.b)return e;return this.S[this.S.length-1]}zone(t){return this.at(Math.max(0,t)).z}lim(t){return Hx[this.zone(t)]}weights(t){let e=[0,0,0,0,0];for(let n of this.S){let r=(n.a?In(n.a-22,n.a+22,t):1)*(n.b<this.total?1-In(n.b-22,n.b+22,t):1);e[n.z]+=r}return e}},ta=i=>{let t=ji[i]||ji.sunset;return Gt.k!==i&&(Gt.k=i,Gt.r=new _o(t)),Gt.r},Gt={k:"sunset",r:new _o(ji.sunset)},wn=i=>Gt.r.curv(i),ea=i=>Gt.r.slope(i),th=i=>Gt.r.conv(i),bo=i=>Gt.r.lim(i),eh=i=>Gt.r.height(i);function Mf(i){let t=[],e=[],n=[],s=(l,u,d,h,f,g=1)=>{for(let y=0;y<76;y++)for(let m=0;m<g;m++){let p=304-y*16,E=p-16,x=l+(u-l)*m/g,b=l+(u-l)*(m+1)/g,T=d+(h-d)*m/g,S=d+(h-d)*(m+1)/g,_=t.length/3;t.push(x,T,p,b,S,p,b,S,E,x,T,E),e.push(f,f,f,f),n.push(_,_+1,_+2,_,_+2,_+3)}},r=(l,u)=>{for(let d=1;d<l.length;d++)s(l[d-1],l[d],0,0,u(l[d-1],l[d]))};s(-5.8,5.8,-.15,-.15,0),r([-420,-230,-130,-75,-48,-33,-26],()=>5),r([-26,-22,-19,-16.5,-14,-12,-10.4,-9,-7.4,-6.7,-5.9],()=>1),r([5.9,6.7,7.8,9,10.2,12],()=>2),r([12,14,16,18.5,21,24,27,30,34,40,52],()=>3);for(let l of[-13.5,13.5])for(let u=0;u<76;u++){let d=304-u*16,h=d-16,f=t.length/3;t.push(l,0,d,l,0,h,l,8.2,h,l,8.2,d),e.push(4,4,4,4),n.push(f,f+1,f+2,f,f+2,f+3)}let a=new Be;a.setAttribute("position",new Ne(t,3)),a.setAttribute("k",new Ne(e,1)),a.setIndex(n);let o=Pe({side:Qt,uniforms:{tAc:{value:i.ac},tAn:{value:i.an},tAh:{value:i.ah},tRm:{value:i.rm},tC:{value:i.c},tN:{value:i.n},tGr:{value:i.gr},tGl:{value:i.gl},tGs:{value:i.gs},tRef:{value:null},uZ0:{value:0},uNoRef:{value:0},uSmear:{value:0}},vertexShader:`attribute float k; uniform float uZ0; ${He} ${Ve} ${Ql} varying vec3 vP,vRel; varying vec4 vZ; flat varying float vK; 
     void main(){ vec3 w=position; w.z+=uZ0; float H; vec4 q=zw(w.z,H); float town=1.-q.x-q.y-q.z-q.w; vZ=q; vK=k; float x=w.x;
      if(k>.5&&k<3.5){ float sea=-3.4-H; if(x>0.){ float beach=x<9.?0.:mix(-1.0,-2.0,smoothstep(9.,30.,x))-.9*smoothstep(28.,40.,x)-.8*smoothstep(40.,52.,x); beach=x<9.?0.:mix(beach,beach-H,smoothstep(9.,26.,x)); float grove=-1.1*smoothstep(8.4,14.,x)-.9*smoothstep(14.,30.,x)-.9*smoothstep(28.,40.,x)-.8*smoothstep(40.,52.,x); grove-=H*smoothstep(8.6,26.,x); float drop=mix(-.05*step(7.,x),sea,pow(smoothstep(8.8,24.,x),.8)); float water=x<6.8?0.:-14.; w.y=town*beach+q.x*grove+q.y*drop+q.z*water+q.w*0.; }
       else { float cut=x>-9.8?0.:mix(0.,10.1,smoothstep(-10.,-17.,x))+1.1*smoothstep(-19.,-26.,x); float water=x>-6.8?0.:-14.; w.y=q.y*cut+q.z*water; } }
      if(k>4.5){ w.y=q.x*(-.05+.25*sin(x*.11+w.z*.02)*smoothstep(-26.,-60.,x))+q.y*(11.2+3.*sin(w.z*.013+x*.02)*smoothstep(-26.,-90.,x))-14.*q.z-3.*(town+q.w); }
      if(k>3.5&&k<4.5){ float on=x<0.?town+q.w:q.w; w.y=mix(-22.,w.y,smoothstep(.85,.99,on)); }
      vP=w; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${Ce} varying vec3 vP,vRel; varying vec4 vZ; flat varying float vK; uniform sampler2D tAc,tAn,tAh,tRm,tGr,tRef; uniform highp sampler2DArray tC,tN,tGl,tGs; uniform vec2 uRes; uniform float uNoRef,uSmear,uS0; uniform vec4 uOc[20]; ${Ke}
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
      gl_FragColor=vec4(fogged(c,vRel,vP.y),keep); }`}),c=new ee(a,o);return c.frustumCulled=!1,c.renderOrder=2,c}function wf(i){let t=Pe({side:Qt,uniforms:{tC:{value:i.c},tN:{value:i.n},tGr:{value:i.gr}},vertexShader:`attribute vec3 nr; uniform float uS0; ${He} ${Ve} varying vec3 vP,vRel,vN; varying vec2 vU; void main(){ vec3 w=position; vU=vec2(abs(nr.z)>.5?w.x:-w.z,w.y); w.z+=uS0; vP=w; vN=nr; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${Ce} varying vec3 vP,vRel,vN; varying vec2 vU; uniform highp sampler2DArray tC,tN; uniform sampler2D tGr; ${Ke} void main(){ if(uMir>.5&&vP.y<-.17) discard; float q=step(vP.y,-.03); vec2 u=vec2(vU.x,-vU.y)*.33; vec3 c=texture(tC,vec3(u,mix(0.,1.,q))).rgb; vec4 g=texture2D(tGr,vU*vec2(.11,-.11)); vec3 n=texture(tN,vec3(u,mix(0.,1.,q))).rgb; float br=0.; vec2 b=vU/vec2(.24,.09); b.x+=mod(floor(b.y),2.)*.5; vec2 f=abs(fract(b)-.5); br=max(smoothstep(.40,.46,f.x),smoothstep(.34,.44,f.y)); float bare=smoothstep(.45,.62,g.g*.7+.35*smoothstep(3.,0.,vP.y))*(1.-q); vec3 a=c*mix(vec3(.74,.60,.44),vec3(.40,.37,.33),q); a=mix(a,mix(vec3(.30,.115,.07),vec3(.36,.32,.27),br),bare); a*=1.-.62*min(g.r+.4*g.g,1.); a*=1.-.55*smoothstep(-1.5,-3.,vP.y); vec3 N=normalize(vN+vec3(n.r-.5,n.g-.5,0.)*.7); vec3 V=normalize(vRel); if(dot(N,V)>0.) N=-N; float S=mix(.0,1.,uDay)*smoothstep(-.1,.2,dot(vN,uSunD)*sign(dot(vN,-V))); vec3 E=irr(vec3(clamp(vP.x,-9.,9.),clamp(vP.y,.2,4.),vP.z),N)*1.1; gl_FragColor=vec4(fogged(a*(E+uSunE*S*max(dot(N,uSunD),0.)),vRel,vP.y),1.); }`}),e=new ee(new Be,t);return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.set=n=>{let s=[],r=[],a=(c,l,u,d,h)=>{for(let f of[c,l,u,c,u,d])s.push(...f),r.push(...h)};n.S.forEach((c,l)=>{if(c.z===3)for(let[u,d]of[[c.a,n.S[l-1]],[c.b,n.S[l+1]]]){if(!d||d.z!==0&&d.z!==4)continue;let h=-u+(u===c.a?.06:-.06),f=[0,0,u===c.a?-1:1];for(let g of d.z===4?[-1,1]:[-1])a([g*10.02,-.6,h],[g*19.5,-.6,h],[g*19.5,8.4,h],[g*10.02,8.4,h],f);for(let g of d.z===4?[-1,1]:[-1])a([g*6.1,-14,h],[g*70,-14,h],[g*70,0,h],[g*6.1,0,h],f)}}),e.geometry.dispose();let o=e.geometry=new Be;o.setAttribute("position",new Ne(s,3)),o.setAttribute("nr",new Ne(r,3)),o.boundingSphere=new ki(new V,1e6),e.visible=s.length>0},e}function Sf(){let i=new ur(1,1,60,106),t=i.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s)+.5,a=t.getY(s)+.5;t.setXYZ(s,r<.3?-5200*((.3-r)/.3)**2.6+6:6+5200*((r-.3)/.7)**3.4,-2.45,a<.16?220+4200*((.16-a)/.16)**2.2:220-5200*((a-.16)/.84)**2.4)}i.computeVertexNormals();let e=Pe({side:Qt,uniforms:{uSun0:{value:1}},vertexShader:`${He} ${Ve} ${Ql} uniform float uElev; varying float vOp; varying vec3 vP,vRel; void main(){ vec3 w=position; w.z+=uCamZ; vP=w; float H; vec4 q=zw(w.z,H); vOp=q.z+q.y; vec3 b=bend(vec3(w.x,w.y,max(w.z,uCamZ-650.))); b.z=w.z; b.y=w.y-uElev; vRel=b-cameraPosition; if(uMir>.5){ gl_Position=vec4(2.,2.,2.,1.); return; } gl_Position=projectionMatrix*viewMatrix*vec4(b,1.); }`,fragmentShader:`${Ce} varying vec3 vP,vRel; varying float vOp; ${Ke} float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } vec3 nd(vec2 p){ vec2 i=floor(p),f=fract(p); vec2 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=hs(i),b=hs(i+vec2(1,0)),c=hs(i+vec2(0,1)),d=hs(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx)); }
     void main(){ float d=length(vRel); vec3 V=-vRel/d; vec2 p=vec2(vP.x,vP.z); vec2 s=vec2(0.); float h=0.; float a=.55,f=.055; vec2 w=vec2(-.9,.25); for(int i=0;i<7;i++){ float fw=smoothstep(.9,.25,f*d*.0032); if(fw<=0.) break; vec3 n=nd(p*f*vec2(1.6,.7)+w*uTime*(.5+.12*float(i))+float(i)*17.); h+=(n.x-.5)*a; s+=n.yz*vec2(1.6,.7)*a*f*fw; a*=.52; f*=1.93; p=mat2(.86,.5,-.5,.86)*p; w=w.yx*vec2(1.,-1.); }
      float vr=.035+.10*smoothstep(20.,700.,d); vec3 N=normalize(vec3(-s.x*1.5,1.,-s.y*1.5)); float nv=max(dot(N,V),.0); float F=.02+.98*pow(1.-nv,5.); F=mix(F,mix(.42,.20,uDay),smoothstep(60.,900.,d)*.75); vec3 R=reflect(-V,N); R.y=abs(R.y)+vr*.8; vec3 c=skyLow(normalize(R))*F*mix(1.,.72,uDay); float sh=max(smoothstep(33.,64.,vP.x+h*5.),clamp(vOp,0.,1.)); c+=mix(mix(vec3(.13,.115,.085),vec3(.012,.040,.045),sh),mix(vec3(.20,.62,.60),vec3(.022,.24,.40),sh),uDay)*(.8+.5*h)*(1.-F); vec3 Ns=N; vec3 H=normalize(V+uSunD); float al=vr*vr*1.4+.004; float sp=dGGX(max(dot(Ns,H),0.),sqrt(al)*1.05); c+=uSunE*3.14*min(sp*.05,14.)*(.35+.65*pow(1.-max(dot(V,H),0.),2.));
      // surf: three lines of broken white running in
      float fo=0.; for(int i=0;i<3;i++){ float t=fract(uTime*.045+float(i)*.333); float x=mix(72.,34.,t)+nd(vec2(vP.z*.03,float(i)*9.+floor(uTime*.045+float(i)*.333))).x*9.+nd(vec2(vP.z*.16,float(i)*5.)).x*2.; float k=vP.x-x; float n=nd(vP.xz*vec2(1.3,.8)+uTime*.2).x*.6+nd(vP.xz*4.).x*.4; fo=max(fo,(smoothstep(-.4,.2,k)*smoothstep(5.+6.*t,0.,k)*smoothstep(.30,.75,n+smoothstep(3.,0.,k)*.5))*smoothstep(0.,.25,t)*smoothstep(1.,.85,t)); } c=mix(c,mix(vec3(.86,.70,.72)*.75+uSunE*.10,vec3(2.),uDay),fo*.9*smoothstep(500.,60.,d)*(1.-clamp(vOp*1.5,0.,1.))); gl_FragColor=vec4(fogged(c,vRel,0.),1.); }`}),n=new ee(i,e);return n.frustumCulled=!1,n.renderOrder=3,n}function Ef(){let i=Pe({side:Qt,depthWrite:!1,vertexShader:"uniform float uMir; varying vec3 v; void main(){ v=position; vec3 p=position; if(uMir>.5) p.y=-p.y; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*p,1.); gl_Position=q.xyww; }",fragmentShader:`${Ce} varying vec3 v; uniform sampler2D tSkyD; ${Ke}
   float h11(float n){ return fract(sin(n*127.1)*43758.5453); } float vn1(float x){ float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(h11(i),h11(i+1.),f); }
   void main(){ vec3 d=normalize(v); float az=atan(d.x,-d.z)-uHead; float t=sqrt(asin(clamp(d.y,0.,1.))/1.5707963); vec3 c=skyLow(d); if(uMir<.5){ float dt=textureLod(tSkyD,vec2(az/6.2831853+.5,t),clamp(log2(4096./6.2831853*length(fwidth(d))*1.1),0.,3.)).r; dt=mix(dt,.5,uDay*(.25+.75*smoothstep(.36,.60,t))); c*=dt*dt*4.; } float s=dot(d,uSunD); float cl=1.; c+=mix(vec3(1.,.62,.32),vec3(1.),uDay)*smoothstep(.99988,.99994,s)*60.; c+=mix(vec3(1.,.50,.24),vec3(1.,.97,.9),uDay)*(1.6*pow(max(s,0.),2600.)+.9*pow(max(s,0.),420.)+.30*pow(max(s,0.),70.)); 
    // inland: three ranges of hills one behind the other, paler with distance, over the palms and across the water by the bridge
    { float a=az+uHead,e=d.y,w=fwidth(e)*1.2+1e-5,on=smoothstep(.02,-.22,a)*smoothstep(-3.0,-2.3,a); if(on>0.&&e<.13&&e>-.02) for(int i=0;i<3;i++){ float k=float(i),x=a*(5.5+k*2.6)+k*7.3; float n=0.,m=0.,am=.5,f=1.; for(int j=0;j<6;j++){ float q=vn1(x*f+float(j)*13.1); n+=am*(1.-abs(q*2.-1.)); m+=am; am*=.5; f*=2.07; } n/=m; n=mix(n*n*1.35,vn1(x*1.3+3.)*.8,.42); float hh=on*(mix(.105,.040,k*.5)*n+.004-.003*k); float mk=smoothstep(w,-w,e-hh);
      float rx=a*(60.-k*9.)+k*5.,ry=(hh-e)*70.; float g1=vn1(rx+ry*.8),g2=vn1(rx*2.3-ry*1.6+9.),lit=clamp(.55+.8*(g1-.5)+.5*(g2-.5),0.,1.); vec3 gr=mix(mix(vec3(.10,.075,.11),vec3(.20,.12,.11),lit),mix(vec3(.030,.085,.055),vec3(.20,.27,.11),lit),uDay)*mix(.7,1.35,uDay); float hz=mix(mix(.80,.58,k*.5),mix(.68,.34,k*.5),uDay); hz=min(hz+.22*smoothstep(.02,0.,e),.95); c=mix(c,mix(gr,c,hz),mk); }
      if(on>0.&&e<.03&&e>-.02){ float x=a*150.; float hh=on*(.0075+.0050*vn1(x*.21)+.0030*vn1(x*1.3+4.)+.0014*vn1(x*4.1)); float mk=smoothstep(w,-w,e-hh); vec3 gr=mix(vec3(.05,.04,.06),mix(vec3(.030,.070,.028),vec3(.13,.20,.06),vn1(x*2.1+e*900.)*smoothstep(-.004,.012,e)),uDay); c=mix(c,mix(gr,c,mix(.45,.22,uDay)),mk); } } // the edge of the plantations
    // far headland, a lighthouse and the first lights over there
    float a=az+uHead; float hh=0.; { float x=a*24.; float n=sin(x*.9+1.)*.5+sin(x*2.3)*.3+sin(x*5.7+2.)*.12+sin(x*13.)*.05; hh=(.0135+.0075*n)*smoothstep(.30,.02,a)*smoothstep(-.9,-.55,a); hh+=.0022*smoothstep(.7,.3,a)*smoothstep(-.3,.2,a)*(1.+.6*sin(x*9.)); } float e=d.y; float w=fwidth(e)*1.2+1e-5; float mk=smoothstep(w,-w,e-hh); float lx=abs(a-.155); float lt=smoothstep(.0011,.0008,lx)*smoothstep(.031,.0305,e); mk=max(mk,lt*step(0.,e)); vec3 hc=mix(mix(vec3(.16,.10,.17),vec3(.16,.30,.30),uDay),c,mix(.62,.45,uDay)); c=mix(c,hc,mk); if(e<hh&&e>0.){ vec2 g=vec2(a*420.,e*900.); vec2 i=floor(g); float r=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5); if(r>.955&&uDay<.5) c+=vec3(1.,.62,.28)*smoothstep(.5,.1,length(fract(g)-.5))*1.6*(uMir>.5?0.:1.); } float bl=pow(max(sin(uTime*1.1),0.),24.); c+=(1.-uDay)*vec3(1.,.85,.6)*bl*3.*smoothstep(.004,0.,length(vec2(a-.155,e-.0315)));
    gl_FragColor=vec4(c,1.); }`}),t=new ee(new po(1,48,32),i);return t.frustumCulled=!1,t.renderOrder=4,t}function Tf(i,t){let e=new Se,n=[],s=Pe({side:Qt,vertexShader:`attribute vec4 pos,nrm,col; attribute vec4 iA; attribute vec2 iB; uniform float uSc,uTime; uniform vec3 uOff; ${He} ${Ve} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.x; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=R*p; float h=w.y; vW=col.a; vH=length(p.xz); float g=sin(uTime*.9+iA.x+iA.z*.13)*.5+sin(uTime*2.1+iA.z*.31)*.25; w.x-=(.10+.10*g)*pow(h/10.,2.); float k=vW; w+=vec3(-.32,.05,.10)*k*k*(.8+.6*g)+vec3(.05,.07,.05)*k*k*sin(uTime*vec3(5.1,4.3,6.2)+dot(p,vec3(1.7,.9,2.3))+iA.z); w+=iA.xyz; vP=w; vN=R*nrm.xyz; vM=nrm.w*127.; vC=col.rgb*col.rgb; vU=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${Ce} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; ${Ke} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN); vec3 V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); vec3 b=vC; float nl=dot(N,uSunD); if(!gl_FrontFacing&&vM>.5){ N=-N; nl=-nl; } vec3 E; float S; float low=smoothstep(3.2,.4,vP.y)*step(abs(vP.x),9.); E=mix(mix(vec3(.25,.155,.26)*(.85+.25*N.y)+vec3(.20,.075,.03)*max(N.x*.8-N.z*.6,0.),vec3(.26,.38,.60)*(.8+.4*N.y)+vec3(.20,.19,.13)*max(-N.y*.6+.4,0.),uDay),irr(vP,N),low); S=mix(1.,sunAt(vP),low); if(vP.x>9.) S*=smoothstep(-1.5,2.5,vP.y); vec3 c;
      if(vM<.5){ float g=fract(sin(dot(floor(vP.yy*vec2(30.,7.)),vec2(12.9,78.2)))*43758.5); b*=.8+.35*g; c=b*(E+uSunE*S*max(nl,0.)); }
      else { float deep=smoothstep(.1,2.6,vH); E*=mix(.22,.80,deep); S*=mix(.18,.80,deep); c=b*.68*(E+uSunE*S*max(nl,0.))+b*vec3(1.7,1.9,.7)*.34*(uSunE*S*max(-nl,0.)+E); float nv=max(dot(N,V),.03); vec3 R=reflect(-V,N); c+=skyLow(R)*(.03+.22*pow(1.-nv,5.))*.7*deep; c+=min(uSunE*3.14*sunSpec(N,V,vec3(.04),.46,max(nl,0.))*S,vec3(mix(1.6,.9,uDay)))*.6; }
      c*=mix(1.,.8,step(.5,vM)); gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`}),r=3;for(let a=0;a<r;a++)for(let o=0;o<i.h.palm[a].length;o++){let c=i.h.palm[a][o],l=new _n;l.setAttribute("pos",new Yt(i.get(c.pos),4)),l.setAttribute("position",l.attributes.pos),l.setAttribute("nrm",new Yt(i.get(c.nrm),4,!0)),l.setAttribute("col",new Yt(i.get(c.col),4,!0)),l.setIndex(new Yt(i.get(c.idx),1));let u=new $e(new Float32Array(800),4),d=new $e(new Float32Array(400),2);u.setUsage(Mn),d.setUsage(Mn),l.setAttribute("iA",u),l.setAttribute("iB",d),l.instanceCount=0;let h=s.clone();h.uniforms={...s.uniforms,uSc:{value:c.sc},uOff:{value:new V(...c.off)}};let f=new ee(l,h);f.frustumCulled=!1,f.renderOrder=1,e.add(f),(n[a]||=[])[o]=f}return{group:e,L:n,e:i.h.err}}function Af(i){let t=[],e=[],n=[];for(let o of i){let c=o.length;for(let l=0;l<c;l++){let u=o[Math.max(0,l-1)],d=o[Math.min(c-1,l+1)];for(let h of[-1,1])t.push(...o[l]),e.push(d[0]-u[0],d[1]-u[1],d[2]-u[2],h);if(l){let h=t.length/3;n.push(h-4,h-3,h-2,h-3,h-1,h-2)}}}let s=new _n;s.setAttribute("position",new Ne(t,3)),s.setAttribute("d",new Ne(e,4)),s.setIndex(n),s.setAttribute("iz",new $e(new Float32Array(4),1)),s.instanceCount=0;let r=Pe({transparent:!0,depthWrite:!1,side:Qt,vertexShader:`attribute vec4 d; attribute float iz; uniform vec2 uRes; ${He} ${Ve} varying float a; varying vec3 vRel; void main(){ vec3 w=position; w.z+=iz; vec4 A=place(w),B=place(w+normalize(d.xyz)*.3); vec2 t=normalize((B.xy/B.w-A.xy/A.w)*uRes+1e-5); vRel=bend(w)-cameraPosition; float r=.011; float px=r*uRes.y*projectionMatrix[1][1]/A.w*.5; float w0=max(px,.7); a=min(px/w0,1.)*.95; A.xy+=vec2(-t.y,t.x)*d.w*w0/uRes*2.*A.w; gl_Position=A; }`,fragmentShader:`${Ce} varying float a; varying vec3 vRel; ${Ke} void main(){ vec3 c=vec3(.012,.010,.012); gl_FragColor=vec4(fogged(c,vRel,8.),a); }`}),a=new ee(s,r);return a.frustumCulled=!1,a.renderOrder=5,a}function Mo(i,t,e,n,s){let a=new Map,o=(x,b,T)=>(x+64)*16384+(b+64)*128+(T+64),c=i.length/3,l=e.length/3,u=new Float32Array(l*3),d=new Float32Array(l*3);for(let x=0;x<c;x+=c>9e3?3:c>3e3?2:1){let b=o(Math.floor(i[x*3]/.075),Math.floor(i[x*3+1]/.075),Math.floor(i[x*3+2]/.075)),T=a.get(b);T||a.set(b,T=[]),T.push(x)}for(let x=0;x<l;x++){let b=e[x*3],T=e[x*3+1],S=e[x*3+2],_=Math.floor(b/.075),M=Math.floor(T/.075),w=Math.floor(S/.075),v=-1,A=1e9;for(let C=0;C<12&&!(v>=0&&(C-1)*.075>Math.sqrt(A));C++)for(let D=-C;D<=C;D++)for(let U=-C;U<=C;U++)for(let N=-C;N<=C;N++){if(Math.max(Math.abs(D),Math.abs(U),Math.abs(N))!==C)continue;let k=a.get(o(_+D,M+U,w+N));if(k)for(let G of k){let F=(i[G*3]-b)**2+(i[G*3+1]-T)**2+(i[G*3+2]-S)**2;F<A&&(A=F,v=G)}}for(let C=0;C<3;C++)u[x*3+C]=v<0?e[x*3+C]:i[v*3+C]+t[v*3+C]*.016,d[x*3+C]=v<0?0:t[v*3+C]}let h=new Map,f=new Int32Array(l),g=0;for(let x=0;x<l;x++){let b=`${Math.round(e[x*3]*5e3)},${Math.round(e[x*3+1]*5e3)},${Math.round(e[x*3+2]*5e3)}`,T=h.get(b);T===void 0&&h.set(b,T=g++),f[x]=T}let y=new Float32Array(g*6),m=new Float32Array(g);for(let x=0;x<l;x++){let b=f[x];m[b]++;for(let T=0;T<3;T++)y[b*6+T]+=u[x*3+T],y[b*6+3+T]+=d[x*3+T]}for(let x=0;x<g;x++)for(let b=0;b<6;b++)y[x*6+b]/=m[x];for(let x=0;x<7;x++){let b=new Float32Array(g*6),T=new Float32Array(g);for(let S=0;S<n.length;S+=3)for(let _=0;_<3;_++){let M=f[n[S+_]],w=f[n[S+(_+1)%3]];if(M!==w){T[M]++,T[w]++;for(let v=0;v<6;v++)b[M*6+v]+=y[w*6+v],b[w*6+v]+=y[M*6+v]}}for(let S=0;S<g;S++)if(T[S])for(let _=0;_<6;_++)y[S*6+_]=y[S*6+_]*.4+b[S*6+_]/T[S]*.6}let p=new Float32Array(l*3),E=new Int8Array(l*4);for(let x=0;x<l;x++){let b=f[x],T=e[x*3+1],S=Math.hypot(y[b*6+3],y[b*6+4],y[b*6+5])||1,_=M=>M<0?0:M>1?1:M*M*(3-2*M);for(let M=0;M<3;M++)p[x*3+M]=y[b*6+M]+y[b*6+3+M]/S*.006,E[x*4+M]=Math.round(y[b*6+3+M]/S*127);E[x*4+3]=Math.round(127*_((1.36-T)/.12)*_(1-s[x]*1.6))}return{fit:p,fn:E}}var wo="vec3 tuck(vec3 p,vec3 n){ float x=abs(p.x),t=((x-.21)*.14-(p.y-1.32)*.21)/.0637; return p-n*.020*smoothstep(-.64,-.44,t)*smoothstep(.90,.70,t)*smoothstep(.09,.13,x); }";var Ut=1/120,j=(i,t,e)=>i<t?t:i>e?e:i,Ht=(i,t,e)=>i+(t-i)*e,Wt=(i,t,e)=>(e=j((e-i)/(t-i),0,1),e*e*(3-2*e)),le=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),Qn=i=>i<0?-1:1,So=i=>{let t=Math.floor(i),e=i-t,n=s=>{let r=Math.sin(s*127.1)*43758.5453;return r-Math.floor(r)};return Ht(n(t),n(t+1),e*e*(3-2*e))},hn=[{n:"Street",t:"Balanced: leans in, holds the turn and comes upright when you let go",G:25,side:1.4,max:.86,turn:4.9,roll:1.2,w:11,on:.45,up:3.2,off:8,str:1.6,sc:2.3,vm:9,bend:.94,edge:.8,acc:13,brk:18,mu:.94,slide:.5,help:.75,lift:.34},{n:"Quick",t:"Light: tips in faster and turns harder, easiest to ride",G:34,side:1.2,max:.9,turn:7,roll:1.75,w:12,on:.4,up:3.6,off:7,str:1.9,sc:4.2,vm:10,bend:.96,edge:1,acc:17,brk:25,mu:1.1,slide:.3,help:.92,lift:.2},{n:"Raw",t:"Heavy: holds its line until you steer it back, slides out if you brake hard in a bend. For experts",G:12.5,side:1.02,max:.92,turn:6.4,roll:.95,w:7.5,lean:1,on:.25,up:2,off:4,str:.55,sc:1.6,vm:12,bend:.55,edge:.4,acc:10.5,brk:12.5,mu:1.32,slide:.9,help:.58,lift:.62}],Vx=["s","d","y","psi","lean","yaw","pitch","cf","cr","bar","hang","tuck","v","spin","hf","hr","rpm"],nh=.5,Eo=5.7,br=i=>Math.abs(i)>5.84?.15:0,na=.48,ia=.52,Gx=.43,sa=14,_r=9.81,Rf=.62,To=.62,ra=[0,.2,.37,.54,.71,.86,1.2],Wx=[1.42,1.2,1.05,.96,.89,.84],ts=class{constructor(){this.obs=null,this.near=null,this.live=[],this.nb=[],this.nbS=1e9,this.ev=[],this.feel=hn[0],this.top=54,this.pull=1,this.han=1,this.wetAt=null,this.reset(20,.9,0),this.t=0,this.acc=0}reset(t,e,n){for(Object.assign(this,{s:t,y:e,d:e,psi:0,v:n,vx:0,lean:0,leanV:0,plan:0,r:0,beta:0,betaV:0,yaw:0,pitch:0,pitchV:0,tr:0,cf:.04,cr:.04,cfV:0,crV:0,bar:0,hang:0,tuck:.1,spin:this.spin||0,kap:0,lock:0,gear:0,rpm:.1,cut:0,wob:0,wobA:0,pud:0,brk:0,aL:0,h:0,hf:br(e),hr:br(e),gf:br(e),gb:br(e),lagT:0,air:!1,airT:0,hfV:0,hrV:0,side:Math.abs(e)>5.8?Qn(e):0,boost:!1,down:null,over:0,use:0,rub:0,jolt:0,inp:0});this.gear<5&&n/this.top>ra[this.gear+1]*.95;)this.gear++;this.nbS=1e9,this.pr||={},this.save()}save(){for(let t of Vx)this.pr[t]=this[t]}at(t,e){return Ht(this.pr[t],this[t],e)}update(t,e){for(this.acc+=Math.min(e,.1);this.acc>=Ut;)this.acc-=Ut,this.save(),this.step(t);return this.acc/Ut}fall(t,e,n,s,r){this.down||(this.down={why:t,vx:e,vs:n,n:s||[0,0],u:r||0,t:0},this.ev.push({type:"fall",why:t}))}shake(t){this.wobA=Math.min(1,Math.max(this.wobA,t))}shove(t,e=0,n=1){this.vx+=t,this.leanV+=t*.42*n,this.betaV+=t*e*.5,this.shake(Math.min(.8,Math.abs(t)*.14)),this.jolt=Math.max(this.jolt,Math.min(1,Math.abs(t)*.12))}step(t){this.t+=Ut;let e=this;if(e.down){e.down.t+=Ut;return}let n=e.feel,s=n.G,r=wn(e.s),a=wn(e.s+e.v*.3),o=ea(e.s),[c,l]=bo(e.s),u=e.hf-e.gf<.03?1:0,d=e.hr-e.gb<.03?1:0,h=e.air=!u&&!d,f=e.top*(t.boost?1.17:1),g=Wt(.6,5,e.v),y=Math.sin(e.psi),m=Math.cos(e.psi),p=Math.abs(e.lean),E=h?0:e.side?.1:e.wetAt?e.wetAt(e.s+.74,e.d+.74*y):0,x=h?0:e.side?.1:e.wetAt?e.wetAt(e.s-.7,e.d-.7*y):0;e.pud=Math.max(E,x);let b=n.mu*(1-.3*E),T=n.mu*(1-.3*x),S=u*Math.max(0,na-e.tr)*j(1+e.cfV*.22,.6,1.25),_=Math.max(.02,d*(ia+e.tr))*j(1+e.crV*.22,.6,1.25),M=_r*n.side,w=_r*Math.abs(Math.tan(e.lean)),v=j(w*na/(b*M*Math.max(S,.05)),0,.97),A=j(w*ia/(T*M*Math.max(_,.05)),0,.97),C=b*s*S*Math.sqrt(1-v*v),D=T*s*_*Math.sqrt(1-A*A);{let lt=e.v/e.top;e.cut=Math.max(0,e.cut-Ut),lt>ra[e.gear+1]*.985&&e.gear<5?(e.gear++,e.cut=.085,e.ev.push({type:"shift",up:1})):e.gear&&lt<ra[e.gear]*.8&&(e.gear--,e.ev.push({type:"shift",up:0}));let Q=e.gear?ra[e.gear]*.62:0;e.rpm=le(e.rpm,j((lt-Q)/(ra[e.gear+1]-Q)+e.kap*.35,0,1.12),26,Ut)}let U=.84+.22*Math.sin(Math.PI*j(e.rpm,.12,1)*.86),N=t.thr*n.acc*e.pull*Wx[e.gear]*U*(t.boost?1.6:1)*(e.cut>0?.3:1),k=0;{let lt=1-Math.pow(j(e.v/f,0,1.4),2.2);lt<0?(k=Math.min(9,-N*lt),N=0):N*=lt}N*=1-n.help*Wt(n.lift*.55,n.lift,e.pitch+e.pitchV*.1),N>D?(e.kap=le(e.kap,j((N-D)/Math.max(D,2)*(1.3-n.help*.6),0,1.3),12,Ut),N=D*(1-.18*Math.min(1,e.kap))):e.kap=le(e.kap,0,14,Ut),e.brk=le(e.brk,t.brk,13,Ut);let G=0;if(e.brk>.01&&e.v>.1){let lt=n.brk*e.brk*(1-.38*n.help*Wt(.12,.55,p))*(1-n.help*Wt(.1,.24,-e.pitch-e.pitchV*.1)),Q=S/(S+_),ot=lt*Ht(.62,Q,n.help),mt=lt-ot,Rt=ot>C*1.02,_t=mt>D*1.05;if(G=Math.min(ot,C)*(Rt?.88:1)+Math.min(mt,D)*(_t?.75:1),e.lock=le(e.lock,_t||Rt?1:0,10,Ut),e.tuckT=Rt&&p>.3&&n.help<.5?(e.tuckT||0)+Ut:0,e.tuckT>.28&&e.v>8){e.fall("slide",e.v*y,e.v*m);return}}else e.lock=le(e.lock,0,12,Ut);let F=N-k-G;h?F=-.4:t.thr||(F-=1.5+e.v*.042+1.6*e.rpm*(6-e.gear)/6),e.rub>0&&(F-=5*e.rub),F-=Math.abs(e.beta)*e.v*.16+(h?0:o*8),e.v=Math.max(0,e.v+F*Ut),e.v<.15&&!t.thr&&(e.v=0),e.aL=le(e.aL,e.v>.3?F:0,22,Ut),e.boost=!!t.boost,e.tr=le(e.tr,j(Gx*e.aL/sa,-.52,.8),15,Ut);{let lt=j(t.steer,-1,1),Q=Qn(lt),ot=e.inp;if(Math.abs(lt)<.02)e.inp=Math.abs(ot)<n.off*Ut?0:ot-Qn(ot)*n.off*Ut;else if(ot*Q<0)e.inp=ot+Q*(n.off+n.up)*Ut;else{let mt=Math.abs(lt),Rt=Math.abs(ot);e.inp=Q*(Rt<mt?Math.min(mt,Math.max(Rt,Math.min(mt,n.on))+n.up*Ut):Math.max(mt,Rt-n.off*Ut))}}let X=e.inp,K=Math.max(e.v,3),at=Math.abs(t.steer)>.02,At=n.turn*e.han*Wt(1,12,e.v)*(1-.12*Wt(38,60,e.v)),Nt=.5*Math.abs(e.leanV)/n.roll*.25+1.7/n.w,Z=K*(e.psi+e.r*Nt-r*e.v*Nt*(1-n.bend))+e.vx*.5,et;if(at){let lt=Qn(X||t.steer),Q=Math.min(n.vm,K*.42);et=X*At*(1-Wt(.7,1.05,lt*Z/Q))}else et=-j(Z*n.str,-n.sc,n.sc)*Wt(2,10,e.v)-(e.v<10?e.psi*e.v*1.2*(1-Wt(2,10,e.v)):0)+X*At*.35;if(n.edge&&(at||n.edge>.3)){let lt=Qn(Z),Q=Math.max(.1,(e.side?lt===e.side?lt>0?l:-c:30:Eo-.12)-lt*e.y-.12),ot=Z*Z/(2*Q),mt=At*.95;if(lt*Z>.12){let Rt=Wt(.42,.85,ot/Math.max(mt,.5))*Math.min(1,n.edge+.2);et=Ht(et,-lt*Math.min(ot*1.12,n.turn*1.45),Rt)}at&&lt*X>0&&(et=lt*Math.min(lt*et,mt*Wt(0,.9,Q-.1)))}{let lt=a*e.v*e.v*n.bend,Q=Z*lt<0&&!at?Wt(.8,3,Math.abs(lt)):0;et=et*(1+Q*.8)+lt}let ut=j(Math.atan(et/_r),-n.max,n.max)*g*(1-.15*e.brk),nt=n.w*Ht(.8,1,Wt(2,12,e.v)),wt=n.roll*e.han*Ht(1.12,.74,Wt(10,55,e.v)),gt=ut-e.plan,kt=gt*e.plan<0?wt*Ht(1.45,1,Wt(16,50,e.v)):wt;e.plan+=j(gt*8.5,-kt,kt)*Ut;let pe=nt*nt*(e.plan-e.lean)-1.9*nt*e.leanV;e.leanV+=pe*Ut+Math.sin(e.t*2.7)*.5*Wt(4.5,1.5,e.v)*Wt(.3,1.5,e.v)*Ut,e.leanV=j(e.leanV,-5,5),e.lean+=e.leanV*Ut;let ce=_r*Math.tan(e.lean),Ie=Math.min(.95,G*S/(S+_)/Math.max(b*s*S,.5)),B=Math.min(.95,Math.max(N,G*_/(S+_))/Math.max(T*s*_,.5)),je=u*b*M*Math.max(S,n.help*.52)*Math.sqrt(1-Ie*Ie)/na*(1-(.75-.5*n.help)*Wt(.02,.25,e.pitch)),re=T*M*Math.max(_,d*n.help*.34)*Math.sqrt(1-B*B)/ia,ie=j(ce,-je,je);e.use=Math.min(1,Math.abs(ie)/Math.max(1,Math.min(je,re))),e.over=Math.max(0,Math.abs(ce)-je)/_r;let zt=Math.max(0,Math.abs(ie)-re)/_r;e.r=e.v<.3?0:j(ie/K,-1.5,1.5)*g+(h?r*e.v:0),e.psi+=(e.r-r*e.v)*Ut;let me=Math.cos(e.psi),Lt=Math.sin(e.psi);e.vx*=Math.exp(-6.5*Ut*(1-.3*e.pud)),e.y+=(e.v*Lt+e.vx)*Ut,e.s+=e.v*me/(1-r*e.y)*Ut;{let lt=Qn(Math.abs(e.beta)>.05?e.beta:e.lean),Q=Math.abs(e.beta),ot=lt*X<0||!t.thr?1:0,mt=j(zt*1.7+e.kap*Wt(.1,.45,p)*.42+e.lock*Wt(.1,.42,p)*.34,0,.7);if(Q>.36&&!ot&&(mt+=(Q-.36)*.8),mt*=n.slide*lt*Wt(4,13,e.v),e.betaV+=((mt-e.beta)*95*(ot&&Math.abs(mt)<Q?1.25:1)-e.betaV*15)*Ut,e.beta+=e.betaV*Ut,Q>.26&&e.betaV*lt<-2.2&&e.v>12&&(e.leanV-=lt*5*Ut*(1.2-n.help),e.shake(.35+Q*.5)),n.slide>.8&&Math.abs(e.beta)>.62&&e.v>8){e.fall("slide",e.v*Lt,e.v*me);return}}e.wobA>.004?(e.wobA*=1-3.4*Ut,e.wob=Math.sin(e.t*43)*e.wobA*.3*g):e.wob=0,e.d=e.y-nh*Math.sin(e.lean);let I=e.v*Lt+e.vx-nh*Math.cos(e.lean)*e.leanV*.35;if(e.rub=Math.max(0,e.rub-Ut*5),e.jolt=le(e.jolt,0,6,Ut),e.side){e.side*e.d<5.52&&(e.side=0,e.ev.push({type:"drop"}));let lt=e.y+.16*Math.sin(e.lean);if(lt>l||lt<c){let Q=Qn(lt),ot=Q>0?l:c,mt=Q*I;if(e.y+=ot-lt,mt>5.5){e.fall("wall",e.v*Lt,e.v*me,[-Q,0],mt);return}mt>.05&&(e.bounce(Q,mt,.3,.5,-1),e.ev.push({type:"scrape",u:mt})),e.rub=1}}else{let lt=Qn(e.d);if(lt*e.d>Eo){let Q=lt*I,ot=Q/Math.max(e.v,1);Q>(n.edge>.5?5:e.v<7?.7:2.6)&&ot>.07?(e.side=lt,e.ev.push({type:"kerb",u:Q}),e.v-=Math.min(e.v*.06,2),e.leanV-=lt*Q*.16,e.jolt=1,e.shake(.3)):(e.y-=lt*(lt*e.d-Eo),e.d=lt*Eo,Q>0&&(e.bounce(lt,Q,.18,.3,1),Q>.5&&e.ev.push({type:"scuff",u:Q})))}}if(e.hit(),e.down)return;{let lt=e.side?.15:0;e.gf=lt,lt!==e.gb&&(e.lagT+=e.v*Ut)>1.44?(e.gb=lt,e.lagT=0):lt===e.gb&&(e.lagT=0);let Q=j(e.v*.45,1,5),ot=e.v*e.v,mt=(Zt,Vt,he,z,ft)=>{if(Zt<he-1e-4)return[Math.min(he,Zt+Q*Ut),0];if(Zt>he+1e-4||z<0){if(Vt-=z*Ut,Zt+=Vt*Ut,Zt<=he){if(Vt<-1.4){let J=-Vt;e.ev.push({type:"land",u:J,w:ft}),ft?e.crV+=Math.min(2.6,J*.55):e.cfV+=Math.min(2.6,J*.5),e.jolt=Math.max(e.jolt,Math.min(1,J*.16)),Math.abs(e.lean)>.2&&J>2.5&&e.shake(.2+J*.06)}return[he,0]}return[Zt,Vt]}return[he,0]},Rt=e.hf,_t=e.hr;[e.hf,e.hfV]=mt(e.hf,e.hfV,lt,16+ot*th(e.s+.74),0),[e.hr,e.hrV]=mt(e.hr,e.hrV,e.gb,16+ot*th(e.s-.7),1),e.hf>Rt&&e.hf<=lt&&(e.cfV+=(e.hf-Rt)*9),e.hr>_t&&e.hr<=e.gb&&(e.crV+=(e.hr-_t)*9),e.airT=e.air?e.airT+Ut:0}e.yaw=e.psi+e.beta-j(nh*Math.cos(e.lean)*e.leanV/Math.max(e.v,9),-.16,.16)*.8,e.bar=le(e.bar,j(j(-pe*.0085,-.11,.11)*g+Math.atan(1.44*e.r/K)*1.1-e.beta*.9+X*.3*(1-Wt(1,5,e.v))+e.wob*.8,-.5,.5),16,Ut),e.hang=le(e.hang,j(e.lean*.07-j(e.leanV,-1.6,1.6)*.035+Qn(e.lean)*Math.max(0,Math.abs(e.lean)-.36)*.24,-.2,.2)*g,5.5,Ut),e.tuck=le(e.tuck,t.brk>.3?.02:Wt(12,52,e.v)*.8+(t.boost?.2:0),3.5,Ut);{let lt=F>0?(Rf*(N-k)-sa*na*1.32*Math.cos(e.pitch))/To:0,Q=G>0?(Rf*G-sa*ia*1.36)/To:0;if(e.pitch>0||lt>0&&e.pitch>=0){if(e.pitchV+=((F>0?lt:-sa*na*1.44/To)-e.pitchV*1.1)*Ut,e.pitch+=e.pitchV*Ut,e.pitch<=0){let ot=-e.pitchV;e.pitch=e.pitchV=0,ot>.5&&(e.cfV+=Math.min(2.4,ot*1.1),e.ev.push({type:"plant",u:ot}),p>.12&&e.shake(.25+ot*.08))}if(e.pitch>1.15){e.fall("loop",e.v*Lt,e.v*me);return}}else if(e.pitch<0||Q>0){if(e.pitchV-=((G>0?Q:-sa*ia*1.44/To)+e.pitchV*1.1)*Ut,e.pitch+=e.pitchV*Ut,e.pitch>=0){let ot=e.pitchV;e.pitch=e.pitchV=0,ot>.4&&(e.crV+=Math.min(2,ot))}if(e.pitch<-.95){e.fall("loop",e.v*Lt,e.v*me);return}}}let R=Wt(3,40,e.v),W=e.side?2.2:1,it=((So(e.s*1.7)-.5)*.2*R+(So(e.s*.31+9)-.5)*.22)*W,rt=((So((e.s-1.44)*1.7)-.5)*.2*R+(So((e.s-1.44)*.31+9)-.5)*.22)*W,tt=(1/Math.cos(e.lean)-1)*.16,Tt=24,pt=e.pitch>.02?0:j(.038-e.tr*.092+tt,0,.112),Et=e.pitch<-.02?0:j(.038+e.tr*.066+tt,0,.1);e.cfV+=((pt-e.cf)*Tt*Tt-e.cfV*Tt*.62+it*26)*Ut,e.cf=j(e.cf+e.cfV*Ut,-.005,.12),e.crV+=((Et-e.cr)*Tt*Tt-e.crV*Tt*.62+rt*26)*Ut,e.cr=j(e.cr+e.crV*Ut,-.005,.11),e.spin+=e.v*(1+e.kap*.6)*Ut/.3175}bounce(t,e,n,s,r){let a=this,o=-t*n*e;a.v=Math.max(1,a.v-s*e),a.psi=Math.asin(j(o/Math.max(a.v,2),-.5,.5)),a.vx*=-.3,a.leanV+=t*r*e*.28,a.jolt=Math.max(a.jolt,j(e/4,0,1)),a.cfV+=e*.12}hit(){let t=this,e=Math.sin(t.psi),n=Math.cos(t.psi),s=(t.s%240+240)%240;if(Math.abs(t.s-t.nbS)>6){t.nbS=t.s;let r=t.near?t.near(t.s):t.obs||[];t.nb=r.filter(a=>{let o=Math.abs(a.s-s);return o>120&&(o=240-o),o<a.R+9})}for(let r of[t.nb,t.live])for(let a of r){let o=a.s-(a.live?t.s:s);if(a.live||(o>120?o-=240:o<-120&&(o+=240)),Math.abs(o)>a.R+1.6)continue;let c=a.x-t.y,l=a.live?1:a.c,u=a.live?0:a.n;if(!(Math.abs(c)>a.R+1.6))for(let[d,h]of[[.86,.2],[.1,.33],[-.8,.22]]){let f=d*e-c,g=d*n-o,y=f*l-g*u,m=f*u+g*l,p=j(y,-a.a,a.a),E=j(m,-a.b,a.b),x=y-p,b=m-E,T=Math.hypot(x,b);if(T>h)continue;let S;if(T<1e-4){let F=a.a-Math.abs(y),X=a.b-Math.abs(m);F<X?(x=Qn(y),b=0,S=F+h):(x=0,b=Qn(m),S=X+h)}else x/=T,b/=T,S=h-T;let _=x*l+b*u,M=-x*u+b*l;if(Math.abs(M)>.5){let F=Math.abs(a.a*l)+Math.abs(a.b*u)+h-Math.abs(f);F<(t.feel.edge>.5?.42:.26)&&(_=Qn(f),M=0,S=F,t.v*=d>0?.8:.97,t.leanV+=_*1.1)}let w=t.v*e+t.vx-(a.vx||0),v=t.v*n-(a.vs||0),A=-(w*_+v*M);if(t.y+=_*S,t.s+=M*S,A<=0)continue;if(A>(a.soft?7:4.2)){t.hitO=a,t.fall(a.k||"hit",t.v*e,t.v*n,[_,M],A);return}let C=w+_*A*1.2,D=v+M*A*1.2,U=Math.hypot(C,D),N=Math.max(0,1-.3*A/Math.max(U,.5)),k=C*N+(a.vx||0),G=D*N+(a.vs||0);t.v=Math.max(.2,Math.hypot(k,Math.max(G,0))),t.psi=j(Math.atan2(k,Math.max(G,.3)),-.6,.6),t.vx*=.3,t.shake(.3),t.leanV-=_*A*.3,t.jolt=Math.max(t.jolt,j(A/3,.2,1)),t.ev.push({type:"knock",u:A,k:a.k});return}}}};var qx=["body","steer","forkLow","wheelF","wheelR","swing","chain"],Ao=`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; uniform mat4 uM; ${He} ${Ve} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM; void main(){ vO=pos.xyz*uSc; vec3 w=(uM*vec4(vO,1.)).xyz; vP=w; vN=mat3(uM)*nrm.xyz; vU=uv0/4096.; vC=col; vM=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,ih="vec3 shirt(vec3 a,vec3 b,float st,vec3 o){ float t=dot(o-vec3(0.,.912,.205),vec3(0.,.90,-.44)),x=abs(o.x),w=max(fwidth(t),.002),k=0.; if(st>4.5) k=max(smoothstep(-w,w,t-.33),smoothstep(-w,w,x-.215)); else if(st>3.5) k=smoothstep(-w,w,o.x); else if(st>2.5) k=smoothstep(-w,w,x-.212); else if(st>1.5) k=smoothstep(-w,w,abs(fract(t/.15)-.5)*.15-.0375); else if(st>.5) k=smoothstep(-w,w,t-.20)*smoothstep(w,-w,t-.33); return mix(a,b,k); }",aa=`varying vec3 vP,vN,vRel; ${Ke}
 float hs3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hs3(i),hs3(i+vec3(1,0,0)),f.x),mix(hs3(i+vec3(0,1,0)),hs3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs3(i+vec3(0,0,1)),hs3(i+vec3(1,0,1)),f.x),mix(hs3(i+vec3(0,1,1)),hs3(i+vec3(1,1,1)),f.x),f.y),f.z); }
 vec3 tbn(vec3 N,vec2 uv,vec2 t){ t.y=-t.y; vec3 q0=dFdx(vRel),q1=dFdy(vRel); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 nv=N; if(uMir>.5) nv.y=-nv.y; vec3 a=cross(q1,nv),b=cross(nv,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-16)); vec3 n=normalize(T*iv*t.x+B*iv*t.y+nv*sqrt(max(1.-dot(t,t),.05))); if(uMir>.5) n.y=-n.y; return n; }
 vec3 eye(){ return -normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); }`,sh=i=>{let t=i.length,e=n=>i.findIndex(s=>s.n===n);return`${Ce} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; uniform vec4 uC[${t}],uQ[${t}]; uniform vec3 uE[${t}]; uniform sampler2D tHeat,tLea,tScr,tPla,tTyr; uniform float uPart;
   #ifndef GANG
   uniform float uBrk; const float vPl=0.;
   #else
   flat varying vec3 vPa,vPb; flat varying float vBr,vPl;
   #define uBrk vBr
   #endif
 ${aa}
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
   if(uFan.y>.5){ gl_FragColor=vec4(c,.30); return; } gl_FragColor=vec4(c,uMir>.5?1.:0.); }`},Ro=(i,t)=>{let e=new Be;for(let n in i.attributes)e.setAttribute(n,i.attributes[n]);return e.setIndex(new Yt(t,1)),e};function If(i,t){let e=i.h.mat,n=new Se,s={},r=new Se,a={uC:{value:e.map(_=>new te(..._.c,_.r))},uQ:{value:e.map(_=>new te(_.m,_.cc,0,0))},uE:{value:e.map(_=>new V(..._.e))},tHeat:{value:t.heat},tLea:{value:t.leather},tScr:{value:t.screen},tPla:{value:t.plate},tTyr:{value:t.tyre},uBrk:{value:0},uSpin:{value:0}},o=sh(e),c=`${Ce} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; ${aa} void main(){ vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; float F=.05+.95*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.02)*F+uSunE*3.14*sunSpec(N,V,vec3(.05),.06,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(c,F+.06); }`,l=new ke({side:Qt,uniforms:{},vertexShader:"attribute vec4 pos; uniform float uSc; uniform mat4 uM; void main(){ gl_Position=projectionMatrix*viewMatrix*uM*vec4(pos.xyz*uSc,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),u=[],d=0,h=_=>{let M=new Be;for(let[w,v,A,C]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["col","col",4,!0],["uv0","uv",2,!1]])M.setAttribute(w,new Yt(i.get(_[v]),A,C));return M.setAttribute("position",M.attributes.pos),_.lo.map((w,v)=>{let A=Ro(M,i.get(w));return _.cl?.[v]&&A.setAttribute("col",new Yt(i.get(_.cl[v]),4,!0)),A})},f={},g={id:""},y=1,m=["body","steer"];for(let _ in i.h.kit||{}){let M=i.h.kit[_];f[_]=m.map(w=>{let v=M.part[w];if(!v)return null;let A=i.get(v.glass),C={L:h(v),sc:v.sc};return A.length&&(C.glass=Ro(C.L[0],A)),C})}for(let _ of qx){let M=i.h.part[_],w=h(M),v=w[1],A=new Ot,C={...a,uSc:{value:M.sc},uM:{value:A},uFan:{value:new Xt}},D=new ee(v,Pe({uniforms:C,vertexShader:Ao,fragmentShader:o,side:Qt}));D.frustumCulled=!1,n.add(D),s[_]={m:A,at:St(...M.at),mesh:D,L:w,u:C};let U=i.get(M.glass);if(U.length){let k=Ro(v,U),G=new ee(k,Pe({uniforms:C,vertexShader:Ao,fragmentShader:c,transparent:!0,depthWrite:!1,side:Qt,blending:$n,blendSrc:bn,blendDst:Rn,blendSrcAlpha:pr,blendDstAlpha:bn}));G.frustumCulled=!1,G.renderOrder=7,n.add(G)}if(_==="wheelF"||_==="wheelR")for(let k=0;k<9;k++){let G=new Ot,F=new ee(w[3],Pe({uniforms:{...C,uM:{value:G},uFan:{value:new Xt(1,1)}},vertexShader:Ao,fragmentShader:o,side:Qt,transparent:!0,depthWrite:!1,blending:$n,blendSrc:$r,blendDst:Rn,blendSrcAlpha:pr,blendDstAlpha:bn}));F.frustumCulled=!1,F.renderOrder=5,F.visible=!1,n.add(F),u.push({z:F,m:G,i:k,p:_,u:C})}let N=new ee(w[3],l.clone());N.material.uniforms={uSc:{value:M.sc},uM:C.uM},N.frustumCulled=!1,r.add(N)}let p=m.map(_=>{let M={...a,uSc:{value:1},uM:s[_].u.uM,uFan:{value:new Xt}},w=new Be,v=(U,N={})=>{let k=new ee(w,Pe({uniforms:M,vertexShader:Ao,fragmentShader:U,side:Qt,...N}));return k.frustumCulled=!1,k.visible=!1,n.add(k),k},A=v(o),C=v(c,{transparent:!0,depthWrite:!1,blending:$n,blendSrc:bn,blendDst:Rn,blendSrcAlpha:pr,blendDstAlpha:bn});C.renderOrder=7;let D=new ee(w,l.clone());return D.material.uniforms={uSc:{value:1},uM:M.uM},D.frustumCulled=!1,D.visible=!1,r.add(D),{m:A,z:C,s:D,u:M,q:null}}),E=_=>{f[_]||(_=Object.keys(f)[0]),!(g.id===_||!_)&&(g.id=_,p.forEach((M,w)=>{let v=M.q=f[_][w];M.m.visible=M.s.visible=!!v,M.z.visible=!!(v&&v.glass),v&&(M.m.geometry=v.L[y],M.u.uSc.value=v.sc,M.s.geometry=v.L[3],M.s.material.uniforms.uSc.value=v.sc,v.glass&&(M.z.geometry=v.glass))}))};E(Object.keys(f)[0]);let x=e.findIndex(_=>_.n==="paint"),b=e.findIndex(_=>_.n==="paint2"),T=a.uC.value.map(_=>_.clone());return{g:n,sh:r,parts:s,uni:a,wear:(_,M,w={})=>{a.uC.value.forEach((C,D)=>C.copy(T[D]));let v=(C,D)=>{C>=0&&(A.set(...D),a.uC.value[C].x=A.x,a.uC.value[C].y=A.y,a.uC.value[C].z=A.z)},A=St();_&&v(x,_),M&&v(b,M);for(let C in w)v(e.findIndex(D=>D.n===C),w[C])},kit:E,kitIds:Object.keys(f),get on(){return g.id},spin(_,M){d=_>.01?1:0;for(let w of u)w.u.uFan.value.x=d,w.m.copy(s[w.p].m).multiply(new Ot().makeRotationX((w.i-4)*.105*_)),w.z.visible=!!d},fan(_){for(let M of u)M.z.visible=_&&!!d,M.u.uFan.value.x=_?d:0},lod(_){if(_!==y){y=_;for(let M in s)s[M].mesh.geometry=s[M].L[_];for(let M of p)M.q&&(M.m.geometry=M.q.L[_])}}}}async function Lf(i,t){let e=i.h,n=e.bones,s=n.length,r=Object.fromEntries(n.map((N,k)=>[N.n,k])),a=Array.from({length:s},()=>new Ot),o=new Se,c=new Se,l=e.anim,u=512,d=Math.ceil(l.verts/u),h=d*l.frames,f=new Float32Array(u*h*4),g=new Uint8Array(u*h*4),y=i.get(l.p),m=i.get(l.n),p=new Int16Array(l.verts*3),E=new Int8Array(l.verts*3);for(let N=0;N<l.frames;N++)for(let k=0;k<l.verts;k++){let G=(N*d*u+k)*4;for(let F=0;F<3;F++){let X=k*3+F,K=(N*l.verts+k)*3+F;p[X]+=y[K],E[X]+=m[K],f[G+F]=l.offset[F]+l.scale[F]*p[X],g[G+F]=E[X]+128}}let x=new Pn(pf(f.map((N,k)=>k%4===3?0:N)),u,h,we,Kn);x.needsUpdate=!0;let b=new Pn(g,u,h,we,Oe);b.needsUpdate=!0;for(let N of[x,b])N.minFilter=N.magFilter=Fe;let T={uBn:{value:a},tAp:{value:x},tAnm:{value:b},uFr:{value:0},uWnd:{value:new Xt},uFit:{value:0},uTn:{value:0},uTA:{value:new te(0,0,0,1)},uTB:{value:St()},uTS:{value:0},uTJ:{value:St()},uTH:{value:St()},uTX:{value:St()}},S=N=>{T.uTn.value=N?1:0,N&&(T.uTA.value.set(...N.sd,N.k),T.uTB.value.set(...N.sl),T.uTS.value=N.st||0,T.uTJ.value.set(...N.j),T.uTH.value.set(...N.h),T.uTX.value.set(...N.x))},_=(N,k,G,F)=>`attribute vec4 pos,nrm,ji,wt; attribute vec2 uv0; ${k?"attribute vec3 fit; attribute vec4 fn; uniform float uFit;":""} ${F?wo:""} uniform float uSc,uFr; uniform vec2 uWnd; uniform mat4 uBn[${s}]; ${k?"uniform highp sampler2D tAp,tAnm;":""} ${N?"":He+Ve+"varying vec3 vP,vN,vRel,vO; varying vec2 vU;"}
   void main(){ vec3 p=pos.xyz*uSc,n=nrm.xyz; ${k?`int id=gl_VertexID; int f0=int(uFr)%${l.frames},f1=(f0+1)%${l.frames}; float fk=fract(uFr); ivec2 a=ivec2(id%${u},id/${u}); p=mix(texelFetch(tAp,a+ivec2(0,f0*${d}),0).xyz,texelFetch(tAp,a+ivec2(0,f1*${d}),0).xyz,fk); n=normalize(mix(texelFetch(tAnm,a+ivec2(0,f0*${d}),0).xyz,texelFetch(tAnm,a+ivec2(0,f1*${d}),0).xyz,fk)*2.-1.004); { float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z); float a1=p.y*24.+p.x*7.-uWnd.x,a2=p.x*21.-p.y*13.+uWnd.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*uWnd.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*uWnd.y); } { float k=uFit*max(fn.w,0.); p=mix(p,fit,k*.94); n=normalize(mix(n,fn.xyz,k*.8)+vec3(1e-4)); }`:""} ${F?"p=tuck(p,n);":""} ${G?"p-=n*.013*smoothstep(.93,1.0,p.y);":""} mat4 M=uBn[int(ji.x)]*wt.x+uBn[int(ji.y)]*wt.y+uBn[int(ji.z)]*wt.z+uBn[int(ji.w)]*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${N?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=p; vP=w; vN=mat3(M)*n; vU=uv0; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,M=()=>{let N=[],k=[],G=[r.upperarm_L,r.upperarm_R,r.forearm_L,r.forearm_R],F=(et,ut)=>{let nt=e.mesh[et],wt=i.get(nt.pos),gt=i.get(nt.nrm);for(let kt=0;kt<wt.length;kt+=4){let pe=wt[kt+1]*nt.sc;ut(wt[kt]*nt.sc,pe)&&(N.push(wt[kt]*nt.sc,pe,wt[kt+2]*nt.sc),k.push(gt[kt]/127,gt[kt+1]/127,gt[kt+2]/127))}};F("tank",()=>!0),F("jeans",(et,ut)=>ut>.74),F("skin",(et,ut)=>ut<1.44&&Math.abs(et)<.3);let X=e.mesh.shirt,K=i.get(X.ji),at=i.get(X.wt),At=K.length/4,Nt=new Float32Array(At*3),Z=new Float32Array(At);for(let et=0;et<At;et++){for(let ut=0;ut<3;ut++)Nt[et*3+ut]=f[et*4+ut];for(let ut=0;ut<4;ut++)G.includes(K[et*4+ut])&&(Z[et]+=at[et*4+ut]/255)}return Mo(Float32Array.from(N),Float32Array.from(k),Nt,i.get(X.lo[0]),Z)},w={skin:1,shirt:2,tank:2,jeans:2,hair:3,visor:4},v=`${Ce} varying vec3 vO; varying vec2 vU; uniform sampler2D tB,tNm,tO; uniform float uTn; uniform vec4 uTA; uniform float uTS; uniform vec3 uTB,uTJ,uTH,uTX; ${ih} ${aa} 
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
    gl_FragColor=vec4(c,uMir>.5?1.:0.); }`,A=[],C=1,D=N=>{if(N!==C){C=N;for(let k of A)k.m.geometry=k.L[N]}};for(let N in e.mesh){let k=e.mesh[N],G=new Be;for(let[Z,et,ut,nt]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["uv0","uv",2,!0],["ji","ji",4,!1],["wt","wt",4,!0]])G.setAttribute(Z,new Yt(i.get(k[et]),ut,nt));if(G.setAttribute("position",G.attributes.pos),N==="shirt"){let Z=M();G.setAttribute("fit",new Yt(Z.fit,3)),G.setAttribute("fn",new Yt(Z.fn,4,!0))}let F=k.lo.map(Z=>Ro(G,i.get(Z))),X=N==="shirt",K=t[N],at={...T,uSc:{value:k.sc},tB:{value:K.b},tNm:{value:K.n},tO:{value:K.o}},At=w[N]||0,Nt=new ee(F[1],Pe({uniforms:at,defines:{KIND:At,CLOTH:X?1:0,LAY:["boots","extras","gloves","hair","helmet","jeans","shirt","skin","tank","visor"].indexOf(N)},vertexShader:_(!1,X,N==="tank",N==="skin"),fragmentShader:v,side:Qt,...N==="visor"?{transparent:!0,depthWrite:!1,blending:$n,blendSrc:bn,blendDst:Rn,blendSrcAlpha:pr,blendDstAlpha:bn}:{}}));if(Nt.frustumCulled=!1,Nt.renderOrder=N==="visor"?8:0,Nt.userData.small="hair extras tank visor gloves".includes(N),o.add(Nt),A.push({m:Nt,L:F}),N!=="visor"){let Z=new ee(F[2],new ke({side:Qt,uniforms:{...T,uSc:at.uSc},vertexShader:_(!0,X,!1,N==="skin"),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}));Z.frustumCulled=!1,c.add(Z)}}let U=n.map(N=>St(...N.p));return{g:o,sh:c,pal:a,uni:T,idx:r,P0:U,anim:l,wear:S,lod:D}}var fy=new fe,dy=new fe,Cf=St(),Xx=St(),Ms=St(),py=new Ot,my=St(1,1,1),Mr=(i,t,e,n)=>{let s=i.idx[t],r=i.P0[s];i.pal[s].makeRotationFromQuaternion(e),Cf.copy(r).negate().applyQuaternion(e).add(n),i.pal[s].setPosition(Cf)};function Pf(i,t,e,n,s,r,a,o,c=0){let l=i.P0[i.idx[t]],u=i.P0[i.idx[e]],d=i.P0[i.idx[n]],h=l.distanceTo(u),f=u.distanceTo(d);Ms.subVectors(r,s);let g=Math.min(Ms.length(),(h+f)*.999);Ms.normalize();let y=(h*h-f*f+g*g)/(2*g),m=Math.sqrt(Math.max(0,h*h-y*y)),p=Xx.copy(a).addScaledVector(Ms,-a.dot(Ms)).normalize(),E=St().copy(s).addScaledVector(Ms,y).addScaledVector(p,m),x=St().copy(s).addScaledVector(Ms,g),b=new fe().setFromUnitVectors(St().subVectors(u,l).normalize(),St().subVectors(E,s).normalize()),T=new fe().setFromUnitVectors(St().subVectors(d,u).normalize(),St().subVectors(x,E).normalize());Mr(i,t,b,s),Mr(i,e,T,E),Mr(i,n,c>0?o.clone().slerp(T,c):o,x)}function Df(i,t){let e=v=>i.P0[i.idx[v]],n=new fe,s=e("hips").clone().add(St(t.hang*.55,t.bob*.6+Math.sin(t.t*1.7)*.0015,t.tuck*.02)),r=t.atk,a=r?r.side:0,o=t.ap||0,c=r&&r.type==="kick",l=r?Wt(0,.26,o):0,u=r?Wt(.27,.42,o):0,d=r?1-Wt(.56,.96,o):0,h=l*(1-u),f=u*d,g=(t.hit||0)*(t.dir||0),y=new fe().setFromEuler(new cn(-t.tuck*.16+t.bob*1.2+(c?.1*f:.12*l*d)+(t.hit||0)*.12,-t.hang*.35+a*(c?.1:1)*(.42*h-.46*f)+g*.35,-t.hang*1-a*(c?-.3:.34)*f+a*.1*h-g*.55));Mr(i,"hips",new fe().slerp(y,.35),s);let m=s.clone(),p="hips",E=["spine","chest","neck"],x=new fe().slerp(y,.35),b=[.62,1,.8];E.forEach((v,A)=>{m=m.clone().add(St().subVectors(e(v),e(p)).applyQuaternion(x)),x=new fe().slerp(y,1).multiply(n.clone()),A===0&&(x=new fe().slerp(y,.7)),A===2&&(x=new fe().slerp(y,.6)),Mr(i,v,x,m),p=v});let T=m.clone().add(St().subVectors(e("head"),e("neck")).applyQuaternion(x)),S=new fe().setFromEuler(new cn(.02+t.tuck*.05+Math.sin(t.t*23)*t.shk+(t.hit||0)*.2,t.look-a*.85*l*d+g*.5,-t.lean*-.62-g*.7,"YXZ"));Mr(i,"head",S,T);let _=new fe().slerp(y,1),M=i.idx.chest,w=i.pal[M];for(let v of["L","R"]){let A=v==="L"?-1:1,C=e("upperarm_"+v).clone().applyMatrix4(w),D=St(0,.96,-.47),U=St(0,.91,.4147).normalize(),N=e("hand_"+v).clone().sub(D).applyAxisAngle(U,-t.bar).add(D),k=new fe().setFromAxisAngle(U,-t.bar),G=St().subVectors(e("forearm_"+v),e("upperarm_"+v).clone().add(e("hand_"+v)).multiplyScalar(.5)),F=0;if(r&&!c&&A===a){let Nt=r.type==="swing",Z=C.clone().add(Nt?St(A*.16,.26,.3):St(A*.12,-.1,.24)),et=C.clone().add(Nt?St(A*.52,-.06,-.2):St(A*.55,.03,-.12));N.lerp(Z,l*d).lerp(et,u*d),Nt&&(N.y+=.22*Math.sin(Math.PI*u)*d),G.lerp(St(A*.6,Nt?.1:-.7,.5),l*d),F=l*d}else g&&N.add(St(0,0,0));Pf(i,"upperarm_"+v,"forearm_"+v,"hand_"+v,C,N,G,k,F);let X=e("thigh_"+v).clone().applyMatrix4(i.pal[i.idx.hips]),K=St().subVectors(e("shin_"+v),e("thigh_"+v).clone().add(e("foot_"+v)).multiplyScalar(.5));K.x+=A*Math.max(0,t.hang*A)*1.4;let at=e("foot_"+v).clone(),At=n;t.stop>.01&&A<0&&(at.lerp(t.gp,t.stop),K.lerp(St(-.25,.1,-.6),t.stop)),c&&A===a&&(at.lerp(X.clone().add(St(A*.26,-.16,-.34)),l*d).lerp(X.clone().add(St(A*.66,-.1,-.16)),u*d),K.lerp(St(A*.5,.8,-.6),l*d),At=new fe().setFromEuler(new cn(.35*l*d,-A*.5*u*d,A*1.1*u*d))),Pf(i,"thigh_"+v,"shin_"+v,"foot_"+v,X,at,K,At)}for(let v of i.pal)v.premultiply(t.M)}var Yx="varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Zx="precision highp float; varying vec2 v; ",Co=class{constructor(t){this.r=t,this.cam=new hr,this.sc=new Ji;let e=new Be;e.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3)),this.q=new ee(e),this.q.frustumCulled=!1,this.sc.add(this.q);let n=()=>({value:null}),s=()=>({value:new Xt}),r=(a,o)=>new ke({vertexShader:Yx,fragmentShader:Zx+a,uniforms:o,depthTest:!1,depthWrite:!1});this.mb=r(`uniform sampler2D tC; uniform highp sampler2D tD; uniform mat4 uIV,uPV; uniform vec2 uPx; uniform float uK,uCap,uLane; uniform vec3 uCp; uniform vec4 uV; vec2 vw(vec2 u){ return min(max(u,0.)*uV.xy,uV.zw); } vec4 T(vec2 u){ return texture2D(tC,vw(u)); } vec4 P(vec2 u){ vec4 c=texture2D(tC,min(u,uV.zw)); c.rgb/=1.+max(c.r,max(c.g,c.b)); return c; } vec4 up(vec2 u){ if(uV.x>.995) return T(u); vec2 sz=vec2(textureSize(tC,0)),p=u*uV.xy*sz,f=fract(p-.5),b=p-f; vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2; vec2 a=(b+w2/w)/sz,q=(b-1.)/sz,r=(b+2.)/sz; float k0=w.x*w0.y,k1=w0.x*w.y,k2=w.x*w.y,k3=w3.x*w.y,k4=w.x*w3.y; vec4 m=P(a),s=P(vec2(a.x,q.y))*k0+P(vec2(q.x,a.y))*k1+m*k2+P(vec2(r.x,a.y))*k3+P(vec2(a.x,r.y))*k4; s/=k0+k1+k2+k3+k4; vec3 c=clamp(s.rgb,m.rgb*.5,min(m.rgb*1.6+.02,vec3(.995))); return vec4(c/(1.-min(max(c.r,max(c.g,c.b)),.995)),clamp(s.a,0.,1.)); } float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
     void main(){ vec4 c=up(v); float z=texture2D(tD,vw(v)).r; vec4 w=uIV*vec4(v*2.-1.,z*2.-1.,1.); w/=w.w; vec4 p=uPV*vec4(w.xyz,1.); float ln=smoothstep(9.2,7.4,abs(w.x))*smoothstep(7.,2.,w.y)*uLane; vec2 vel=(v-(p.xy/p.w*.5+.5))*uK*c.a*mix(1.,w.y<-.09?.30:.06,ln); float l=length(vel/uPx); if(l<.8){ gl_FragColor=vec4(c.rgb,c.a); return; } vel*=min(1.,uCap/l); l=min(l,uCap); int nn=int(clamp(l*.55,6.,22.)); float j=hs(gl_FragCoord.xy)-.5; vec3 s=c.rgb; float n=1.; for(int i=1;i<=nn;i++){ float t=(float(i)-.5+j)/float(nn)-.5; vec4 q=T(v+vel*t); float k=mix(.0,1.,smoothstep(.2,.8,q.a)); s+=min(q.rgb,vec3(30.))*k; n+=k; } gl_FragColor=vec4(s/n,c.a); }`,{tC:n(),tD:n(),uIV:{value:new Ot},uPV:{value:new Ot},uPx:s(),uK:{value:1},uCap:{value:30},uLane:{value:1},uCp:{value:new V},uV:{value:new te(1,1,1,1)}}),this.dn=r("uniform sampler2D tC; uniform vec2 uPx; uniform float uF; vec3 s(vec2 o){ vec3 c=texture2D(tC,v+o*uPx).rgb; if(uF>.5){ c=min(c,vec3(40.)); float l=max(c.r,max(c.g,c.b)); c*=1./(1.+l*.06); } return c; } void main(){ vec3 a=s(vec2(-2.,-2.)),b=s(vec2(0.,-2.)),c=s(vec2(2.,-2.)),d=s(vec2(-2.,0.)),e=s(vec2(0.)),f=s(vec2(2.,0.)),g=s(vec2(-2.,2.)),h=s(vec2(0.,2.)),i=s(vec2(2.,2.)),j=s(vec2(-1.,-1.)),k=s(vec2(1.,-1.)),l=s(vec2(-1.,1.)),m=s(vec2(1.,1.)); gl_FragColor=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }",{tC:n(),uPx:s(),uF:{value:0}}),this.up=r("uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uW; void main(){ vec3 s=vec3(0.); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) s+=texture2D(tC,v+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y))); gl_FragColor=vec4(mix(texture2D(tB,v).rgb,s/16.,uW),1.); }",{tC:n(),tB:n(),uPx:s(),uW:{value:.6}}),this.ray=r("uniform sampler2D tC; uniform highp sampler2D tD; uniform vec2 uS,uA; uniform float uOn; uniform vec4 uV; float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 d=(uS-v); float j=hs(gl_FragCoord.xy); vec3 s=vec3(0.); float w=1.; for(int i=0;i<28;i++){ vec2 p=v+d*(float(i)+j)/28.*.92; if(p.x>1.||p.y>1.||p.x<0.||p.y<0.) { vec2 e=clamp(p,vec2(.002),vec2(.998)); p=e; } float z=step(.99995,texture2D(tD,min(p*uV.xy,uV.zw)).r); float f=smoothstep(.62,0.,length((p-uS)*uA)); s+=min(texture2D(tC,p).rgb,vec3(5.))*z*f*w; w*=.972; } gl_FragColor=vec4(s/18.*uOn,1.); }",{tC:n(),tD:n(),uS:s(),uA:s(),uOn:{value:1},uV:this.mb.uniforms.uV}),this.co=r(`uniform sampler2D tC,tB,tR,tDirt; uniform highp sampler2D tD; uniform vec2 uPx; uniform vec4 uV; uniform float uT,uExp,uRz,uA,uLane,uDy; float hs(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
     vec3 agx(vec3 x){ const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); x=A*max(x,0.); x=clamp((log2(max(x,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=x*x,x4=x2*x2; x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; float l=dot(x,vec3(.2126,.7152,.0722)); x=pow(max(x,0.),vec3(1.27)); x=l+(x-l)*1.0+(x-l)*.18; const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return clamp(I*x,0.,1.); }
     void main(){ vec2 d=v-.5; float am=texture2D(tC,v).a*step(texture2D(tD,min(v*uV.xy,uV.zw)).r,.99999); vec2 dr=d*uRz*smoothstep(.0,1.,am); vec3 c=vec3(0.); float ww=0.; if(uRz*am>.002){ for(int i=0;i<9;i++){ float t=(float(i)+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))/9.; vec4 q=texture2D(tC,v-dr*t*smoothstep(uLane>.5?.34:.12,uLane>.5?.8:.7,length((d-vec2(0.,.14*uLane))*vec2(1.,.8)))); float k=.02+q.a; c+=q.rgb*k; ww+=k; } c/=ww; } else c=texture2D(tC,v).rgb;
       vec3 b=texture2D(tB,v).rgb; c=mix(c,b,.05)+b*.006; c+=texture2D(tR,v).rgb*vec3(1.,.62,.40)*.034; c*=uExp; c*=1.-dot(d,d)*mix(.62,.34,uLane); c=agx(c);
      if(uDy>.5){ float q=dot(c,vec3(.25,.65,.10)); c=clamp(q+(c-q)*1.14,0.,1.)*1.09; c=c/(1.+max(c-.93,0.)); } c=mix(c,c*c*(3.-2.*c),.22); vec3 sh=mix(vec3(.90,.99,1.12),vec3(1.,1.,1.01),uDy),hl=vec3(1.015,1.,.985); float l=dot(c,vec3(.3,.6,.1)); c*=mix(sh,hl,smoothstep(.15,.75,l)); c+=(hs(vec3(gl_FragCoord.xy,fract(uT)*61.))-.5)*.011*(1.-l*.6); gl_FragColor=vec4(c,dot(c,vec3(.299,.587,.114))); }`,{tC:n(),tB:n(),tR:n(),tD:n(),uPx:s(),uT:{value:0},uExp:{value:1},uRz:{value:0},uLane:{value:1},uDy:{value:0},uA:{value:1},uV:this.mb.uniforms.uV}),this.fx=r("uniform sampler2D tC; uniform vec2 uPx; void main(){ vec4 m=texture2D(tC,v); float n=texture2D(tC,v+vec2(0.,uPx.y)).a,s=texture2D(tC,v-vec2(0.,uPx.y)).a,e=texture2D(tC,v+vec2(uPx.x,0.)).a,w=texture2D(tC,v-vec2(uPx.x,0.)).a; float mx=max(max(n,s),max(e,w)),mn=min(min(n,s),min(e,w)); mx=max(mx,m.a); mn=min(mn,m.a); vec3 c=m.rgb; if(mx-mn>max(.045,mx*.13)){ vec2 d=vec2(-(n-s),(e-w)); float k=max((n+s+e+w)*.03,.008); float r=1./(min(abs(d.x),abs(d.y))+k); d=clamp(d*r,vec2(-6.),vec2(6.))*uPx; vec3 a=.5*(texture2D(tC,v+d*(1./3.-.5)).rgb+texture2D(tC,v+d*(2./3.-.5)).rgb); vec4 q=.5*vec4(a,0.)+.25*(texture2D(tC,v-d*.5)+texture2D(tC,v+d*.5)); float l=dot(q.rgb,vec3(.299,.587,.114)); c=l<mn||l>mx?a:q.rgb; } else { vec3 a=texture2D(tC,v+vec2(uPx.x,0.)).rgb+texture2D(tC,v-vec2(uPx.x,0.)).rgb+texture2D(tC,v+vec2(0.,uPx.y)).rgb+texture2D(tC,v-vec2(0.,uPx.y)).rgb; c=max(c+(c*4.-a)*.09,0.); } gl_FragColor=vec4(c,1.); }",{tC:n(),uPx:s()}),this.pv=new Ot,this.cur=new Ot,this.first=!0,this.lv=6}size(t,e,n){this.W=t,this.H=e;for(let c of this.all||[])c.dispose();this.all=[];let s={type:Kn,minFilter:De,magFilter:De,depthBuffer:!1},r=(c,l,u={})=>{let d=new Cn(Math.max(1,c|0),Math.max(1,l|0),{...s,...u});return this.all.push(d),d};this.main=r(t,e,{samples:n,depthBuffer:!0}),this.main.depthTexture=new Ui(t,e,Zn),this.ref=r(t*.5,e*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:xn,samples:0}),this.a=r(t,e),this.b=[],this.c=[];let a=t/2,o=e/2;for(let c=0;c<this.lv;c++,a/=2,o/=2)this.b.push(r(a,o)),this.c.push(r(a,o));this.s=r(t/4,e/4),this.l=r(t,e,{type:Oe}),this.dark=0,this.view(1),this.first=!0}view(t){let e=this.W,n=this.H,s=this.vw=Math.max(16,Math.round(e*t)),r=this.vh=Math.max(9,Math.round(n*t)),a=this.main;a.viewport.set(0,0,s,r),a.scissor.set(0,0,s,r),a.scissorTest=t<1,this.mb.uniforms.uV.value.set(s/e,r/n,(s-.5)/e,(r-.5)/n)}run(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}finish(t,e,n=null){let s=this.mb.uniforms,r=(d,h)=>d.value.set(1/h.width,1/h.height);this.cur.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.uIV.value.copy(this.cur).invert(),this.first&&(this.pv.copy(this.cur),this.first=!1),s.uPV.value.copy(this.pv),e.prev&&s.uPV.value.multiply(e.prev),s.tC.value=this.main.texture,s.tD.value=this.main.depthTexture,r(s.uPx,this.main),s.uK.value=e.blur,s.uLane.value=this.co.uniforms.uLane.value=e.lane?1:0,s.uCap.value=this.W*.021,this.run(this.mb,this.a),this.pv.copy(this.cur);let a=this.dn.uniforms,o=this.a;for(let d=0;d<this.lv;d++)a.tC.value=o.texture,r(a.uPx,o),a.uF.value=d?0:1,this.run(this.dn,this.b[d]),o=this.b[d];let c=this.up.uniforms;for(let d=this.lv-2;d>=1;d--)c.tC.value=o.texture,c.tB.value=this.b[d].texture,r(c.uPx,o),c.uW.value=.64,this.run(this.up,this.c[d]),o=this.c[d];let l=this.ray.uniforms;l.tC.value=this.b[0].texture,l.tD.value=this.main.depthTexture,l.uS.value.copy(e.sun),l.uA.value.set(this.W/this.H,1),l.uOn.value=e.sunOn,(e.sunOn>0||this.dark!==1)&&(this.run(this.ray,this.s),this.dark=e.sunOn>0?0:1);let u=this.co.uniforms;u.tC.value=this.a.texture,u.tB.value=o.texture,u.tR.value=this.s.texture,u.tD.value=this.main.depthTexture,u.uT.value=e.t%97,u.uExp.value=e.exp,u.uDy.value=e.day?1:0,u.uRz.value=e.rad,this.run(this.co,this.l),this.fx.uniforms.tC.value=this.l.texture,r(this.fx.uniforms.uPx,this.l),this.run(this.fx,n)}};var _e=(i=0,t=0,e=0)=>new V(i,t,e),Xe=1/120,ah=i=>br(i)-.15,hi={l:-9.75,r:8.26},Nf={PEL:0,NECK:1,HEAD:2,SL:3,SR:4,EL:5,ER:6,HL:7,HR:8,HPL:9,HPR:10,KL:11,KR:12,FL:13,FR:14},gi=15,kf=["hips","neck","head","upperarm_L","upperarm_R","forearm_L","forearm_R","hand_L","hand_R","thigh_L","thigh_R","shin_L","shin_R","foot_L","foot_R"],wr=()=>Array.from({length:gi},()=>_e()),rh=_e(0,.13,-.01),oa=[.13,.11,.165,.08,.08,.055,.055,.05,.05,.11,.11,.075,.075,.07,.07],la=[.34,.34,.8,.6,.6,1.5,1.5,2.2,2.2,.6,.6,1.1,1.1,1.7,1.7],Sr=la.map(i=>1/i),ca=Sr.reduce((i,t)=>i+t,0),is=_e(),oh=_e(),un=_e(),ws=_e(),Ss=_e(),zi=_e(),Uf=_e(),ns=new fe,$x=new Ot,es=_e();function Ff(i,t,e,n,s,r){un.subVectors(t,i);let a=un.length()||.001,o=(e+n)*.99;a>o&&(t.copy(i).addScaledVector(un,o/a),a=o,un.subVectors(t,i)),un.divideScalar(a);let c=j((e*e-n*n+a*a)/(2*a),-e,e),l=Math.sqrt(Math.max(0,e*e-c*c));return Uf.copy(s).addScaledVector(un,-s.dot(un)).normalize(),r.copy(i).addScaledVector(un,c).addScaledVector(Uf,l)}var Po=class{constructor(t){this.R=t;let e=o=>t.P0[t.idx[o]],n=this.rest=kf.map((o,c)=>c===2?e(o).clone().add(rh):e(o).clone()),s=(o,c)=>n[o].distanceTo(n[c]);this.L={torso:s(0,1),head:s(1,2),shW:n[Nf.SR].x,hipW:n[Nf.HPR].x,ua:s(3,5),fa:s(5,7),th:s(9,11),sh:s(11,13)};let r=[[0,1],[1,2],[1,3],[1,4],[3,4],[0,9],[0,10],[9,10],[3,9],[4,10],[3,10],[4,9],[3,5],[5,7],[4,6],[6,8],[9,11],[11,13],[10,12],[12,14]];this.sticks=r.map(([o,c])=>[o,c,s(o,c)]),this.apart=[[0,2,.66],[3,7,.22],[4,8,.22],[9,13,.36],[10,14,.36],[11,12,.17],[13,14,.15],[1,11,.36],[1,12,.36],[7,0,.2],[8,0,.2],[5,0,.3],[6,0,.3]],this.p=wr(),this.q=wr(),this.w=wr(),this.o=wr(),this.e=wr();let a=(o,c,l,u)=>{let d=wr(),h=this.L;d[1].set(0,h.torso,0),d[2].set(0,h.torso+h.head*.96,-.06);for(let f of[-1,1]){let g=f<0?0:1,y=d[3+g].set(f*h.shW,h.torso-.06,0),m=d[9+g].set(f*h.hipW,-.02,-.02);Ff(y,d[7+g].set(...o[g]),h.ua,h.fa,oh.set(f*.7,u,.7),d[5+g]),Ff(m,d[13+g].set(...c[g]),h.th,h.sh,oh.set(f*.25,.2,l),d[11+g])}return d};this.TUCK=a([[-.12,.62,-.3],[.14,.58,-.28]],[[-.15,-.4,-.14],[.16,-.52,-.06]],-1,-.4),this.SPRD=a([[-.46,.72,-.1],[.5,.22,-.08]],[[-.24,-.8,-.05],[.2,-.68,-.16]],-1,.1),this.LIMP=a([[-.42,.3,-.05],[.36,.12,-.1]],[[-.2,-.85,.02],[.17,-.76,-.08]],-1,-.2),this.f0=this.frames(this.rest).map(o=>o.clone().invert())}start(t,e,n){let s=this.R,r=_e();kf.forEach((a,o)=>{let c=s.idx[a];this.p[o].copy(s.P0[c]),o===2&&this.p[o].add(rh),this.p[o].applyMatrix4(s.pal[c]),r.addScaledVector(this.p[o],Sr[o]/ca)});for(let a=0;a<gi;a++)un.subVectors(this.p[a],r),is.crossVectors(e,un).add(t),this.q[a].copy(this.p[a]).addScaledVector(is,-Xe);for(let a=0;a<gi;a++)this.o[a].copy(this.p[a]),this.e[a].copy(this.p[a]);this.gT=0,this.air=0,this.flip=n,this.speed=t.length(),this.v0=0,this.still=0}step(){let t=this.p,e=this.q,n=15*Xe*Xe,s=0,r=0,a=0,o=0,c=0;for(let g=0;g<gi;g++){let y=Sr[g]/ca;a+=(t[g].x-e[g].x)*y,o+=(t[g].y-e[g].y)*y,c+=(t[g].z-e[g].z)*y}let l=this.gT>0&&this.air<.06,u=1-(l?3.4:.5)*Xe,d=Math.hypot(a,c),h=d/Xe;l&&!this.v0&&(this.v0=h);let f=l?Math.min(d,Math.max(9,this.v0/2.7)*Xe*Xe)/(d||1):0;for(let g=0;g<gi;g++){let y=t[g],m=e[g],p=a+(y.x-m.x-a)*u-a*f,E=o+(y.y-m.y-o)*u,x=c+(y.z-m.z-c)*u-c*f;m.copy(y),y.x+=p,y.y+=E-n,y.z+=x}{Ss.subVectors(t[1],t[0]).normalize(),ws.subVectors(t[10],t[9]).add(is.subVectors(t[4],t[3])),ws.addScaledVector(Ss,-ws.dot(Ss)).normalize(),zi.crossVectors(ws,Ss);let g=Wt(0,.22,this.gT),y=l?Wt(5,1.2,h):0,m=Ht(Ht(.075,.05,g),.012,y),p=this.flip,E=0,x=0,b=0;for(let T=2;T<gi;T++){let S=p>0||T<3?T:T%2?T+1:T-1,_=this.TUCK[S],M=this.SPRD[S],w=this.LIMP[S],v=T<3?1:p,A=Ht(Ht(_.x,M.x,g),w.x,y)*v,C=Ht(Ht(_.y,M.y,g),w.y,y),D=Ht(Ht(_.z,M.z,g),w.z,y);es.copy(t[0]).addScaledVector(ws,A).addScaledVector(Ss,C).addScaledVector(zi,D).sub(t[T]).multiplyScalar(m);let U=es.length();U>.03&&es.multiplyScalar(.03/U),t[T].add(es),e[T].addScaledVector(es,.72),E+=es.x*.28*Sr[T],x+=es.y*.28*Sr[T],b+=es.z*.28*Sr[T]}E/=ca,x/=ca,b/=ca;for(let T=0;T<gi;T++)e[T].x+=E,e[T].y+=x,e[T].z+=b}for(let g=0;g<6;g++){let y=(m,p,E,x)=>{let b=t[m],T=t[p],S=T.x-b.x,_=T.y-b.y,M=T.z-b.z,w=Math.sqrt(S*S+_*_+M*M)||.001;if(x&&w>=E)return;let v=(w-E)/w/(la[m]+la[p]),A=v*la[m],C=v*la[p];b.x+=S*A,b.y+=_*A,b.z+=M*A,T.x-=S*C,T.y-=_*C,T.z-=M*C};for(let[m,p,E]of this.sticks)y(m,p,E);for(let[m,p,E]of this.apart)y(m,p,E,!0);if(g===2||g===5)for(let m=0;m<gi;m++){let p=t[m],E=e[m];p.x>hi.r-oa[m]?(p.x=hi.r-oa[m],E.x<p.x&&(E.x=p.x+(p.x-E.x)*.2)):p.x<hi.l+oa[m]&&(p.x=hi.l+oa[m],E.x>p.x&&(E.x=p.x+(p.x-E.x)*.2));let x=p.y-ah(p.x)-oa[m];if(x>=0||(x<-.1&&p.y-ah(p.x)>-.12,p.y-=x,g<5))continue;r++;let b=p.x-E.x,T=p.z-E.z,S=Math.min(0,p.y-E.y+x);S<-.03&&m<3&&(s=Math.max(s,-S/Xe));let _=Math.hypot(b,T),M=_>0?Math.max(0,1-(3*Xe*Xe+Math.max(0,-S)*.25)/_):0,w=m<2?-S*.1:0;E.x=p.x-b*M,E.y=p.y-w,E.z=p.z-T*M}}Ss.subVectors(t[1],t[0]),ws.subVectors(t[10],t[9]),zi.crossVectors(Ss,ws).normalize();for(let[g,y,m,p]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let E=t[g],x=t[y],b=t[m];un.addVectors(E,b).multiplyScalar(.5);let T=((x.x-un.x)*zi.x+(x.y-un.y)*zi.y+(x.z-un.z)*zi.z)*p;if(T<.02){let S=(.02-T)*.5*p;x.addScaledVector(zi,S),E.addScaledVector(zi,-S*.5),b.addScaledVector(zi,-S*.5)}}{let g=this.e,y=this.o,m=g[0].x,p=g[0].y,E=g[0].z;for(let x=gi-1;x>=0;x--){y[x].copy(g[x]);let b=x?.3:1;g[x].set(t[0].x+Ht(g[x].x-m,t[x].x-t[0].x,b),t[0].y+Ht(g[x].y-p,t[x].y-t[0].y,b),t[0].z+Ht(g[x].z-E,t[x].z-t[0].z,b))}}return r>1?(this.gT+=Xe,this.air=0):this.air+=Xe,this.speed=h,this.still=h<1&&l?this.still+Xe:0,s}shove(t,e,n,s){this.p[s].x+=t*n,this.p[s].z+=e*n}frames(t){let e=[],n=(c,l)=>{let u=c.clone().normalize(),d=l.clone().addScaledVector(u,-l.dot(u)).normalize(),h=_e().crossVectors(d,u);return new fe().setFromRotationMatrix($x.makeBasis(d,u,h))},s=(c,l)=>_e().subVectors(t[l],t[c]),r=s(0,1),a=s(9,10).normalize(),o=s(3,4).normalize();e[0]=n(r,a),e[1]=n(r,o),e[2]=n(s(1,2),o);for(let[c,l,u,d,h]of[[3,5,7,o,3],[4,6,8,o,5],[9,11,13,a,7],[10,12,14,a,9]]){let f=s(c,l),g=s(l,u),y=_e().crossVectors(f,g).multiplyScalar((h>5,1)),m=f.length()*g.length();y.divideScalar(m||1),this.sg||(this.tmp=1);let p=(this.sgn||={})[h]||=y.dot(d)<0?-1:1,E=y.multiplyScalar(p).addScaledVector(d,.18);e[h]=n(f,E),e[h+1]=n(g,E)}return e}place(t=1){let e=this.R,n=this.w;for(let f=0;f<gi;f++)n[f].lerpVectors(this.o[f],this.e[f],t);let s=this.frames(n),r=f=>ns.copy(s[f]).multiply(this.f0[f]).clone(),a=(f,g,y)=>{let m=e.idx[f];e.pal[m].makeRotationFromQuaternion(g),is.copy(e.P0[m]).negate().applyQuaternion(g).add(y),e.pal[m].setPosition(is)},o=f=>e.P0[e.idx[f]],c=r(0),l=r(1),u=c.clone().slerp(l,.5);a("hips",c,n[0]);let d=n[0].clone().add(_e().subVectors(o("spine"),o("hips")).applyQuaternion(c));a("spine",u,d),d.add(_e().subVectors(o("chest"),o("spine")).applyQuaternion(u)),a("chest",l,d),a("neck",l.clone().slerp(r(2),.5),n[1]);let h=r(2);a("head",h,n[2].clone().sub(rh.clone().applyQuaternion(h))),[["L",3,5,7,3],["R",4,6,8,5]].forEach(([f,g,y,m,p])=>{a("upperarm_"+f,r(p),n[g]);let E=r(p+1);a("forearm_"+f,E,n[y]),a("hand_"+f,E,n[m])}),[["L",9,11,13,7],["R",10,12,14,9]].forEach(([f,g,y,m,p])=>{a("thigh_"+f,r(p),n[g]);let E=r(p+1);a("shin_"+f,E,n[y]),a("foot_"+f,E,n[m])})}},Lo=[];for(let i of[-.74,.7])for(let t=0;t<8;t++){let e=t/8*Math.PI*2;Lo.push([0,.318+Math.sin(e)*.316,i+Math.cos(e)*.316,.75])}for(let i of[-1,1])Lo.push([i*.43,1.02,-.4,.5],[i*.3,.36,.12,.45],[i*.2,.86,-.2,.5],[i*.16,.8,.55,.5],[i*.27,.42,.75,.45],[i*.19,.55,-.6,.5]);Lo.push([0,.9,.86,.5],[0,.92,-.74,.5],[0,1.18,-.4,.5]);var Io=class{constructor(){this.p=_e(),this.q=new fe,this.v=_e(),this.w=_e(),this.op=_e(),this.oq=new fe,this.C=_e(0,.52,0),this.I=_e(1/.3,1/.34,1/.13)}start(t,e,n){t.decompose(this.p,this.q,is),this.p.add(is.copy(this.C).applyQuaternion(this.q)),this.v.copy(e),this.w.copy(n),this.spin=1,this.op.copy(this.p),this.oq.copy(this.q)}inv(t,e){return ns.copy(this.q).invert(),e.copy(t).applyQuaternion(ns).multiply(this.I).applyQuaternion(this.q)}step(){let t=_e(),e=_e(0,1,0),n=_e(),s=_e(),r=_e();this.op.copy(this.p),this.oq.copy(this.q),this.v.y-=15*Xe;let a=0,o=0;for(let u=0;u<3;u++)for(let[d,h,f,g]of Lo){t.set(d,h,f).sub(this.C).applyQuaternion(this.q);let y=this.p.x+t.x,m=this.p.y+t.y,p=(x,b)=>{r.crossVectors(this.w,t).add(this.v);let T=r.dot(x);if(T>0&&b<.02)return;let S=(C,D)=>(n.crossVectors(t,C),this.inv(n,s),1+oh.crossVectors(s,t).dot(C)),_=(C,D)=>{this.v.addScaledVector(C,D),n.crossVectors(t,C),this.inv(n,s),this.w.addScaledVector(s,D)},M=T<-1.2?.16:0,w=Math.max(0,(-(1+M)*T+Math.min(b,.05)*14)/S(x));u===0&&(a=Math.max(a,-T)),_(x,w),r.crossVectors(this.w,t).add(this.v);let v=r.addScaledVector(x,-r.dot(x)).clone(),A=v.length();if(A>.02){v.divideScalar(-A);let C=Math.min(g*w,A/S(v));_(v,C),o=Math.max(o,A)}},E=ah(y);m<E&&p(e,E-m),y>hi.r?p(un.set(-1,0,0).clone(),y-hi.r):y<hi.l&&p(un.set(1,0,0).clone(),hi.l-y)}this.p.addScaledVector(this.v,Xe),this.w.multiplyScalar(1-.5*Xe);let c=this.w.length();c>14&&this.w.multiplyScalar(14/c);let l=this.w;return ns.set(l.x*Xe/2,l.y*Xe/2,l.z*Xe/2,0).multiply(this.q),this.q.set(this.q.x+ns.x,this.q.y+ns.y,this.q.z+ns.z,this.q.w+ns.w).normalize(),this.rub=Kx(this.rub||0,o,.12),a}mat(t,e=1){let n=this.iq||=new fe,s=this.ip||=_e();return n.copy(this.oq).slerp(this.q,e),s.lerpVectors(this.op,this.p,e),t.makeRotationFromQuaternion(n).setPosition(is.copy(this.C).negate().applyQuaternion(n).add(s))}},Kx=(i,t,e)=>i+(t-i)*e;var zf=24.5*Math.PI/180,ch=St(0,Math.cos(zf),Math.sin(zf)),lh=St(0,.32,.7),Of=i=>i<0?-1:1,Es=1/120,ha=class{constructor(t,e,n,s,r){this.w=t,this.b=e,this.R=n,this.P=s,this.at=r,this.M=new Ot,this.B=new Ot,this.Bi=new Ot,this.gp=St(),this.pos=St(),this.com=St(),this.who=St(),this.wk=0,this.fa=0,this.fade=0,this.fx=null,this.look=0,this.lh=this.lg=-1,this.up=0}machine(t){let e=this.b,n=this.w,s=this.wk,r=v=>e.at(v,s?1:t),a=-(r("s")-n.Z),o=r("d"),c=s?0:1-Wt(.5,3,e.v),l=r("lean")-.075*c,u=this.M,d=this.P,h=this.at;if(s)this.wreck.mat(u,this.fa/Es),this.pos.set(u.elements[12],-.15,u.elements[14]);else{let v=Math.atan((r("hf")-r("hr"))/1.44),A=r("pitch")+v;u.makeRotationFromQuaternion(new fe().setFromEuler(new cn(0,-r("yaw"),0)).multiply(new fe().setFromEuler(new cn(A,0,-l,"ZXY"))));let C=r("pitch")<0,D=St(0,0,C?-.74:.7).applyMatrix4(u);u.setPosition(o,-.158-D.y+r(C?"hf":"hr")+Math.abs(Math.sin(l))*.03,a),this.pos.set(o,-.15+r("hr"),a),this.com.set(r("y"),0,a)}let f=r("cf"),g=r("cr"),y=(g-f)/1.44,m=(v,A)=>v.multiply(new Ot().makeTranslation(A.x,A.y,A.z)),p=this.B.multiplyMatrices(u,new Ot().makeRotationX(y).setPosition(0,-(g+(f-g)*.486),0)),E=r("bar"),x=-r("spin");d[0].copy(p);let b=m(p.clone(),h[1]).multiply(new Ot().makeRotationAxis(ch,-E));d[1].copy(b);let T=m(b.clone(),ch.clone().multiplyScalar(f/ch.y));d[2].copy(T),d[3].copy(m(T.clone(),h[3].clone().sub(h[1]))).multiply(new Ot().makeRotationX(x));let S=lh.clone();S.y+=g;let _=Math.atan2(S.y-h[5].y,S.z-h[5].z)-Math.atan2(lh.y-h[5].y,lh.z-h[5].z);d[5].copy(m(p.clone(),h[5])).multiply(new Ot().makeRotationX(-_)),d[6].copy(d[5]).multiply(new Ot().makeTranslation(-h[5].x,-h[5].y,-h[5].z)),d[4].copy(m(p.clone(),S)).multiply(new Ot().makeRotationX(x*.99));let M=this.fx,w=M&&M.atk;Df(this.R,{M:p,hang:r("hang"),lean:l,bob:(e.cfV+e.crV)*-.018,tuck:w?r("tuck")*.5:r("tuck"),bar:E,look:j(-l*.34-e.r*.25,-.42,.42)+this.look,t:n.t+(M?M.i*3.1:0),shk:Wt(20,60,e.v)*.004+e.jolt*.05,atk:w,ap:w?j(w.p+(t-1)*Es/w.dur,0,1):0,hit:M?Math.exp(-M.hitT*5)*Wt(-.02,.05,M.hitT):0,dir:M?M.hitDir:0,wpn:M&&M.wpn,stop:c,gp:c>.01?this.gp.set(o-.37,-.15+r("hr")+.1,a+.1).applyMatrix4(this.Bi.copy(p).invert()):null}),s&&(this.body.place(this.fa/Es),this.who.copy(this.body.w[0])),this.x=o,this.z=a,this.lean=l,this.spin=x,this.hr=r("hr"),this.yaw=r("yaw"),this.psi=r("psi")}loose(){let t=this.b,e=t.down,n=this.M;this.wreck||=new Io,this.body||=new Po(this.R),this.wk=1,this.fa=0;let s=-e.vs,r=e.u,a=e.n[0],o=-e.n[1],c=Math.sign(t.lean)||Math.sign(a)||1,l=St(e.vx,0,s);if(e.why==="slide"||e.why==="loop")this.wreck.start(n,l.clone(),St(e.why==="loop"?Of(t.pitch)*3:0,-t.r-t.beta*4,-c*3.2)),this.body.start(St(e.vx*.98-c*.4,.2,s*.97),St(-.4,-t.r,-c*2.4),c);else if(e.why==="ko"){let u=Of(a);this.wreck.start(n,St(e.vx+u*.5,.1,s*.99),St(0,-u*.5,-u*1.7)),this.body.start(St(e.vx+u*(1.4+r*.25),1.2,s*.955),St(-.8,0,-u*2.6),u)}else{let u=Math.abs(o),d=St(e.vx+a*r*1.13,j(r*.05,.3,2.2)*u,s+o*r*1.13);this.wreck.start(n,d,St(-j(r*.2,.5,5)*u,-Math.sign(a||.5)*(1-u)*2.5-(this.w.t*7%1-.5)*2*u,-Math.sign(a||c)*-(1-u)*3-c*u)),this.body.start(St(e.vx+a*r*.45*(1-u),.8+j(r*.09,0,2.8)*(.35+.65*u),s+o*r*.22),St(-j(r*.22,.8,4.6)*u-.3,0,-Math.sign(a||c)*(1-u)*2.2),c)}}tumble(t){let e=this.b,n=e.down;this.wk||this.loose();{let s=bo(this.w.Z-this.wreck.p.z);hi.l=s[0]-.4,hi.r=s[1]+.3}for(this.fa+=Math.min(t,.1);this.fa>=Es;){this.fa-=Es;let s=this.wreck,r=s.step();this.block(s);let a=this.body.step();this.bump(this.body),r>2.2&&n.t-this.lh>.12&&(this.lh=n.t,e.ev.push({type:"clank",u:r})),a>2&&n.t-this.lg>.15&&(this.lg=n.t,e.ev.push({type:"thud",u:a}))}e.v=this.wreck.v.length(),e.rub=this.wreck.rub||0}get lying(){let t=this.b.down;return t&&t.t>1.6&&(this.b.v<.6&&this.body?.still>.7||t.t>5.6)}stand(t,e,n){let s=this.b,r=s.feel;this.wk=0,this.lh=this.lg=-1,s.reset(t,e,n),s.feel=r,s.ev.push({type:"up"})}rebase(t){if(this.wk)for(let e of[this.wreck.p,this.wreck.op,...this.body.p,...this.body.q,...this.body.o,...this.body.e])e.z+=t}near(t,e,n,s,r){let a=this.w.Z-e,o=(a%240+240)%240,c=(l,u)=>{let d=l.live?1:l.c,h=l.live?0:l.n,f=t-l.x;if(Math.abs(u)>l.R+s||Math.abs(f)>l.R+s||n>l.h)return;let g=f*d-u*h,y=f*h+u*d,m=g-j(g,-l.a,l.a),p=y-j(y,-l.b,l.b),E=Math.hypot(m,p),x;if(!(E>s)){if(E<1e-4){let b=l.a-Math.abs(g),T=l.b-Math.abs(y);b<T?(m=g<0?-1:1,p=0,x=b+s):(m=0,p=y<0?-1:1,x=T+s)}else m/=E,p/=E,x=s-E;r(m*d+p*h,-(-m*h+p*d),x,l,l.h-n)}};if(Math.abs(t)>5)for(let l of this.w.solids(a)){let u=o-l.s;u>120?u-=240:u<-120&&(u+=240),c(l,u)}for(let l of this.b.live)c(l,a-l.s)}block(t){let e=St(0,0,1).applyQuaternion(t.q);for(let n of[-.65,0,.65]){let s=t.p.x+e.x*n,r=t.p.z+e.z*n;this.near(s,r,t.p.y+e.y*n-.2,.36,(a,o,c,l)=>{t.p.x+=a*c,t.p.z+=o*c;let u=t.v.x*a+(t.v.z+(l.vs||0))*o;u<0&&(t.v.x-=a*u*1.2,t.v.z-=o*u*1.2,t.v.multiplyScalar(.96),t.w.y+=(a*e.z-o*e.x)*n*-u*.8)})}}bump(t){for(let e=0;e<15;e++){let n=t.p[e],s=t.q[e];this.near(n.x,n.z,n.y,.09,(r,a,o,c,l)=>{let u=n.y-s.y;if(l<.3&&l<o+.12&&u<.02){let f=Math.min(l,.03);n.y+=f,s.y=n.y-Math.max(u,0);let g=.02;s.x+=(n.x-s.x)*g,s.z+=(n.z+(c.vs||0)*Es-s.z)*g;return}let d=Math.min(o,.035);n.x+=r*d,n.z+=a*d,s.x+=r*d,s.z+=a*d;let h=(n.x-s.x)*r+(n.z-s.z+(c.vs||0)*Es)*a;h<0&&(s.x+=r*h,s.z+=a*h)})}}};var hh=80,ua=16,Jx=["boots","extras","gloves","hair","helmet","jeans","shirt","skin","tank","visor"],Ts=i=>{let t=new se(i);return[t.r,t.g,t.b]},Vf="uniform highp sampler2D tT; attribute float iR; vec4 tb(int c){ return texelFetch(tT,ivec2(c,int(iR+.5)),0); } mat4 m4(int k){ vec4 a=tb(k*3),b=tb(k*3+1),c=tb(k*3+2); return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.); }",Gf="vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);",Bf=i=>`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; ${Vf} ${i?"":He+Ve+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM,vBr,vPl; flat varying vec3 vPa,vPb;"} void main(){ int id=int(pos.w+.5); mat4 M=m4(id/32); vec3 o=pos.xyz*uSc; vec3 w=(M*vec4(o,1.)).xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":`vO=o; vP=w; vN=mat3(M)*nrm.xyz; vU=uv0/4096.; vC=col; vM=float(id%32); vPa=tb(77).rgb; vPl=tb(77).a; vPb=tb(78).rgb; vBr=tb(73).a; ${Gf}`} }`,Hf=i=>`attribute vec4 pos,nrm,ji,wt,fn; attribute vec3 fit; ${wo} attribute vec2 uv0; uniform float uSc; ${Vf} ${i?"":He+Ve+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; flat varying int vL; flat varying vec4 vA,vB; flat varying vec3 vJ,vH,vX; flat varying float vSt;"}
 void main(){ int l=int(pos.w+.5); vec3 p=pos.xyz*uSc,n=nrm.xyz; if(l==6){ vec4 q=tb(79); float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z),a1=p.y*24.+p.x*7.-q.x,a2=p.x*21.-p.y*13.+q.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*q.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*q.y); } if(l==6){ float k=tb(76).a*max(fn.w,0.); p=mix(p,fit,k*.94); n=normalize(mix(n,fn.xyz,k*.8)+vec3(1e-4)); } if(l==7) p=tuck(p,n); if(l==8) p-=n*.013*smoothstep(.93,1.0,p.y); { float bk=tb(75).a; if(l==6||l==8) p+=n*bk*(.45+.75*exp(-(p.y-1.06)*(p.y-1.06)*22.)); else if(l==5) p+=n*bk*.55*smoothstep(.45,.85,p.y); else if(l==7) p+=n*bk*.25; }
  mat4 M=m4(7+int(ji.x))*wt.x+m4(7+int(ji.y))*wt.y; if(wt.z>0.) M+=m4(7+int(ji.z))*wt.z; if(wt.w>0.) M+=m4(7+int(ji.w))*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${i?"gl_Position=l==9?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);":`vO=p; vP=w; vN=mat3(M)*n; vU=uv0/4096.; vL=l; vA=tb(72); vB=tb(73); vJ=tb(74).rgb; vSt=tb(74).a; vH=tb(75).rgb; vX=tb(76).rgb; ${Gf}`} }`,Qx=`${Ce} varying vec3 vO; varying vec2 vU; flat varying int vL; flat varying vec4 vA,vB; flat varying vec3 vJ,vH,vX; flat varying float vSt; uniform highp sampler2DArray tB,tNm,tO; ${aa} ${ih}
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int l=vL; vec3 q=vec3(vU,float(l)); vec4 b4=texture(tB,q); if(l==3&&b4.a<.42) discard; vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; vec3 Ng=N; N=tbn(N,vU,(texture(tNm,q).rg*2.-1.)*vec2(1.,1.)); vec3 o=texture(tO,q).rgb,base=b4.rgb; float r=clamp(o.g,.06,1.),me=o.b,ao=o.r,lm=dot(base,vec3(.35,.5,.15));
  if(l==6){ ao=.45+.55*ao; base=shirt(vA.rgb,vB.rgb,vSt>5.5?0.:vSt,vO); } else if(l==8&&vSt>5.5) base=vA.rgb*(.62+.3*smoothstep(.0,.6,ao));
  else if(l==5) base=vJ*clamp(lm*17.,.25,2.4);
  else if(l==4){ float sat=(base.r-base.b)/max(base.r,.02); float red=smoothstep(.62,.85,sat)*step(.03,base.r); float cr=smoothstep(.12,.30,lm)*(1.-red); base=mix(base,vH*(lm/.52),cr); base=mix(base,vX*(base.r/.22),red); }
  else if(l==7) base*=vA.a; else if(l==0) base*=mix(vec3(1.),vX*2.,.25);
  float nv=max(dot(N,V),.03); vec3 E=irr(vP,N)*ao; float vis=sunAt(vP),nl=dot(N,uSunD),S=vis*shBike(vP+Ng*.008,.0035); vec3 R=reflect(-V,N);
  if(l==9){ float F=.05+.95*pow(1.-nv,5.); vec3 c=vec3(.010,.009,.012)*(E*2.+.3)+probe(vP,R,.05)*F*1.15+uSunE*3.14159*sunSpec(N,V,vec3(.04),.10,max(nl,0.))*S; gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); return; }
  vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me),D; if(l==7){ vec3 wr=vec3(.42,.17,.09),sc=clamp((vec3(nl)+wr)/((1.+wr)*(1.+wr)),0.,1.); D=uSunE*vis*sc*mix(vec3(S/max(vis,.01)),vec3(1.),vec3(.18,.05,.02)); f0=vec3(.028); r=max(r*1.15,.44); } else if(l==5||l==6||l==8) D=uSunE*(S*max(nl,0.)+vis*max(-nl,0.)*.35*vec3(.9,.8,.6)*float(l==6)); else D=uSunE*S*max(nl,0.);
  vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.); vec3 c=dc*(E+D+tailL(vP,N)*.5)+probe(vP,R,r)*(f0*eb.x+eb.y)*so+uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),max(nl,0.))*S; if(l==5||l==6||l==8) c+=base*(E*.9+uSunE*vis*.5*max(dot(-V,uSunD),0.))*pow(1.-nv,3.5)*.9;
  gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); }`;async function Wf(i,t,e,n,s=512){let r=Object.keys(i.h).filter(v=>v.startsWith("kit_")).map(v=>v.slice(4)),a=new Float32Array(hh*ua*4),o=new Pn(a,hh,ua,we,yn);o.minFilter=o.magFilter=Fe,o.needsUpdate=!0;let c=async v=>{let A=[];for(let C of Jx)A.push(await xr(await n(`r_${C}_${v}.webp`),s,s));return A},l=Fi(await c("b"),{srgb:!0,an:4}),u=Fi(await c("n"),{an:4}),d=Fi(await c("o"),{an:2}),h=new Se,f=new Se,g=[],y={tT:{value:o},uC:{value:t.map(v=>new te(...v.c,v.r))},uQ:{value:t.map(v=>new te(v.m,v.cc,0,0))},uE:{value:t.map(v=>new V(...v.e))},tHeat:{value:e.heat},tLea:{value:e.leather},tScr:{value:e.screen},tPla:{value:e.plate},tTyr:{value:e.tyre}},m={tT:{value:o},tB:{value:l},tNm:{value:u},tO:{value:d}};h.matrixAutoUpdate=f.matrixAutoUpdate=!1;let p=v=>{let A=i.get(v.pos),C=i.get(v.nrm),D=i.get(v.ji),U=i.get(v.wt),N=i.get(v.lo[0]),k=A.length/4,G=[],F=[],X=[],K=new Int32Array(k).fill(-1);for(let nt=0;nt<k;nt++){let wt=A[nt*4+3],gt=A[nt*4]*v.sc,kt=A[nt*4+1]*v.sc,pe=A[nt*4+2]*v.sc;wt===6?(K[nt]=X.length,X.push(nt)):(wt===8||wt===5&&kt>.74||wt===7&&kt<1.44&&Math.abs(gt)<.3)&&(G.push(gt,kt,pe),F.push(C[nt*4]/127,C[nt*4+1]/127,C[nt*4+2]/127))}let at=new Float32Array(X.length*3),At=new Float32Array(X.length);X.forEach((nt,wt)=>{for(let gt=0;gt<3;gt++)at[wt*3+gt]=A[nt*4+gt]*v.sc;for(let gt=0;gt<4;gt++)[5,6,8,9].includes(D[nt*4+gt])&&(At[wt]+=U[nt*4+gt]/255)});let Nt=[];for(let nt=0;nt<N.length;nt+=3)K[N[nt]]>=0&&Nt.push(K[N[nt]],K[N[nt+1]],K[N[nt+2]]);let Z=Mo(Float32Array.from(G),Float32Array.from(F),at,Nt,At),et=new Float32Array(k*3),ut=new Int8Array(k*4);return X.forEach((nt,wt)=>{for(let gt=0;gt<3;gt++)et[nt*3+gt]=Z.fit[wt*3+gt];for(let gt=0;gt<4;gt++)ut[nt*4+gt]=Z.fn[wt*4+gt]}),{fit:et,fn:ut}},E=i.h.err,x=["bike","rider",...r.map(v=>"kit_"+v)],b={};for(let v of x){let A=i.h[v],C=b[v]={},D=[["pos",4,!1],["nrm",4,!0],["col",4,!0],["uv",2,!1]];if(A.ji){D.push(["ji",4,!1],["wt",4,!0]);let U=p(A);C.fit=new Yt(U.fit,3),C.fn=new Yt(U.fn,4,!0)}for(let[U,N,k]of D)C[U==="uv"?"uv0":U]=new Yt(i.get(A[U]),N,k)}let T={},S={};for(let v of x){let A=i.h[v],C=v!=="rider",D={...C?y:m,uSc:{value:A.sc}};T[v]=Pe({uniforms:D,defines:{GANG:1},vertexShader:(C?Bf:Hf)(0),fragmentShader:C?sh(t):Qx,side:Qt}),S[v]=new ke({side:Qt,uniforms:{...Bt,...D},vertexShader:(C?Bf:Hf)(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"})}for(let v=0;v<E.length;v++){let A=new $e(new Float32Array(ua),1);A.setUsage(Mn);let C=[],D=[];for(let U of x){let N=i.h[U],k=U[0]==="k",G=k?new $e(new Float32Array(ua),1):A;G.setUsage(Mn);let F=new _n;for(let at in b[U])F.setAttribute(at,b[U][at]);N.cl&&F.setAttribute("col",new Yt(i.get(N.cl[v]),4,!0)),F.setAttribute("position",F.attributes.pos),F.setAttribute("iR",G),F.setIndex(new Yt(i.get(N.lo[v]),1)),F.instanceCount=0;let X=[],K=(at,At)=>{let Nt=new ee(F,at);Nt.frustumCulled=!1,Nt.matrixAutoUpdate=!1,At.add(Nt),(k?X:C).push(Nt)};K(T[U],h),v&&K(S[U],f),k&&D.push({iR:G,ms:X,n:0})}g.push({iR:A,ms:C,kt:D,n:0})}return{group:h,sh:f,look:v=>({sd:Ts(v.shirt[0]),sl:Ts(v.shirt[1]),st:v.shirt[2]||0,j:Ts(v.jeans),h:Ts(v.helmet),x:Ts(v.accent),p:Ts(v.paint),p2:Ts(v.paint2),k:v.skin||1,kit:Math.max(0,r.indexOf(v.kit)),bk:v.bulk||0}),write:(v,A)=>{v.slice(0,ua).forEach((C,D)=>{C.row=D;let U=D*hh*4,N=X=>{let K=X.elements;for(let at=0;at<3;at++)a[U++]=K[at],a[U++]=K[4+at],a[U++]=K[8+at],a[U++]=K[12+at]};for(let X of C.P)N(X);for(let X of C.R.pal)N(X);let k=C.col,G=jx(C.b.v/45),F=(X,K)=>{a[U++]=X[0],a[U++]=X[1],a[U++]=X[2],a[U++]=K};F(k.sd,k.k),F(k.sl,C.b.brk),F(k.j,k.st),F(k.h,(k.bk||0)*.45),F(k.x,Math.max(C.flat||0,.55)),F(k.p,k.pl||0),F(k.p2,0),a[U++]=(A+D*2.7)*(9+13*G),a[U++]=G}),o.needsUpdate=!0},fill:(v,A)=>{for(let C of g){C.n=0;for(let D of C.kt)D.n=0}for(let C of v){if(C.off||C.ds>420||C.row===void 0)continue;let D=A(C);if(D<0)continue;let U=g[D];U.iR.array[U.n++]=C.row;let N=U.kt[C.col.kit];N&&(N.iR.array[N.n++]=C.row)}for(let C of g){C.iR.needsUpdate=!0;for(let D of C.ms)D.geometry.instanceCount=C.n,D.visible=C.n>0;for(let D of C.kt){D.n&&(D.iR.needsUpdate=!0);for(let U of D.ms)U.geometry.instanceCount=D.n,U.visible=D.n>0}}},e:E}}var jx=i=>i<0?0:i>1?1:i;var qf=90,uh=1152,fh=["ravi","mani","devi","anu","kiran"],Do=i=>{let t=new se(i);return[t.r,t.g,t.b]},Xf=(i,t,e)=>i<t?t:i>e?e:i,Yf=i=>`attribute vec4 iA,iB,iC,iD; attribute vec2 uv0; attribute vec4 mt; uniform highp sampler2D tV,tK; uniform float uUs,uTime; float hz(vec3 q){ return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453); } ${i?"":He+Ve+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec3 vT; flat varying vec4 vC,vD; flat varying float vSk; flat varying int vM;"}
 void main(){ int v=gl_VertexID; ivec2 b=ivec2((v%128)*9,v/128+int(iB.x+.5)); int f0=int(iB.y)%32,f1=(f0+1)%32,r=int(iB.z+.5); float u=fract(iB.y);
  vec4 a=mix(texelFetch(tK,ivec2(0,r+f0),0),texelFetch(tK,ivec2(0,r+f1),0),u),e=mix(texelFetch(tK,ivec2(1,r+f0),0),texelFetch(tK,ivec2(1,r+f1),0),u),c=mix(texelFetch(tK,ivec2(2,r+f0),0),texelFetch(tK,ivec2(2,r+f1),0),u);
  vec4 t0=texelFetch(tV,b,0),t1=texelFetch(tV,b+ivec2(1,0),0),t2=texelFetch(tV,b+ivec2(2,0),0),t3=texelFetch(tV,b+ivec2(3,0),0),t4=texelFetch(tV,b+ivec2(4,0),0),t5=texelFetch(tV,b+ivec2(5,0),0),t6=texelFetch(tV,b+ivec2(6,0),0),t7=texelFetch(tV,b+ivec2(7,0),0),t8=texelFetch(tV,b+ivec2(8,0),0);
  vec3 p=t0.xyz+t1.xyz*a.x+t2.xyz*a.y+t3.xyz*a.z+t4.xyz*a.w+t5.xyz*e.x+t6.xyz*e.y+t7.xyz*e.z+t8.xyz*e.w; p*=mod(iB.w,10.); { int hm=int(mt.x+.5); if((hm==9||hm==10)&&mod(iB.w,100.)<9.) p=vec3(0.,1.2,0.); if(hm==4){ vec3 q=floor(p*vec3(70.,45.,70.)); p+=normalize(p-vec3(0.,1.52,-.02)+1e-4)*(.004+.011*hz(q)); } } mat3 T=mat3(1.); if(iB.w>90.){ // nobody stands still: weight goes from foot to foot, shoulders turn, heads look round
   float ph=iC.w*61.,t=uTime*.24+ph,y=p.y,si=sin(t*1.7)+.5*sin(t*2.9+1.),an=.20*sin(t*1.3+2.)*smoothstep(.72,1.35,y)+.95*sin(t*2.1)*sin(t*1.37+.6)*smoothstep(1.36,1.46,y); float ca=cos(an),sa=sin(an); T=mat3(ca,0.,-sa,0.,1.,0.,sa,0.,ca); p=T*p; p.x+=.030*si*smoothstep(0.,1.,y); p.z+=.012*sin(t*2.3+ph)*smoothstep(.2,1.4,y); p.y-=.004*si*si*smoothstep(.3,.9,y); } float C=cos(iA.w),S=sin(iA.w),cr=cos(iD.w),sr=sin(iD.w); mat3 Y=mat3(C,0.,-S,0.,1.,0.,S,0.,C)*mat3(cr,sr,0.,-sr,cr,0.,0.,0.,1.); vec3 w=Y*p+iA.xyz;
  ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vec3 n=T*(vec3(t0.w,t1.w,t2.w)+vec3(t3.w,t4.w,t5.w)*c.x+vec3(t6.w,t7.w,t8.w)*c.y); vO=p; vP=w; vN=Y*n; vU=uv0*uUs; vT=mt.yzw/255.; vT*=vT; vM=int(mt.x+.5); vC=iC; vD=iD; vSk=fract(iC.w*7.13); vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,t1=`${Ce} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec3 vT; flat varying vec4 vC,vD; flat varying float vSk; flat varying int vM; ${Ke}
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
  gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`,No=["#f2efe6","#7fa6c9","#c9d6b8","#d9a441","#b5482f","#4f7a5a","#8c8fae","#e6c9a8","#2f4f73","#d8d2e6","#a83e52","#e2dcc8"],Zf=["#2b2f38","#4a3f35","#6b6457","#28384a","#1d1f22","#5a5f66"],dh=["#b3123f","#e0671a","#0c6b5e","#5a1f86","#d99a12","#124f8c","#a81a6b","#2f7a34","#c43a2c"],e1=["#e8b22a","#1f5c4a","#7a1236","#273a7a","#efe6d0","#c2410c"],n1=["#f4f1e6","#efe8d2","#3b6ea8","#8a2d2d","#4c7a4c"];function i1(i,t,e,n,s){let r=t*7177+Gt.k.length*131+17,a=()=>(r=r*16807%2147483647)/2147483647,o=E=>E[a()*E.length|0],c=[],l=i.Z5[n].obs,u=Gt.r.lim(e+1);for(let E=0;E<4;E++)a();let d=(E,x,b)=>{let T=(E%240+240)%240;for(let S of l){let _=Math.min(Math.abs(S.s-T),240-Math.abs(S.s-T));if(_<S.R+b&&Math.hypot(_,S.x-x)<Math.max(S.a,S.b)+b+.1)return!1}return!0},h=(E,x,b,T,S,_={})=>{let M=E==="devi"||E==="anu";c.push({who:E,clip:x,s:b,x:T,yaw:S,ph:a()*32,k:M?a():a()*.5,sz:.955+a()*.085,c1:Do(o(E==="devi"?e1:E==="anu"?dh.concat(No):No)),c2:Do(o(E==="mani"?n1:M?dh:Zf)),..._})},f=["ravi","mani","kiran"],g=["ravi","mani","devi","anu","kiran","ravi","devi"],y={ravi:["talk","hips"],mani:["back"],devi:["talk"],anu:["phone"],kiran:["phone"]},m=E=>E<0?-Math.PI/2:Math.PI/2,p={0:[30,15],1:[6,5],2:[1,2],3:[2,2],4:[34,30]}[n];for(let E of[-1,1]){let x=p[E<0?0:1],b=n===3||n===2?6.05:6.35,T=(E<0?-u[0]:u[1])-.42;if(!(T<b))for(let S=0;S<x;S++){let _=a();for(let M=0;M<40;M++){let w=e+(S+a())/x*240,v=E*(b+a()*(T-b));if(_<.5){let A=o(g),C=Math.max(4.5,8+a()*14-M*.4),D=1;for(let U=0;U<=C;U+=1)if(!d(w+U,v,.42)){D=0;break}if(!D)continue;if(h(A,"walk",w,v,0,{len:C}),a()<.35&&d(w,v+E*.62,.4)){let U=c[c.length-1];h(o(g),"walk",w,v+E*.62*(Math.abs(v)+.7<T?1:-1),0,{len:C,ph:U.ph+9,tw:U})}}else if(_<.78){if(!d(w,v,.5)||!d(w+.95,v,.5))continue;let A=a()*.5-.25;h(o(g),0,w,v,A),h(o(g),0,w+.92,v+.1,Math.PI+A),a()<.4&&d(w+.4,v-E*.8,.4)&&h(o(g),0,w+.45,v+(Math.abs(v)+1.1<T?E*.82:-E*.8),Math.abs(v)+1.1<T?m(-E)+Math.PI*0:m(E))}else{if(!d(w,v,.45))continue;h(o(g),0,w,v,m(E)+a()*1.2-.6,{w:1})}break}}}for(let E of l)if(/^(stall|cart)/.test(E.k)){let x=E.x<0?-1:1,b=Math.abs(E.a*E.c)+Math.abs(E.b*E.n),T=E.x+x*(b+.34),S=e+E.s;if(Math.abs(T)<9.75&&h(o(["ravi","mani","devi","mani"]),0,S+a()*.6-.3,T,m(x)),a()<.6){let _=E.x-x*(b+.38);Math.abs(_)>6.1&&h(o(g),0,S+a()-.5,_,m(-x))}}if(s)for(let[E,x]of s)for(let b of[-1,1])for(let T=Math.max(E,e);T<Math.min(x,e+240);T+=.85+a()*1.1)for(let S=0;S<2;S++){if(a()<(S?.55:.2))continue;let _=b*(6.45+S*.75+a()*.35);Math.abs(_)>(b<0?-u[0]:u[1])-.3||!d(T,_,.35)||h(o(g),0,T+S*.4,_,m(b)+a()*.7-.35,{w:1,cr:1})}for(let E of c)E.clip||(E.clip=o(y[E.who]));return c}function $f(i){let t=i.h.f,e=32,n=new Se,s=new Se,r={};n.matrixAutoUpdate=s.matrixAutoUpdate=!1;let a=(d,h,f)=>{let g=new Pn(d,h,f,we,yn);return g.minFilter=g.magFilter=Fe,g.generateMipmaps=!1,g.needsUpdate=!0,g};for(let d of fh){let h=t[d],f=Math.ceil(h.n/128),g=new Float32Array(uh*f*h.c.length*4),y=new Float32Array(3*e*h.c.length*4),m={};h.c.forEach((S,_)=>{m[S.n]={row:_*f,k:_*e,sp:S.sp};let M=(v,A,C,D)=>{for(let U=0;U<h.n;U++){let N=((_*f+(U>>7))*uh+(U&127)*9)*4;if(D)for(let k=0;k<3;k++)g[N+(A+k)*4+3]=v[U*3+k]*C;else for(let k=0;k<3;k++)g[N+A*4+k]=v[U*3+k]*C}};M(i.get(S.m),0,S.ms/32767),S.s.forEach((v,A)=>{let C=i.get(v);M(C,A+1,1/(C instanceof Int16Array?32767:127))}),M(i.get(S.nm),0,1/127,1),S.ns.forEach((v,A)=>M(i.get(v),3+A*3,1/127,1));let w=i.get(S.co);for(let v=0;v<e;v++)for(let A=0;A<10;A++)y[(_*e+v)*12+A]=w[v*10+A]*S.cs[A]/32767});let p=new Yt(i.get(h.uv),2),E=new Yt(i.get(h.mt),4),x={tV:{value:a(g,uh,f*h.c.length)},tK:{value:a(y,3,e*h.c.length)},uUs:{value:h.us}},b=Pe({uniforms:x,vertexShader:Yf(0),fragmentShader:t1,side:Qt}),T=new ke({uniforms:{...Bt,...x},vertexShader:Yf(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",side:Qt});r[d]={clips:m,l:h.l.map((S,_)=>{let M=new _n,w={};M.setAttribute("uv0",p),M.setAttribute("mt",E),M.setAttribute("position",E);for(let C of["iA","iB","iC","iD"]){let D=w[C]=new $e(new Float32Array(qf*4),4);D.setUsage(Mn),M.setAttribute(C,D)}M.setIndex(new Yt(i.get(S.i),1)),M.instanceCount=0;let v=new ee(M,b),A=_?new ee(M,T):null;for(let C of[v,A])C&&(C.frustumCulled=!1,C.matrixAutoUpdate=!1);return n.add(v),A&&s.add(A),{g:M,ia:w,x:v,y:A,n:0}})}}let o=new Map,c="";return{group:n,sh:s,list:(d,h)=>{let f=Gt.r,g=Gt.k;g!==c&&(o.clear(),c=g);let y=d.cam.position.z,m=d.Z-y,p=[],E=Math.max(0,Math.floor((m-14)/240)),x=Math.min(f.cells-1,Math.floor((m+h)/240)),b=d.sim;for(let S=E;S<=x;S++){let _=o.get(S);_||o.set(S,_=i1(d,S,S*240,f.zone(S*240+1),[[f.start-34,f.start+62],[f.end-72,f.end+34]])),o.size>8&&o.delete(o.keys().next().value);for(let M of _){if(M.s-m>h||M.s-m<-36||d.q<1&&M.cr&&M.ph<15)continue;let w=M.s,v=M.x,A=M.yaw,C=0,D=r[M.who].clips[M.clip];if(M.len){let N=D.sp*M.sz,k=(d.t+M.ph*3)*N/M.len,G=k%2,F=M.tw||M,X=F===M?G:(d.t+F.ph*3)*N/M.len%2,K=F===M?G:X;w+=M.len*(K<1?K:2-K),A=K<1?0:Math.PI;let at=Math.min(K,Math.abs(K-1),2-K)*M.len;at<.3&&(A+=(K<.5||K>1.5?1:-1)*(1-at/.3)*1.55*(K<1&&K>.5||K>1.5?-1:1)),C=1}else if(M.w){let N=Math.atan2(v-b.y,b.s+3-w)-M.yaw;N-=Math.round(N/6.2832)*6.2832;let k=Xf(1.6-Math.abs(b.s-w)/40,0,1);M.hy=(M.hy||0)+(Xf(N,-.95,.95)*k-(M.hy||0))*.06,A+=M.hy}let U=w-b.s;if(Math.abs(b.y)>5.3&&Math.sign(b.y)===Math.sign(v)&&U>-3&&U<26?M.dg=Math.min(1,(M.dg||0)+.07):M.dg&&(M.dg=Math.max(0,M.dg-.01)),M.dg){let N=f.lim(w),k=v<0?N[0]-.1:N[1]+.15;v+=(k-v)*M.dg}p.push({p:M,who:M.who,cl:D,f:C?(d.t+M.ph)*32/1.08:d.t*32/4+M.ph,x:v,y:0,z:d.Z-w,yaw:A,sz:M.sz,roll:0,c1:M.c1,c2:M.c2,k:M.k,st:!C})}}for(let S of d.act){let _=s1[S.k];if(!(!_||S.y===void 0))for(let[M,w,v,A,C,D]of _){if(D&&S.ph%1>D)continue;let U=S.rd||={},N=U[w]||={k:S.ph*13.7%1*(M==="devi"?1:.5),a:No[(S.ph*97|0)%No.length],b:(M==="devi"?dh:Zf)[(S.ph*61|0)%6]},k=Math.cos(S.yaw),G=Math.sin(S.yaw);N.c1||=Do(N.a),N.c2||=Do(N.b),p.push({who:M,cl:r[M].clips[w],f:d.t*8+S.ph*9,x:S.x+k*v+G*C,y:S.y+A+(S.heave||0),z:S.z-G*v+k*C,yaw:S.yaw,sz:w==="drive"?.94:1,roll:S.roll||0,c1:N.c1,c2:N.c2,k:N.k,hat:w==="scoot"})}}let T=d.cam.position;for(let S of p)S.d=Math.hypot(S.x-T.x,S.z-T.z);return p},fill:(d,h)=>{for(let f of fh)for(let g of r[f].l)g.n=0;for(let f of d){let g=h(f);if(g<0)continue;let y=r[f.who].l[g],m=y.n;m>=qf||(y.n++,y.ia.iA.setXYZW(m,f.x,f.y,f.z,f.yaw),y.ia.iB.setXYZW(m,f.cl.row,(f.f%32+32)%32,f.cl.k,f.sz+(f.hat?10:0)+(f.st?100:0)),y.ia.iC.setXYZW(m,...f.c1,f.k),y.ia.iD.setXYZW(m,...f.c2,f.roll))}for(let f of fh)for(let g of r[f].l)if(g.g.instanceCount=g.n,g.x.visible=g.n>0,g.y&&(g.y.visible=g.n>0),g.n)for(let y in g.ia)g.ia[y].needsUpdate=!0},K:r,e:i.h.err}}var s1={scoot:[["kiran","scoot",0,.82,.22],["devi","ride",0,.86,.62,.4]],auto:[["ravi","drive",0,.78,-.22]]};var ph=420,r1=0,fa=1,da=2,Uo=3,ne=Math.random,Fo=(i,t,e)=>i<t?t:i>e?e:i,a1=`attribute vec2 q; attribute vec4 iA,iB,iC,iD; ${He} ${Ve} varying vec2 vQ; varying vec3 vP,vRel,vN; flat varying vec4 vC; flat varying float vK,vS;
 void main(){ vec3 w; vN=vec3(0.,1.,0.); if(iB.z<.5||iB.z>2.5){ vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),T=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float c=cos(iB.y),s=sin(iB.y); vec2 p=mat2(c,s,-s,c)*q*iA.w; w=iA.xyz+R*p.x+T*p.y; }
  else if(iB.z<1.5){ float a=iB.y,b=iD.x; vec3 X=vec3(cos(a),0.,sin(a)),Z=vec3(-sin(a),0.,cos(a)); vec3 Y=Z*cos(b)+vec3(0.,sin(b),0.); vN=normalize(cross(Y,X)); vec2 p=q*iA.w; w=iA.xyz+X*p.x*.42+Y*p.y+vec3(0.,p.x*p.x/iA.w*.5,0.); }
  else { vec3 d=iD.xyz; vec3 e=iA.xyz-cameraPosition; vec3 X=normalize(cross(d,e)+vec3(1e-4)); w=iA.xyz+d*q.y*.0085+X*q.x*iA.w; }
  vQ=q; vP=w; vC=iC; vK=iB.z; vS=iB.w; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,o1=`${Ce} varying vec2 vQ; varying vec3 vP,vRel,vN; flat varying vec4 vC; flat varying float vK,vS; ${Ke}
 float h1(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
 void main(){ float a; vec3 c; if(vK>3.5){ float r2=dot(vQ,vQ),k=max(0.,1.-r2); gl_FragColor=vec4(vC.rgb*(k*k*k*.9+exp(-r2*40.)*7.)*vC.a,0.); return; } if(vK>1.5&&vK<2.5){ float w=exp(-vQ.x*vQ.x*5.)*smoothstep(1.,.2,abs(vQ.y)); c=mix(vec3(1.,.36,.06),vec3(1.,.85,.55),vC.a)*9.*vC.a*w; gl_FragColor=vec4(c,0.); return; }
  if(vK>.5&&vK<1.5){ float w=sqrt(max(1.-vQ.y*vQ.y,0.))*(1.-.35*vQ.y); if(abs(vQ.x)>w) discard; vec3 V=-normalize(vRel),n=dot(vN,V)<0.?-vN:vN; float nl=dot(n,uSunD); vec3 b=vC.rgb*(1.-.35*smoothstep(.10,.0,abs(vQ.x)))*(.8+.4*ns(vQ*3.+vS*9.)); float S=sunAt(vP+vec3(0.,.04,0.)); c=b*(irr(vP,n)+uSunE*S*(max(nl,0.)+.35*max(-nl,0.))); gl_FragColor=vec4(fogged(c,vRel,vP.y)*vC.a,vC.a); return; }
  float r=length(vQ),n=ns(vQ*1.7+vS*31.)*.6+ns(vQ*3.9+vS*17.)*.4; a=smoothstep(1.,.15,r+(n-.5)*.75)*vC.a; if(a<.003) discard; a*=smoothstep(-.16,.02,vP.y)*.7+.3; float S=sunAt(vP); vec3 V=normalize(vRel); float ph=.6+1.6*pow(max(dot(V,uSunD),0.),6.); c=vC.rgb*(irr(vP,vec3(0.,1.,0.))*.85+uSunE*S*.55*ph)+vC.rgb*tailL(vP,-V)*.6; gl_FragColor=vec4(fogged(c,vRel,vP.y)*a,a); }`,zo={0:["#c2247c","#8f7a1e","#5f6b22","#d9b54a","#ece6d4"],1:["#7a6a24","#5d6a20","#94803a"],2:["#8c5a24","#6f7a2a","#a4713a"],3:["#d8d2c0"],4:["#e8a01c","#d9541c","#c2247c","#ece6d4","#e8c81c"]},c1=i=>{let t=new se(i);return[t.r,t.g,t.b]};for(let i in zo)zo[i]=zo[i].map(c1);function Kf(){let i=new _n,t={};i.setAttribute("q",new Ne([-1,-1,1,-1,1,1,-1,1],2)),i.setAttribute("position",i.attributes.q),i.setIndex([0,1,2,0,2,3]);for(let h of["iA","iB","iC","iD"])t[h]=new $e(new Float32Array(ph*4),4),t[h].setUsage(Mn),i.setAttribute(h,t[h]);i.instanceCount=0,i.boundingSphere=new ki(new V,1e6);let e=new ee(i,Pe({vertexShader:a1,fragmentShader:o1,transparent:!0,depthWrite:!1,side:Qt,blending:$n,blendSrc:bn,blendDst:Rn}));e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.renderOrder=9;let n=[],s=new Map,r=0,a="",o=h=>{if(n.length>=ph){let f=n.findIndex(g=>g.k!==fa);if(f<0)return;n.splice(f,1)}n.push({t:0,r:ne()*6.28,vr:0,sd:ne(),vx:0,vy:0,vs:0,gr:0,b:0,vb:0,...h})},c=(h,f,g,y,m,p,E,x,b)=>{for(let T=0;T<p;T++)o({k:r1,s:h+(ne()-.5)*.3,x:f+(ne()-.5)*.25,y:g+ne()*.1,vs:y*(.25+ne()*.3),vx:(ne()-.5)*1.2,vy:.3+ne()*.8,z:E*(.7+ne()*.6),gr:1.3,c:m,a:x,life:b*(.7+ne()*.6),vr:(ne()-.5)*1.5})},l=(h,f)=>{let g=h.sim,y=Gt.r;Gt.k!==a&&(a=Gt.k,n.length=0,r=0),f=Math.min(f,.05);let m=!!h.H.pre,p=h.Z-h.cam.position.z;(r<p||r>p+400)&&(r=p-5);let E=p+(h.q<1?45:80);for(;r<E;){r+=.7+ne()*2.4;let S=y.zone(r),_=zo[S];if(S===3&&ne()<.7)continue;let M=ne()<.55,w=M?(ne()<.5?-1:1)*(4.4+ne()*1.25):(ne()-.5)*10;o({k:fa,s:r,x:w,y:-.137,z:.05+ne()*.06,c:_[ne()*_.length|0],a:1,life:1e9,rest:1,b:ne()*.25})}let x=[];for(let S of[h.me,...h.gangL])!S.off&&S.b&&x.push(S);for(let S of x){let _=S.b,M=_.s-p;if(M>110||M<-8)continue;let w=u(M),v=s.get(S)||0;if(_.down){let F=S.who&&S.wk?1:0,X=_.down,K=Math.max(0,X.vs??20)*Math.exp(-X.t*1.4);if(F&&K>3&&X.t<2.2){v+=f*K*1.6*w;let at=h.Z-S.pos.z;for(;v>1;)if(v--,ne()<.45)for(let At=0;At<2;At++)o({k:da,s:at+(ne()-.5),x:S.pos.x+(ne()-.5)*.5,y:-.1,vs:K*(.5+ne()*.5),vx:(ne()-.5)*5,vy:1+ne()*3,z:.006,life:.25+ne()*.35,a:1,c:[1,1,1]});else c(at,S.pos.x,-.08,K*.4,m?[.42,.41,.39]:[.24,.22,.22],1,.16,.22,.9)}s.set(S,v);continue}let A=_.v,C=Math.abs(_.y)>5.6&&(y.zone(_.s)===1||y.zone(_.s)===2)?1:0,D=Fo((Math.abs(_.beta)-.07)*6,0,1)+Fo((_.lock||0)*(A>6?1:0),0,1),U=m?0:d(6,34,A)*.9,N=A<3||_.air?0:C*A*1.1+D*26+U*16+(Math.abs(_.y)>5.6?A*.25:0);v+=N*f*w;let k=_.s-.72,G=0;for(;v>1&&G++<6;)v--,C?c(k,_.y,-.1,A*.7,y.zone(_.s)===2?[.42,.23,.13]:[.44,.35,.24],1,.2,.34,1.1):D>.15&&ne()<D?c(k,_.y,-.1,A*.5,m?[.55,.55,.57]:[.34,.34,.36],1,.15,.22,.9):U&&o({k:Uo,s:k,x:_.y+(ne()-.5)*.12,y:-.1,vs:A*(.55+ne()*.25),vx:(ne()-.5)*1.3,vy:.8+ne()*1.6,z:.07+ne()*.07,gr:1.1,c:[.3,.31,.34],a:.1*U,life:.35+ne()*.3});s.set(S,v>6?0:v)}let b=x.filter(S=>!S.b.down&&S.b.v>7).map(S=>[S.b.s,S.b.y,S.b.v]);for(let S of h.act)S.s!==void 0&&Math.abs(S.vs)>5&&b.push([S.s,S.x,S.vs,S.hw]);for(let S=n.length-1;S>=0;S--){let _=n[S];if(_.t+=f,_.t>_.life||_.s<p-4){n.splice(S,1);continue}if(_.k===fa){for(let[M,w,v,A]of b){let C=(M-_.s)*Math.sign(v),D=_.x-w;if(C>-.4&&C<2.4&&Math.abs(D)<1.5+(A||0)&&_.kt!==M){let U=(1-Math.abs(D)/(1.7+(A||0)))*Math.min(1,Math.abs(v)/40);U>.06&&(_.rest||_.y<.4)&&(_.rest=0,_.vy=U*(1.6+ne()*3.2),_.vx+=Math.sign(D||ne()-.5)*U*(1+ne()*2.4),_.vs+=v*U*(.16+ne()*.22),_.vb=(ne()-.5)*26,_.vr=(ne()-.5)*14)}}if(!_.rest){let M=Math.exp(-2.4*f);_.vx=_.vx*M+Math.sin(_.t*7+_.sd*20)*f*5,_.vs*=M,_.vy=_.vy*Math.exp(-1.6*f)-3.4*f,_.y+=_.vy*f,_.b+=_.vb*f,_.r+=_.vr*f,_.y<-.137&&(_.y=-.137,_.vy=0,_.vb=0,_.vr=0,_.b=_.sd*.25,_.vx*=.8,_.vs*=.8,Math.abs(_.vs)+Math.abs(_.vx)<.3&&(_.rest=1,_.vs=_.vx=0))}}else if(_.k===da)_.vy-=9.8*f,_.y<-.14&&_.vy<0&&(_.vy*=-.4,_.vs*=.7),_.y+=_.vy*f;else{let M=Math.exp(-(_.k===Uo?2.6:1.9)*f);_.vs*=M,_.vx*=M,_.vy=_.vy*M-(_.k===Uo?2.2:0)*f,_.y+=_.vy*f,_.z+=_.gr*f*(_.k===Uo?.7:1),_.r+=_.vr*f}_.s+=_.vs*f,_.x+=_.vx*f}let T=0;for(let S of n){let _=S.t/S.life,M=S.k===fa?1:S.k===da?1-_:S.a*Math.min(1,_*9)*(1-_)*(1-_);t.iA.setXYZW(T,S.x,S.y,h.Z-S.s,S.k===fa||S.k===da?S.z:Math.min(S.z,2.2)),t.iB.setXYZW(T,0,S.r,S.k,S.sd),t.iC.setXYZW(T,...S.c,M),t.iD.setXYZW(T,S.k===da?S.vx:S.b,S.vy,-S.vs,0),T++}for(let S of h.gangL)if(S.cop&&!S.off){let _=Math.abs(h.Z-S.pos.z-p),M=h.t*2.3%1,w=S.b,v=w.down?.5:1;if(_>700)continue;for(let A of[-1,1]){let C=(M+(A>0?.5:0))%1,D=C<.12||C>.2&&C<.34?1:.05;for(let[U,N]of[[.62,1.02],[-.95,1]]){if(T>=ph)break;let k=N,G=S.pos.x+A*.2*Math.cos(w.lean||0)+Math.sin(w.lean||0)*k*.9;t.iA.setXYZW(T,G,(w.down?.25:k*Math.cos(w.lean||0))+(S.pos.y||0),S.pos.z-U,.3+_*.011),t.iB.setXYZW(T,0,0,4,0),t.iC.setXYZW(T,...A<0?[1,.06,.04]:[.06,.18,1],D*v*(m?3.2:1.3)),t.iD.setXYZW(T,0,0,0,0),T++}}}i.instanceCount=T,e.visible=T>0;for(let S in t)t[S].needsUpdate=!0},u=h=>Fo(1.4-h/80,.15,1),d=(h,f,g)=>(g=Fo((g-h)/(f-h),0,1),g*g*(3-2*g));return{mesh:e,step:l,L:n}}var Oo=["paint","paint2","black","rubber","chrome","steel","glass","head","tail","ind","cloth","sign","canvas","dark","inside","cargo","lamp","rim"],Jf=24,mh={paint:[1,1,1,.42,0,1],paint2:[1,1,1,.42,0,1],black:[.018,.018,.019,.55,0,0],rubber:[.013,.013,.013,.82,0,0],chrome:[.72,.71,.69,.16,1,0],steel:[.36,.35,.34,.42,1,0],glass:[.01,.012,.012,.04,0,0],head:[.9,.9,.88,.12,.6,1],tail:[.38,.012,.01,.16,0,1],ind:[.62,.2,.015,.18,0,1],cloth:[1,1,1,.88,0,0],sign:[1,1,1,.5,0,.5],canvas:[.03,.031,.034,.62,0,0],dark:[.008,.008,.008,.9,0,0],inside:[1,1,1,.7,0,0],cargo:[1,1,1,.8,0,0],lamp:[1,.85,.6,.4,0,0],rim:[.46,.46,.47,.34,1,0]},gh=i=>`attribute vec4 pos,nrm,col,iA,iB,iC,iD; attribute vec2 uv0; uniform float uSc; uniform vec3 uW[8]; ${i?"":He+Ve+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2;"}
 void main(){ int id=int(pos.w+.5),m=id%32,g=id/32; vec3 p=pos.xyz*uSc,n=nrm.xyz; if(g>0&&g<9){ vec3 w=uW[g-1]; float a=-iB.y*.29/w.z,c=cos(a),s=sin(a); mat3 R=mat3(1.,0.,0.,0.,c,s,0.,-s,c); if(w.y>0.){ float q=-iB.x,cc=cos(q),ss=sin(q); R=mat3(cc,0.,-ss,0.,1.,0.,ss,0.,cc)*R; } p=R*p+vec3(w.x,w.z,-w.y); n=R*n; } else { vec3 o=vec3(0.,.42,0.); vec3 q=p-o; float cp=cos(iB.w),sp=sin(iB.w),cr=cos(iC.w),sr=sin(iC.w); mat3 R=mat3(1.,0.,0.,0.,cp,sp,0.,-sp,cp)*mat3(cr,sr,0.,-sr,cr,0.,0.,0.,1.); p=R*q+o; p.y+=iD.w; n=R*n; }
  float c=cos(iA.w),s=sin(iA.w); mat3 Y=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=Y*p+iA.xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=pos.xyz*uSc; vP=w; vN=Y*n; vU=uv0; vC=col; vI=iB; vT=iC; vT2=iD.xyz; vM=m; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,Qf=`${Ce} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2; uniform vec4 uC[${Oo.length}]; uniform vec2 uQ[${Oo.length}]; uniform sampler2D tAt; ${Ke}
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
  gl_FragColor=vec4(fogged(c+em,vRel,vP.y),1.); }`;function jf(i,t){let e={uC:{value:Oo.map(o=>new te(...mh[o].slice(0,4)))},uQ:{value:Oo.map(o=>new Xt(mh[o][4],mh[o][5]))},tAt:{value:t}},n={},s=new Se,r=new Se;s.matrixAutoUpdate=r.matrixAutoUpdate=!1;for(let o in i.h.v){let c=i.h.v[o],l=Array.from({length:8},(g,y)=>new V(...c.w[y]||[0,0,1])),u=n[o]={l:[],w:c.w},d=c,h={pos:[d.pos,4,!1],nrm:[d.nrm,4,!0],uv0:[d.uv,2,!0],col:[d.col,4,!0]},f={};for(let g in h)f[g]=new Yt(i.get(h[g][0]),h[g][1],h[g][2]);c.lo.forEach((g,y)=>{let m={},p=new Yt(i.get(c.cl[y]),4,!0);for(let _ of["iA","iB","iC","iD"])m[_]=new $e(new Float32Array(Jf*4),4),m[_].setUsage(Mn);let E=_=>{let M=i.get(_);if(!M.length)return null;let w=new _n;for(let v in f)w.setAttribute(v,f[v]);w.setAttribute("col",p),w.setAttribute("position",f.pos);for(let v in m)w.setAttribute(v,m[v]);return w.setIndex(new Yt(M,1)),w.instanceCount=0,w},x={...e,uSc:{value:d.sc},uW:{value:l}},b={ia:m,n:0,ms:[]},T=(_,M,w,v)=>{if(!_)return;let A=new ee(_,M);A.frustumCulled=!1,A.matrixAutoUpdate=!1,A.renderOrder=w,v.add(A),b.ms.push(A)},S=E(g);T(S,Pe({uniforms:x,vertexShader:gh(0),fragmentShader:Qf,side:Qt}),0,s),T(y<3?E(d.glass):null,Pe({uniforms:x,defines:{GLASS:1},vertexShader:gh(0),fragmentShader:Qf,side:Qt,transparent:!0,depthWrite:!1,blending:$n,blendSrc:bn,blendDst:Rn}),6,s),y>0&&T(S,new ke({uniforms:{...Bt,...x},vertexShader:gh(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",side:Qt}),0,r),u.l.push(b)})}return{group:s,sh:r,kinds:n,fill:(o,c)=>{for(let l in n)for(let u of n[l].l)u.n=0;for(let l of o){let u=n[l.k];if(!u)continue;let d=c(l);if(d<0)continue;let h=u.l[Math.min(d,u.l.length-1)],f=h.n;if(f>=Jf)continue;h.n++;let g=h.ia;g.iA.setXYZW(f,l.x,l.y,l.z,l.yaw),g.iB.setXYZW(f,l.steer||0,l.spin||0,(l.lamp?2:0)+(l.brk?.999:0),l.pitch||0),g.iC.setXYZW(f,...l.c,l.roll||0),g.iD.setXYZW(f,...l.c2||l.c,l.heave||0)}for(let l in n)for(let u of n[l].l){for(let d of u.ms)d.geometry.instanceCount=u.n,d.visible=u.n>0;if(u.n)for(let d in u.ia)u.ia[d].needsUpdate=!0}},e:i.h.err}}var Tr=i=>(globalThis.__load||(async t=>new Uint8Array(await(await fetch(t)).arrayBuffer())))(i),As=[{px:.95,tol:2.4,far:340,cars:260,folk:120,sh:1024,me:2,mir:.4},{px:1.15,tol:1.9,far:440,cars:340,folk:170,sh:1536,me:1,mir:.5},{px:1.35,tol:1.5,far:560,cars:460,folk:220,sh:2048,me:1,mir:.5},{px:1.75,tol:1.35,far:640,cars:560,folk:260,sh:2048,me:1,mir:.5}],pa=(i,t)=>{let e=0;for(;e+1<i.length&&i[e+1]<=t;)e++;return e},Ar=[{n:"Road view",roll:.07,lag:.012},{n:"Low view",roll:.24,lag:.02},{n:"Rider's eye",roll:.55,lag:0}];var l1={kerb:.7,wall:.7,guard:.7,truss:1,lamp:1,pole:1,rk0:1,rk1:1,rk2:1,can0:.8,can1:.8,can2:.8,grass:.3,shrub:.4,start:900,finish:900,tower:1500,bhead:900},h1={truss:26,rk0:22,rk1:22,rk2:22,can0:12,can1:12,can2:12,tower:30,start:8,finish:8},Ho=class{constructor(t,e){let n=this.r=new fo({canvas:t,context:e,antialias:!1,powerPreference:"high-performance",stencil:!1});n.outputColorSpace=Qi,n.toneMapping=pi,n.autoClear=!1,n.sortObjects=!0,n.debug.checkShaderErrors=!!globalThis.__SHADERLOG,n.info.autoReset=!1,this.scene=new Ji,this.scene.matrixWorldAutoUpdate=!1,this.cam=new vn(60,1.7,.08,6e3),this.post=new Co(n),this.q=3,this.sim=new ts,this.t=0,this.gangL=[],this.play=null,this.cs={d:.9,roll:0,fov:58,lag:0,y:0,ps:0,j:0},this.fade=0,this.Z=0,this.mode="ride",this.view=0}get pos(){return this.me.pos}get com(){return this.me.com}get who(){return this.me.who}get wk(){return this.me.wk}set look(t){this.me.look=t}async build(t=()=>{},e="day"){let n=async _=>new vr(await yo(await Tr(_+".gz"))),s=async _=>xr(await Tr(_),0,0,this.half&&!/road_m|asphalt/.test(_)?.5:1);t(.02);let[r,a,o,c,l,u,d]=await Promise.all(["town","env","bike","rider","cast","folk","palms"].map(n));t(.35);let h=["plaster","concrete","brick","tiles","wood","metalpaint","rust","fabric"];this.pe=a;let[f,g,y]=await Promise.all([Promise.all(h.map(_=>s(`t_${_}_c.webp`))),Promise.all(h.map(_=>s(`t_${_}_n.webp`))),Promise.all(["t_grime.webp","t_signs.webp","t_asphalt_c.webp","t_asphalt_n.webp","t_asphalt_h.webp","t_road_m.webp"].map(_=>s(_))),this.light(e)]),m=a.h;t(.6);let p=this.lit,E={c:Fi(f,{srgb:!0}),n:Fi(g),lm:p.lm,gr:Jn(y[0]),sg:Jn(y[1],{srgb:!0}),ac:Jn(y[2],{srgb:!0,an:16}),an:Jn(y[3],{an:16}),ah:Jn(y[4],{an:16}),rm:Jn(y[5],{an:16}),gl:p.gl,gs:p.gs};t(.7),this.tw=_f(r,E),this.gr=Mf(E),this.sea=Sf(),this.en=wf(E),this.scene.add(this.en),this.sky=Ef(),this.sky.material.uniforms.tSkyD.value=p.sd,this.pl=Tf(d);for(let _ of[this.tw.group,this.gr,this.sea,this.sky,this.pl.group])this.scene.add(_);t(.8),this.cars=jf(l,Jn(await s("v_atlas.webp"),{srgb:!0})),this.scene.add(this.cars.group),this.dy=new Ji,this.dy.matrixWorldAutoUpdate=!1,this.dy.add(this.cars.sh),this.fk=$f(u),this.scene.add(this.fk.group),this.dy.add(this.fk.sh),this.fkL=[],this.air=Kf(),this.scene.add(this.air.mesh),this.dc=new fr(...this.H.sh,1,200),this.act=[],this.wr=m.layout.map((_,M)=>{let w=_.inst.filter(N=>N.n==="pole").map(N=>N.p).sort((N,k)=>N[0]-k[0]);if(!w.length)return null;let v=[],A=(N,k,G,F)=>{let X=[];for(let K=0;K<=F;K++){let at=K/F;X.push([Ht(N[0],k[0],at),Ht(N[1],k[1],at)-G*4*at*(1-at),Ht(N[2],k[2],at)])}v.push(X)},C=5,D=()=>(C=C*16807%2147483647)/2147483647;w.forEach((N,k)=>{let G=w[(k+1)%w.length],F=G[0]+(k===w.length-1?240:0);for(let[X,K]of[[-.95,9.05],[-.35,9.05],[.45,9.05],[.95,9.05],[-.95,8.25],[.95,8.25]])A([-(N[1]+X*.3)-10,K,-N[0]],[-(G[1]+X*.3)-10,K,-F],1.1+D()*.4,18);if(M===0||M===4)for(let X=0;X<5;X++)A([-N[1]-10,7.2+.05*X,-N[0]],[-9.9,4.3+D()*3,-(N[0]+D()*18-9)],.35,10)});let U=Af(v);return this.scene.add(U),U});let x=async(_,M)=>Jn(await xr(o.raw(_)),M),b=o.h.tex;this.bk=If(o,{heat:await x(b.mk_heat_col,{srgb:!0}),leather:await x(b.mk_leather_nor),screen:await x(b.mk_screen_col,{srgb:!0}),plate:Jn(await s("plates.webp"),{srgb:!0,clamp:!0}),tyre:await x(b.mk_tyre_nor)}),t(.88);let T={};await Promise.all(Object.keys(c.h.mesh).map(async _=>{let[M,w,v]=await Promise.all(["b","n","o"].map(C=>s(`r_${_}_${C}.webp`))),A=(C,D)=>{let U=Jn(C,D);return U.flipY=!1,U};T[_]={b:A(M,{srgb:!0}),n:A(w),o:A(v)}})),this.rd=await Lf(c,T),this.actor=new Se,this.actor.add(this.bk.g,this.rd.g),this.scene.add(this.actor),this.shs=new Ji,this.shs.add(this.bk.sh,this.rd.sh),this.shs.matrixWorldAutoUpdate=!1,this.sc=new fr(-1.35,1.35,1.1,-1.1,.1,14),this.Z5=m.layout.map((_,M)=>({items:_.inst.map(w=>({n:w.n,x:-w.p[1]-10,y:w.p[2],z:-w.p[0],r:Math.PI/2+w.r,s:w.s,b:w.n[0]==="b"&&w.n.length===2,zone:M})),pals:_.palms.map(([w,v,A,C,D,U])=>({v:w%3,x:-A-10,y:C,z:-v,r:D,s:U}))}));for(let _ of this.Z5)_.items.sort((M,w)=>w.z-M.z),_.pals.sort((M,w)=>w.z-M.z);this.solid(r),this.setRoute();let S=["body","steer","forkLow","wheelF","wheelR","swing","chain"];this.at=S.map(_=>this.bk.parts[_].at),this.me=new ha(this,this.sim,this.rd,S.map(_=>this.bk.parts[_].m),this.at),this.gang=await Wf(new vr(await yo(await Tr("gang.gz"))),o.h.mat,{heat:this.bk.uni.tHeat.value,leather:this.bk.uni.tLea.value,screen:this.bk.uni.tScr.value,plate:this.bk.uni.tPla.value,tyre:this.bk.uni.tTyr.value},_=>Tr(_),this.half?256:512),this.scene.add(this.gang.group),this.dy.add(this.gang.sh),this.setQ(this.q),t(.93)}async warm(t){let e=this.r,n=e.getContext(),s=[],r=this.post,a=()=>r.view(.06),o=()=>new Promise(h=>setTimeout(h,0)),c=async()=>{let h=null;try{h=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0)}catch{}if(n.flush(),!h)return o();for(let f=0;f<2e3&&(await o(),n.clientWaitSync(h,0,0)===n.TIMEOUT_EXPIRED);f++);n.deleteSync(h)};this.advance(.001,1),this.bends(),this.sharp(),this.scene.updateMatrixWorld(),this.shs.updateMatrixWorld();let l=[],u=[],d=[];for(let h of[this.scene,this.dy,this.shs])h.traverse(f=>{if(!f.isMesh){f.visible||(d.push(f),f.visible=!0);return}let g=f.geometry;s.push([f,f.visible,g,g.instanceCount]),f.visible=!0,g.isInstancedBufferGeometry&&(g.instanceCount=1),(h===this.scene?l:u).push(f)});try{try{if(e.extensions.has("KHR_parallel_shader_compile")){let b=T=>Promise.race([e.compileAsync(T,this.cam),new Promise(S=>setTimeout(S,15e3))]);await b(this.scene),await b(this.dy),await b(this.shs)}}catch{}let h=!this.H.pre,f=new Set,g=[this.gr,this.sea,this.air.mesh];this.actor.traverse(b=>{b.isMesh&&f.add(b)}),h&&(this.gr.material.uniforms.tRef.value=r.ref.texture);let y=b=>{if(a(),h){let T=g.map(S=>S.visible);for(let S of g)S.visible=!1;Bt.uMir.value=1,e.setRenderTarget(r.ref),e.clear(),this.swap(!0),e.render(this.scene,this.cam),this.swap(!1),Bt.uMir.value=0,g.forEach((S,_)=>{S.visible=T[_]})}e.setRenderTarget(r.main),e.clear(),e.render(this.scene,this.cam)};for(let b of l)b.visible=!1;let m=l.filter(b=>!f.has(b)),p=8;for(let b=0;b<m.length;b+=p){let T=m.slice(b,b+p);for(let S of T)S.visible=!0;y();for(let S of T)S.visible=!1;t?.(b/m.length),await c()}e.setRenderTarget(this.ds),e.clear(),e.render(this.dy,this.dc),await c();let E=this.bk.kitIds,x=this.bk.on;for(let b=0;b<Math.max(4,E.length);b++){this.bk.kit(E[b%E.length]),this.bk.lod(b%4),this.rd.lod(b%4);for(let T of f)T.visible=!0;for(let T of u)T.visible=!0;e.setRenderTarget(this.sh),e.clear(),e.render(this.shs,this.sc),y(),await c()}for(let b of f)b.visible=!1;this.bk.kit(this.worn||x),this.lv=-1,r.finish(this.cam,{lane:!0,t:0,exp:1,day:!0,blur:.1,rad:.02,sun:new Xt(.5,.5),sunOn:1},null),await c()}finally{for(let[h,f,g,y]of s)h.visible=f,y!==void 0&&(g.instanceCount=y);for(let h of d)h.visible=!1;r.first=!0,e.setRenderTarget(null),this.lean()}}lean(){let t=this.r.properties,e=new Set,n=a=>{a?.isTexture&&e.add(a)},s=a=>{for(let o in a)n(a[o]?.value)};s(Bt);for(let a of[this.scene,this.dy,this.shs])a.traverse(o=>{o.material?.uniforms&&s(o.material.uniforms)});let r=0;for(let a of e){let o=a.image,c=o?.data;if(!c?.byteLength||c.byteLength<4e6||a.keep)continue;let l=t.has(a)?t.get(a):0;!l||!l.__webglTexture||l.__version!==a.version||(r+=c.byteLength,a.source.data={data:null,width:o.width,height:o.height,depth:o.depth},a.mipmaps=[])}return r}async light(t){if(this.tod===t)return this.line;let e=yr[t]||yr.day,n=e.pre,s=this.ask=t,r=async b=>xr(await Tr(n+b),0,0,1),a=(b,T)=>Promise.all([...Array(T)].map((S,_)=>r(b+_+".webp"))),[o,c,l,u,d,h,f,g]=await Promise.all([n?Tr(n+"env.gz").then(yo).then(b=>new vr(b)):this.pe,a("lm",16),a("ls",16),a("lg",5),a("gs",5),a("zp",6),r("sky_d.webp"),r("zsun.webp")]);if(this.ask!==s)return;let y=o.h,m=(b,T,S,_,M,w)=>{let v=new Jr(b,T,S,_);return v.format=M,v.type=w,v.minFilter=v.magFilter=De,v.wrapS=mi,v.wrapT=v.wrapR=An,v.unpackAlignment=1,v.needsUpdate=!0,v},p=(b,T)=>{b.value?.dispose?.(),b.value=T};c.forEach((b,T)=>{for(let S=0;S<b.data.length;S+=4)b.data[S+3]=l[T].data[S]});{let b=new Pn(o.get(y.sky.d),y.sky.w,y.sky.h,we,Kn);b.wrapS=mi,b.minFilter=b.magFilter=De,b.needsUpdate=!0,p(Bt.tSky,b)}{let T=100,S=h.map((M,w)=>{let v=128>>w,A=new Uint8Array(v*v*T*4),C=M.width*4;for(let D=0;D<T;D++){let U=D%20*v*4,N=(D/20|0)*v;for(let k=0;k<v;k++)A.set(M.data.subarray((N+k)*C+U,(N+k)*C+U+v*4),(D*v+k)*v*4)}return A}),_=new Ni(S[0],128,128,T);_.format=we,_.type=Oe,_.minFilter=xn,_.magFilter=De,_.generateMipmaps=!0,_.needsUpdate=!0,_.onUpdate=()=>{let M=this.r.getContext();for(let w=1;w<6;w++)M.texSubImage3D(M.TEXTURE_2D_ARRAY,w,0,0,0,128>>w,128>>w,T,M.RGBA,M.UNSIGNED_BYTE,S[w]);M.texParameteri(M.TEXTURE_2D_ARRAY,M.TEXTURE_MAX_LEVEL,5)},p(Bt.tProbe,_)}["tShR","tShG","tShB"].forEach((b,T)=>p(Bt[b],m(o.get(y.sh[T]),40,4,10,we,Kn)));{let b=new Uint8Array(276480*5);for(let T=0;T<b.length;T++)b[T]=g.data[T*4];p(Bt.tSunV,m(b,960,72,20,mr,Oe))}let E=this.lit,x=this.lit={lm:Fi(c,{clamp:!0,an:4}),gl:Fi(u,{an:4}),gs:mf(d,{an:16}),sd:Jn(f,{an:1})};if(x.gl.wrapT=x.sd.wrapT=An,this.H=e,this.tod=t,vf(e),!!E){this.scene.traverse(b=>{b.material?.isShaderMaterial&&(b.material.needsUpdate=!0)});for(let b in E)E[b].dispose();this.tw.uni.tLm.value=x.lm,this.gr.material.uniforms.tGl.value=x.gl,this.gr.material.uniforms.tGs.value=x.gs,this.sky.material.uniforms.tSkyD.value=x.sd,[this.dc.left,this.dc.right,this.dc.top,this.dc.bottom]=e.sh,this.dc.updateProjectionMatrix(),this.setQ(this.q),this.post.first=!0,this.busy=(this.busy||0)+1,await(this.line=(this.line||Promise.resolve()).then(()=>this.warm()).finally(()=>{this.busy--}))}}solid(t){let e={cart:1,menu:1,chairs:1,bin:1,stall0:1,stall1:1,stall2:1},n={lamp:.13,pole:.16,roadsign:.07,bollard:.13},s=/^(kerb|wall|boat|manhole|drain|rk\d|guard|truss|can\d|grass|shrub)$/,r={};for(let a of this.Z5){let o=a.obs=[];for(let c of a.items){if(c.b||s.test(c.n)||Math.abs(c.x)>9.6)continue;let l=r[c.n]||=(()=>{let h=t.h.mesh[c.n],f=t.get(h.pos),g=9e9,y=-9e9,m=9e9,p=-9e9;for(let x=0;x<f.length;x+=4){let b=f[x]*h.sc+h.off[0],T=f[x+2]*h.sc+h.off[2];f[x+1]*h.sc+h.off[1]>1.6||(g=Math.min(g,b),y=Math.max(y,b),m=Math.min(m,T),p=Math.max(p,T))}let E=n[c.n];return E?[0,0,E,E]:[(g+y)/2,(m+p)/2,(y-g)/2*.94,(p-m)/2*.94]})(),u=Math.cos(c.r),d=Math.sin(c.r);o.push({k:c.n,x:c.x+u*l[0]+d*l[1],s:-(c.z-d*l[0]+u*l[1]),c:u,n:-d,a:l[2],b:l[3],R:Math.hypot(l[2],l[3])+.4,soft:e[c.n],h:n[c.n]?6:1.5})}for(let c of a.pals)Math.abs(c.x)<9.6&&c.y>-.5&&o.push({k:"palm",x:c.x,s:-c.z,c:1,n:0,a:.19*c.s,b:.19*c.s,R:.7,h:9});for(let c of o)c.s=(c.s%240+240)%240}}solids(t){return this.Z5[Gt.r.zone(t)].obs}setRoute(){let t=Gt.r,e=new Float32Array(2048*2*4);this.en.set(t);for(let c=0;c<2048;c++){let l=t.weights(c*8),u=c*4;e[u]=l[1],e[u+1]=l[2],e[u+2]=l[3],e[u+3]=l[4],e[8192+u]=t.height(c*8)}Bt.tRt.value?.dispose();let n=Bt.tRt.value=new Pn(e,2048,2,we,yn);n.minFilter=n.magFilter=Fe,n.needsUpdate=!0,this.one=[{n:"start",s:t.start,x:0,y:0,r:Math.PI/2},{n:"finish",s:t.end,x:0,y:0,r:Math.PI/2},{n:"tower",s:t.end+62,x:27,y:-1.2,r:Math.PI/2}];for(let c of t.S)c.z===3&&this.one.push({n:"bhead",s:c.a+1,x:0,y:0,r:Math.PI/2},{n:"bhead",s:c.b-1,x:0,y:0,r:Math.PI/2});this.sim.near=c=>this.solids(c);let s=[16,12,19,14,11,20,13,15];this.rows=[];let r=77,a=()=>(r=r*16807%2147483647)/2147483647,o=-1;for(let c=0;c<t.cells;c++){let l=[];if(t.zone(c*240+1)===0)for(let u=0;u<2;u++){let d=[0,1,2,3,4,5,6,7];for(let f=7;f>0;f--){let g=a()*(f+1)|0;[d[f],d[g]]=[d[g],d[f]]}d[0]===o&&d.push(d.shift()),o=d[7];let h=u*120;for(let f of d)l.push({n:"b"+f,x:-10,y:0,z:-h,r:Math.PI/2,s:1,b:1,zone:0,tint:a()*4|0}),h+=s[f]}this.rows.push(l)}this.one=this.one.map(c=>({...c,at:c.s,s:1}));for(let c of this.Z5[4].items)c.b&&(c.tint=a()*4|0)}setQ(t){this.q=t;let e=As[t].sh;if(this.sh&&this.sh.width===e&&this.ds.width===(t<1?1024:2048)&&this.dsH===this.H.pre)return;this.dsH=this.H.pre,this.sh&&(this.sh.dispose(),this.sh.depthTexture.dispose()),this.sh=new Cn(e,e),this.sh.depthTexture=new Ui(e,e,Zn),Bt.tShadow.value=this.sh.depthTexture,this.ds&&(this.ds.dispose(),this.ds.depthTexture.dispose());let n=t<1?1024:2048,s=this.H.pre?n/2:n/4;this.ds=new Cn(n,s),this.ds.depthTexture=new Ui(n,s,Zn),Bt.tDyn.value=this.ds.depthTexture}resize(t,e,n=1){this.w=t,this.h=e,this.dpr=n,this.ms??=this.q<1?2:4;let s=this.pm=Math.min(n,As[3].px,Math.sqrt(37e5/(t*e))),r=Math.round(t*s),a=Math.round(e*s);this.r.setPixelRatio(1),this.r.setSize(r,a,!1),this.post.size(r,a,this.ms),this.cam.aspect=t/e}sharp(){let t=Math.min(1,Math.min(this.dpr,As[this.q].px,this.pm)/this.pm*(this.sc_||1)),e=this.post;e.view(t),Bt.uRes.value.set(e.vw,e.vh)}addRider(t,e){let n={P0:this.rd.P0,idx:this.rd.idx,pal:this.rd.pal.map(()=>new Ot)},s=new ha(this,t,n,this.at.map(()=>new Ot),this.at);return s.col=this.gang.look(e),this.gangL.push(s),s}machine(t){let e=this.sim,n=this.me;n.machine(t);let s=n.wk,r=n.B,a=n.x,o=n.z,c=n.lean;this.bk.uni.uBrk.value=e.brk;{let f=n.wk?1:0;n.flat=le(n.flat||0,f,f?7:5,Math.min(.05,this.dtd||1/60)),this.rd.uni.uFit.value=Math.max(n.flat,.45);for(let g of this.gangL)g.flat=le(g.flat||0,g.wk?1:0,7,Math.min(.05,this.dtd||1/60))}this.rd.uni.uFr.value=this.t*20*Ht(.35,1.15,j(e.v/45,0,1))%this.rd.anim.frames;let l=s?n.pos.clone().lerp(n.who,.5).setY(.3):St(a+Math.sin(c)*.5,.42+n.hr,o),u=s?j(.8+n.pos.distanceTo(n.who)*.62,1.35,4):1.35;u!==this.sz&&(this.sz=u,this.sc.left=-u,this.sc.right=u,this.sc.top=u*.815,this.sc.bottom=-u*.815,this.sc.updateProjectionMatrix()),Bt.uBike.value.set(a,0,o,s||this.gone?0:1-j(n.hr*3,0,.3)),Bt.uBikeR.value.set(Math.cos(n.yaw),Math.sin(n.yaw),0,0);let d=St(0,.8,.86).applyMatrix4(r);this.rd.uni.uWnd.value.set(this.t*Ht(9,24,j(e.v/50,0,1)),j(e.v/45,0,1)*(1-.8*(this.me.flat||0))),this.bk.spin(this.mode!=="ride"?j((e.v-5)/8,0,1):0,n.spin),Bt.uTail.value.set(d.x,d.y,d.z,this.gone?0:.16+e.brk*1.5);{let f=St(0,.86,-.72).applyMatrix4(r);Bt.uLamp.value.set(f.x,f.y,f.z,s||this.gone?0:this.lamp??this.H.lamp),Bt.uLampD.value.set(Math.sin(n.psi),Math.cos(n.psi))}let h=this.sc;h.position.copy(l).addScaledVector(Bt.uSunD.value,6),h.up.set(0,1,0),h.lookAt(l),h.updateMatrixWorld(),Bt.uShM.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse)}wear(t,e){this.worn=e.id,this.rd.wear(t&&t.id!=="kili"?this.gang.look(t.look):null);let n=r=>{let a=new se(r);return[a.r,a.g,a.b]},s={};for(let r in e.fin||{})s[r]=n(e.fin[r]);this.bk.wear(e.paint&&n(e.paint),e.paint2&&n(e.paint2),s),this.bk.kit(e.id)}show(t){this.actor.visible=!!t,this.rd.g.visible=this.rd.sh.visible=t==="all",this.bk.sh.visible=!!t,this.gone=!t}falling(t){let e=this.sim;if(!e.down){this.fade=Math.max(0,this.fade-t*2.6);return}if(this.me.wk||(this.cs.f=this.cs.w=null),this.me.tumble(t),(this.fade>0||(this.play?this.play.canStand:this.me.lying))&&(this.fade=Math.min(1,this.fade+t*3),this.fade>=1)){let s=this.Z-this.me.body.p[0].z+9;this.play?this.play.back(s):this.me.stand(s,.9,9),this.cs.f=this.cs.g=null,this.cs.d=e.y,this.cs.ps=0,this.cs.h=this.cs.sl=0,this.post.first=!0}}place(t){let e=As[this.q],n=t?170:e.far,s=this.cam,r=s.position.z,a=s.position.x,o=this.Z-r,c=this.tw.kinds,l=Gt.r,u=this.mode==="ride"?34:270,d=s.matrixWorld.elements,h=Math.hypot(d[8],d[10])||1,f=-d[8]/h,g=-d[10]/h,y=this.k1*(t?2.5:1);for(let M in c){for(let w of c[M].L)w.n=0;c[M].glass&&(c[M].glass.n=0)}let m=(M,w)=>{let v=c[M.n],A=r-w,C=M.b?20:h1[M.n]||3,D=l1[M.n],U=M.b?n:D?D>5?D:D*n:n*.45;if(A>(M.n==="grass"?Math.min(130,U):M.n==="boat"?Math.min(200,n):U)||A<-u||f*(M.x-a)-g*A<-C-3)return;let N=Math.abs(M.x-a)-(C>9?0:1),k=Math.hypot(Math.max(A>0?A-1.5:-A-C,0),Math.max(N,1.2)),G=pa(c[M.n].e,k*y),F=v.L[G],X=F.n;X<256&&(F.n++,F.a.setXYZW(X,M.x,M.y,w,M.r),F.b.setXY(X,M.b?+M.n[1]+(M.zone===4?8:0)+(M.tint||0)*.25:-1,M.s??1));let K=v.glass;if(K&&k<90&&K.n<256){let at=K.n++;K.a.setXYZW(at,M.x,M.y,w,M.r),K.b.setXY(at,-1,M.s??1)}},p=this.pl.L,E=this.pl.e,x=this.pn||=p.map(M=>M.map(()=>0));for(let M of x)M.fill(0);let b=Math.max(0,Math.floor((o-u)/240)),T=Math.min(l.cells-1,Math.floor((o+n)/240)),S=[0,0,0,0,0];for(let M=b;M<=T;M++){let w=l.zone(M*240+1),v=this.Z5[w],A=this.Z-M*240;for(let C of this.rows[M])m(C,A+C.z);for(let C of v.items)C.b&&w===0||m(C,A+C.z);for(let C of v.pals){let D=A+C.z,U=r-D;if(U>n||U<-u||f*(C.x-a)-g*U<-9)continue;let N=Math.hypot(U,C.x-a),k=Math.max(t?1:0,pa(E,N*y)),G=p[C.v][k],F=x[C.v][k]++;F<200&&(G.geometry.attributes.iA.setXYZW(F,C.x,C.y,D,C.r),G.geometry.attributes.iB.setXY(F,C.s,0))}!t&&this.wr[w]&&S[w]<4&&this.wr[w].geometry.attributes.iz.setX(S[w]++,A)}for(let M of this.one)m(M,this.Z-M.at);let _=(M,w)=>{M.clearUpdateRanges(),M.addUpdateRange(0,w*M.itemSize),M.needsUpdate=!0};for(let M in c){for(let v of c[M].L)v.q.geometry.instanceCount=v.n,(v.q.visible=v.n>0)&&(_(v.a,v.n),_(v.b,v.n));let w=c[M].glass;w&&(w.q.geometry.instanceCount=w.n,(w.q.visible=w.n>0)&&(_(w.a,w.n),_(w.b,w.n)))}for(let M=0;M<3;M++)for(let w=0;w<p[M].length;w++){let v=p[M][w],A=Math.min(200,x[M][w]);v.geometry.instanceCount=A,(v.visible=A>0)&&(_(v.geometry.attributes.iA,A),_(v.geometry.attributes.iB,A))}t||(this.wr.forEach((M,w)=>{M&&(M.geometry.instanceCount=S[w],M.visible=S[w]>0,M.geometry.attributes.iz.needsUpdate=!0)}),this.gr.material.uniforms.uZ0.value=Math.round(r/16)*16)}camera(t,e){let n=this.sim,s=this.cs,r=d=>n.at(d,t),a=this.pos.z,o=this.pos.x,c=r("v"),l=r("lean"),u=this.cam;if(this.wk){let d=this.who,h=St().lerpVectors(d,this.pos,j(1.6/(1+d.distanceTo(this.pos)),0,.4));s.f||=u.position.clone(),s.g||=h.clone(),(!s.w||s.w.distanceTo(d)>20)&&(s.w=d.clone(),s.vz=c*1),e>.001&&(s.vz=le(s.vz,j((s.w.z-d.z)/e,-8,75),14,e),s.w.copy(d),s.f.z-=s.vz*e,s.g.z-=s.vz*e),s.g.lerp(h,1-Math.exp(-9*e));let f=j(this.pos.z-d.z,0,5),g=Math.max(h.z+4.2,d.z+f*.5+3.6),y=0;for(let p of this.act){let E=p.z-d.z;Math.abs(p.x-(d.x+s.f.x)*.5)<2.1&&E>.5-(p.hl||2)&&E<g-d.z+1.2+(p.hl||2)&&(y=1)}s.up=le(s.up||0,y,5,e);let m=St(j(h.x*.72+.5,-5.5,5.5),1.75+f*.1+s.up*2.3,g+s.up*.8);s.f.lerp(m,1-Math.exp(-(3.6+s.f.distanceTo(m)*.2)*e)),u.position.copy(s.f),u.up.set(0,1,0),u.lookAt(s.g.x,Math.max(s.g.y,.1)+.1,s.g.z),s.roll=le(s.roll,0,4,e),u.rotateZ(s.roll),s.fov=le(s.fov,52+j((1.1-u.aspect)/.6,0,1)*16,4,e),u.fov=s.fov}else if(this.mode==="ride"){let d=n.feel,h=Ar[this.view],f=this.view===0,g=this.view===2;s.f=s.g=null;{let M=c*Math.sin(n.psi)+n.vx;s.d+=M*e*.55,s.d=le(s.d,this.com.x,5,e);let w=s.d-this.com.x;Math.abs(w)>4?s.d=this.com.x:s.d=this.com.x+j(w,-.9,.9)}s.ps=le(s.ps,r("psi")*(f?.5:.62),6,e),s.lag=le(s.lag,j(n.aL*h.lag,-.45,.5),3.5,e),s.y=le(s.y,(n.cf+n.cr)*.5,9,e),s.h=le(s.h||0,r("hr"),7,e),s.j=Math.max(n.jolt,le(s.j,0,7,e));let y=j((1.1-u.aspect)/.6,0,1),m=Math.sin(s.ps),p=Math.cos(s.ps),E=this.t,x=Wt(8,54,c),b=(f?0:Wt(25,60,c)*.004)+s.j*(f?.01:.022),T=-l*h.roll*Wt(4,20,c),S=Math.sin(E*61)*b,_=Math.sin(E*73+1)*b;if(f){let M=Ht(4.6,5.55,x)+s.lag+y*1.2,w=Ht(2.62,3.12,x)+y*.35,v=.34,A=j(s.d+v*p-m*M*.6,-7.6,7.4);s.fov=le(s.fov,Ht(49,52,x)+(n.boost?4:0)+y*9,4,e),u.position.set(A+S,-.15+s.h*.7+w+_,a+M*p+v*m);let C=Math.tan(s.fov*Math.PI/360),D=Math.atan(C*Ht(.36,.3,y)),U=30+c*.5,N=wn(n.s+U*.5),k=s.ps+j(N*U*.55,-.05,.05);u.up.set(0,1,0);let G=this.Z-u.position.z,F=(eh(G+34)-eh(G))/34;s.sl=le(s.sl||0,F,7,e),u.lookAt(u.position.x+Math.sin(k),u.position.y-Math.tan(D)+s.sl*.9,u.position.z-Math.cos(k))}else if(g){let M=St(0,1.62,-.06).applyMatrix4(this.rd.pal[4]);s.fov=le(s.fov,70+x*6+y*10,4,e),u.position.set(M.x+S*.5,M.y+_*.5,M.z),u.up.set(0,1,0),u.lookAt(M.x+m*10,M.y-2.6+ea(n.s+8)*10,M.z-p*10)}else{let M=2.95+c*.006+s.lag+y*.9,w=1.36-Wt(15,60,c)*.16,v=.26,A=j(s.d+v*p-m*M,-9.1,8),C=10+c*.05;u.position.set(A+S,-.15+s.h+w-(s.y-.04)*.35+_,a+M*p+v*m),s.fov=le(s.fov,52+Wt(10,60,c)*14+(n.boost?5:0)+y*12,4,e),u.up.set(0,1,0),u.lookAt(s.d+v*.3+m*C,-.15+s.h*.6+.98+y*.1+ea(n.s+6)*C,a-p*C)}s.roll=le(s.roll,T,9,e),u.rotateZ(s.roll),u.fov=s.fov}else this.shot&&this.shot(u,this.pos,this);u.near=this.mode==="ride"&&this.view===2&&!this.wk?.31:.08,u.updateProjectionMatrix(),u.updateMatrixWorld()}bends(){let t=this.cam.position.z,e=this.Z-t,n=Bt.uBd.value,s=Gt.r,r=2,a=s.height(e),o=[],c=[],l=0,u=0;for(let y=0,m=e;y<372;y++,m+=r)y%7===0&&o.push([u,l,s.height(m)-a,s.slope(m)]),l+=wn(m)*r,u+=l*r;let d=0,h=0;for(let y=0,m=e;y<=24;y++,m-=r)c.push([h,d,s.height(m)-a,s.slope(m)]),d-=wn(m)*r,h-=d*r;for(let y=0;y<52;y++){let m=y*14-40;if(m<0)n[y].fromArray(c[Math.min(24,Math.round(-m/r))]);else{let p=m/14,E=Math.floor(p),x=p-E,b=o[E],T=o[E+1]||b;n[y].set(Ht(b[0],T[0],x),Ht(b[1],T[1],x),Ht(b[2],T[2],x),Ht(b[3],T[3],x))}}Bt.uCamZ.value=t,Bt.uHead.value=-(this.head||0),Bt.uS0.value=this.Z,Bt.uElev.value=a;let f=null;for(let y of s.S)y.a&&(!f||Math.abs(y.a-e-170)<Math.abs(f.a-e-170))&&(f=y);let g=s.S[s.S.indexOf(f)-1];Bt.uZn.value.set(this.Z-f.a,g.z,f.z,0)}bent(t){let e=Bt.uBd.value,n=j((Bt.uCamZ.value-t.z+40)/14,0,50),s=n|0;n-=s;let r=e[s],a=e[s+1],o=n*n*(3-2*n),c=n*n*n-2*n*n+n,l=n*n*n-n*n;return t.x+=Ht(r.x,a.x,o)+14*(r.y*c+a.y*l),t.y+=Ht(r.z,a.z,o)+14*(r.w*c+a.w*l),t}advance(t,e){if(this.dtd=t,this.falling(t),this.t+=t,Bt.uTime.value=this.t%3600,Math.abs(this.sim.s-this.Z)>2400){let n=Math.floor((this.sim.s-this.Z)/240)*240;this.Z+=n,this.post.shift=-n;for(let s of this.act)s.z+=n;for(let s of[this.me,...this.gangL])s.rebase(n)}this.machine(e);for(let n of this.gangL)n.off||(n.ds=Math.abs(n.b.s-this.sim.s),n.ds<420&&n.machine(e));this.camera(e,t),this.head=(this.head||0)+wn(this.sim.s)*this.sim.v*t,this.head=j(this.head,-.35,.35)}draw(t,e){if(this.busy)return;let n=this.r;n.info.reset(),this.sharp(),this.advance(t,e),this.bends(),this.scene.updateMatrixWorld(),this.shs.updateMatrixWorld(),this.k1=As[this.q].tol/(this.post.H*this.cam.projectionMatrix.elements[5]*.5),this.finer(),this.movers(),n.setRenderTarget(this.sh),n.clear(),n.render(this.shs,this.sc);let s=this.post;if(!this.H.pre){Bt.uMir.value=1,this.gr.visible=this.sea.visible=!1;for(let d of this.wr)d&&(d.visible=!1);this.bk.fan(!1),this.place(!0),this.cars.fill(this.act,this.pickM),this.fk.fill(this.fkL,this.fpickM),this.air.mesh.visible=!1,this.gang.fill(this.gangL,this.gpickM);let u=this.lv;this.bk.lod(3),this.rd.lod(3);for(let d of this.rd.g.children)d.userData.small&&(d.visible=!1);this.q<1&&(this.pl.group.visible=!1),n.setRenderTarget(s.ref),n.setClearColor(0,1),n.clear(),this.swap(!0),n.render(this.scene,this.cam),this.swap(!1),Bt.uMir.value=0,this.gr.visible=this.sea.visible=this.pl.group.visible=!0;for(let d of this.rd.g.children)d.visible=!0;this.bk.lod(u),this.rd.lod(u),this.bk.fan(!0)}this.place(),this.cars.fill(this.act,this.pick),this.fk.fill(this.fkL,this.fpick),this.air.step(this,t),this.gang.fill(this.gangL,this.gpick),this.gr.material.uniforms.tRef.value=s.ref.texture,this.gr.material.uniforms.uSmear.value=Math.max(.002,this.mode==="ride"?this.sim.v*.0085:this.sim.v*.0085),n.setRenderTarget(s.main),n.setClearColor(0,1),n.clear(),n.render(this.scene,this.cam);let r=Bt.uSunD.value.clone(),a=Math.sin(Bt.uHead.value),o=this.cam.position.clone().addScaledVector(r,1e3).project(this.cam),c=r.clone().applyQuaternion(this.cam.quaternion.clone().conjugate()).z<0,l=new Ot;s.shift&&(s.first=!0,s.shift=0),s.finish(this.cam,{lane:this.mode==="ride"&&this.view!==1,t:this.t,exp:this.exp||this.H.exp,day:!!this.H.pre,blur:j(.0062/Math.max(t,.004),.12,.6),rad:Wt(34,62,this.sim.v)*.035+(this.sim.boost?.06:0),sun:new Xt(o.x*.5+.5,o.y*.5+.5),sunOn:c?Wt(2.2,1,Math.max(Math.abs(o.x),Math.abs(o.y))):0,prev:l},this.out||null)}finer(){let t=this.cam.position,e=Math.min(t.distanceTo(this.pos),this.wk?t.distanceTo(this.who):1e9),n=this.k1*Math.max(.3,e-.9);this.lv=this.mode==="ride"?Math.max(As[this.q].me,n>.0042?2:1):n<.0011&&this.q>0?0:n<.0026?1:2,this.bk.lod(this.lv),this.rd.lod(this.lv)}movers(){let t=this.act,e=this.cam.position,n=this.r,s=x=>Math.hypot(x.x-e.x,x.z-e.z),r=new V(0,0,-1).applyQuaternion(this.cam.quaternion),a=this.dc,o=e.x+r.x*30,c=Math.round((e.z+r.z*34)*4)/4,l=As[this.q],u=this.k1;Bt.uDynK.value=0;for(let x of t)x.ds=s(x);for(let x of this.gangL){let b=x.wk?x.body.p[0]:x.pos,T=x.wk?x.wreck.p:x.pos,S=M=>r.x*(M.x-e.x)+r.z*(M.z-e.z),_=M=>Math.hypot(M.x-e.x,M.z-e.z);x.fd=Math.max(S(b),S(T)),x.dc=x.ds=Math.min(_(b),_(T))}let d=this.gangL.filter(x=>!x.off&&x.ds<420);this.gang.write(d,this.t);let h=this.fkL=this.fk.list(this,l.folk);(t.length||d.length||h.length)&&(a.position.set(o*.3,0,c).addScaledVector(Bt.uSunD.value,100),a.up.set(0,1,0),a.lookAt(o*.3,0,c),a.updateMatrixWorld(),Bt.uDynM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this.cars.fill(t,x=>x.ds>110?-1:x.ds<30?2:3),this.gang.fill(this.gangL,x=>x.dc>110?-1:x.dc<34?2:3),this.fk.fill(h,x=>x.d>70?-1:x.d<26?2:3),n.setRenderTarget(this.ds),n.clear(),n.render(this.dy,a),Bt.uDynK.value=1);let f=Bt.uOc.value,g=t.concat(d.map(x=>({x:x.pos.x,z:x.pos.z,hw:x.wk?.5:.16,hl:.82,ds:x.dc})),h.filter(x=>x.y===0&&x.d<40).map(x=>({x:x.x,z:x.z,hw:.15,hl:.15,ds:x.d+14}))).filter(x=>x.ds<95&&r.x*(x.x-e.x)+r.z*(x.z-e.z)>-6).sort((x,b)=>x.ds-b.ds);for(let x=0;x<20;x++){let b=g[x];b?f[x].set(b.x,b.z,b.hw,b.hl):f[x].w=0}let y=x=>r.x*(x.x-e.x)+r.z*(x.z-e.z),m=this.cars.e,p=this.fk.e,E=this.gang.e;this.pick=x=>y(x)<-8||x.ds>l.cars?-1:pa(m,Math.max(1,x.ds-2.2)*u),this.fpick=x=>y(x)<-2?-1:pa(p,x.d*u),this.fpickM=x=>x.d>60?-1:3,this.pickM=x=>x.ds>110?-1:x.ds<26?2:3,this.gpick=x=>x.fd<-4?-1:pa(E,Math.max(1,x.dc-.9)*u),this.gpickM=x=>x.dc>90?-1:x.dc<14?2:3}swap(t){let e=this.tw.kinds;for(let n in e){let s=e[n].L[0].q.material;s.side!==Qt&&(s.side=t?on:Yn)}}};var Ge=Math.PI*2,Ee=(i,t,e)=>i<t?t:i>e?e:i,td=(i,t,e)=>i+(t-i)*e,u1=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),vh=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},f1=vh,Te=32e3,L={buf:i=>new Float32Array(Math.round(i*Te)),noise(i,t,e=1){for(let n=0;n<i.length;n++)i[n]+=(t()*2-1)*e;return i},lp(i,t,e=t){let n=0;for(let s=0;s<i.length;s++){let r=1-Math.exp(-Ge*td(t,e,s/i.length)/Te);n+=(i[s]-n)*r,i[s]=n}return i},hp(i,t){let e=0,n=1-Math.exp(-Ge*t/Te);for(let s=0;s<i.length;s++)e+=(i[s]-e)*n,i[s]-=e;return i},env(i,t,e){for(let n=0;n<i.length;n++){let s=n/Te;i[n]*=Math.min(1,s/t)*Math.exp(-s/e)*Math.min(1,(i.length-n)/200)}return i},sine(i,t,e,n,s=1){let r=0;for(let a=0;a<i.length;a++){let o=a/Te;r+=Ge*(e+(t-e)*Math.exp(-o/n))/Te,i[a]+=Math.sin(r)*s}return i},drive(i,t){for(let e=0;e<i.length;e++)i[e]=Math.tanh(i[e]*t);return i},norm(i,t=.9){let e=1e-6;for(let n of i)e=Math.max(e,Math.abs(n));for(let n=0;n<i.length;n++)i[n]*=t/e;return i},mix(i,t,e=1,n=0){n=Math.round(n*Te);for(let s=0;s<t.length&&s+n<i.length;s++)i[s+n]+=t[s]*e;return i},loop(i,t=.05){let e=Math.round(t*Te),n=i.length-e,s=i.slice(0,n);for(let r=0;r<e;r++){let a=r/e;s[r]=i[r]*Math.sqrt(a)+i[n+r]*Math.sqrt(1-a)}return s},pluck(i,t,e,n,s){let r=L.buf(t),a=Te/i-(1-n)/n,o=Math.floor(a),c=a-o,l=new Float32Array(o+1),u=0;for(let f=0;f<l.length;f++)u+=(s()*2-1-u)*e,l[f]=u;let d=0,h=0;for(let f=0;f<r.length;f++){let g=(d+1)%l.length,y=l[d]*c+l[g]*(1-c);h=y*n+h*(1-n),r[f]=y,l[d]=h*.9965,d=g}return r}},Rr={hit(i){let e=L.noise(L.buf(.42),i,1);L.lp(e,7800,700),L.env(e,6e-4,.022);let n=L.noise(L.buf(.42),i,.8);L.lp(n,1500,300),L.env(n,.002,.06);let s=L.sine(L.buf(.42),230,46,.032);return L.env(s,.001,.12),L.mix(e,n,1.1),L.mix(e,s,1.7),L.norm(L.drive(L.norm(e,1),3.4))},smash(i){let e=L.noise(L.buf(1.9),i,1);L.lp(e,5200,180),L.env(e,.001,.22);let n=L.sine(L.buf(1.9),150,32,.06);L.env(n,.001,.26),L.mix(e,n,2.1);for(let s=0;s<10;s++){let r=180+i()*900,a=L.sine(L.buf(.6),r*1.06,r,.03);for(let o=0;o<a.length;o++)a[o]*=1+.5*Math.sin(o*.09*(1+i()*.01));L.env(a,.001,.05+i()*.12),L.mix(e,a,.34,i()*.16)}L.drive(L.norm(e,1),3);for(let s=0;s<46;s++){let r=2600+i()*5600,a=L.sine(L.buf(.16),r,r,1);L.env(a,5e-4,.012+i()*.03),L.mix(e,a,.1*(.4+i()),.05+Math.pow(i(),1.7)*1.1)}return L.norm(e)},pop(i){let t=L.noise(L.buf(.16),i);L.lp(t,2600,400),L.env(t,8e-4,.02);let e=L.sine(L.buf(.16),210,84,.02);return L.env(e,.001,.035),L.norm(L.drive(L.mix(t,e,1.2),2.4),.8)},skid(i){let t=Math.round(Te*1.6),e=new Float32Array(t),n=0,s=0,r=0;for(let a=0;a<t;a++)r+=(i()*2-1-r)*.004,n+=(1040+r*5200)/Te,s+=(1570+r*6900)/Te,e[a]=Math.sin(Ge*n)*.5+Math.sin(Ge*s)*.28+Math.sin(Ge*n*2)*.2+(i()*2-1)*.5;return L.hp(e,500),L.lp(e,4200),L.norm(L.loop(e,.2),.6)},grind(i){let t=L.noise(L.buf(1.4),i);L.hp(t,900),L.lp(t,6500);let e=1;for(let n=0;n<t.length;n++){n%260===0&&(e=.35+i()*.65);let s=n/Te;t[n]=t[n]*e+.16*Math.sin(Ge*1730*s+3*Math.sin(Ge*31*s))*e+.1*Math.sin(Ge*2870*s)}return L.norm(L.loop(t,.15),.55)},hiss(i){let t=L.noise(L.buf(2),i);return L.hp(t,2600),L.lp(t,9e3),L.norm(L.loop(t,.3),.5)},clang(i){let t=L.buf(.8);for(let[e,n,s]of[[523,1,.22],[1187,.8,.3],[1931,.6,.18],[2874,.5,.12],[4127,.3,.07]]){let r=L.sine(L.buf(.8),e*1.01,e,.02,n);L.env(r,.001,s),L.mix(t,r)}return L.mix(t,Rr.hit(i),.9),L.norm(t,.8)},swing(i){let t=L.noise(L.buf(.22),i);L.lp(t,900,3600),L.hp(t,500);for(let e=0;e<t.length;e++)t[e]*=Math.sin(e/t.length*Math.PI)**2;return L.norm(t,.5)},crash(i){let t=L.noise(L.buf(1.5),i);L.lp(t,6500,260),L.env(t,.001,.3);for(let n=0;n<7;n++){let s=300+i()*2600,r=L.sine(L.buf(.5),s,s*.97,.1);L.env(r,.001,.05+i()*.09),L.mix(t,r,.28,n*.09+i()*.07)}let e=L.sine(L.buf(.6),130,38,.07);return L.env(e,.001,.16),L.mix(t,e,1.5),L.norm(L.drive(t,2))},thud(i){let t=L.sine(L.buf(.25),120,48,.03);L.env(t,.001,.07);let e=L.lp(L.noise(L.buf(.25),i),900);return L.env(e,.001,.04),L.norm(L.mix(t,e,1.4),.8)},scrape(i){let t=L.noise(L.buf(.5),i);L.hp(t,1800);for(let n=0;n<t.length;n++)t[n]*=.5+.5*Math.sin(n/Te*Ge*61);let e=L.sine(L.buf(.5),2300,1700,.3,.3);return L.mix(t,e),L.env(t,.004,.16),L.norm(t,.55)},whoosh(i){let t=L.noise(L.buf(.55),i);L.lp(t,2600,350);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=Math.sin(Math.pow(n,.6)*Math.PI)**2}return L.norm(t,.8)},land(i){let t=L.sine(L.buf(.3),90,44,.05);L.env(t,.001,.08);let e=L.lp(L.noise(L.buf(.3),i),2400,500);return L.env(e,.001,.06),L.norm(L.mix(t,e,.8),.8)},cash(){let i=L.buf(.4);for(let[t,e]of[[1318,0],[1760,.06],[2637,.12]]){let n=L.sine(L.buf(.28),t,t,1);L.mix(n,L.sine(L.buf(.28),t*2,t*2,1),.25),L.env(n,.002,.07),L.mix(i,n,.6,e)}return L.norm(i,.5)},beep(){let i=L.sine(L.buf(.22),523,523,1);return L.drive(i,3),L.lp(i,2400),L.env(i,.004,.08),L.norm(i,.5)},go(){let i=L.buf(.7);for(let t of[523,784,1046])L.mix(i,L.sine(L.buf(.7),t,t,1),.5);return L.drive(i,2.4),L.lp(i,3400,1200),L.env(i,.004,.22),L.norm(i,.6)},horn(){let i=L.buf(.62);for(let t of[349,440])for(let e=1;e<7;e++)L.mix(i,L.sine(L.buf(.62),t*e,t*e,1),.5/e);L.drive(i,1.6);for(let t=0;t<i.length;t++){let e=t/i.length;i[t]*=Math.min(1,e*30,(1-e)*12)*(e>.42&&e<.5?.1:1)}return L.norm(i,.6)},thunder(i){let t=L.noise(L.buf(3.4),i);L.lp(t,420,60),L.lp(t,500,90);let e=0;for(let n=0;n<t.length;n++){n%900===0&&(e=.35+i()*.65);let s=n/Te;t[n]*=e*Math.min(1,s*9)*Math.exp(-s/1.1)}return L.lp(t,900),L.norm(t,.9)},siren(){let i=L.buf(1.6),t=0;for(let e=0;e<i.length;e++){let n=e/i.length,s=720+420*Math.sin(n*Ge);t+=Ge*s/Te,i[e]=Math.tanh(Math.sin(t)*2.5)*.6+Math.sin(t*2)*.15}return L.lp(i,2600),L.norm(i,.6)},whine(i){let e=Math.round(Te/160)*60,n=new Float32Array(e);for(let s=0;s<e;s++){let r=s/Te;n[s]=Math.sin(Ge*160*r)*.5+Math.sin(Ge*160*2*r)*.35+Math.sin(Ge*160*3*r+.6)*.3+Math.sin(Ge*160*5*r)*.13}return L.drive(n,2),L.norm(n,.5)},wind(i){let t=L.noise(L.buf(2.4),i);return L.lp(t,900),L.hp(t,160),L.norm(L.loop(t,.3),.7)},rainl(i){let t=L.noise(L.buf(2.2),i);return L.hp(t,1500),L.lp(t,7e3),L.norm(L.loop(t,.3),.5)},kick(i){let t=L.sine(L.buf(.32),165,46,.035);return L.env(t,.001,.12),L.mix(t,L.env(L.noise(L.buf(.02),i),.001,.004),.4),L.norm(L.drive(t,1.8))},snare(i){let t=L.noise(L.buf(.26),i);L.hp(t,900),L.env(t,.001,.065);let e=L.sine(L.buf(.26),240,178,.02);return L.env(e,.001,.05),L.norm(L.mix(t,e,.9),.8)},hat(i){let t=L.noise(L.buf(.09),i);return L.hp(t,6500),L.env(t,.001,.02),L.norm(t,.5)},skinLo(i){let t=L.sine(L.buf(.3),128,92,.02);return L.mix(t,L.sine(L.buf(.3),214,196,.03),.4),L.env(t,.001,.085),L.mix(t,L.env(L.lp(L.noise(L.buf(.05),i),3e3),.001,.01),.7),L.norm(t,.8)},skinHi(i){let t=L.sine(L.buf(.16),520,392,.012);return L.mix(t,L.sine(L.buf(.16),940,860,.02),.5),L.env(t,.001,.032),L.mix(t,L.env(L.hp(L.noise(L.buf(.04),i),1500),.001,.008),.6),L.norm(t,.7)},bass(i){let t=L.pluck(55,.9,.35,.55,i);return L.mix(t,L.sine(L.buf(.9),55,55,1),.35),L.drive(t,2.4),L.lp(t,1500,500),L.env(t,.002,.4),L.norm(t,.8)},chug(i){let t=L.pluck(110,.5,.8,.5,i);return L.mix(t,L.pluck(164.81,.5,.8,.5,i),.8),L.drive(L.norm(t,1),7),L.lp(t,2100),L.lp(t,3800),L.hp(t,90),L.env(t,.002,.07),L.norm(t,.6)},power(i){let t=L.pluck(110,1.9,.9,.62,i);return L.mix(t,L.pluck(164.81,1.9,.9,.62,i),.85),L.mix(t,L.pluck(220,1.9,.9,.62,i),.6),L.drive(L.norm(t,1),9),L.lp(t,2600),L.lp(t,4200),L.hp(t,90),L.env(t,.003,1.1),L.norm(t,.6)},lead(i){let t=L.buf(1.1),e=440,n=0,s=0;for(let r=0;r<t.length;r++){let a=r/Te,o=1+.006*Math.sin(Ge*5.6*a)*Math.min(1,a*5);n+=e*o/Te,s+=e*o*1.004/Te,t[r]=n%1-.5+(s%1-.5)*.8+(n*.5%1<.5?.25:-.25)}return L.lp(t,3400,1500),L.drive(t,1.7),L.env(t,.006,.42),L.norm(t,.5)}},ed={A:{f:[0],g:[1],rng:[1300,6200],res:[74,168,410],q:[70,120,210],k:1.25},B:{f:[0,.375],g:[1,.86],rng:[1300,8600],res:[92,236,560],q:[95,170,260],k:1.05},C:{f:[0,.25,.5,.75],g:[1,.9,.97,.88],rng:[1500,12400],res:[128,330,880],q:[150,240,340],k:.85}},xh=[2100,5e3,9200];function d1(i,t,e){let n=ed[i],s=Te/(xh[t]/120),r=Math.max(8,Math.round(1.1*Te/s)),a=Math.round(s*r),o=new Float32Array(a),c=t*.22;for(let l=0;l<r;l++)n.f.forEach((u,d)=>{let h=Math.floor((l+u+(e()-.5)*.006)*s+a)%a,f=n.g[d]*(.86+e()*.28),g=Math.min(a,Math.round(Te*.06)),y=0;for(let m=0;m<g;m++){let p=m/Te;y+=(e()*2-1-y)*.5,o[(h+m)%a]+=f*(Math.sin(Ge*n.res[0]*p)*Math.exp(-p*n.q[0])*(1-c)+(.62+c)*Math.sin(Ge*n.res[1]*p+.5)*Math.exp(-p*n.q[1])+(.22+c*1.3)*Math.sin(Ge*n.res[2]*p+1)*Math.exp(-p*n.q[2])+.34*y*Math.exp(-p*230))}});return L.norm(o,1),L.drive(o,1.7+t*.5),L.norm(o,.75)}for(let i of["A","B","C"])for(let t=0;t<3;t++)Rr["eng"+i+t]=e=>d1(i,t,e);var nd={flats:{bpm:148,key:2,sc:[0,2,4,5,7,9,10],ch:[0,0,5,3],seed:11},ridge:{bpm:154,key:7,sc:[0,2,4,6,7,9,11],ch:[0,4,1,5],seed:23},bazaar:{bpm:142,key:9,sc:[0,2,3,5,7,8,11],ch:[0,0,3,4],seed:37},causeway:{bpm:160,key:4,sc:[0,2,3,5,7,8,10],ch:[0,5,2,6],seed:41},pass:{bpm:156,key:4,sc:[0,1,4,5,7,8,10],ch:[0,1,0,6],seed:53},menu:{bpm:112,key:9,sc:[0,2,3,5,7,9,10],ch:[0,3,5,4],seed:5,soft:1}};function p1(i){let t=f1(i.seed),e=()=>{let h=4+(t()*4|0),f=[];for(let g=0;g<16;g++)(g%4===0?t()<.8:g%2===0?t()<.62:t()<.16)?(h=Ee(h+[-2,-1,-1,0,1,1,2,3][t()*8|0],1,11),f.push(h)):f.push(null);return f},n=e(),s=e(),r=e(),a=n.slice();for(let h=10;h<16;h++)a[h]=h===12?7:null;let o=[n,s,n,a],c=[r,s,r,a],l=h=>i.sc[(h%7+7)%7]+12*Math.floor(h/7),u=Array.from({length:16},(h,f)=>f%4===0?1:f%2===0?t()<.6?1:0:t()<.3?1:0),d=Array.from({length:16},(h,f)=>t()<(f%2?.35:.55)?t()<.6?"skinHi":"skinLo":null);return(h,f)=>{let g=(h>>3)%4,y=h%8,m=i.ch[h%4],p=i.key+l(m),E=[],x=i.soft,b=y===7&&f>=8,T=(_,M,w)=>E.push([_,M,w]);x?f%8===0&&T("kick",0,.5):((f%8===0||f===10&&g!==2||b&&f%4===2)&&T("kick",0,.95),(f%8===4||b&&f>11)&&T("snare",0,.6),f%2===0&&T("hat",0,f%4===2?.3:.18)),d[f]&&T(d[f],0,x?.38:.5),g===2&&!x&&f%3===0&&T("skinLo",0,.4),u[f]&&T("bass",p-(p>7?12:0),.62),x?f%4===2&&T("chug",p+12,.1):g===1||g===3?(f===0&&T("power",p,.3),f===8&&T("power",i.key+l(m+(h%2?4:0))-(m>3?12:0),.22)):(u[f]||f%2===0)&&T("chug",p,f%4===0?.3:.19);let S=(g===3?c:o)[h%4][f];return S!==null&&(g!==0||y>=4||x)&&T("lead",i.key+l(S+(m%2?1:0))-12-(i.key>6?12:0),x?.16:.24),E}}Rr.surf=i=>{let t=L.noise(L.buf(7),i);L.lp(t,1500),L.hp(t,90);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=.25+.75*Math.pow(Math.sin(n*Math.PI),2)}return L.norm(L.loop(t,.5),.6)};Object.assign(nd,{sunset:{bpm:150,key:2,sc:[0,2,4,5,7,9,10],ch:[0,5,3,4],seed:71},cliffs:{bpm:156,key:7,sc:[0,2,3,5,7,9,10],ch:[0,6,3,4],seed:88},lamps:{bpm:144,key:9,sc:[0,1,4,5,7,8,10],ch:[0,1,6,0],seed:19}});var Vo=class{constructor(){this.data={},this.sfx=1,this.mus=.7,this.L=Object.keys(Rr).filter(t=>!/^(rainl|thunder)$/.test(t))}gen(){for(let t of this.L)this.data[t]||=Rr[t](vh(77+t.length*31+t.charCodeAt(0)))}genSoon(){return this.made||=new Promise(t=>{let e=[...this.L],n=()=>{let s=e.shift();if(!s)return t();this.data[s]||=Rr[s](vh(77+s.length*31+s.charCodeAt(0))),setTimeout(n,4)};setTimeout(n,50)})}start(){if(this.x){this.x.state!=="running"&&this.x.resume?.()?.catch?.(()=>{});return}let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(t)try{let e=this.x=new t({latencyHint:"interactive"});this.gen(),this.b={};for(let c of this.L){let l=e.createBuffer(1,this.data[c].length,Te);l.getChannelData(0).set(this.data[c]),this.b[c]=l,this.data[c]=null}let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(e.destination),this.gS=e.createGain(),this.gM=e.createGain(),this.gS.connect(n),this.gM.connect(n),this.duck=e.createGain(),this.duck.connect(this.gM),this.vol();let s=this.cv=e.createConvolver(),r=Math.round(e.sampleRate*1.3),a=e.createBuffer(2,r,e.sampleRate);for(let c=0;c<2;c++){let l=a.getChannelData(c),u=0;for(let d=0;d<r;d++){let h=d/r;u+=(Math.random()*2-1-u)*(.7-.55*h),l[d]=u*Math.pow(1-h,3)*Math.min(1,d/300)}}s.buffer=a,this.wet=e.createGain(),this.wet.gain.value=.3,s.connect(this.wet),this.wet.connect(this.gS);let o=(c,l=this.gS,u)=>{let d=e.createBufferSource(),h=e.createGain();d.buffer=this.b[c],d.loop=!0,h.gain.value=0,d.connect(h);let f={s:d,g:h};return u&&e.createStereoPanner?(f.p=e.createStereoPanner(),h.connect(f.p),f.p.connect(l)):h.connect(l),d.start(),f};this.muf=e.createBiquadFilter(),this.muf.type="lowpass",this.muf.Q.value=.8,this.eg=e.createGain(),this.muf.connect(this.eg),this.eg.connect(this.gS),this.eg.connect(s),this.eng={};for(let c of["A","B","C"])this.eng[c]=[0,1,2].map(l=>o("eng"+c+l,this.muf));this.hs=o("hiss"),this.wn=o("wind"),this.wh=o("whine"),this.sf=o("surf"),this.sk=o("skid"),this.gd=o("grind"),this.sn=o("siren",this.gS,1),this.riv=[o("engB1",this.gS,1),o("engC1",this.gS,1),o("engA1",this.gS,1)],this.timer=setInterval(()=>this.tick(),40)}catch{this.x=null}}vol(){this.x&&(this.set(this.gS.gain,this.sfx*.8,.03),this.set(this.gM.gain,this.mus*.5,.03))}hush(t){this.x&&(t?this.x.suspend():this.x.resume())?.catch?.(()=>{})}set(t,e,n=.05){t.setTargetAtTime(e,this.x.currentTime,n)}tune(t){this.tk!==t&&(this.tk=t,this.T=nd[t],this.comp=this.T&&p1(this.T),this.bar=this.st=this.nx=0)}tick(){if(!this.x||!this.comp||this.x.state!=="running")return;let t=this.x,e=60/this.T.bpm/4;for(this.nx<t.currentTime&&(this.nx=t.currentTime+.06);this.nx<t.currentTime+.22;){if(this.mus>0)for(let[n,s,r]of this.comp(this.bar,this.st))this.play(n,r,Math.pow(2,s/12)*(n==="hat"?.96+Math.random()*.08:1),n==="lead"?.18:n==="chug"||n==="power"?-.2:n==="skinHi"?.3:0,this.nx,this.duck);this.nx+=e,++this.st===16&&(this.st=0,this.bar++)}}play(t,e=1,n=1,s=0,r=0,a){let o=this.x;if(!o||!this.b[t]||e<.01)return;let c=o.createBufferSource(),l=o.createGain();if(c.buffer=this.b[t],c.playbackRate.value=n,l.gain.value=e,c.connect(l),s&&o.createStereoPanner){let u=o.createStereoPanner();u.pan.value=Ee(s,-1,1),l.connect(u),u.connect(a||this.gS)}else l.connect(a||this.gS);!a&&"hit smash crash thud clang pop horn land".includes(t)&&l.connect(this.cv),c.start(r)}ride(t,e,n,s={}){if(!this.x)return;let r=this.x,a=t.v,o=a/82,c=s.eng||"B",l=ed[c],u=!!t.down,d=n&&!u,h=t.air?.25:Ee(.35+t.aL*.05,.12,1),f=t.cut>0?.25:1,g=Ee(t.rpm+(t.boost?.06:0)+(t.air?.15:0),0,1.15),y=td(l.rng[0],l.rng[1],g),m=this.ld=u1(this.ld??.4,h,10,e);if(this.rpm=g,d&&this.pl>.5&&h<.25&&g>.55)for(let x=0;x<3;x++)this.play("pop",.2,.8+Math.random()*.5,0,r.currentTime+.05+x*.07+Math.random()*.04);this.pl=h;for(let x in this.eng)this.eng[x].forEach((b,T)=>{let S=0;if(x===c){let _=Math.log2(y/xh[T]);S=Math.max(0,1-Math.abs(_)/1.25),(T===0&&_<0||T===2&&_>0)&&(S=1),S=Math.sqrt(S),this.set(b.s.playbackRate,Ee(y/xh[T],.3,3),.03)}this.set(b.g.gain,S,.03)});this.set(this.muf.frequency,(500+2600*g)*(.55+1.5*m)*(t.boost?1.6:1),.04),this.set(this.eg.gain,d?(.2+.26*m+.07*g)*f*l.k*.92:u&&n?.08:0,.025),this.set(this.wh.s.playbackRate,.35+g*1.9+o,.04),this.set(this.wh.g.gain,d?.015+.04*o*(c==="C"?1.5:.8):0),this.set(this.wn.g.gain,n?Math.pow(o,1.8)*.62*(t.air?1.5:1):0,.12),this.set(this.wn.s.playbackRate,.7+o*.8),this.set(this.hs.g.gain,d&&!t.air?.12*Math.min(1,a/40)*(s.wet??.8):0,.08),this.set(this.hs.s.playbackRate,.6+o),this.set(this.sf.g.gain,s.sea??.3,.3);let p=d&&!t.air?Ee(Math.max((Math.abs(t.beta)-.09)*1.4,t.kap*.3-.06,t.lock>.6&&t.brk>.5&&Math.abs(t.beta)>.04?.16:0),0,.28):0;this.set(this.sk.g.gain,p*Math.min(1,a/10),.04),this.set(this.sk.s.playbackRate,.74+o*.5,.05),this.set(this.gd.g.gain,n?u?Ee(a/14,0,1)*.34:t.rub*.22:0,.04),this.set(this.gd.s.playbackRate,.7+o*.6),this.set(this.wet.gain,s.town?.42:.2,.3),this.set(this.duck.gain,n?u?.4:.75:1,.2);{let x=s.cop,b=x?Math.abs(x.s-t.s):1e3;this.set(this.sn.g.gain,n&&x?.34*Math.pow(Ee(1-b/320,0,1),2):0,.15),x&&(this.set(this.sn.s.playbackRate,1+Ee((x.s>t.s?a-x.v:x.v-a)/340,-.12,.12),.1),this.sn.p&&this.set(this.sn.p.pan,Ee((x.y-t.y)*.25,-.7,.7),.1))}let E=(s.others||[]).map(x=>[Math.abs(x.s-t.s)+Math.abs(x.y-t.y),x]).filter(x=>x[0]<38).sort((x,b)=>x[0]-b[0]);this.riv.forEach((x,b)=>{let T=E[b],S=T?.[1];if(this.set(x.g.gain,n&&T?.24*Math.pow(1-T[0]/38,1.5):0,.08),S){let _=1+Ee((S.s>t.s?a-S.v:S.v-a)/340,-.12,.12);this.set(x.s.playbackRate,(.7+S.b.rpm*.8)*_,.08),x.p&&this.set(x.p.pan,Ee((S.y-t.y)*.3,-.85,.85),.08)}})}quiet(){if(this.x)for(let t of[...Object.values(this.eng).flat(),this.hs,this.wn,this.wh,this.sk,this.gd,this.sn,...this.riv])this.set(t.g.gain,0,.08)}event(t,e){if(!this.x)return;let n=.92+Math.random()*.16,s=t.u||0,r=t.r,a=!r||r.isP,o=u=>!u||!e?1:Ee(1-Math.abs(u.s-e.s)/70,0,1),c=o(r),l=u=>u&&e?Ee((u.y-e.y)*.25,-.8,.8):0;switch(t.type){case"fall":t.why==="slide"?this.play("scrape",.7*c,.8*n,l(r)):t.why==="ko"?this.play("crash",.5*c,n,l(r)):this.play("smash",(a?.95:.7)*c,n,l(r)),this.play("thud",.5*c,.8,l(r),this.x.currentTime+.12);break;case"clank":this.play("scrape",Ee(s/9,.1,.6)*c,.7*n),this.play("thud",Ee(s/9,.1,.5)*c,1.3*n);break;case"thud":this.play("thud",Ee(s/7,.2,.8)*c,.75*n);break;case"knock":this.play("thud",Ee(s/5,.2,.8)*c,1.1*n),this.play("scrape",Ee(s/6,.15,.6)*c,n);break;case"kerb":case"drop":this.play("thud",(t.type==="kerb"?Ee(s/6,.3,.7):.3)*c,.7*n);break;case"scrape":this.play("scrape",Ee(s/5,.15,.6)*c,n);break;case"scuff":this.play("scrape",Ee(s/7,.08,.4)*c,.6*n);break;case"land":a&&t.w&&this.play("land",Ee(s/6,.2,.8),n);break;case"plant":a&&this.play("thud",Ee(s/4,.15,.5),.9*n);break;case"shift":a&&t.up&&Math.random()<.5&&this.play("pop",.2,.9+Math.random()*.3);break;case"swing":this.play("swing",.45*c,n,l(r));break;case"hit":{let u=o(t.T)*(r.isP||t.T.isP?1:.4);this.play("hit",u,t.kind==="kick"?.78*n:n,l(t.T)),t.cnt&&this.play("clang",.5,1.5),u>.6&&this.duck.gain.setTargetAtTime(.45,this.x.currentTime,.01);break}case"bump":this.play("scrape",Ee(s/8,.1,.4),1.1*n,(t.side||0)*.4),this.play("thud",Ee(s/7,.1,.5),1.2*n);break;case"near":this.play("whoosh",.9,n,t.side*.7);break;case"honk":this.play("horn",.4,t.c.k==="bus"||t.c.k==="truck"?.7:t.c.k==="auto"||t.c.k==="scoot"?1.45:1.05,l({s:0,y:t.c.x}));break;case"buy":this.play("cash",.8);break;case"cash":t.big&&this.play("cash",.8);break;case"ko":this.play("cash",.8);break;case"count":this.play("beep",.7);break;case"go":this.play("go",.8);break;case"finish":this.play("go",.8,.75);break;case"boost":a&&this.play("whoosh",.5,.7);break;case"ui":this.play(t.k||"hat",t.g||.5,t.p||1);break}}};var Ln=(i,t,e,n,s,r,a,o,c)=>({shirt:i,jeans:t,helmet:e,accent:n,paint:s,paint2:r,skin:a,kit:o,bulk:c}),id=[{id:"thatha",name:"Thatha Thunder",trait:"brawler",skill:.985,aggro:.8,line:"Have you eaten? Have some steel.",look:Ln(["#a81224","#f2b51d",1],"#23262e","#f2b51d","#a81224","#a81224","#f2b51d",.9,"kaapi",.024)},{id:"colonel",name:"Colonel Kudai",trait:"blocker",skill:.995,aggro:.5,line:"This lane is reserved. So is the next one.",look:Ln(["#3d5226","#e2d6ac",5],"#5a5034","#3d5226","#e2d6ac","#3f5a2a","#e2d6ac",.8,"idi",.042)},{id:"idli",name:"Idli",trait:"pair",skill:.99,aggro:.7,line:"I go left.",look:Ln(["#f3f1ea","#1f7a48",0],"#39424f","#f3f1ea","#1f9a58","#f0ede4","#1f7a48",.7,"puyal",.012)},{id:"vada",name:"Vada",trait:"pair",skill:.985,aggro:.7,line:"I go right.",look:Ln(["#e8641a","#fff0d8",2],"#39302a","#e8641a","#fff0d8","#e8641a","#4a2413",.7,"puyal",.012)},{id:"decibel",name:"DJ Decibel",trait:"wild",skill:1.005,aggro:.45,line:"Can you hear this? You will.",look:Ln(["#4a1f9e","#2ce0e0",3],"#1c1535","#2ce0e0","#4a1f9e","#2ce0e0","#2b1a5e",.85,"minnal",0)},{id:"filter",name:"Captain Filter",trait:"wild",skill:1.01,aggro:.6,line:"Four cups in. I can see sounds.",look:Ln(["#f4c81a","#17181b",2],"#2a2522","#17181b","#f4c81a","#f4c81a","#17181b",.8,"murukku",.004)},{id:"goli",name:"Goli Soda",trait:"brawler",skill:1,aggro:.85,line:"Small bottle. Big pop.",look:Ln(["#0fa08e","#e9fff8",4],"#18323a","#0fa08e","#e9fff8","#12b09a","#115a4a",.75,"idi",.03)},{id:"hairpin",name:"Hairpin Hari",trait:"runner",skill:1.03,aggro:.25,line:"Fight whoever you like. I will be at the finish.",look:Ln(["#121217","#f0266f",3],"#14131a","#f0266f","#121217","#f0266f","#14131a",.85,"minnal",0)}],tn=[{id:"kili",name:"Kili",note:"Good at everything, scared of nothing.",fist:1,tough:1,light:1,nerve:1,look:Ln(["#2f5f5c","#f1e4c4"],"#2b4470","#efe6d2","#a02430","#7d1016","#cdb48a",1)},{id:"surya",name:"Surya Sambar",note:"Hits like a temple bell.",fist:1.35,tough:1.05,light:.9,nerve:.95,look:Ln(["#d9480f","#ffd27a",1],"#3a2430","#ffd27a","#d9480f","#b8501a","#f4e4c0",.9)},{id:"bala",name:"Bala Bulldozer",note:"Falls rarely. Apologises never.",fist:1.12,tough:1.4,light:.84,nerve:.9,look:Ln(["#1d2c44","#d8b24a",5],"#26241f","#1d2c44","#d8a020","#2a3a48","#d8a020",.75)},{id:"mani",name:"Mani Minnal",note:"Gone before the mirror shows it.",fist:.85,tough:.9,light:1.18,nerve:1.1,look:Ln(["#c22a86","#ffffff",0],"#241c3a","#f2f0f4","#e0409a","#7a1a6a","#f2c0e0",.85)},{id:"tea",name:"Tea Kadai Raja",note:"Runs on boost and hot tea.",fist:.95,tough:.95,light:1.02,nerve:1.4,look:Ln(["#5f8a1e","#f7ecc4",2],"#4a3a26","#5f8a1e","#f7ecc4","#3c5a1e","#efe0b0",.8)}],Je=[{id:"kaapi",eng:"A",name:"Kaapi 350",note:"Smells of coffee. Steers like a dream.",top:54,acc:1,han:1.05,tough:1,price:0},{id:"murukku",eng:"B",paint:"#b8450f",paint2:"#17181b",fin:{gold:"#2a2a2c"},name:"Murukku 400",note:"Crunchy, twisty, first off the line.",top:53.3,acc:1.24,han:1.02,tough:1,price:4e3},{id:"puyal",eng:"B",paint:"#0a4d58",paint2:"#e6d6b4",fin:{leather:"#6a3a1c"},name:"Puyal 500",note:"A small cyclone with a seat.",top:55.2,acc:1.04,han:1.1,tough:1.05,price:9e3},{id:"idi",eng:"A",paint:"#0e0f12",paint2:"#b57a12",fin:{chrome:"#26262a",alu:"#2c2d31"},name:"Idi 650",note:"Heavy as thunder. Shrugs off punches.",top:56,acc:1.04,han:.88,tough:.68,price:16e3},{id:"minnal",eng:"C",paint:"#d9d6cb",paint2:"#c8102e",fin:{gold:"#c8102e"},name:"Minnal 750",note:"You will arrive before the sound does.",top:57,acc:1.12,han:.96,tough:1.14,price:28e3}],Cr=[{id:"easy",name:"Easy",note:"The pack stays with you but tires at the end. Fall three times and you can still win.",pace:44.6,dash:.87,dashV:46,keep:51.5,wait:.84,spread:1.15,block:.1,slip:.9,cap:.985,grab:3,beat:[.45],fine:600,hurt:.6,aggro:.6,hunters:1,traffic:.7,wreck:7,purse:.7},{id:"normal",name:"Normal",note:"They ride well, stay close and fight for every place. A fall or two can be won back.",pace:47,dash:.84,dashV:50,keep:52.2,wait:.91,spread:1,block:.3,slip:.4,cap:1.01,grab:2.2,beat:[.27,.66],fine:1500,hurt:.9,aggro:.9,hunters:2,traffic:.9,wreck:10,purse:1},{id:"hard",name:"Hard",note:"They hardly ever get it wrong, block you, hit back and remember.",pace:48.6,dash:.8,dashV:50.9,keep:53,wait:.92,spread:.85,block:.55,slip:.15,cap:1.035,grab:1.9,beat:[.2,.47,.74],fine:3e3,hurt:1.35,aggro:1.45,hunters:3,traffic:1.05,wreck:13,purse:1.6}],Pr={hatch:{hw:.9,hl:1.88,h:1.6,v:17,w:3},auto:{hw:.72,hl:1.4,h:1.75,v:11.5,w:3},bus:{hw:1.28,hl:4.28,h:3.4,v:14,w:1.1},van:{hw:.86,hl:1.67,h:2,v:15.5,w:1.6},truck:{hw:.9,hl:1.92,h:1.8,v:14.5,w:1.6},scoot:{hw:.34,hl:.92,h:1.3,v:12,w:2}},sd={id:"cop",name:"Patrol",trait:"cop",skill:1,aggro:.85,look:Ln(["#a8894f","#8d7242",6],"#6d5a35","#f2f2ee","#17357a","#e9ebee","#17357a",.8,"idi",.014)},Ir=[{id:"e",name:"Engine",price:[2500,6e3,12e3],note:["Pulls harder and goes faster.","A hotter cam. You will hear it.","As much as this engine can take."]},{id:"t",name:"Tyres",price:[1500,4e3,8e3],note:["Changes line quicker.","Softer rubber for the bends.","Race rubber. It goes where you look."]},{id:"a",name:"Frame",price:[1500,4e3,8e3],note:["Knocks hurt less and falls cost less.","Crash bars, properly welded.","You could park a bus on it."]}],rd=(i,t={})=>({...i,base:i.top,top:i.top+.35*(t.e||0),acc:i.acc*(1+.05*(t.e||0)),han:i.han*(1+.035*(t.t||0)),tough:i.tough*(1-.08*(t.a||0)),wreck:1-.12*(t.a||0)});var Ft=1/120,Hn=i=>i<0?-1:1,yh=Object.keys(Pr),m1=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},g1={...hn[0],n:"Pack",help:.95,edge:1,on:.2,up:5,slide:.3},ad=[["#8c1c1a",.1],["#d8d4c8",0],["#22405c",0],["#c89a2a",0],["#2c5c46",0],["#59585c",0],["#e8e4d8",0],["#7a3a1c",0],["#1c1d22",0],["#5b7f94",0]].map(([i])=>[1,3,5].map(t=>{let e=parseInt(i.slice(t,t+2),16)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4})),ma=class{constructor(t,e,n,s,r){Object.assign(this,{R:t,i:e,def:n,spec:s,isP:!!r}),this.b=new ts,this.b.feel=r?this.b.feel:{...g1},this.act=null,this.reset(0,0,0)}reset(t,e,n){this.b.reset(t,e,n),Object.assign(this,{grip:100,atk:null,cd:0,hitT:9,hitDir:0,ghost:0,nerve:.35,fin:0,place:0,ko:0,falls:0,tele:0,lastBy:null,lastT:-9,combo:0,push:0,wpn:null,downT:0,draft:0,wh:0})}get riding(){return!this.b.down&&!this.off}get s(){return this.b.s}get y(){return this.b.y}get v(){return this.b.v}},v1=3.2,x1={steer:0,thr:0,brk:1,boost:!1,atk:null},Lr=class{constructor(t){this.o=t,this.w=t.world||null,this.w&&(t.solids||=l=>this.w.solids(l)),this.L=typeof t.level=="object"?t.level:Cr[t.level??1];let e=this.L,n=this.rnd=m1((t.seed||1)*7919+13);this.route=Gt.r,this.ev=[],this.t=0,this.clock=0,this.phase="grid",this.count=3.6,this.cash=0,this.cond=100,this.kos=0,this.held=this.fined=this.busts=0,this.near=0,this.combo=0,this.comboT=0,this.acc=0,this.live=[],this.grudge=t.grudge||{},this.log={rivalFalls:0,by:{}};let s=t.rider||tn[0],r=t.bike||Je[0],a=this.P=new ma(this,0,{id:"you",name:"You",trait:"you"},{top:r.top,base:r.base??r.top,wreck:r.wreck??1,pull:r.acc,han:r.han*s.light,tough:r.tough/s.tough,fist:s.fist,nerve:s.nerve},!0);t.ride&&(a.b=t.ride),a.reset(0,0,0),a.b.top=a.spec.top,a.b.pull=a.spec.pull,a.b.han=a.spec.han,this.all=[a],id.forEach((l,u)=>{let d=.985+n()*.03,h=new ma(this,u+1,l,{top:e.pace*(1+((r.base??r.top)-54)/54*.3)*l.skill*d,pull:1.02,han:1.05,tough:1,fist:1,nerve:1});h.b.pull=1.02,h.b.han=1.05,h.gr=Math.min(1,(this.grudge[l.id]||0)*.34),this.all.push(h)});let o=this.route.start,c=[1,4,2,0,5,3,8,7];if([a,...this.all.slice(1)].forEach((l,u)=>{let d=l===a?6:c[u-1],h=[-3.6,-.6,2.4][d%3];l.reset(o-5-(d/3|0)*6.2-d%3*1.5,h,0),l.b.near=t.ride?.near||l.b.near,l.b.live=this.live,t.solids&&(l.b.near=t.solids),l.ai={tgt:h,plan:n()*.1,cd:2+n()*3,side:1,mood:3+n()*7,hunt:null,pref:-4.2+n()*4.4,wob:n()*9,slipT:14+n()*30,slip:0,blind:0},l.ai&&u&&(l.form=(n()-.5)*.016)}),this.all.slice(1).map(u=>[u.def.skill+(u.form||0)*2,u]).sort((u,d)=>d[0]-u[0]).forEach(([,u],d)=>{u.ai.spot=[24,10,40,-3,58,84,-16,30][d]*e.spread,u.ai.sway=[22,18,24,20,26,30,26,24][d]*e.spread}),a.b.ghost=0,t.police){let l=this.cop=new ma(this,this.all.length,sd,{top:r.top,pull:1.25,han:1.12,tough:.8,fist:.95,nerve:1});l.cop=l.off=!0,l.st="",l.reset(o-200,-4.7,0),l.b.pull=1.25,l.b.han=1.12,l.b.near=t.solids||t.ride?.near||l.b.near,l.b.live=this.live,l.ai={tgt:-4.7,plan:0,cd:1,side:1,mood:1e9,hunt:null,pref:-3,wob:0,slipT:1e9,slip:0,blind:0,spot:0,sway:0},this.beat=e.beat.map(u=>o+this.route.len*(u+(n()-.5)*.08)),this.all.push(l)}this.cars=Array.from({length:34},()=>({on:!1,x:1e6,s:1e6,R:0,c:1,n:0,a:1,b:1,h:1.6,vx:0,vs:0,live:1})),this.nextA=60,this.nextB=40,this.hunters=0;for(let l=0;l<9;l++)this.put(l%3?1:-1,o+150+l*62+n()*30);this.w&&this.bind()}bind(){let t=this.w;for(let n of t.gangL)n.off=!0;let e=0;for(let n of this.all)if(!n.isP){let s=t.gangL[e]||t.addRider(n.b,n.def.look);s.b=n.b,s.off=!!n.off,s.cop=!!n.cop,s.wk=0,s.fx=n,s.col=t.gang.look(n.def.look),s.col.pl=n.i,n.act=s,e++}t.me.fx=this.P,t.me.wk=0,t.me.lh=t.me.lg=-1,t.fade=0,t.cs.f=t.cs.g=null,this.P.act=t.me,t.play=this,t.act=this.live}parked(t){let e=Math.floor(t/240),n=this.pk||=new Map;if(!n.has(e)){let s=[];if(this.o.solids)for(let r of this.o.solids(e*240+1)){let a=Math.abs(r.a*r.c)+Math.abs(r.b*r.n),o=Math.abs(r.a*r.n)+Math.abs(r.b*r.c);Math.abs(r.x)-a<5.5&&s.push({s:e*240+r.s,x:r.x,a,b:o,vs:0,dir:0,still:1})}n.set(e,s),n.size>60&&n.delete(n.keys().next().value)}return n.get(e)}ahead(t){let e=this.parked(t);return t%240>60&&t>0?this.live.concat(e,this.parked(t+240)):this.live.concat(e)}emit(t,e){this.ev.push({type:t,...e})}order(){return this.all.filter(t=>!t.cop).sort((t,e)=>t.fin&&e.fin?t.fin-e.fin:t.fin?-1:e.fin?1:e.s-t.s)}addCash(t,e,n){this.phase==="race"&&(this.cash+=t,this.emit("cash",{n:t,why:e,big:n}))}addNerve(t,e){t.nerve=j(t.nerve+e*t.spec.nerve,0,1)}parkCop(t){let e=this.cop;for(let n=0;n<14;n++)for(let s of[-4.75,4.75]){let r=t+n*9;if(!this.ahead(r).some(a=>Math.abs(a.s-r)<a.b+5&&Math.abs(a.x-s)<a.a+.9)){e.b.reset(r,s,0),e.grip=100,e.atk=null,e.ghost=9,e.off=!1,e.st="wait",e.chase=e.bust=e.far=0,e.ai.tgt=s,e.ai.hunt=null,e.act&&(e.act.wk=0,e.act.lh=e.act.lg=-1);return}}}patrol(){let t=this.cop,e=this.P;if(!t)return;if(t.off){let r=this.beat[0];r!==void 0&&this.phase==="race"&&e.s>r-460&&(this.beat.shift(),e.s<r-200&&this.parkCop(r)),t.act&&(t.act.off=t.off);return}let n=e.s-t.s,s=()=>{t.off=!0,t.st="",t.ghost=9};if(t.b.down)t.st!=="down"&&(t.st="down",this.emit("cop",{k:"down"})),Math.abs(n)>150&&t.b.down.t>4&&(t.b.reset(this.route.start-200,-4.7,0),s());else if(t.st==="wait")t.ghost=9,n>-170&&(t.st="go",t.ghost=1.5,t.push=5,this.emit("cop",{k:"go"}));else if(t.st==="go"){t.chase+=Ft,e.b.down&&t.v>3&&n<9&&(t.b.v=Math.max(0,t.b.v-Ft*7.5)),t.far=n>150?t.far+Ft:0,this.phase!=="race"?t.st="back":(t.far>2.5||t.chase>36)&&(t.st="back",this.emit("cop",{k:"lost"}),t.far>2.5&&this.addCash(300,"Lost the patrol",1));let r=e.b.down,a=Math.abs(n);r&&a<45?t.bust+=Ft*j(1.3-a/40,.25,1):!r&&e.v<7&&a<9?t.bust+=Ft*.8:t.bust=Math.max(0,t.bust-Ft*2),t.bust>this.L.grab&&this.phase==="race"&&(t.st="has",t.bust=0,this.held=v1,this.fined+=this.L.fine,this.busts++,this.emit("cop",{k:"bust",n:this.L.fine}))}else t.st==="has"?this.held||(t.st="back",e.ghost=Math.max(e.ghost,2)):t.st==="back"&&Math.abs(n)>230&&s();t.act&&(t.act.off=t.off)}update(t,e){for(this.c=t,this.acc+=Math.min(e,.1);this.acc>=Ft;)this.acc-=Ft,this.step(t);if(this.w)for(let n of this.all)!n.isP&&n.b.down&&(n.act.ds<420||n.act.wk?n.act.tumble(e):n.b.v=0);return this.sync(this.acc),this.acc/Ft}sync(t){let e=this.w;if(e)for(let n of this.live)n.z=e.Z-(n.s+n.vs*t)+0,n.y=-.15}step(t){this.t+=Ft;let e=this.P;this.pace=le(this.pace??this.L.pace,e.riding?Math.max(e.v,this.L.pace*.93):this.L.pace*.97,.5,Ft);for(let n of this.all)n.b.save();if(this.phase==="grid"){let n=Math.ceil(this.count);this.count-=Ft;let s=Math.ceil(this.count);s!==n&&s<=3&&s>0&&this.emit("count",{n:s}),this.traffic();for(let r of this.all){let a={steer:0,thr:0,brk:1};r.b.t+=Ft,r.b.rpm=le(r.b.rpm,r.isP?t.thr?.75:.12:.35+.3*Math.sin(this.t*5+r.i*2),9,Ft)}this.count<=0&&(this.phase="race",this.clock=0,this.emit("go",{}));return}this.clock+=Ft,this.spawn(),this.traffic(),this.hunters=0;for(let n of this.all)n.ai&&n.ai.hunt===e&&n.riding&&Math.abs(n.s-e.s)<40&&this.hunters++;for(let n of this.all){if(n.hitT+=Ft,n.cd-=Ft,n.tele=Math.max(0,n.tele-Ft),n.off)continue;if(n.ghost>0&&(n.ghost-=Ft),n.b.ghost=n.ghost,n.b.live=n.ghost>0?y1:this.live,n.b.down){this.fallen(n),n.b.step(t);continue}let s=n.isP&&this.held>0?x1:n.isP&&this.phase!=="done"&&!this.auto?t:this.think(n);this.ride(n,s)}this.held>0&&(this.held=this.cop.b.down?0:Math.max(0,this.held-Ft)),this.patrol(),this.contacts(),this.comboT>0&&(this.comboT-=Ft)<=0&&(this.combo=0);for(let n of this.all)!n.fin&&n.s>=this.route.end&&!n.cop&&(n.fin=this.clock,n.isP&&(n.place=this.order().indexOf(n)+1,this.phase="done",this.emit("finish",{place:n.place})))}ride(t,e){let n=t.b,s=this.q||={},r=e.boost&&t.nerve>.02&&!n.side;t.isP?r&&(t.nerve=Math.max(0,t.nerve-Ft*.3)):r=e.boost;let a=t.atk?.tgt;Object.assign(s,{steer:a&&t.atk.p<.5&&t.atk.steer!==void 0&&Math.abs(a.s-n.s)<5&&(!t.isP||Math.abs(e.steer)<.05||e.steer*(a.y-n.y)>0)?t.atk.steer:e.steer,thr:e.thr,brk:e.brk,boost:r}),t.push>0?(t.push-=Ft,n.pull=t.spec.pull*1.55):n.pull=t.spec.pull,n.top=t.isP?t.spec.top*(t.draft>.5?1.05:1):t.vT||t.spec.top,r&&!t.bst&&this.emit("boost",{r:t}),t.bst=r,n.step(s);for(let o of n.ev)o.r=t,o.type==="fall"?this.fell(t,o):o.type==="land"&&t.isP&&o.w&&n.airT0>.45?(this.addCash(Math.round(n.airT0*8)*10,"Air"),this.addNerve(t,.14)):o.type==="knock"&&(this.hurt(t,j(o.u*2.2,3,12),null,0),o.k&&Pr[o.k]&&this.emit("scrape",{r:t})),this.ev.push(o);n.ev.length=0,n.air&&(n.airT0=n.airT),t.isP&&(n.pitch>.16&&this.phase==="race"?(t.wh+=Ft,t.wh>.35&&this.addNerve(t,Ft*.06)):(t.wh>1&&this.addCash(Math.round(t.wh*4)*10,"Wheelie"),t.wh=0),n.d>.5&&n.v>28&&this.addNerve(t,Ft*.035)),t.hitT>2.4&&(t.grip=Math.min(100,t.grip+Ft*(t.isP?9:5))),this.fight(t,e)}fight(t,e){let n=t.atk,s=t.b;if(n){n.t+=Ft,n.p=n.t/n.dur;let r=n.tgt;if(r&&r.riding&&n.p<.5){let a=r.y-s.y,o=r.s-s.s,c=1.02;Math.abs(o)<5&&Math.abs(a)<3.4&&(s.vx+=j((a-Hn(a)*c)*2,-1,1)*Ft*6,n.steer=j(((a-Hn(a)*c)*5-(s.v*Math.sin(s.psi)-r.b.v*Math.sin(r.b.psi))*2.4)/(s.feel.turn*s.han),-1,1),s.v=Math.max(0,s.v+j(r.v-s.v+o*1.6,-9,9)*Ft*4.5))}!n.done&&n.p>=.42&&(n.done=!0,this.strike(t,n)),n.p>=1&&(t.atk=null)}else if(e.atk&&t.cd<=0){let r=this.pick(t),a=e.atk==="kick"?"kick":"punch",o=r?Hn(r.y-s.y):Math.abs(s.inp)>.2?Hn(s.inp):t.side||1,c=a==="punch"?.4:.5;t.isP||(c=Math.max(.6,c*1.5)/(1+(this.L.aggro-1)*.3)),t.side=o,t.atk={type:a,side:o,t:0,p:0,dur:c,tgt:r,done:!1},t.cd=c+(t.isP?.05:.2),t.isP||(t.tele=c*.42),this.emit("swing",{r:t,kind:a})}}pick(t){let e=null,n=1e9;for(let s of this.all)if(s!==t&&s.riding&&!(s.ghost>.4)){let r=Math.abs(s.s-t.s),a=Math.abs(s.y-t.y);r<5&&a<3.4&&r+a*.8<n&&(n=r+a*.8,e=s)}return e}strike(t,e){let n=e.type==="kick"?1.75:1.6,s=null,r=9;for(let c of this.all)if(c!==t&&c.riding&&c.ghost<=0){let l=Math.abs(c.s-t.s),u=(c.y-t.y)*e.side;l<1.7&&u>.1&&u<n&&l+u<r&&(r=l+u,s=c)}if(!s)return;let a=s.atk&&s.atk.p<.42&&!s.atk.done,o=(e.type==="punch"?21:14)*t.spec.fist;t.isP||(o*=s.isP?.62*this.L.hurt:.34),a&&(o*=1.6,s.atk=null,s.cd=.7),o*=s.spec.tough,s.b.shove(e.side*(e.type==="kick"?7.2:2.6)*(s.isP?.8:1),(t.s-s.s)*.3,e.type==="kick"?.55:1.3),t.b.vx-=e.side*(e.type==="kick"?1.3:.5),s.hitDir=e.side,s.b.v*=.985,this.hurt(s,o,t,e.side),this.emit("hit",{r:t,T:s,kind:e.type,cnt:a,side:e.side,dmg:o}),t.isP&&(this.combo++,this.comboT=3.5,this.addNerve(t,a?.16:.08),a&&this.addCash(60,"Counter"),s.ai&&(s.ai.hunt=this.rnd()<.7*this.L.aggro&&s.def.trait!=="runner"?t:s.ai.hunt,s.ai.mood=5))}hurt(t,e,n,s){if(!t.b.down&&(t.grip-=e,t.hitT=0,n&&(t.lastBy=n,t.lastT=this.t),t.grip<=0)){let r=t.b;r.ev.push(),r.fall(n?"ko":"spill",r.v*Math.sin(r.psi)+r.vx,r.v*Math.cos(r.psi),[s||Hn(r.lean),0],4),this.fell(t,{type:"fall",why:n?"ko":"spill"}),this.ev.push({type:"fall",why:"ko",r:t}),r.ev.length=0}}fell(t,e){let n=t.lastBy&&this.t-t.lastT<2.4?t.lastBy:null;t.falls++,t.atk=null,t.grip=0,t.fallV=t.b.v,t.downS=t.s,this.log.by[e.why]=(this.log.by[e.why]||0)+(t.isP?0:1),t.isP||this.log.rivalFalls++;let s=t.b.hitO;s&&s.live&&(s.stop=2.2,s.rollV=(s.rollV||0)+Hn(s.x-t.y)*.5,s.pitV=(s.pitV||0)-.5),t.b.hitO=null,t.isP&&(this.combo=0,this.cond-=this.L.wreck*t.spec.wreck*(.6+.4*j(t.fallV/50,0,1))*j(t.spec.tough,.7,1.1),this.cond<=0&&(this.cond=0,this.phase==="race"&&(this.phase="lost",this.lost="wreck",this.emit("lost",{kind:"wreck"})))),n&&n.isP&&n!==t&&(this.kos++,n.ko++,this.addNerve(n,.35),this.addCash(t.cop?800:250+(this.combo>2?100:0),t.def.name+" down",1),this.emit("ko",{T:t})),t.lastBy=null}fallen(t){let e=t.b.down;if(t.downT=e.t,t.isP){!this.w&&!(this.held>0)&&e.t>(this.c?.thr?2.3:3.2)&&this.back(t.downS+t.fallV*1.15);return}if(t.cop){t.act?.wk||(t.b.s=Math.min(t.b.s,t.downS+t.fallV*1.2*(1-Math.exp(-e.t*1.6))));return}t.act?.wk||(t.b.s=Math.min(t.b.s,t.downS+t.fallV*1.2*(1-Math.exp(-e.t*1.6))));let n=this.P,s=t.s>n.s-6&&t.s<n.s+130&&this.w,r=t.need||=3.2+this.rnd()*2.4;if(e.t>r&&(!s||e.t>r+5)){let a=t.act?.wk?this.w.Z-t.act.body.p[0].z:t.downS+t.fallV*1.1;t.need=0,this.up(t,a,13)}}get canStand(){let t=this.P.b.down,e=this.w?.me;return this.phase!=="lost"&&!(this.held>0)&&t&&t.t>1.3&&(this.c?.thr&&t.t>1.5||e?.lying)}back(t){this.up(this.P,t+2,15),this.emit("up",{r:this.P})}up(t,e,n){let s=j(t.act?.wk?t.act.body.p[0].x:t.b.y,-4.6,4.6),r=1e9;if(this.phase==="grid")return;for(let o of[s,-3.6,-.9,1.2,3.8]){let c=Math.abs(o-s)*.4+(o>0?1.5:0);for(let l of this.ahead(e))l.s>e-14&&l.s<e+60&&Math.abs(l.x-o)<l.a+.8&&(c+=20);c<r&&(r=c,t.upY=o)}t.act&&(t.act.wk=0,t.act.lh=t.act.lg=-1);let a=t.b.feel;t.b.reset(Math.max(e,this.route.start-30),t.upY,n),t.b.feel=a,t.grip=t.isP?100:78,t.ghost=t.isP?2.2:1.6,t.push=t.isP?3.2:2,t.hitT=9,t.atk=null,t.ai&&(t.ai.tgt=t.upY,t.ai.hunt=null,t.ai.blind=0)}lane(t,e,n,s){let r=this.route.zone(t);return-e*(n?r===4||r===0&&e>0?3.82-s:3.75:1.55)}put(t,e){let n=this.cars.find(h=>!h.on),s=this.route.zone(e);if(!n||e>this.route.total-80)return;let r=this.rnd()*yh.reduce((h,f)=>h+Pr[f].w,0),a=yh[0];for(let h of yh)if(r-=Pr[h].w,r<=0){a=h;break}s===4&&a==="bus"&&(a="auto");let o=Pr[a],c=this.rnd()<(a==="bus"||a==="auto"||a==="scoot"?.85:t<0?.72:.58),l=this.lane(e,t,c,o.hw);for(let h of this.live)if(Math.abs(h.s-e)<(h.dir===t?24:16)&&Hn(h.x)===Hn(l))return;let u=ad[this.rnd()*ad.length|0],d=o.v*(.88+this.rnd()*.26)*(s===4?.75:1);Object.assign(n,{on:!0,k:a,dir:t,s:e,x:l,x0:l,out:c,a:o.hw,b:o.hl,hw:o.hw,hl:o.hl,h:o.h,R:Math.hypot(o.hw,o.hl)+.4,vs:d*t,vx:0,v0:d,soft:a==="scoot"?1:0,yaw:t>0?0:Math.PI,spin:0,brk:0,lamp:1,pitch:0,roll:0,heave:0,pitV:0,rollV:0,steer:0,c:a==="auto"?[.8,.52,.02]:u,c2:a==="auto"?[.01,.15,.04]:a==="bus"?[.75,.68,.5]:u,stop:0,honk:0,close:0,ph:this.rnd()*9}),this.live.push(n)}spawn(){let t=this.P,e=this.L.traffic,n=this.route.zone(t.s+480);this.nextA-=Math.max(0,t.v-14)*Ft,this.nextB-=(t.v+14)*Ft;let s=t.s+500+this.rnd()*60,r=n===3?1.25:1;this.nextA<=0&&(this.put(1,s),this.nextA=Ht(75,200,this.rnd())/e*r),this.nextB<=0&&(this.put(-1,s),this.nextB=Ht(130,340,this.rnd())/e*r)}traffic(){let t=this.P,e=this.live;for(let n=e.length-1;n>=0;n--){let s=e[n];if(s.s<t.s-110||s.s>t.s+720){s.on=!1,e.splice(n,1);continue}let r=s.v0;s.stop>0&&(s.stop-=Ft,r=Math.min(r,3));for(let h of e)if(h!==s&&h.dir===s.dir&&Math.abs(h.x-s.x)<1.5){let f=(h.s-s.s)*s.dir-s.b-h.b;f>0&&f<16&&(r=Math.min(r,Math.abs(h.vs)*f/16))}for(let h of this.all){let f=(h.s-s.s)*s.dir-s.b;if(f>-1&&f<32&&Math.abs(h.y-s.x)<s.a+.7){let g=h.b.down?0:h.v*s.dir;g<r&&(r=Math.min(r,Math.max(0,g)+(f<5?0:f*.45)))}}let a=Math.abs(s.vs),o=a+j(r-a,-20*Ft,4*Ft),c=(o-a)/Ft;s.vs=o*s.dir,s.s+=s.vs*Ft,s.spin+=o*Ft/.29,s.brk=le(s.brk,c<-3?1:0,12,Ft),s.pitV+=((j(-c*.0022,-.02,.045)-s.pitch)*90-s.pitV*5)*Ft,s.pitch+=s.pitV*Ft,s.rollV+=((j(wn(s.s)*o*o*.012*s.dir,-.05,.05)+Math.sin(s.s*.13+s.ph)*.004-s.roll)*70-s.rollV*3.6)*Ft,s.roll+=s.rollV*Ft;let l=s.s-t.s;s.out&&(s.x0=this.lane(s.s+s.dir*12,s.dir,1,s.a));let u=s.x0+(s.k==="auto"?Math.sin(this.t*.7+s.ph)*.14:0);s.dir<0&&l>0&&l<70&&Math.abs(t.y-s.x)<1.7&&(u=Math.min(4.6,s.x0+.8),s.honk||(s.honk=1,this.emit("honk",{c:s})));let d=j((u-s.x)*1.4,-1.1,1.1);s.vx=le(s.vx,d,4,Ft),s.x+=s.vx*Ft,s.steer=j(s.vx/Math.max(o,4)*1.5*s.dir,-.4,.4),s.yaw=(s.dir>0?0:Math.PI)-s.vx/Math.max(o,6)*s.dir}}contacts(){let t=this.P,e=t.b;if(t.riding&&this.phase==="race"){let n=0;for(let s of this.live){let r=Math.abs(s.s-e.s),a=Math.abs(s.x-e.y);!s.close&&r<s.b+.8&&a<s.a+1.15&&Math.abs(e.v-s.vs)>17&&t.ghost<=0&&(s.close=1,this.near++,this.combo++,this.comboT=3.5,this.addNerve(t,s.dir<0?.15:.1),this.addCash(s.dir<0?40:25,"Close"),this.emit("near",{c:s,side:Hn(s.x-e.y)})),s.dir>0&&s.s-e.s>2&&s.s-e.s<20&&a<1.3&&(n=1)}for(let s of this.all)s!==t&&s.riding&&s.s-e.s>1.5&&s.s-e.s<13&&Math.abs(s.y-e.y)<1&&(n=1);t.draft=le(t.draft,n,2.5,Ft),n&&this.addNerve(t,Ft*.03)}for(let n=0;n<this.all.length;n++){let s=this.all[n];if(!(!s.riding||s.ghost>0))for(let r=n+1;r<this.all.length;r++){let a=this.all[r];if(!a.riding||a.ghost>0)continue;let o=a.s-s.s,c=a.y-s.y;if(Math.abs(o)>1.95||Math.abs(c)>.64)continue;let l=s.b,u=a.b;if(Math.abs(s.b.pr.s-a.b.pr.s)>=1.9){let[d,h]=o>0?[s,a]:[a,s],f=d.b.v-h.b.v;if(f>0){if(d.b.v-=f*.7,h.b.v+=f*.25,f>5&&(d.b.shake(.3),h.b.shake(.35),h.b.cfV+=.6),f>14){let g=d.isP||h.isP?1:.3;this.hurt(h,12*g,d,Hn(h.y-d.y)),this.hurt(d,9*g,null,0)}d.b.s=h.b.s-1.96,(d.isP||h.isP)&&this.emit("bump",{u:f})}}else{let d=Hn(c||1),h=(.65-Math.abs(c))/2,f=s.isP?.7:1,g=a.isP?.7:1,y=l.v*Math.sin(l.psi)+l.vx,m=u.v*Math.sin(u.psi)+u.vx,p=(y-m)*d;if(l.y-=h*d*f,u.y+=h*d*g,p>0&&(l.vx-=p*d*.62*f,u.vx+=p*d*.62*g,l.leanV-=p*d*.22,u.leanV+=p*d*.22,p>1.6&&(l.shake(p*.07),u.shake(p*.07),(s.isP||a.isP)&&this.emit("bump",{u:p,side:s.isP?d:-d}),p>3))){let E=s.isP||a.isP?1:.3;this.hurt(a,p*1.6*(s.isP?1:.6)*E,s,d),this.hurt(s,p*.8*E,null,-d)}}}}}think(t){let e=t.ai,n=this.P,s=t.b,r=this.L,a=e.c||={steer:0,thr:1,brk:0,atk:null,boost:!1};a.atk=null,a.boost=!1;let o=t.def.trait,c=n.s-s.s,l=t.isP;e.cd-=Ft,e.mood-=Ft;let u=t.spec.top,d=this.route.zone(s.s);if(t.cop){if(t.st==="wait"||t.st==="has")return a.steer=0,a.thr=0,a.brk=1,a;let p=n.b.down;e.hunt=t.st==="go"&&n.riding&&n.ghost<=0?n:null,u=t.st==="back"?16:p?c>5?Math.sqrt(15*(c-4)):0:Math.min(n.spec.top*r.cap,n.v+j(c*.35,-9,12)),e.pref=t.st==="back"?-4:p?n.y+(n.y>0?-1.3:1.3):n.y+e.side*1.2}else if(!l&&this.phase==="race"){let p=(s.s-this.route.start)/this.route.len,E=Wt(r.dash-.04,r.dash+.04,p),x=n.spec.base*1.075,b=r.dashV*(.965+.035*t.def.skill+(t.form||0))*(1+(n.spec.base-54)/54*.3),T=e.spot+e.sway*Math.sin(this.clock*(.1+t.i*.008)+t.i*1.9),S=T+c,_=j(this.pace+j(S*.14,-8,8),r.pace*(r.wait-(e.spot<35?j((-c-70)*9e-4,0,.11):0)),Math.min(x,r.keep*(1+(n.spec.base-54)/54*.3)+j((c-8)*.12,0,7.5)));u=Ht(_,b+j((c-12)*.07,0,4.5)-j((-c-70)*.03,0,3.5),E),this.clock<8&&(u=Math.min(u,t.spec.top*(.9+this.clock*.0125))),u=Math.min(u,x)}if((this.phase==="done"||s.s>this.route.end)&&(u=s.s>this.route.end+90?0:Math.min(u,27)),!l&&!t.cop&&this.phase==="race"&&(e.slip>0?e.slip-=Ft:(e.slipT-=Ft*r.slip*(o==="wild"?1.5:o==="runner"?.7:1))<=0&&(e.slipT=20+this.rnd()*40,e.slip=1.1+this.rnd()*1.3,e.kind=this.rnd()<.55?"blind":"wide",e.dir=Math.abs(wn(s.s+40))>.0012?-Hn(wn(s.s+40)):this.rnd()<.5?-1:1)),!l&&e.mood<=0){e.mood=3.5+this.rnd()*6;let p=t.def.aggro*r.aggro+(t.gr||0)*.5;if(e.hunt=o!=="runner"&&this.hunters<r.hunters+(o==="pair"?1:0)&&Math.abs(c)<60&&n.riding&&n.ghost<=0&&this.clock>9&&this.rnd()<p?n:null,!e.hunt&&this.rnd()<.22*t.def.aggro){let E=this.all.find(x=>x!==t&&!x.isP&&x.riding&&Math.abs(x.s-s.s)<22);E&&(e.hunt=E)}e.side=this.rnd()<.5?1:-1,t.def.id==="idli"&&(e.side=1),t.def.id==="vada"&&(e.side=-1),e.pref=o==="wild"?-4.4+this.rnd()*8.2:-4.6+this.rnd()*5,e.block=this.rnd()<r.block*(o==="blocker"?1.6:1)}let h=e.pref,f=e.hunt;if(!l&&!f&&e.block&&c<-3&&c>-26&&n.riding&&this.clock>9&&(h=n.y),f&&(!f.riding||f.ghost>0||Math.abs(f.s-s.s)>80))e.hunt=null;else if(f){let p=f.s-s.s,E=f.y-s.y;Math.abs(p)<9&&Math.abs(E)>.5&&(e.side=E>0?1:-1),h=f.y-e.side*1.12,(h<(e.near?-3.2:-5.2)||h>(e.nearR?3.2:5.2))&&(e.side*=-1,h=f.y-e.side*1.12),Math.abs(p)<60&&(u=Math.min(n.spec.top*(t.cop?r.cap:1.06),f.v+j(p*1.1,-12,12))),o==="blocker"&&p<4&&p>-26&&(h=f.y,u=f.v+j((-6+p*-1)*.8-1,-9,6),Math.abs(p)<3&&(h=f.y-e.side*1.15)),Math.abs(p)<1.6&&Math.abs(E)<1.6&&Math.abs(E)>.5&&e.cd<=0&&(a.atk=this.rnd()<.3||Math.abs(f.y)>4&&E*f.y>0&&this.rnd()<.5?"kick":"hit",e.cd=(Ht(2,.95,j(t.def.aggro+(t.gr||0)*.3,0,1))+this.rnd()*.9)/r.aggro*(f.isP?1.5:1.25))}if(l&&this.auto?.fight&&this.pick(t)&&t.cd<=0&&this.rnd()<.04&&(a.atk=this.rnd()<.3?"kick":"hit"),(e.plan-=Ft)<=0){e.plan=.1+t.i%4*.012;let p=e.slip>0&&e.kind==="blind",E=d===4?4.7:5,x=this.ahead(s.s),b=s.v*Math.sin(s.psi)+s.vx,T=1e9,S=s.y,_=0;for(let M=0;M<13;M++){let w=-E+M*E/6,v=Math.abs(w-h)*(f?1.5:.5)+Math.abs(w-s.y)*.5+Math.abs(w-e.tgt)*.5+(w>0&&!f?1.2:0),A=0;for(let C of x){if(p&&!C.still)continue;let D=s.v-C.vs,U=C.s-s.s;if(U<-C.b-2||U>260||D<-2)continue;let N=Math.max(0,U-C.b-1)/Math.max(D,3);if(N>5.6)continue;let k=Math.max(0,N-.32),G=s.y+b*Math.min(N,.32),F=w-G,X=Hn(F),K=X*b*k+1.8*k*k,at=G+X*Math.min(Math.abs(F),K,3.6*k),At=C.a+.88,Nt=Math.abs(C.x+(C.vx||0)*Math.min(N,1.5)-at);Nt<At?(v+=90/(N+.25),N<1.9&&(A=1)):Nt<At+.5&&(v+=7/(N+.3)),(w-C.x)*(s.y-C.x)<0&&N<.85&&(v+=60)}for(let C of this.all)if(C!==t&&C!==f&&C.riding){let D=C.s-s.s;D>-2&&D<16&&Math.abs(C.y-w)<1?v+=s.v>C.v?6:2:D>0&&D<60&&C.b.down&&Math.abs(C.y-w)<1.3&&(v+=25)}v<T&&(T=v,S=w,_=A)}e.near=x.some(M=>M.still&&M.x<0&&M.s>s.s-4&&M.s<s.s+70),e.nearR=x.some(M=>M.still&&M.x>0&&M.s>s.s-4&&M.s<s.s+70),e.tgt=e.slip>0&&e.kind==="wide"?j(e.dir*(Math.abs(wn(s.s))>.002?6.4:5.3),e.near?-3:-9,e.nearR?3:9):S,e.brk=_}let g=s.feel,y=g.turn*s.han,m=(e.tgt-s.y)*1.5-(s.v*Math.sin(s.psi)+s.vx+(9.81*Math.tan(s.lean)-wn(s.s)*s.v*s.v)*.16)*2.1+(1-g.bend)*wn(s.s)*s.v*s.v;return t.vT=Math.max(u,6),a.steer=Math.abs(m)<.15?0:j(m/y,-1,1),a.thr=s.v<u&&!(e.brk&&s.v>7)?1:0,a.brk=e.brk&&s.v>9?.9:s.v>u+5?j((s.v-u)*.06,0,.8):0,t.cop&&s.v>u+1&&(a.thr=0,a.brk=j((s.v-u)*.25,0,1)),u<=0&&(a.thr=0,a.brk=t.cop?1:.5,t.vT=0),a.brk&&(a.thr=0),a}},y1=[];var Mt=i=>document.querySelector(i),Bi=i=>[...document.querySelectorAll(i)],rs=globalThis.__FILES,Ns=document.body,oe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},Wn=Object.keys(yr),md=/^(d_|(zp|lg|gs|lm|ls)\d|zsun|sky_d)/,_1=i=>new Set(Object.keys(rs).filter(t=>!md.test(t)||t.startsWith("d_")===(Wn[i]==="day")).map(t=>rs[t])),Rh=1,od=0,cd=new Set,ld={},Wo=i=>{Mt("#bar i").style.transform=`scaleX(${i})`};globalThis.__load=async i=>{let t=rs[i];ld[t]||=globalThis.__imp(t).then(s=>(od++,Wo(.8*Math.min(1,od/Rh)),s.default));let e=await ld[t],n=df(e[i]);return!md.test(i)&&(!/^r_/.test(i)||cd.has(i))&&(e[i]=null),cd.add(i),n};var xa=Mt("#c"),Vn=matchMedia("(pointer:coarse)").matches,dn=new URLSearchParams(location.search),be=new Vo,Gn=Object.keys(ji),$={map:0,hour:0,bike:0,rider:0,level:1,cash:0,races:0,wins:0,best:{},grudge:{},feel:0,view:0,sfx:1,mus:.7,q:-1,own:null,up:{}};try{Object.assign($,JSON.parse(localStorage.getItem("mk_save")||"{}"))}catch{}var jn=()=>{if(!dn.has("ride"))try{localStorage.setItem("mk_save",JSON.stringify($))}catch{}};for(let[i,t]of[["map",Gn.length],["hour",Wn.length],["bike",Je.length],["rider",tn.length],["level",3],["feel",hn.length],["view",Ar.length]])$[i]=j($[i]|0,0,t-1);{let i=Je.map(t=>t.id);$.own=[...new Set([i[0],...Array.isArray($.own)?$.own:[i[$.bike]]])].filter(t=>i.includes(t)),$.cash=Math.max(0,$.cash|0),(!$.up||typeof $.up!="object")&&($.up={})}Wn.includes(dn.get("hour"))&&($.hour=Wn.indexOf(dn.get("hour")));var ct,yt=null,ae="open",Ma=[],Cs=0,vi={},Ps={},Is=!1,yi=0,Dn=!0,Dr=0,hd=0,gd=i=>i+(i===1?"st":i===2?"nd":i===3?"rd":"th");var Mh=i=>`${i/60|0}:${(i%60).toFixed(1).padStart(4,"0")}`,bi=(i,t,e)=>be.event({type:"ui",k:i,g:t,p:e}),ud=()=>{let i=innerWidth,t=innerHeight;xa.style.width=i+"px",xa.style.height=t+"px",ct.resize(i,t,devicePixelRatio||1)},Ur=i=>{clearTimeout(hd);let t=Mt("#fade");t.style.transition="opacity .16s",t.style.opacity=1,hd=setTimeout(()=>{i(),ct.post.first=!0,t.style.transition="opacity .5s",t.style.opacity=0},170)},xi=(i,t,e,n,s,r,a,o)=>{i.up.set(0,1,0),i.position.set(t,e,n),i.lookAt(s,r,a),i.fov=o*(i.aspect<1?1.45:1)},ui=()=>performance.now()/1e3;var wh=[(i,t,e)=>xi(i,t.x+2.4-e*.25,.62,t.z-5.4+e*.55,t.x-.3,.95,t.z+1.5,44),(i,t,e)=>xi(i,j(t.x-3.4,-6.5,5),1+e*.1,t.z+3.4-e*.7,t.x+.4,.8,t.z-2,52),(i,t,e)=>xi(i,j(t.x*.4+2,-5,5),3.4+e*.5,t.z+9+e*.4,t.x*.6,.9,t.z-12,46),(i,t,e)=>xi(i,t.x+1.7,.46,t.z+1.9-e*.32,t.x-.15,.74,t.z-.5,48)],qo=0,Fr=0,Ls=i=>{ct.mode="x",ct.shot=i,Fr=ui(),ct.post.first=!0},vd=()=>{ct.mode="ride",ct.view=$.view,ct.post.first=!0,ct.cs.roll=0,ct.cs.f=ct.cs.g=null},xd=i=>Ls((t,e)=>{i(t,e,ui()-Fr),t.aspect>1.2&&t.rotateY(.15)}),ba=()=>{Dn=!0,ta(Gn[$.map]),ct.setRoute(),ct.show("all"),ct.wear(tn[$.rider],Je[$.bike]);let i=Gt.r.len;yt=new Lr({ride:ct.sim,world:ct,level:1,seed:Math.random()*1e6|0,rider:tn[$.rider],bike:Je[$.bike]}),yt.auto={fight:1};let t=i*[.03,.16,.3,.62,.72][Math.random()*5|0];yt.all.forEach((e,n)=>{e.reset(Gt.r.start+t-n*3.4+8,-3.2+n%3*2.3,40),e.ai&&(e.ai.mood=1+n*.4)}),yt.phase="race",yt.clock=12,yt.cars.forEach(e=>{e.on=!1}),yt.live.length=0;for(let e=0;e<5;e++)yt.put(e%2?1:-1,ct.sim.s+120+e*70);ct.sim.feel=hn[0],qo=0,xd(wh[0]),be.quiet()},Xo=i=>{Dn=!1,yt=null,ct.play=null,ct.act=[];for(let t of ct.gangL)t.off=!0;ct.me.fx=null,ta(Gn[$.map]),ct.setRoute(),ct.sim.reset(Gt.r.start-1.5,-1.3,0),ct.sim.v=0,ct.show(i),ct.wear(tn[$.rider],Je[$.bike])},b1={race:()=>"",shop:()=>`${Nn($.cash)} to spend`,how:()=>"",set:()=>"",resume:()=>"",again:()=>"",quit:()=>""},nn=(i,t)=>{!t&&ae!==i&&Ma.push(ae),ae=i;for(let n of Bi(".scr"))n.classList.toggle("on",n.id===i);if(Ns.classList.toggle("race",!i),!i){document.activeElement?.blur();return}let e=Mt("#"+i);M1(e)},M1=i=>{let t=i.querySelector("[data-a].sel")||i.querySelector(".list button, .btn");t?.closest(".list")?zr(t):i.querySelector(".btn")?.focus({preventScroll:!0}),i.querySelector(".sheet")&&(i.querySelector(".sheet").scrollTop=0)},zr=i=>{i.closest(".list").querySelectorAll("button").forEach(e=>e.classList.toggle("sel",e===i));let t=i.closest(".scr").querySelector(".say");t&&(t.textContent=b1[i.dataset.a]?.()||"")},Nn=i=>"\u20B9"+Math.round(i).toLocaleString("en-IN"),Sn=()=>Je[$.bike],Oi=(i=Sn())=>$.own.includes(i.id),Ch=(i=Sn())=>$.up[i.id]||{},w1=()=>rd(Sn(),Oi()?Ch():{}),Sh=i=>$.cash>=i?"":` You have ${Nn($.cash)}, ${Nn(i-$.cash)} short.`,yd=(i,t)=>$.cash<i?(bi("thud",.5,1.2),!1):($.cash-=i,t(),jn(),be.event({type:"buy"}),!0),_d=()=>yd(Sn().price,()=>$.own.push(Sn().id)),_i=[{k:"map",t:"Road",n:Gn.length,v:()=>ji[Gn[$.map]].name,note:()=>{let i=ji[Gn[$.map]],t=$.best[Gn[$.map]+$.level];return`${(i.len/1e3).toFixed(1)} km. ${i.note}`+(t?` Your best is ${Mh(t.t)}.`:"")}},{k:"hour",t:"Time of day",n:Wn.length,v:()=>yr[Wn[$.hour]].n,note:()=>Wn[$.hour]==="day"?"Clear sky and a dry road.":"Low sun, wet road, lamps on."},{k:"level",t:"Rivals",n:3,v:()=>Cr[$.level].name,note:()=>Cr[$.level].note},{k:"bike",t:"Bike",n:Je.length,v:()=>Je[$.bike].name,note:()=>Oi()?Sn().note:`${Sn().note} ${Nn(Sn().price)} to buy.${Sh(Sn().price)}`},{k:"rider",t:"Rider",n:tn.length,v:()=>tn[$.rider].name,note:()=>tn[$.rider].note}],kn=0,Zo="",bd=i=>{let t=$.hour;if(ct.tod===Wn[t]&&!ct.busy)return i?.();Rh=1e9,Mt("#nt").textContent="Changing the light",ct.light(Wn[t]).then(()=>{$.hour===t&&(ct.post.first=!0,ae==="ready"&&ks(),i?.())}).catch(()=>{$.hour=Wn.indexOf(ct.tod),jn(),ae==="ready"&&(ks(),Mt("#nt").textContent="That light could not be loaded. Try again.")})},Ph=()=>{let i=_i[kn].k,t=i==="map"||i==="hour"||i==="level"?"road":i;Zo!==t+(t==="road"?$.map:"")&&(Zo=t+(t==="road"?$.map:""),Ur(()=>{t==="road"?(Xo(""),Dr=Gt.r.start+260,ct.sim.s=Dr,Ls((e,n)=>{let s=Math.sin(ui()*.17)*3.2;xi(e,s,7.4+Math.sin(ui()*.23)*1.6,n.z,s*.4,2.6,n.z-34,56)})):t==="bike"?(Xo("bike"),Ls((e,n)=>{let s=2.25+(ui()-Fr)*.16,r=e.aspect<1?3.4:2.9;xi(e,n.x+Math.sin(s)*r,.86,n.z+Math.cos(s)*r,n.x,.34,n.z,40)})):(Xo("all"),Ls((e,n)=>{let s=2.62+Math.sin((ui()-Fr)*.22)*.42,r=2.5;xi(e,n.x+Math.sin(s)*r,1.25,n.z+Math.cos(s)*r,n.x,.72,n.z,42)}))}))},ks=()=>{Bi("#opts .opt").forEach((i,t)=>{i.classList.toggle("sel",t===kn),i.querySelector("b").textContent=_i[t].v()}),Mt("#nt").textContent=_i[kn].note(),Mt("#plan").classList.toggle("on",kn===0),kn===0&&E1(ji[Gn[$.map]]),Md(Mt("#go"),Oi()?"Race":"Buy "+Nn(Sn().price),Oi()||$.cash>=Sn().price)},Md=(i,t,e)=>{i.firstChild.data=t,i.disabled=!e},Ih=i=>{kn=(i+_i.length)%_i.length,ks(),Ph()},wd=i=>{let t=_i[kn];$[t.k]=($[t.k]+i+t.n)%t.n,jn(),bi("swing",.4,1+i*.1),ks(),t.k==="hour"?bd():(t.k==="bike"||t.k==="rider")&&ct.wear(tn[$.rider],Je[$.bike]),Ph()},S1=()=>{Zo="",nn("ready",!0),kn=0,ks(),Ph()};_i.forEach((i,t)=>{let e=oe("div","opt"),n=oe("span");e.append(oe("small","",i.t),oe("b"));for(let[s,r,a]of[["\u2039",-1,"Previous "],["\u203A",1,"Next "]]){let o=oe("button","arr",s);o.setAttribute("aria-label",a+i.t.toLowerCase()),o.onclick=c=>{c.stopPropagation(),kn!==t&&(kn=t),wd(r)},n.append(o)}e.append(n),e.onclick=()=>Ih(t),Mt("#opts").append(e)});{let i=oe("button","btn","Race");i.id="go",i.append(oe("kbd","","Enter")),i.onclick=()=>as(),Mt("#opts").append(i)}var E1=i=>{let t=Gt.k===Gn[$.map]?Gt.r:ta(Gn[$.map]),e=[],n=[],s=0,r=0,a=0;for(let m=t.start;m<=t.end;m+=20)a+=t.curv(m)*20*2.2,s+=Math.cos(a)*20,r+=Math.sin(a)*20,e.push([s,r,m]),n.push(t.height(m));let o=(m,p,E)=>{let x=Math.min(...m.map(M=>M[0])),b=Math.max(...m.map(M=>M[0])),T=Math.min(...m.map(M=>M[1])),S=Math.max(...m.map(M=>M[1])),_=Math.min(p/(b-x),E/Math.max(S-T,1));return M=>[(M[0]-x)*_+(p-(b-x)*_)/2,(M[1]-T)*_+(E-(S-T)*_)/2]},c=o(e,410,96),l=e.map(m=>{let[p,E]=c(m);return[p+10,E+22]}),u=m=>m.map((p,E)=>(E?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(""),d=Math.max(...n,8),h=`<path d="${u(l)}" fill="none" stroke="#11151a" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="${u(l)}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;for(let m of t.S)if(m.a>t.start){let p=j(Math.round((m.a-t.start)/20),0,l.length-1);h+=`<circle cx="${l[p][0].toFixed(1)}" cy="${l[p][1].toFixed(1)}" r="5.5" fill="#11151a" stroke="#fff" stroke-width="3"/>`}let f=l[0],g=l[l.length-1];h+=`<circle cx="${f[0]}" cy="${f[1]}" r="9" fill="#ffd12b" stroke="#11151a" stroke-width="3"/><circle cx="${g[0]}" cy="${g[1]}" r="9" fill="#ff4530" stroke="#11151a" stroke-width="3"/>`;let y=n.map((m,p)=>[10+p/(n.length-1)*410,180-(m+1)/(d+1)*30]);h+=`<path d="${u(y)}L420 184L10 184Z" fill="#fff" opacity=".38"/>`,Mt("#plan").innerHTML=h},Ye=0,T1=["Bike",...Ir.map(i=>i.name)],ya=i=>Ch()[Ir[i].id]||0,wa=()=>{let i=Oi(),t=Sn();Mt("#purse").replaceChildren(oe("small","","In your pocket"),Nn($.cash)),Bi("#gars .opt").forEach((a,o)=>{if(a.classList.toggle("sel",o===Ye),!o)a.querySelector("b").textContent=t.name;else{let c=ya(o-1);a.querySelector("b").textContent=i?c>2?"Full":Nn(Ir[o-1].price[c]):"\u2013",a.querySelectorAll(".pips i").forEach((l,u)=>l.classList.toggle("on",i&&u<c))}});let e=Ye&&Ir[Ye-1],n=Ye?ya(Ye-1):0,s=Ye?e.price[n]:t.price,r=Mt("#buy");Mt("#gt").textContent=i?Ye?n>2?`Nothing left to do to the ${e.name.toLowerCase()}.`:e.note[n]+Sh(s):`${t.note} It's yours.`:`${t.note} ${Nn(t.price)} to buy.${Sh(t.price)}`,Md(r,i?Ye&&n<3?"Buy "+Nn(s):"Race":"Buy "+Nn(t.price),i?!Ye||n>2||$.cash>=s:$.cash>=t.price)},Sd=i=>{Ye=(i+4)%4,wa()},Ed=i=>{$.bike=($.bike+i+Je.length)%Je.length,bi("swing",.4,1+i*.1),ct.wear(tn[$.rider],Sn()),Oi()&&jn(),wa()},Td=()=>{if(!Oi())_d();else if(Ye&&ya(Ye-1)<3){let i=Ir[Ye-1];yd(i.price[ya(Ye-1)],()=>{$.up[Sn().id]={...Ch(),[i.id]:ya(Ye-1)+1}})}else return as();wa()},A1=(i,t)=>{let e=2.25+(ui()-Fr)*.16,n=i.aspect<1?3.4:2.9;xi(i,t.x+Math.sin(e)*n,.86,t.z+Math.cos(e)*n,t.x,.34,t.z,40)},R1=()=>{nn("shop",!0),Ye=0,wa(),Zo="shop",Ur(()=>{Xo("bike"),Ls(A1)})};T1.forEach((i,t)=>{let e=oe("div","opt");if(e.append(oe("small","",i),oe("b")),t){let n=oe("div","pips");n.append(oe("i"),oe("i"),oe("i")),e.append(n)}else{let n=oe("span");for(let[s,r,a]of[["\u2039",-1,"Previous bike"],["\u203A",1,"Next bike"]]){let o=oe("button","arr",s);o.setAttribute("aria-label",a),o.onclick=c=>{c.stopPropagation(),Ye=0,Ed(r)},n.append(o)}e.append(n)}e.onclick=()=>Sd(t),Mt("#gars").append(e)});{let i=oe("button","btn","Buy");i.id="buy",i.append(oe("kbd","","Enter")),i.onclick=()=>Td(),Mt("#gars").append(i)}var Lh=(i,t,e,n)=>t.map((s,r)=>{let a=oe("button","",s);return a.onclick=()=>{n(r),jn(),Jo()},Mt(i).append(a),a}),C1=["Automatic","Low","Medium","High","Best"],P1=Lh("#fb",hn.map(i=>i.n),0,i=>Ad(i)),I1=Lh("#vb",Ar.map(i=>i.n),0,i=>Dh(i)),L1=Lh("#qb",C1,0,i=>{$.q=i-1,ct.sc_=1,$.gfx=0,ct.setQ(i?i-1:Aa(kh(ct.r.getContext()),Vn)),Qe.lock=!!i,jn()}),Jo=()=>{P1.forEach((i,t)=>i.setAttribute("aria-pressed",t===$.feel)),I1.forEach((i,t)=>i.setAttribute("aria-pressed",t===$.view)),L1.forEach((i,t)=>i.setAttribute("aria-pressed",t===$.q+1)),Mt("#ft").textContent=hn[$.feel].t,Mt("#sx").value=$.sfx,Mt("#mx").value=$.mus},Ad=i=>{$.feel=(i+hn.length)%hn.length,yt&&!Dn&&(ct.sim.feel=hn[$.feel])},Dh=i=>{$.view=(i+Ar.length)%Ar.length,ct.mode==="ride"&&vd()};for(let[i,t]of[["#sx","sfx"],["#mx","mus"]])Mt(i).oninput=e=>{$[t]=be[t]=+e.target.value,be.vol(),jn(),t==="sfx"&&bi("thud",.6)};be.sfx=$.sfx;be.mus=$.mus;var D1={keys:[[["\u2190","\u2192"],"Steer",["ArrowLeft","ArrowRight"]],[["\u2191"],"Gas",["ArrowUp"]],[["\u2193"],"Brake",["ArrowDown"]],[["Space"],"Boost",["Space"]],[["X"],"Punch",["KeyX"]],[["C"],"Kick",["KeyC"]],[["V"],"Change the camera",["KeyV"]],[["F"],"Change the handling",["KeyF"]],[["P"],"Pause",["KeyP"]],[["W","A","S","D"],"Ride with these instead",["KeyW","KeyA","KeyS","KeyD"]]],pads:[[["Stick"],"Steer",[]],[["RT"],"Gas",[]],[["LT"],"Brake",[]],[["A"],"Boost",[]],[["X"],"Punch",[]],[["B"],"Kick",[]],[["Y"],"Change the camera",[]],[["Menu"],"Pause",[]]]},Nh=i=>{Bi("#hw button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.h===i)),Mt("#hand").style.display=i==="hand"?"":"none";let t=Mt("#keys");t.hidden=i==="hand",t.replaceChildren();for(let[e,n,s]of D1[i]||[]){let r=oe("div"),a=oe("span");e.forEach((o,c)=>{let l=oe("b","cap",o);l.dataset.c=s[c]||"",a.append(l)}),r.append(a,n),t.append(r)}};Bi("#hw button").forEach(i=>{i.onclick=()=>Nh(i.dataset.h)});var en={pos:Mt("#pos b"),sp:Mt("#sp"),bo:Mt(".bo"),dn:Mt("#dn"),big:Mt("#big"),log:Mt("#log"),tags:Mt("#tags"),way:Mt("#way")},Nr=[],_h=[],_a="",Eh={},ss=(i,t,e)=>{Eh[i]!==t&&(Eh[i]=t,e(t))},Rs=(i,t)=>{let e=en.big;e.className=t?"name":"",e.textContent=i,e.offsetWidth,e.classList.add("see")},$o=(i,t)=>{let e=oe("div","",i+" ");for(t&&e.append(oe("b","","+"+t)),en.log.append(e);en.log.children.length>2;)en.log.firstChild.remove();setTimeout(()=>e.remove(),2400)},as=()=>{if(!Oi()){if(ae==="ready"){Ih(3),_d()&&(ks(),ct.wear(tn[$.rider],Sn()));return}$.bike=0}if(ct.tod!==Wn[$.hour]||ct.busy)return bd(as);ae===""&&!yi&&yt&&!Dn&&!Is&&yt.clock<.1||(jn(),window.dispatchEvent(new window.Event("mk:race")),bi("go",.4,.8),vi={},Ps={},Ma=[],nn("",!0),Ur(()=>{Dn=!1,Is=!1,yi=0,ta(Gn[$.map]),ct.setRoute(),ct.show("all"),ct.wear(tn[$.rider],Je[$.bike]),ct.fade=0,ct.sim.feel=hn[$.feel],yt=new Lr({ride:ct.sim,world:ct,level:$.level,seed:$.races*7+$.map+1+(Math.random()*1e3|0),rider:tn[$.rider],bike:w1(),grudge:$.grudge,police:1}),ct.sim.feel=hn[$.feel],be.tune(Gt.r.tune),_a="",Eh={},en.log.replaceChildren(),en.way.querySelectorAll("em").forEach(e=>e.remove()),Nr=yt.all.map((e,n)=>oe("em",e.cop?"cop":n?"":"me")),Nr.slice(1).forEach(e=>en.way.append(e)),en.way.append(Nr[0]);let i=ct.sim,t=ui();Ls((e,n)=>{let s=j((ui()-t)/2.5,0,1),r=s*s*(3-2*s),a=Ht(2.55,Math.PI*2,r),o=Ht(6.4,4.9,r),c=Ht(.7,2.5,r);xi(e,j(n.x*(1-r*.1)+Math.sin(a)*o*.8,-7,7.4),c,n.z+Math.cos(a)*o-Ht(3,0,r),n.x*.7,Ht(.9,.8,r),n.z-Ht(1.5,7,r),Ht(38,50,r))}),!Vn&&$.races<2?Us("Arrow keys to ride, X to punch, C to kick, Space to boost",9):Vn&&$.races<2&&Us("Slide your left thumb to steer",6)}))},Us=(i,t)=>{let e=Mt("#hint");e.textContent=i,e.classList.add("see"),clearTimeout(Us.t),Us.t=setTimeout(()=>e.classList.remove("see"),t*1e3)},os=i=>{Dn||!yt||yi&&i||(Is=i,vi={},i?(Ma=[],nn("pause",!0),be.quiet()):(nn("",!0),Cs=0))},Rd=()=>{yi=2;let i=yt.order(),t=yt.P,e=yt.phase==="lost",n=e?9:t.place,s=i.map(f=>({r:f,t:f.fin||yt.clock+Math.max(0,Gt.r.end-f.s)/45,est:!f.fin}));if(e){let f=s.findIndex(g=>g.r===t);s.push(...s.splice(f,1))}else s.sort((f,g)=>f.t-g.t);let r=e?0:Math.round([6e3,4e3,2800,1800,1200,800,500,300,150][n-1]*Cr[$.level].purse),a=yt.cash+r,o=Math.min(yt.fined,$.cash+a);$.cash+=a-o,$.races++,n===1&&$.wins++;for(let f of yt.all)if(f.def.id!=="you"&&!f.cop){let g=f.def.id;$.grudge[g]=j(($.grudge[g]||0)*.6+(f.byYou||0),0,3)}let c=Gn[$.map]+$.level,l=$.best[c],u=!e&&(!l||t.fin<l.t);e||($.best[c]={t:Math.min(t.fin,l?.t??1e9),p:Math.min(n,l?.p??9)}),jn(),Mt("#end h2").textContent=e?"Wrecked":n===1?"You won":gd(n),Mt("#etx").textContent=e?`The bike gave up at ${Gt.r.at(t.s).name}, ${Math.round((t.s-Gt.r.start)/Gt.r.len*100)}% of the way. Fewer falls, or Easy, and it will make it.`:n===1?t.falls?`${t.falls===1?"One fall":t.falls+" falls"} on the way and still first over the line.`:"First over the line, and not one fall.":`${i[0].def.name} took it by ${t.fin-i[0].fin<.1?"a wheel":t.fin-i[0].fin<.95?"less than a second":(t.fin-i[0].fin).toFixed(1)+" seconds"}.${u&&l?" Your best time on this road, though.":""}`;let d=Mt("#sum");d.replaceChildren();for(let[f,g]of[["Time",e?"\u2013":Mh(t.fin)],["Falls",t.falls],["Knocked off",yt.kos],["Close passes",yt.near],["Earned",Nn(a)],...o?[["Fine",Nn(o)]]:[],["In your pocket",Nn($.cash)]]){let y=oe("div");y.append(oe("dd","",g),f),d.append(y)}let h=Mt("#tab");h.replaceChildren(),s.forEach((f,g)=>{let y=oe("li",f.r===t?"me":"");y.append(oe("span","",g+1),oe("span","",f.r===t?tn[$.rider].name+" (you)":f.r.def.name),oe("span","",f.r===t&&e?"Out":g?"+"+(f.t-s[0].t).toFixed(1):Mh(f.t))),h.append(y)}),Ma=[],nn("end",!0),be.tune("menu")},Cd=i=>{let t=yt.P,e=ct.sim,n=yt.order(),s=n.indexOf(t);ss("pos",s+1,h=>{en.pos.textContent=h}),ss("sp",Math.round(e.v*3.6),h=>{en.sp.textContent=h}),Mt(".bo b").style.transform=`scaleX(${t.nerve})`,ss("fb",t.nerve>.97,h=>en.bo.classList.toggle("full",h)),ss("gs",t.grip<96,h=>Mt(".gp").classList.toggle("see",h)),ss("bs",yt.cond<60,h=>Mt(".bk").classList.toggle("see",h)),Mt(".gp b").style.transform=`scaleX(${j(t.grip/100,0,1)})`,Mt(".bk b").style.transform=`scaleX(${yt.cond/100})`,ss("bc",yt.cond<30,h=>{Mt(".bk b").style.background=h?"var(--hot)":""});let r=h=>j((h-Gt.r.start)/Gt.r.len,0,1);en.way.querySelector(".ln i").style.transform=`scaleX(${r(t.s)})`,Nr.forEach((h,f)=>{let g=yt.all[f];h.style.left=r(g.s)*100+"%",g.cop&&(h.style.opacity=g.off||g.st==="wait"?0:1)});let a=yt.cop,o=a&&!a.off&&(a.st==="go"||a.st==="has")&&yt.phase==="race",c=o?Math.round((t.s-a.s)/5)*5:0;ss("cp",o?a.st==="has"?`Caught. ${Nn(yt.L.fine)} fine`:a.bust>.25?t.riding?"Move, or they have you":"Patrol closing in":c>12?`Patrol ${c} m behind`:c<-12?"Patrol ahead":"Patrol beside you":"",h=>{h&&(Mt("#cop span").textContent=h),Mt("#cop").classList.toggle("see",!!h)}),o&&(Mt("#cop i").style.transform=`scaleX(${j(a.st==="has"?yt.held/3.2:a.bust/yt.L.grab,0,1)})`);let l=Gt.r.at(e.s).name;l!==_a&&yt.phase==="race"&&(_a||yt.clock>1.5)&&(_a=l,Rs(l,!0));let u=e.down;ss("dn",u&&yt.phase==="race"&&u.t>.7&&!yt.held?Vn?"Getting up":"Hold the gas to get back on":"",h=>{h&&(en.dn.textContent=h),en.dn.classList.toggle("see",!!h)});let d=ct.mode!=="ride"?[]:yt.all.filter(h=>!h.isP&&h.riding&&h.s>t.s-1&&h.s<t.s+48&&h.act&&!h.act.off).sort((h,f)=>h.s-f.s).slice(0,3);for(;_h.length<3;){let h=oe("div","tag");h.append("",oe("i")),h.lastChild.append(oe("b")),en.tags.append(h),_h.push(h)}_h.forEach((h,f)=>{let g=d[f];if(!g){h.style.opacity=0;return}let y=ct.bent(St(g.act.pos.x,1.95+(g.act.hr||0),g.act.pos.z)).project(ct.cam);if(y.z>1||Math.abs(y.x)>1.05){h.style.opacity=0;return}let m=g.s-t.s;h.n!==g&&(h.n=g,h.firstChild.textContent=g.def.name),h.classList.toggle("hunt",g.ai?.hunt===t),h.style.opacity=g.ai?.hunt===t?j((48-m)/14,0,1):j((20-m)/6,0,1),h.lastChild.style.opacity=m<14||g.grip<99?1:0,h.lastChild.firstChild.style.transform=`scaleX(${j(g.grip/100,0,1)})`,h.style.transform=`translate(${((y.x+1)/2*innerWidth).toFixed(1)}px,${((1-y.y)/2*innerHeight).toFixed(1)}px) scale(${j(1.15-m*.012,.7,1.1).toFixed(2)}) translate(-50%,-100%)`})},N1=i=>{for(let t of yt.ev)if((i||ae==="end")&&be.event(t,yt.P),!!i){if(t.type==="count")Rs(t.n);else if(t.type==="go")Rs("Go"),vd(),_a=Gt.r.at(ct.sim.s).name;else if(t.type==="cash")$o(t.why,t.n);else if(t.type==="ko")t.T.byYou=(t.T.byYou||0)+1;else if(t.type==="finish"){yi=1,Th=2.4,Rs(t.place===1?"First":gd(t.place));let e=ui();Ls((n,s)=>{let r=ui()-e;xi(n,j(s.x+3+r*.2,-7,7),1+r*.12,s.z-5.5+r*1.6,s.x,.85,s.z,44)})}else t.type==="lost"?(yi=1,Th=3.4,Rs("Wrecked")):t.type==="cop"&&t.k==="bust"?(Rs("Caught"),bi("thud",.6,.8)):t.type==="cop"&&t.k==="go"&&(be.event({type:"ui",k:"horn",g:.25,p:1.6}),$.met||($.met=1,Us("The patrol has seen you. Keep moving, or knock them down",5)));Vn&&t.r?.isP&&(t.type==="fall"||t.type==="hit"||t.type==="knock")&&navigator.vibrate?.(t.type==="fall"?60:20),t.type==="fall"&&!t.r.isP&&Math.abs(t.r.s-yt.P.s)<160&&t.why!=="ko"&&$o(t.r.def.name+" is down")}yt.ev.length=0},Th=0,Ah={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",Space:"b",ShiftLeft:"b",ShiftRight:"b",KeyX:"hit",KeyJ:"hit",KeyC:"kick",KeyK:"kick"},Pd=()=>{if(bi("hat",.5,.8),ae==="pause")return os(!1);if(ae==="how"||ae==="set"){let i=Ma.pop()||"menu";nn(i,!0);return}if(ae==="ready"||ae==="shop"){Oi()||($.bike=Math.max(0,Je.findIndex(i=>i.id===$.own[$.own.length-1]))),nn("menu",!0),Ur(ba);return}ae==="end"&&(nn("menu",!0),Ur(ba))},Id=i=>{bi("skinLo",.7),i==="race"?S1():i==="shop"?R1():i==="how"?(Nh(Vn?"hand":"keys"),nn("how")):i==="set"?(Jo(),nn("set")):i==="back"?Pd():i==="resume"?os(!1):i==="again"?as():i==="quit"&&(be.tune("menu"),Is=!1,nn("menu",!0),Ur(ba))};Bi("[data-a]").forEach(i=>{i.addEventListener("click",()=>Id(i.dataset.a)),i.addEventListener("pointerenter",()=>{i.closest(".list")&&zr(i)}),i.addEventListener("focus",()=>{i.closest(".list")&&zr(i)})});var Ld=()=>{ae!=="open"||Mt("#tap").hidden||(be.start(),be.tune("menu"),bi("go",.5,.75),nn("menu",!0),Mt("#menu [data-a=race]")&&zr(Mt("#menu [data-a=race]")))};Mt("#open").addEventListener("pointerup",Ld);var k1=i=>{let t=Mt("#"+ae),e=[...t.querySelectorAll(".list button")];if(!e.length)return;let n=e.findIndex(s=>s.classList.contains("sel"));zr(e[(n+i+e.length)%e.length]),bi("hat",.5)};addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey)return;let t=Ah[i.code];if(ae===""){if(t){i.repeat||(t==="hit"||t==="kick")&&(Ps.atk=t),vi[t]=1,i.preventDefault();return}if(i.repeat)return;i.code==="KeyV"?(Dh($.view+1),jn()):i.code==="KeyF"?(Ad($.feel+1),jn(),Us(`${hn[$.feel].n}. ${hn[$.feel].t}`,3.5)):i.code==="KeyP"||i.code==="Escape"?os(!0):i.code==="KeyM"?(be.mus=be.sfx=be.sfx?0:1,be.sfx&&(be.sfx=$.sfx||1,be.mus=$.mus),be.vol()):i.code==="KeyR"&&yi===0?as():i.code==="KeyH"&&Ns.classList.toggle("clean");return}if(ae==="open"){i.repeat||Ld();return}if(ae==="how"&&(Bi(".cap").forEach(e=>{e.dataset.c===i.code&&e.classList.add("hit")}),i.code==="Space")){i.preventDefault();return}if(i.code==="Escape"||i.code==="Backspace"){i.preventDefault(),Pd();return}if(ae==="ready"){if(t==="l"||t==="r"){i.preventDefault(),Ih(kn+(t==="l"?-1:1));return}if(t==="u"||t==="d"){i.preventDefault(),wd(t==="u"?1:-1);return}if(i.repeat)return;if(i.code==="Enter"||i.code==="Space"){i.preventDefault(),as();return}}if(ae==="shop"){if(t==="l"||t==="r"){i.preventDefault(),Sd(Ye+(t==="l"?-1:1));return}if(t==="u"||t==="d"){i.preventDefault(),Ye||Ed(t==="u"?1:-1);return}if(i.repeat)return;if(i.code==="Enter"||i.code==="Space"){i.preventDefault(),Td();return}}if(ae==="menu"||ae==="pause"){if(t==="u"||t==="d"){i.preventDefault(),k1(t==="d"?1:-1);return}if((i.code==="Enter"||i.code==="Space")&&!i.repeat){i.preventDefault();let e=Mt(`#${ae} .sel`);e&&Id(e.dataset.a);return}i.code==="KeyP"&&ae==="pause"&&os(!1)}ae==="end"&&i.code==="Enter"&&!i.repeat&&document.activeElement?.tagName!=="BUTTON"&&as()});addEventListener("keyup",i=>{Ah[i.code]&&(vi[Ah[i.code]]=0),Bi(".cap.hit").forEach(t=>{t.dataset.c===i.code&&t.classList.remove("hit")})});addEventListener("blur",()=>{vi={},ae===""&&!Dn&&!yi&&yt?.phase==="race"&&os(!0)});var kr={steer:0},ga=new Map;{let i=Mt("#ts"),t=Mt("#nub"),e=()=>{let n=0;for(let s of ga.values()){let r=j((s.x-s.x0)/58,-1,1);n=Math.sign(r)*Math.pow(Math.abs(r),1.25)}kr.steer=n};i.addEventListener("pointerdown",n=>{n.preventDefault();try{i.setPointerCapture(n.pointerId)}catch{}ga.clear(),ga.set(n.pointerId,{x:n.clientX,x0:n.clientX}),t.hidden=!1,t.style.left=n.clientX+"px",t.style.top=n.clientY+"px",e()}),i.addEventListener("pointermove",n=>{let s=ga.get(n.pointerId);s&&(s.x=n.clientX,e(),Mt("#nub i").style.transform=`translateX(${j((s.x-s.x0)/58,-1,1)*34}px)`)});for(let n of["pointerup","pointercancel"])i.addEventListener(n,s=>{ga.delete(s.pointerId),t.hidden=!0,Mt("#nub i").style.transform="",e()});for(let n of Bi(".tb")){let s=n.dataset.t;n.addEventListener("pointerdown",r=>{r.preventDefault();try{n.setPointerCapture(r.pointerId)}catch{}n.classList.add("d"),s==="hit"||s==="kick"?Ps.atk=s:kr[s]=1});for(let r of["pointerup","pointercancel"])n.addEventListener(r,()=>{n.classList.remove("d"),s!=="hit"&&s!=="kick"&&(kr[s]=0)})}}Mt("#pz").onclick=()=>os(!0);document.addEventListener("visibilitychange",()=>{document.hidden?(ae===""&&os(!0),be.hush(!0)):(be.hush(!1),Cs=0,Qe?.hold(1200))});Vn&&Ns.classList.add("touch");var va={},U1=()=>{let i={steer:j((vi.r?1:0)-(vi.l?1:0)+kr.steer,-1,1),brk:vi.d||kr.brk?1:0,thr:vi.u||Vn?1:0,boost:!!(vi.b||kr.boost),atk:Ps.atk||null},t=navigator.getGamepads?.()?.[0];if(t?.connected){let e=t.axes[0],n=t.buttons,s=r=>n[r]?.pressed;Math.abs(e)>.12&&(i.steer=j(e,-1,1)),i.thr=Math.max(i.thr,n[7]?.value||0),i.brk=Math.max(i.brk,n[6]?.value||0),s(0)&&(i.boost=!0),s(2)&&!va[2]&&(Ps.atk=i.atk="hit"),s(1)&&!va[1]&&(Ps.atk=i.atk="kick"),s(3)&&!va[3]&&Dh($.view+1),s(9)&&!va[9]&&os(!0),va={1:s(1),2:s(2),3:s(3),9:s(9)}}return i.brk>.1?i.thr=0:i.boost&&(i.thr=1),i},bh=0,fd=0,Dd={steer:0,thr:0,brk:1};function Nd(i){if(Ud||(requestAnimationFrame(Nd),document.hidden)||!Qe.tick(i))return;let t=Cs?i-Cs:16;Cs=i,Qe.begin();let e=Math.min(t/1e3,.05),n=1,s=!Dn&&yt&&!Is&&!(yi===2&&!1),r=()=>performance.now(),a=r();if(yt&&!Is){let u=Dn?Dd:U1();n=yt.update(u,e),(yt.P.atk||u.atk&&yt.P.cd>.25)&&(Ps.atk=null),N1(!Dn&&ae===""),Dn&&r()-Fr>5.5&&(qo=(qo+1)%wh.length,xd(wh[qo])),Dn&&(yt.P.fin||ct.sim.s>Gt.r.end-200)&&ba(),yi===1&&(Th-=e)<=0&&Rd()}else!yt&&ae==="ready"&&_i[kn].k!=="bike"&&_i[kn].k!=="rider"&&(ct.sim.save(),Dr+=e*46,Dr>Gt.r.end&&(Dr=Gt.r.start+100),ct.sim.s=Dr,ct.sim.y=ct.sim.d=0,ct.sim.save());let o=r();ct.draw(Is?1e-4:Math.max(e,.001),n);let c=r();s&&ae===""&&Cd(e),ct.fade!==bh&&!Dn&&(bh=ct.fade,Mt("#fade").style.transition="none",Mt("#fade").style.opacity=bh),be.x&&be.ride(ct.sim,e,s&&(ae===""||ae==="end"),{eng:Je[$.bike].eng,others:s?yt.all.filter(u=>!u.isP&&u.riding):[],cop:s&&yt.cop&&!yt.cop.off&&(yt.cop.st==="go"||yt.cop.st==="has")?{s:yt.cop.s,y:yt.cop.y,v:yt.cop.v}:null,town:[0,4].includes(Gt.r.zone(ct.sim.s)),sea:.3*(1-j(ct.sim.v/45,0,.85))});let l=r();Qe.end(),(ct.busy||ae==="open")&&Qe.hold(1500),Qe.step(t,s&&ae===""&&yt.phase==="race"&&yt.clock>2),i-fd>8e3&&Qe.proven&&(fd=i,$.gfx=[kd,ct.q,+(ct.sc_||1).toFixed(2),Date.now()],jn()),O1(t,i,[o-a,c-o,l-c]),Ko&&B1(t)}var F1=i=>{let t=new ts;ct={sim:t,mode:"x",me:{},cs:{},post:{},fade:0,wear(){},show(){},setRoute(){},setQ(){},draw(){},async light(e){ct.tod=e}},Ns.classList.add("ready"),Dn=!1,yt=new Lr({ride:t,level:$.level,seed:4,rider:tn[$.rider],bike:Je[$.bike]}),yt.auto={};for(let e=0;e<(i==="end"?60*400:2400)&&yt.phase!=="done";e++)yt.update(Dd,1/60);yt.ev.length=0,Nr=yt.all.map((e,n)=>oe("em",n?"":"me")),en.way.append(...Nr),i==="end"?Rd():i==="race"?(nn("",!0),Cd(1),$o("Close",25),$o("Goli Soda down",250),Us("Arrow keys to ride, X to punch, C to kick, Space to boost",99),en.big.style.animationDuration="99s",Rs("Palm Mile",!0)):((i==="how"||i==="hand")&&Nh(i==="how"?"keys":"hand"),i==="set"&&Jo(),i==="shop"&&wa(),["map","hour","level","bike","rider"].includes(i)?(ct.tod=Wn[$.hour],nn("ready",!0),kn=_i.findIndex(e=>e.k===i),ks()):nn(i==="hand"?"how":i,!0),i==="menu"&&zr(Mt("#menu [data-a=race]")))},kd="my4sg4fl",Ko=dn.has("stats")?oe("pre","stats"):null,kh=i=>{let t="";try{let e=i.getExtension("WEBGL_debug_renderer_info");t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER))}catch{}return t},Ud=!1,Qe=null,z1=i=>{let t=$.gfx;return t&&t[0]===kd&&Date.now()-t[3]<864e5?j(t[1]|0,0,3):Aa(kh(i),Vn)},Ds=[],dd={};try{new PerformanceObserver(i=>{for(let t of i.getEntries())Ds.push({block:Math.round(t.duration),at:Math.round(t.startTime),scripts:(t.scripts||[]).map(e=>`${e.invoker||e.name} ${Math.round(e.duration)} layout ${Math.round(e.forcedStyleAndLayoutDuration||0)} char ${e.sourceCharPosition}`).slice(0,4),draw:t.renderStart?Math.round(t.startTime+t.duration-t.renderStart):0}),Ds.length>80&&Ds.shift()}).observe({type:"long-animation-frame"})}catch{}var O1=(i,t,e)=>{let n=ct.r.info,s={js:+(Qe.js||0).toFixed(1),race:+e[0].toFixed(1),draw:+e[1].toFixed(1),page:+e[2].toFixed(1),busy:ct.busy||0,prog:n.programs.length,tex:n.memory.textures,geo:n.memory.geometries,heap:Math.round((performance.memory?.usedJSHeapSize||0)/1e6),tri:n.render.triangles,calls:n.render.calls,lv:Qe.key,scr:ae};i>40&&(Ds.push({ms:+i.toFixed(1),at:Math.round(t),s:Math.round(ct.sim.s),map:$.map,before:{...dd},now:s,down:!!ct.sim.down}),Ds.length>80&&Ds.shift()),Object.assign(dd,s)},pd=0,Go=[],B1=i=>{if(Go.push(i),Go.length>240&&Go.shift(),Cs-pd<500)return;pd=Cs;let t=[...Go].sort((r,a)=>r-a),e=ct.r.info.render,n=ct.post,s=r=>t[Math.min(t.length-1,t.length*r|0)].toFixed(1);Ko.textContent=`frame ${s(.5)} ms, 95% ${s(.95)}, worst ${s(1)}
${Qe.gpu?"graphics "+Qe.gpu.toFixed(1)+" ms, ":""}script ${Qe.cpu.toFixed(1)} ms
level ${ct.q} of 3, scale ${(ct.sc_||1).toFixed(2)}, screen beat ${Qe.per.toFixed(1)}${Qe.k>1?", drawn every "+Qe.k:""}
drawn ${n.vw} x ${n.vh}, canvas ${n.W} x ${n.H}
${(e.triangles/1e6).toFixed(2)} M triangles, ${e.calls} calls`},H1=()=>{Ud=!0,Ns.classList.remove("ready"),nn("open",!0),Yo("The graphics stopped. Reload the page to carry on, your picks are saved."),Mt("#msg").hidden=!1},V1=async()=>{let i=[...new Set(Object.values(rs))],t=[],e=0;for(let n of i)try{let s=(await globalThis.__imp(n)).default;for(let r in s)e+=s[r].length*.75,rs[r]!==n&&t.push(r);for(let r in rs)rs[r]===n&&!s[r]&&t.push(r)}catch{t.push(n)}Mt("#msg").textContent=`${Object.keys(rs).length} files in ${i.length} parts, ${(e/1e6).toFixed(1)} MB, missing: ${t.join(", ")||"none"}`},Yo=i=>{if(dn.get("screen")==="files")return V1();if(dn.has("screen"))return F1(dn.get("screen"));Mt("#tap").hidden=!0,Mt("#bar").hidden=!0,Mt("#msg").textContent=i};(async()=>{try{let i=xa.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",alpha:!1});if(!i)return Yo("This browser has 3D graphics turned off, so the game cannot run.");if(!i.getExtension("EXT_color_buffer_float")&&!i.getExtension("EXT_color_buffer_half_float"))return Yo("This device cannot draw this game yet.");i.getExtension("OES_texture_float_linear"),ct=new Ho(xa,i),ct.q=dn.has("q")?j(+dn.get("q"),0,3):$.q>=0?$.q:z1(i),dn.has("sc")&&(ct.sc_=j(+dn.get("sc")||1,.3,1)),Qe=new Ta(ct,{gl:i,time:dn.get("stats")==="gpu",lock:dn.has("q")||dn.has("sc")||$.q>=0,top:Vn?2:3,min:Aa(kh(i),Vn)>2?1:0}),xa.addEventListener("webglcontextlost",e=>{e.preventDefault(),H1()}),ct.half=Vn&&ct.q<1,Rh=_1($.hour).size;let t=be.genSoon();await ct.build(e=>Wo(.8+e*.1),Wn[$.hour]),ud(),addEventListener("resize",ud),ba(),await ct.warm(e=>Wo(.9+e*.1)),await t,Wo(1),ct.draw(.016,1),Ko&&Ns.append(Ko),Mt("#bar").hidden=!0,Mt("#msg").hidden=!0,Mt("#tap").textContent=Vn?"Tap to start":"Press any key",Mt("#tap").hidden=!1,Ns.classList.add("ready"),globalThis.__w=ct,globalThis.__g={S:$,get R(){return yt},get scr(){return ae},long:Ds,get pace(){return Qe}},Jo(),dn.has("ride")&&($.map=j(+dn.get("ride")||0,0,Gn.length-1),setTimeout(()=>{as(),setTimeout(()=>{yt.auto={fight:1}},900)},1500)),requestAnimationFrame(Nd)}catch(i){console.error(i),Yo("The game could not be loaded. Reload the page to try again.")}})();
